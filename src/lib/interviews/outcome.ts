/*
 * The overall result of an interview test, from whichever tests it has. A test with a practical part must pass both (see
 * overall() in practical.ts); a multiple-choice-only test is judged against its single pass mark. Pure.
 */
import { CATEGORIES, isCategory, progression, type Progression } from "./rules";
import { overall, PRACTICAL_KINDS, type PracticalKind } from "./practical";

export interface OutcomeInput {
  category: string | null;
  passMark: number | null;
  score: number | null;
  practicalKind: string | null;
  practicalScore: number | null;
}

export interface Outcome {
  progression: Progression;
  /** Weighted score for comparing candidates; null on a multiple-choice-only test. */
  combined: number | null;
  mcqPassMark: number;
  practicalPassMark: number | null;
  practicalLabel: string | null;
}

const isKind = (v: unknown): v is PracticalKind => typeof v === "string" && v in PRACTICAL_KINDS;

/** Null until there is a result to judge (no pass mark, or a test not finished). */
export function outcomeOf(t: OutcomeInput): Outcome | null {
  if (t.passMark === null || t.score === null) return null;
  if (isKind(t.practicalKind)) {
    if (t.practicalScore === null) return null;
    const weight = t.category && isCategory(t.category) ? CATEGORIES[t.category].weightMcq : 0.5;
    const kind = PRACTICAL_KINDS[t.practicalKind];
    const o = overall(t.score, t.practicalScore, { mcq: t.passMark, practical: kind.passMark }, weight);
    return { progression: o.progression, combined: o.combined, mcqPassMark: t.passMark, practicalPassMark: kind.passMark, practicalLabel: kind.label };
  }
  return { progression: progression(t.score, t.passMark), combined: null, mcqPassMark: t.passMark, practicalPassMark: null, practicalLabel: null };
}
