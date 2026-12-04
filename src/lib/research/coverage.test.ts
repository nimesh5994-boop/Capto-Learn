import { describe, expect, it } from "vitest";
import { checkCoverage, coverageNote, keyTerms, shouldStopBeforeDrafting } from "./coverage";
import { actionableIssues, renderDraftForReview, reviewNote, reviewPrompt, unresolvedCaveat, type ReviewIssue } from "./reviewer";

describe("keyTerms", () => {
  it("keeps distinctive words and drops common ones", () => {
    const t = keyTerms("What is the tax on dividends for a non-resident director?");
    expect(t).toContain("dividend");
    expect(t).toContain("director");
    expect(t).not.toContain("what");
  });
});

describe("checkCoverage", () => {
  const passages = "A close company that makes a loan to a participator must pay tax under section 455. Dividends are taxed at 8.75%, 33.75% and 39.35%.";
  it("scores an issue by the share of its words found in the passages", () => {
    const c = checkCoverage(["tax on loans to a participator", "treaty rate on dividends paid to India"], passages);
    expect(c.issues[0].share).toBeGreaterThan(0.6);
    expect(c.issues[1].share).toBeLessThan(0.7);
  });
  it("lists issues the passages barely touch", () => {
    const c = checkCoverage(["double taxation agreement withholding India pension", "section 455 loans participator"], passages);
    expect(c.uncovered).toContain("double taxation agreement withholding India pension");
    expect(c.uncovered).not.toContain("section 455 loans participator");
    expect(c.none).toBe(false);
  });
  it("flags none when nothing is covered, and only then stops before drafting", () => {
    const c = checkCoverage(["quantum computing grant", "volcano insurance"], passages);
    expect(c.none).toBe(true);
    expect(shouldStopBeforeDrafting(c, false)).toBe(true);
    expect(shouldStopBeforeDrafting(c, true)).toBe(false);
  });
  it("never stops when there are no issues to check", () => {
    const c = checkCoverage([], passages);
    expect(c.none).toBe(false);
    expect(shouldStopBeforeDrafting(c, false)).toBe(false);
  });
  it("writes a note only when something is uncovered", () => {
    expect(coverageNote(checkCoverage(["section 455 loans participator"], passages))).toBe("");
    expect(coverageNote(checkCoverage(["volcano insurance"], passages))).toContain("volcano insurance");
  });
});

describe("reviewer helpers", () => {
  const issue = (kind: ReviewIssue["kind"], where: string, problem = "p"): ReviewIssue => ({ kind, where, problem, fix: "f" });
  it("de-duplicates, drops empty findings and caps at five", () => {
    const out = actionableIssues([
      issue("contradicts_stated_fact", "A"), issue("contradicts_stated_fact", "A"), issue("misses_issue", "B", " "),
      issue("wrong_scenario", "C"), issue("example_mismatch", "example"), issue("misses_issue", "F"),
      issue("misses_issue", "D"), issue("misses_issue", "E"),
    ]);
    expect(out.length).toBe(5);
    expect(out.filter((i) => i.where === "A").length).toBe(1);
    expect(out.some((i) => i.where === "B")).toBe(false);
  });
  it("writes the rewrite note and the reader-facing caveat", () => {
    expect(reviewNote([])).toBe("");
    expect(reviewNote([issue("wrong_scenario", "short answer", "Answers for a UK resident.")])).toContain("Answers for a UK resident.");
    expect(unresolvedCaveat(issue("example_mismatch", "example", "Uses £10,000 not £18,000."))).toBe("Check: example — Uses £10,000 not £18,000.");
  });
  it("renders the draft and the prompt with the stated facts and calculation", () => {
    const text = renderDraftForReview({ short_answer: "No.", example: { title: "E", body: "b" }, points: [{ heading: "H", text: "t" }], not_covered: ["x"] });
    expect(text).toContain("SHORT ANSWER: No.");
    expect(text).toContain("POINT 1 — H");
    expect(text).toContain("LISTED AS NOT COVERED: x");
    const p = reviewPrompt("Q?", { intent: "i", statedFacts: ["Indian resident"], assumptions: [], subQuestions: ["treaty"], ambiguity: "low" }, "calc text", text);
    expect(p).toContain("Indian resident");
    expect(p).toContain("calc text");
  });
});
