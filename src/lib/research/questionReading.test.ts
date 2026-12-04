import { describe, expect, it } from "vitest";
import { hasOwnFacts, planModelFor, readingBlock, toReading } from "./questionReading";
import { MODELS } from "./pricing";

describe("planModelFor", () => {
  it("keeps short everyday questions on the cheap planner", () => {
    expect(planModelFor("how do i claim mileage for business")).toBe(MODELS.haiku);
  });
  it("uses the stronger planner for cross-border, long and multi-part questions", () => {
    expect(planModelFor("Indian resident director dividend")).toBe(MODELS.sonnet);
    expect(planModelFor("x".repeat(200))).toBe(MODELS.sonnet);
    expect(planModelFor("Client sold a flat. He wants to gift the proceeds. What is the position?")).toBe(MODELS.sonnet);
  });
});

describe("toReading", () => {
  it("returns null without an intent", () => {
    expect(toReading({ stated_facts: ["a"] })).toBeNull();
  });
  it("trims, drops blanks and caps lists", () => {
    const r = toReading({ intent: " UK tax on a dividend ", stated_facts: [" Indian resident ", ""], assumptions: [], sub_questions: Array(9).fill("x"), ambiguity: "medium", clarifying_question: " " })!;
    expect(r.intent).toBe("UK tax on a dividend");
    expect(r.statedFacts).toEqual(["Indian resident"]);
    expect(r.subQuestions).toHaveLength(6);
    expect(r.clarifying).toBeUndefined();
  });
});

describe("readingBlock", () => {
  it("is empty without a reading and tells the model to treat stated facts as true", () => {
    expect(readingBlock(null)).toBe("");
    const b = readingBlock(toReading({ intent: "i", stated_facts: ["Indian resident"], sub_questions: ["Treaty position"] }));
    expect(b).toContain("treat as true");
    expect(b).toContain("- Indian resident");
    expect(b).toContain("- Treaty position");
    expect(b).not.toContain("Assumptions");
  });
});

describe("hasOwnFacts", () => {
  it("is true for amounts, dates, rates or a calculation", () => {
    expect(hasOwnFacts("made a £120,000 profit, year end 31 March 2026")).toBe(true);
    expect(hasOwnFacts("loan of 18000 taken last year")).toBe(true);
    expect(hasOwnFacts("loan on 1 October")).toBe(true);
    expect(hasOwnFacts("dividend taxed at 8.75%")).toBe(true);
    expect(hasOwnFacts("how does this work", true)).toBe(true);
  });
  it("is false for a general question", () => {
    expect(hasOwnFacts("What is the corporation tax rate and when is it due?")).toBe(false);
    expect(hasOwnFacts("How do I claim VAT on mileage?")).toBe(false);
  });
});
