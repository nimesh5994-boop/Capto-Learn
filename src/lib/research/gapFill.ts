/*
 * Gap fill for Ask Capto: when the answer says some issue from the question was not covered by the passages it had,
 * the bot runs ONE targeted follow-up search for those issues and rewrites the answer, keeping whichever draft covers
 * more of the question and has fewer machine-flagged problems. Pure (no I/O), so it is unit-tested.
 */

/** Whether the follow-up search + rewrite runs. Off: it did not pay for itself in testing (see engine.ts). */
export const GAP_FILL_ENABLED = false;

/** Lower is better: uncovered issues weigh most, then points the checker flagged. */
export function draftScore(notCovered: number, problems: number): number {
  return notCovered * 10 + problems;
}

/** Keep the rewrite only when it is strictly better than the first draft. */
export function betterDraft(first: { notCovered: number; problems: number }, second: { notCovered: number; problems: number } | null): "first" | "second" {
  if (!second) return "first";
  return draftScore(second.notCovered, second.problems) < draftScore(first.notCovered, first.problems) ? "second" : "first";
}

/** Gap fill is worth paying for only when something was left uncovered and the answer isn't already high-confidence. */
export function shouldGapFill(notCovered: string[], confidence: "high" | "medium" | "low"): boolean {
  return notCovered.some((s) => s.trim().length > 0) && confidence !== "high";
}

/** The note sent with the rewrite: the issues that were uncovered, and that new passages were added for them. */
export function gapNote(notCovered: string[]): string {
  const list = notCovered
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => `- ${s}`)
    .join("\n");
  return `Your previous answer said the passages did not cover:\n${list}\n\nA follow-up search has added new passages for these. Write the whole answer again using all the passages above, now covering these issues where the new passages allow. If they still do not cover an issue, say so plainly in caveats.`;
}
