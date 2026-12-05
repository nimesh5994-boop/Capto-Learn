import { describe, expect, it } from "vitest";
import { amountNear, parseAmounts, parseDates, parseMiles, parseTaxYear, readFacts } from "./facts";
import { pickPlaybook, type Q } from "./playbooks";
import { composeAnswer, findExample, friendlyBody, rankSentences, type GuidanceDoc } from "./compose";
import { QUESTIONS_100 } from "./questions100";

const NOW = new Date("2026-12-05T10:00:00Z");
const q = (raw: string): Q => ({ raw, lower: raw.toLowerCase(), facts: readFacts(raw), now: NOW });

describe("fact reader", () => {
  it("reads amounts in the ways people type them", () => {
    expect(parseAmounts("£120,000 profit").map((a) => a.value)).toEqual([120000]);
    expect(parseAmounts("profit £1.8m").map((a) => a.value)).toEqual([1_800_000]);
    expect(parseAmounts("about 90k of profit").map((a) => a.value)).toEqual([90000]);
    expect(parseAmounts("loan of 18000 in 2025").map((a) => a.value)).toEqual([18000]);
    expect(parseAmounts("12,000 miles in 2025/26").map((a) => a.value)).toEqual([]);
  });
  it("reads dates, tax years and miles", () => {
    expect(parseDates("on 1st October 2025 and 31/03/2026").map((d) => d.iso)).toEqual(["2025-10-01", "2026-03-31"]);
    expect(parseTaxYear("for 2025-26")).toBe("2025/26");
    expect(parseTaxYear("for 2025/27")).toBeNull();
    expect(parseMiles("12,000 business miles")).toBe(12000);
  });
  it("finds the year end and ties amounts to labels", () => {
    const raw = "Company profit £120,000, year end 31 March 2026, loan of £18,000";
    const f = readFacts(raw);
    expect(f.yearEnd).toBe("2026-03-31");
    expect(amountNear(raw, f, /profit/i)?.value).toBe(120000);
    expect(amountNear(raw, f, /loan/i)?.value).toBe(18000);
  });
});

describe("playbooks: the 100 questions", () => {
  const route = (text: string) => pickPlaybook(q(text))?.id ?? "ai";
  it("sends every question to the right playbook", () => {
    const wrong = QUESTIONS_100.filter((x) => route(x.q) !== x.expect).map((x) => `${x.expect} ≠ ${route(x.q)}: ${x.q}`);
    expect(wrong).toEqual([]);
  }, 30_000);
  it("gets the figures checked by hand", () => {
    for (const x of QUESTIONS_100.filter((x) => x.has)) {
      const built = pickPlaybook(q(x.q))!;
      const shown = `${built.headline}\n${built.calculation?.text ?? ""}`;
      for (const piece of x.has!) expect(shown, x.q).toContain(piece);
    }
  }, 30_000);
});

describe("composer", () => {
  const doc: GuidanceDoc = {
    id: "S1", kind: "official", url: "https://www.gov.uk/x", title: "Loans to participators", publisher: "HMRC",
    text: "## Charge\n\nA close company that makes a loan to a participator must pay tax under section 455 on the amount outstanding.\n\nThe tax is due 9 months and 1 day after the end of the accounting period.\n\nExample\n\nA company lends £10,000 to a director and the loan is still outstanding nine months after the year end, so the tax is charged.\n\nThe tax is not due if the loan is repaid before the due date unless arrangements apply.",
  };
  it("lays an answer out with quotes taken word for word from the guidance", () => {
    const text = "Director took an £18,000 loan on 1 October 2025, year end 31 March 2026, what s455 tax is due?";
    const query = q(text);
    const built = pickPlaybook(query)!;
    const a = composeAnswer(built, [doc], query)!;
    expect(a.shortAnswer).toContain("£6,075");
    expect(a.example?.calculated).toBe(true);
    expect(a.example?.body).toContain("**Result: £6,075**");
    expect(a.points.length).toBeGreaterThan(0);
    for (const p of a.points) expect(p.citations.every((c) => c.verified)).toBe(true);
    expect(a.tier?.reason).toContain("no AI");
    expect(a.sources[0].id).toBe("C1");
  });
  it("finds HMRC's example block and ranks sentences", () => {
    expect(findExample(doc.text)).toContain("A company lends £10,000");
    expect(rankSentences(doc.text, "loan to a participator section 455 tax outstanding")[0].s).toContain("section 455");
  });
  it("turns a calculation into clean markdown", () => {
    const md = friendlyBody("Capto calculation — x (2025/26).\nFigures taken from the question:\n- a\nWorking:\n- b: £1\nResult: £1");
    expect(md).toContain("**Figures taken from the question**");
    expect(md).toContain("**Result: £1**");
    expect(md).not.toContain("Capto calculation");
  });
});
