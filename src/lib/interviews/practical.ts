/*
 * Practical tests for interview candidates: journal entries and trial balance adjustments. The marking engine is pure
 * (no I/O) and unit-tested. Marking follows how a reviewer would mark by hand: each journal line is worth a share of
 * the journal's marks, alternative acceptable accounts are allowed, wrong extra lines cost part of a mark, and a figure
 * that follows correctly from the candidate's own earlier mistake still earns the marks ("own figure rule").
 */

import type { Progression } from "./rules";

export type PracticalKind = "journals" | "tb" | "tb-complex";

export const PRACTICAL_KINDS: Record<PracticalKind, { label: string; minutes: number; passMark: number }> = {
  journals: { label: "Journal entries", minutes: 25, passMark: 80 },
  tb: { label: "Trial balance", minutes: 30, passMark: 80 },
  "tb-complex": { label: "Complex trial balance", minutes: 45, passMark: 85 },
};

/** One expected journal line. `accounts` lists every account name that is acceptable for it. */
export interface AcceptedLine {
  accounts: string[];
  side: "dr" | "cr";
  amount: number;
}

export interface JournalItem {
  id: string;
  title: string;
  /** What the candidate is asked to record, in markdown. */
  instruction: string;
  marks: number;
  /** One or more complete acceptable solutions; the best match counts. */
  solutions: AcceptedLine[][];
  /** Shown to the firm with the answer key. */
  explanation: string;
}

export interface FigureItem {
  id: string;
  label: string;
  marks: number;
  expected: number;
  /** What this figure should be if the candidate's own earlier figures were right (own figure rule). */
  followThrough?: (given: Record<string, number | null>) => number;
  explanation: string;
}

export interface PracticalTask {
  id: string;
  kind: PracticalKind;
  title: string;
  /** Markdown: the scenario, the trial balance and the notes. */
  narrative: string;
  /** The chart of accounts offered in the journal drop-downs. */
  accounts: string[];
  journals: JournalItem[];
  figures: FigureItem[];
}

export interface CandidateLine {
  account: string;
  dr: number | null;
  cr: number | null;
}
export interface PracticalAnswers {
  journals: Record<string, { lines: CandidateLine[] }>;
  figures: Record<string, number | null>;
}

export const emptyAnswers = (): PracticalAnswers => ({ journals: {}, figures: {} });

export type HowMarked = "correct" | "follow-through" | "partial" | "wrong" | "blank";

export interface ItemResult {
  id: string;
  label: string;
  marks: number;
  max: number;
  how: HowMarked;
  /** For the firm's report. */
  given?: string;
  expected?: string;
}

export interface PracticalResult {
  marks: number;
  max: number;
  percent: number;
  journals: ItemResult[];
  figures: ItemResult[];
}

const close = (a: number, b: number, tol = 0.005) => Math.abs(a - b) <= tol;
const half = (n: number) => Math.round(n * 2) / 2;
const money = (n: number) => `£${n.toLocaleString("en-GB", { maximumFractionDigits: 2 })}`;
const norm = (s: string) => s.trim().toLowerCase();

/** Candidate lines that carry an account and exactly one positive amount. */
function usableLines(lines: CandidateLine[]): { account: string; side: "dr" | "cr"; amount: number }[] {
  const out: { account: string; side: "dr" | "cr"; amount: number }[] = [];
  for (const l of lines) {
    if (!l.account) continue;
    const dr = l.dr && l.dr > 0 ? l.dr : 0;
    const cr = l.cr && l.cr > 0 ? l.cr : 0;
    if ((dr > 0) === (cr > 0)) continue; // empty, or both sides filled: not a valid line
    out.push({ account: l.account, side: dr > 0 ? "dr" : "cr", amount: dr > 0 ? dr : cr });
  }
  return out;
}

/** Share of one solution matched: matched lines minus half a line for each extra wrong line, never below nothing. */
function solutionScore(expected: AcceptedLine[], given: ReturnType<typeof usableLines>): number {
  const used = new Set<number>();
  let matched = 0;
  for (const e of expected) {
    const at = given.findIndex((g, i) => !used.has(i) && g.side === e.side && close(g.amount, e.amount) && e.accounts.some((a) => norm(a) === norm(g.account)));
    if (at >= 0) {
      used.add(at);
      matched++;
    }
  }
  const extras = given.length - used.size;
  return Math.max(0, (matched - extras * 0.5) / expected.length);
}

export function markJournal(item: JournalItem, answer: { lines: CandidateLine[] } | undefined): ItemResult {
  const given = usableLines(answer?.lines ?? []);
  const text = given.length ? given.map((g) => `${g.side === "dr" ? "Dr" : "Cr"} ${g.account} ${money(g.amount)}`).join("; ") : undefined;
  const best = item.solutions[0];
  const expected = best.map((l) => `${l.side === "dr" ? "Dr" : "Cr"} ${l.accounts[0]} ${money(l.amount)}`).join("; ");
  if (!given.length) return { id: item.id, label: item.title, marks: 0, max: item.marks, how: "blank", expected };
  const score = Math.max(...item.solutions.map((s) => solutionScore(s, given)));
  const marks = half(item.marks * score);
  return { id: item.id, label: item.title, marks, max: item.marks, how: score >= 0.999 ? "correct" : marks > 0 ? "partial" : "wrong", given: text, expected };
}

export function markFigure(item: FigureItem, given: Record<string, number | null>): ItemResult {
  const value = given[item.id];
  const tol = item.expected !== 0 && Math.abs(item.expected) >= 1000 ? 1 : 0.5;
  const expected = money(item.expected);
  if (value === null || value === undefined || Number.isNaN(value)) return { id: item.id, label: item.label, marks: 0, max: item.marks, how: "blank", expected };
  if (close(value, item.expected, tol)) return { id: item.id, label: item.label, marks: item.marks, max: item.marks, how: "correct", given: money(value), expected };
  if (item.followThrough && close(value, item.followThrough(given), tol)) {
    return { id: item.id, label: item.label, marks: item.marks, max: item.marks, how: "follow-through", given: money(value), expected };
  }
  return { id: item.id, label: item.label, marks: 0, max: item.marks, how: "wrong", given: money(value), expected };
}

export function markPractical(task: PracticalTask, answers: PracticalAnswers): PracticalResult {
  const journals = task.journals.map((j) => markJournal(j, answers.journals[j.id]));
  const figures = task.figures.map((f) => markFigure(f, answers.figures));
  const marks = [...journals, ...figures].reduce((n, r) => n + r.marks, 0);
  const max = [...journals, ...figures].reduce((n, r) => n + r.max, 0);
  return { marks, max, percent: max ? Math.round((marks / max) * 100) : 0, journals, figures };
}

/** The task's total marks, without marking anything. */
export const taskMarks = (task: PracticalTask) => task.journals.reduce((n, j) => n + j.marks, 0) + task.figures.reduce((n, f) => n + f.marks, 0);

/**
 * Cleans what a browser sent: only known journals and figures, a handful of lines each, plain numbers. Anything else
 * is dropped so stored answers are always the expected shape.
 */
export function cleanAnswers(task: PracticalTask, raw: unknown): PracticalAnswers {
  const out = emptyAnswers();
  const r = (raw ?? {}) as { journals?: Record<string, { lines?: unknown[] }>; figures?: Record<string, unknown> };
  const num = (v: unknown): number | null => {
    const n = typeof v === "number" ? v : typeof v === "string" && v.trim() !== "" ? Number(v.replace(/,/g, "")) : NaN;
    return Number.isFinite(n) && Math.abs(n) < 1e10 ? Math.round(n * 100) / 100 : null;
  };
  for (const j of task.journals) {
    const lines = Array.isArray(r.journals?.[j.id]?.lines) ? (r.journals![j.id].lines as unknown[]) : [];
    out.journals[j.id] = {
      lines: lines.slice(0, 10).map((l) => {
        const o = (l ?? {}) as { account?: unknown; dr?: unknown; cr?: unknown };
        const account = typeof o.account === "string" && task.accounts.includes(o.account) ? o.account : "";
        return { account, dr: num(o.dr), cr: num(o.cr) };
      }),
    };
  }
  for (const f of task.figures) out.figures[f.id] = num(r.figures?.[f.id]);
  return out;
}

/** The task a candidate gets: one of the available tasks for the kind, fixed for this test by the seed. */
export function pickTask(tasks: PracticalTask[], kind: PracticalKind, seed: string): PracticalTask | undefined {
  const pool = tasks.filter((t) => t.kind === kind).sort((a, b) => a.id.localeCompare(b.id));
  if (!pool.length) return undefined;
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return pool[h % pool.length];
}

/* ───────────── Overall result from both tests ───────────── */

export interface OverallResult {
  progression: Progression;
  /** Weighted score for comparison only: it never offsets a failed test. */
  combined: number;
}

/**
 * Both tests must meet their own pass mark. Borderline is up to 5 points under in ONE test while the other meets its mark;
 * more than 5 under, or both under, is below standard. The combined score is for comparing candidates only.
 */
export function overall(mcq: number, practical: number, marks: { mcq: number; practical: number }, weightMcq: number, borderline = 5): OverallResult {
  const combined = Math.round(mcq * weightMcq + practical * (1 - weightMcq));
  const mcqOk = mcq >= marks.mcq;
  const pracOk = practical >= marks.practical;
  if (mcqOk && pracOk) return { progression: "pass", combined };
  const mcqNear = !mcqOk && mcq >= marks.mcq - borderline;
  const pracNear = !pracOk && practical >= marks.practical - borderline;
  if ((mcqNear && pracOk) || (pracNear && mcqOk)) return { progression: "borderline", combined };
  return { progression: "below", combined };
}
