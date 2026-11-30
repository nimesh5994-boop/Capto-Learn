/*
 * The words and layout of an interview assessment report, as the same neutral blocks the research reports use, so one
 * description renders to PDF and Word. Pure: the data is gathered elsewhere (reportData.ts), so this is easy to test.
 */
import type { Block, Run } from "@/lib/research/report";

export type ReportPracticalItem = { label: string; given: string | null; expected: string; marks: number; max: number; how: string };

export type InterviewReportData = {
  id: string;
  firm: string;
  candidate: string;
  role: string | null;
  category: string | null;
  level: string;
  setUpBy: string | null;
  started: string;
  finished: string;
  minutesTaken: number | null;
  minutesAllowed: number;
  score: number;
  right: number;
  total: number;
  mcqPassMark: number | null;
  combined: number | null;
  outcome: string | null;
  nextAction: string;
  practical: { title: string; percent: number; marks: number; max: number; passMark: number | null; items: ReportPracticalItem[] } | null;
  integrity: { label: string; reasons: string[] };
  topics: { label: string; right: number; total: number }[];
  levels: { label: string; right: number; total: number }[];
  declaration: { name: string; at: string; statements: string[] } | null;
  activity: { time: string; label: string }[];
  /** Null when the sender chose to leave the answers out. */
  answers: { n: number; subject: string; level: string; prompt: string; options: string[]; correct: number; given: number | null }[] | null;
  /** Set when the report is being shared by email. */
  sharedBy?: string | null;
};

const r = (text: string, bold = false): Run[] => [{ text, bold }];
const pct = (right: number, total: number) => (total ? Math.round((right / total) * 100) : 0);

/** Question text and options are lesson markdown; the report wants plain words. */
export function plainText(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`#>]/g, "")
    .replace(/^\s*[-+]\s+/gm, "")
    .replace(/\|/g, " ")
    .replace(/\s*\n\s*/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export const reportDocRef = (id: string): string => `IV-${id.replace(/-/g, "").slice(0, 8).toUpperCase()}`;

const LETTERS = "ABCDEFGHIJ";

export function interviewReportBlocks(d: InterviewReportData): Block[] {
  const blocks: Block[] = [{ kind: "title", text: `Assessment report: ${d.candidate}` }];
  const meta = (label: string, value: string | null | undefined) => {
    if (value) blocks.push({ kind: "meta", label, value });
  };
  meta("Candidate", d.candidate);
  meta("Role", d.role);
  meta("Category", d.category);
  meta("Level", d.level);
  meta("Set up by", d.setUpBy);
  meta("Started", d.started);
  meta("Submitted", `${d.finished}${d.minutesTaken ? ` (${d.minutesTaken} of ${d.minutesAllowed} minutes)` : ""}`);
  meta("Reference", reportDocRef(d.id));
  if (d.sharedBy) meta("Shared by", d.sharedBy);

  blocks.push({ kind: "h2", text: "Result" });
  blocks.push({
    kind: "table",
    header: [r("Part", true), r("Score", true), r("Pass mark", true)],
    rows: [
      [r("Multiple choice"), r(`${d.score}% (${d.right} of ${d.total} right)`), r(d.mcqPassMark !== null ? `${d.mcqPassMark}%` : "None set")],
      ...(d.practical ? [[r(`Practical: ${d.practical.title}`), r(`${d.practical.percent}% (${d.practical.marks} of ${d.practical.max} marks)`), r(d.practical.passMark !== null ? `${d.practical.passMark}%` : "None set")]] : []),
    ],
  });
  if (d.outcome) blocks.push({ kind: "p", runs: [{ text: "Overall: ", bold: true }, { text: d.outcome }] });
  if (d.combined !== null) blocks.push({ kind: "p", tone: "muted", runs: r(`Combined score ${d.combined}%. For comparison between candidates only; the result above depends on each test meeting its own pass mark.`) });
  blocks.push({ kind: "p", runs: [{ text: "Suggested next step: ", bold: true }, { text: d.nextAction }] });

  blocks.push({ kind: "h2", text: "Integrity" });
  blocks.push({ kind: "p", runs: r(d.integrity.label, true) });
  if (d.integrity.reasons.length) blocks.push({ kind: "list", ordered: false, items: d.integrity.reasons.map((x) => r(x)) });
  else blocks.push({ kind: "p", tone: "muted", runs: r("Stayed on the test, in full screen, with no copy or paste attempts.") });

  if (d.topics.length) {
    blocks.push({ kind: "h2", text: "By subject and level" });
    blocks.push({
      kind: "table",
      header: [r("Subject or level", true), r("Right", true), r("Percent", true)],
      rows: [...d.topics, ...d.levels].map((t) => [r(t.label), r(`${t.right} of ${t.total}`), r(`${pct(t.right, t.total)}%`)]),
    });
  }

  if (d.practical) {
    blocks.push({ kind: "h2", text: `Practical test: ${d.practical.title}` });
    blocks.push({ kind: "p", tone: "muted", runs: r("Marked line by line. Follow-through means the figure was wrong only because of an earlier mistake of the candidate's, so it still earned the marks. The model answers are drafts to be approved by a qualified accountant.") });
    blocks.push({
      kind: "table",
      header: [r("Item", true), r("Candidate", true), r("Model answer", true), r("Marks", true)],
      rows: d.practical.items.map((it) => [r(`${it.label}${it.how === "follow-through" ? " (follow-through)" : it.how === "blank" ? " (not answered)" : ""}`), r(it.given ?? "-"), r(it.expected), r(`${it.marks} / ${it.max}`)]),
    });
  }

  if (d.declaration) {
    blocks.push({ kind: "h2", text: "Declaration" });
    blocks.push({ kind: "p", runs: r(`Signed by ${d.declaration.name} on ${d.declaration.at}.`) });
    blocks.push({ kind: "list", ordered: false, items: d.declaration.statements.map((x) => r(x)) });
  }

  if (d.activity.length) {
    blocks.push({ kind: "h2", text: "Activity log" });
    blocks.push({ kind: "list", ordered: false, items: d.activity.slice(0, 80).map((a) => r(`${a.time}  ${a.label}`)) });
  }

  if (d.answers) {
    blocks.push({ kind: "h2", text: "Answers" });
    blocks.push({ kind: "p", tone: "muted", runs: r("Useful for the interview conversation: ask about the ones they missed.") });
    for (const a of d.answers) {
      const status = a.given === null ? "Not answered" : a.given === -1 ? "Skipped" : a.given === a.correct ? "Correct" : "Incorrect";
      blocks.push({ kind: "h3", text: `Q${a.n}. ${a.subject} (${a.level})`, tag: status });
      blocks.push({ kind: "p", runs: r(plainText(a.prompt)) });
      blocks.push({
        kind: "list",
        ordered: false,
        items: a.options.map((o, i) => r(`${LETTERS[i] ?? i + 1}. ${plainText(o)}${i === a.correct ? "  [correct answer]" : ""}${i === a.given ? "  [their answer]" : ""}`)),
      });
    }
  }

  blocks.push({ kind: "p", tone: "warning", runs: r("Confidential. This report contains a candidate's personal data. Share it only with people involved in the hiring decision, and delete it when it is no longer needed.") });
  return blocks;
}
