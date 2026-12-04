/*
 * How Ask Capto reads a question before researching it. Pure (no I/O), so it is unit-tested.
 *
 * The planner writes down what the user wants (intent), the facts they stated (taken as true), any assumptions it
 * had to make, and the separate issues the answer must cover. That reading goes to the answering model, is stored
 * with the answer and is shown to the user, so a misreading is visible and can be corrected.
 */
import { MODELS } from "./pricing";
import type { QuestionReading } from "./types";

/** Cross-border and status words that make a question easy to misread: worth the stronger model for planning. */
const TRICKY = /\b(india|indian|overseas|abroad|non-?resident|non-?uk|foreign|treaty|double tax|emigrat|immigrat|expat|remit|domicil|offshore|trust|estate|inherit|deceased|divorce|separat|insolven|liquidat|dormant|strike.?off)\b/i;

/** Longer, multi-part or cross-border questions are planned by Sonnet; short everyday ones stay on the cheap planner. */
export function planModelFor(question: string): string {
  const q = question.trim();
  const sentences = q.split(/[.?!]\s+/).filter(Boolean).length;
  if (q.length > 160 || sentences > 1 || TRICKY.test(q)) return MODELS.sonnet;
  return MODELS.haiku;
}

export interface ReadingFields {
  intent?: string;
  stated_facts?: string[];
  assumptions?: string[];
  sub_questions?: string[];
  ambiguity?: "low" | "medium" | "high";
  clarifying_question?: string;
}

const clean = (xs: string[] | undefined): string[] => (xs ?? []).map((x) => x.trim()).filter(Boolean).slice(0, 6);

/** The stored, displayable reading; null when the planner gave nothing useful. */
export function toReading(p: ReadingFields): QuestionReading | null {
  const intent = (p.intent ?? "").trim();
  if (!intent) return null;
  const clarifying = (p.clarifying_question ?? "").trim();
  return {
    intent,
    statedFacts: clean(p.stated_facts),
    assumptions: clean(p.assumptions),
    subQuestions: clean(p.sub_questions),
    ambiguity: p.ambiguity ?? "low",
    ...(clarifying ? { clarifying } : {}),
  };
}

/** The block sent to the answering model: what was understood, and the rules for using it. */
export function readingBlock(r: QuestionReading | null): string {
  if (!r) return "";
  const list = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");
  return [
    "<reading>",
    `Intent: ${r.intent}`,
    r.statedFacts.length ? `Facts the user stated (treat as true; never answer for a different status or figure than the one stated):\n${list(r.statedFacts)}` : "",
    r.assumptions.length ? `Assumptions made where the question was silent (say plainly in the answer that you assumed these):\n${list(r.assumptions)}` : "",
    r.subQuestions.length ? `Issues the answer must each address, in separate points, saying so plainly if the passages do not cover one:\n${list(r.subQuestions)}` : "",
    "</reading>",
  ]
    .filter(Boolean)
    .join("\n");
}

const MONTHS = "jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?";
const OWN_FACTS = new RegExp(String.raw`£\s?\d|\b\d{1,3}(?:,\d{3})+\b|\b\d{4,}\b|\b\d{1,2}(?:st|nd|rd|th)?\s+(?:${MONTHS})\b|\b(?:${MONTHS})\s+\d{4}\b|\b\d+(?:\.\d+)?\s?%`, "i");

/**
 * True when the question carries the user's own facts (an amount, date or rate), or the planner found a calculation to
 * do. A stored brief, library answer or learned answer is written for the general case and cannot answer these: they
 * must get a fresh answer built around the facts given.
 */
export function hasOwnFacts(question: string, needsCalculation = false): boolean {
  return needsCalculation || OWN_FACTS.test(question);
}
