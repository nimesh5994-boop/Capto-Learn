/*
 * Ask Capto run log: how each stored run is marked and summarised. Pure (no I/O), so it is unit-tested.
 * The mark is decided from what the server itself checked (quotes found in the source, figures traced), never
 * from the model's own say-so.
 */
import { USD_PER_GBP } from "./costBudget";
import type { ResearchAnswer } from "./types";

export type RunMark = "reused" | "strong" | "good" | "check" | "weak" | "none";

export const MARK_LABEL: Record<RunMark, string> = {
  reused: "Reused",
  strong: "Strong",
  good: "Good",
  check: "Check",
  weak: "Weak",
  none: "No answer",
};

export const MARK_HELP: Record<RunMark, string> = {
  reused: "Served from an earlier verified answer (instant, learned, brief or library) with its sources unchanged.",
  strong: "Every point has a quote found word-for-word in its source, every figure traces to the sources or the question, and confidence is high.",
  good: "Every point is verified, but a figure could not be traced or confidence is below high.",
  check: "Some points could not be verified (a third or fewer). Read the flagged points before relying on it.",
  weak: "More than a third of the points could not be verified.",
  none: "No answer was produced (out of scope, no sources found, or an error).",
};

export interface RunQuality {
  mark: RunMark;
  points: number;
  verifiedPoints: number;
  untraced: number;
}

export function runQuality(status: string, route: string | null, answer: ResearchAnswer | null | undefined): RunQuality {
  const none = { mark: "none" as const, points: 0, verifiedPoints: 0, untraced: 0 };
  if (status !== "answered" || !answer) return none;
  const items = [...answer.points, ...(answer.steps ?? [])];
  const verifiedPoints = items.filter((p) => p.verified).length;
  const untraced = items.reduce((n, p) => n + (p.untracedFigures?.length ?? 0), 0);
  const base = { points: items.length, verifiedPoints, untraced };
  if (route === "library" || route === "instant") return { mark: "reused", ...base };
  if (!items.length) return { mark: "weak", ...base };
  const unverified = (items.length - verifiedPoints) / items.length;
  if (unverified > 0.34) return { mark: "weak", ...base };
  if (unverified > 0) return { mark: "check", ...base };
  if (untraced > 0 || answer.confidence !== "high") return { mark: "good", ...base };
  return { mark: "strong", ...base };
}

/** Pence for a cost in millionths of a US dollar (the stored unit), at the same exchange rate the budget uses. */
export function pence(micros: number): number {
  return (micros / 1_000_000 / USD_PER_GBP) * 100;
}

export interface RunRow {
  status: string;
  route: string | null;
  costMicros: number;
  durationMs: number | null;
  level: 1 | 2 | 3 | null;
  mark: RunMark;
}

export interface RunSummary {
  runs: number;
  answered: number;
  totalPence: number;
  avgPence: number;
  freshRuns: number;
  freshAvgPence: number;
  freePct: number;
  byLevel: { level: 1 | 2 | 3 | null; runs: number; pence: number }[];
  byMark: Record<RunMark, number>;
}

export function summariseRuns(rows: RunRow[]): RunSummary {
  const byMark: Record<RunMark, number> = { reused: 0, strong: 0, good: 0, check: 0, weak: 0, none: 0 };
  const levels = new Map<1 | 2 | 3 | null, { runs: number; micros: number }>();
  let total = 0;
  let fresh = 0;
  let freshMicros = 0;
  let free = 0;
  for (const r of rows) {
    byMark[r.mark]++;
    total += r.costMicros;
    const l = levels.get(r.level) ?? { runs: 0, micros: 0 };
    l.runs++;
    l.micros += r.costMicros;
    levels.set(r.level, l);
    if (r.costMicros === 0) free++;
    if (r.status === "answered" && r.route !== "library" && r.route !== "instant") {
      fresh++;
      freshMicros += r.costMicros;
    }
  }
  return {
    runs: rows.length,
    answered: rows.filter((r) => r.status === "answered").length,
    totalPence: pence(total),
    avgPence: rows.length ? pence(total / rows.length) : 0,
    freshRuns: fresh,
    freshAvgPence: fresh ? pence(freshMicros / fresh) : 0,
    freePct: rows.length ? Math.round((free / rows.length) * 100) : 0,
    byLevel: [...levels].map(([level, v]) => ({ level, runs: v.runs, pence: pence(v.micros) })).sort((a, b) => (a.level ?? 9) - (b.level ?? 9)),
    byMark,
  };
}
