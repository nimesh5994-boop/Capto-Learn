/*
 * The reviewer bot for Ask Capto. After the answer is written and machine-checked (quotes, figures), a cheap model
 * reads it the way a senior would, against what the user asked: does it answer the question asked, for the facts the
 * user stated, cover each issue, keep its example consistent with the calculation, and stay relevant and well laid
 * out? Its findings feed the one repair rewrite. It judges fit, not facts: quotes and figures are checked by code.
 * Pure helpers here (schema, rendering, selection of what counts); the model call lives in engine.ts.
 */
import { z } from "zod";
import type { QuestionReading } from "./types";

export const ISSUE_KINDS = ["contradicts_stated_fact", "wrong_scenario", "misses_issue", "example_mismatch", "hard_to_follow"] as const;
export type IssueKind = (typeof ISSUE_KINDS)[number];

export const ReviewSchema = z.object({
  issues: z
    .array(
      z.object({
        kind: z.enum(ISSUE_KINDS).describe(
          "contradicts_stated_fact = answers for a status/figure/date different from one the user stated. wrong_scenario = answers a different question from the one asked. misses_issue = one of the issues to cover has no point addressing it and is not listed as not covered and the short answer does not acknowledge it. example_mismatch = the worked example uses figures or a scenario that differ from the question or the supplied calculation, or its result does not match the short answer. hard_to_follow = a trainee could not act on it: short answer lacks the key figure/date or is long, a term is unexplained, or a point is a dense block."
        ),
        where: z.string().describe('Which part: "short answer", "example", or a point heading.'),
        problem: z.string().describe("One sentence: what is wrong, specifically."),
        fix: z.string().describe("One sentence: what the rewrite should do instead."),
      })
    )
    .describe("At most 5 real problems, most serious first. Empty if the answer fits the question. Do not nitpick wording."),
});
export type ReviewIssue = z.infer<typeof ReviewSchema>["issues"][number];

export const REVIEW_SYSTEM = `You are the reviewer for a UK accountancy research assistant. A draft answer has already been checked by machine for quotes and figures. Your job is only fit: does the answer deal with the question that was asked, for the facts the user stated?
Important: the writer may use ONLY the official passages it was given and must say so when they do not cover something. An honest "the sources do not cover X" (in the short answer, a point or the not-covered list) is correct behaviour, never a problem. Never ask it to answer from general knowledge. Extra context that is accurate and related is not a problem.
Report a problem only if it is one of these:
1. contradicts_stated_fact: the answer is written for a status, residence, entity, year or figure different from one the user stated.
2. wrong_scenario: the answer is about a different question from the one asked.
3. misses_issue: one of the issues to cover has no point addressing it, is not listed as not covered, and the short answer does not acknowledge it.
4. example_mismatch: the worked example, or the short answer, uses figures or a result that differ from the supplied Capto calculation or from the question's own figures, or the example's result does not match the short answer.
5. hard_to_follow: a trainee could not act on it: the short answer lacks the key figure, date or yes/no, or is longer than two short sentences; a technical term or section number is used without a few words explaining it; or a point is a dense block that mixes several ideas.
Do not comment on wording style beyond that, or on relevance. If none applies, return no issues.`;

/** The draft as plain text for the reviewer: short answer, example, and each point's heading and text. */
export function renderDraftForReview(d: {
  short_answer: string;
  example: { title: string; body: string } | null;
  points: { heading: string; text: string }[];
  not_covered: string[];
}): string {
  return [
    `SHORT ANSWER: ${d.short_answer}`,
    d.example ? `EXAMPLE (${d.example.title}):\n${d.example.body}` : "EXAMPLE: none",
    ...d.points.map((p, i) => `POINT ${i + 1} — ${p.heading}:\n${p.text}`),
    d.not_covered.length ? `LISTED AS NOT COVERED: ${d.not_covered.join("; ")}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

/** The user message for the reviewer. */
export function reviewPrompt(question: string, reading: QuestionReading | null, calculation: string | null, draftText: string): string {
  return [
    `Question: ${question}`,
    reading ? `Facts the user stated: ${reading.statedFacts.join("; ") || "none"}\nIssues to cover: ${reading.subQuestions.join("; ") || "none"}` : "",
    calculation ? `Capto calculation supplied to the writer (the example must use it):\n${calculation}` : "",
    `Draft answer:\n${draftText}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

/** Findings worth acting on: non-empty, de-duplicated by kind and place, at most 5. */
export function actionableIssues(issues: ReviewIssue[]): ReviewIssue[] {
  const seen = new Set<string>();
  const out: ReviewIssue[] = [];
  for (const i of issues) {
    if (!i.problem.trim()) continue;
    const key = `${i.kind}|${i.where}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(i);
  }
  return out.slice(0, 5);
}

/** What the reviewer found, as instructions to the rewrite. */
export function reviewNote(issues: ReviewIssue[]): string {
  if (!issues.length) return "";
  return `A reviewer read your answer against the question and found:\n${issues.map((i) => `- ${i.where}: ${i.problem.trim()} Fix: ${i.fix.trim()}`).join("\n")}`;
}

/** Plain-words caveat for a finding the rewrite did not resolve, so the reader is told rather than misled. */
export function unresolvedCaveat(i: ReviewIssue): string {
  return `Check: ${i.where} — ${i.problem.trim()}`;
}
