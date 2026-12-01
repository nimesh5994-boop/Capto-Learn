import { describe, expect, it } from "vitest";
import { extractFigures, figureInEvidence, unsupportedFigures } from "./figureCheck";

describe("extractFigures", () => {
  it("finds money, percentages, dates and periods", () => {
    const f = extractFigures("Pay £12,570 by 31 January 2027, at 20% or 7.5 per cent, within 30 days; 9 months and 1 day after the year end.");
    expect(f).toEqual(expect.arrayContaining(["£12570", "31 january 2027", "20%", "7.5%", "30 day", "9 month", "1 day"]));
  });
  it("ignores plain numbers such as section and box numbers", () => {
    expect(extractFigures("See box 5 and section 455 of the Act.")).toEqual([]);
  });
});

describe("figureInEvidence", () => {
  it("matches money across comma and unit spelling", () => {
    expect(figureInEvidence("£12570", "The allowance is £12,570.")).toBe(true);
    expect(figureInEvidence("£15m", "turnover of £15 million")).toBe(true);
    expect(figureInEvidence("£1257", "The allowance is £12,570.")).toBe(false);
  });
  it("does not let 2% match inside 12%", () => {
    expect(figureInEvidence("2%", "The rate is 12%.")).toBe(false);
    expect(figureInEvidence("12%", "The rate is 12%.")).toBe(true);
  });
  it("matches dates with ordinals and without the year", () => {
    expect(figureInEvidence("6 april", "from 6th April 2025")).toBe(true);
    expect(figureInEvidence("6 april 2025", "from 6 April 2026")).toBe(false);
  });
  it("matches periods written as digits or words", () => {
    expect(figureInEvidence("30 day", "within thirty days")).toBe(false);
    expect(figureInEvidence("3 month", "within three months")).toBe(true);
    expect(figureInEvidence("30 day", "within 30 days of")).toBe(true);
  });
});

describe("unsupportedFigures", () => {
  it("returns only the figures no evidence supports", () => {
    expect(unsupportedFigures("The rate is 20% and the limit £50,000.", ["rate of 20% applies", "the question mentions £10"])).toEqual(["£50000"]);
  });
  it("is empty when the question supplies the figure", () => {
    expect(unsupportedFigures("On your £30,000 profit…", ["The client has £30,000 profit"])).toEqual([]);
  });
});
