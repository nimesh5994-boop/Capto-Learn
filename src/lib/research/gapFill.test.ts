import { describe, expect, it } from "vitest";
import { betterDraft, draftScore, gapNote, shouldGapFill } from "./gapFill";

describe("gap fill", () => {
  it("weighs an uncovered issue above a flagged point", () => {
    expect(draftScore(1, 0)).toBeGreaterThan(draftScore(0, 5));
  });
  it("keeps the rewrite only when strictly better", () => {
    expect(betterDraft({ notCovered: 2, problems: 0 }, { notCovered: 1, problems: 3 })).toBe("second");
    expect(betterDraft({ notCovered: 1, problems: 0 }, { notCovered: 1, problems: 0 })).toBe("first");
    expect(betterDraft({ notCovered: 1, problems: 0 }, null)).toBe("first");
  });
  it("runs only when something is uncovered and confidence is not high", () => {
    expect(shouldGapFill(["treaty"], "low")).toBe(true);
    expect(shouldGapFill(["treaty"], "high")).toBe(false);
    expect(shouldGapFill(["", "  "], "low")).toBe(false);
    expect(shouldGapFill([], "low")).toBe(false);
  });
  it("lists the uncovered issues in the note", () => {
    expect(gapNote(["UK-India treaty rate", " "])).toContain("- UK-India treaty rate");
  });
});
