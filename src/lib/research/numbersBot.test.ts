import { describe, expect, it } from "vitest";
import { ctDueDate, periodStart, runCalculator, type NumbersSpec } from "./numbersBot";
import { unsupportedFigures } from "./figureCheck";

const base: NumbersSpec = {
  calculator: "none", tax_year: "2026/27", illustrative: false, reason: "",
  non_savings_income: null, savings_income: null, dividends: null,
  gains: null, badr_gains: null, other_taxable_income: null, losses_brought_forward: null,
  profits: null, associated_companies: null, period_months: null,
  ap_start: null, ap_end: null, loans: [], repayments: [],
};

describe("runCalculator", () => {
  it("returns null when no calculator applies", () => {
    expect(runCalculator(base)).toBeNull();
  });
  it("works out income tax from the stated figures and shows its working", () => {
    const c = runCalculator({ ...base, calculator: "income_tax", non_savings_income: 30_000, dividends: 20_000 })!;
    expect(c).not.toBeNull();
    expect(c.tax).toBeGreaterThan(0);
    expect(c.text).toContain("Capto calculation — income tax (2026/27)");
    expect(c.text).toContain("Dividends £20,000");
    expect(c.text).toContain("Working:");
    expect(c.text).toContain("Result:");
  });
  it("traces every figure in its own text to its own text", () => {
    const c = runCalculator({ ...base, calculator: "corporation_tax", profits: 150_000, associated_companies: 0, period_months: 12 })!;
    expect(unsupportedFigures(c.text, [c.text])).toEqual([]);
  });
  it("labels illustrative figures", () => {
    const c = runCalculator({ ...base, calculator: "cgt", gains: 40_000, other_taxable_income: 30_000, illustrative: true })!;
    expect(c.text).toContain("illustrative round figures");
  });
  it("returns null for a missing figure, an unknown tax year or invalid input", () => {
    expect(runCalculator({ ...base, calculator: "cgt" })).toBeNull();
    expect(runCalculator({ ...base, calculator: "income_tax", tax_year: "1999/00", dividends: 5_000 })).toBeNull();
    expect(runCalculator({ ...base, calculator: "income_tax", dividends: -5 })).toBeNull();
  });
  it("works out s455 for a director's loan", () => {
    const c = runCalculator({ ...base, calculator: "s455", ap_start: "2025-04-01", ap_end: "2026-03-31", loans: [{ date: "2025-09-01", amount: 18_000 }] })!;
    expect(c).not.toBeNull();
    expect(c.text).toContain("£18,000");
    expect(c.text).toMatch(/33\.75%/);
  });
  it("derives the period start from the year end when the model used the loan date", () => {
    expect(periodStart("2025-10-01", "2026-03-31", ["2025-10-01"])).toBe("2025-10-01");
    expect(periodStart("2025-11-01", "2026-03-31", ["2025-10-01"])).toBe("2025-04-01");
    expect(periodStart(null, "2026-03-31", ["2025-10-01"])).toBe("2025-04-01");
    const c = runCalculator({ ...base, calculator: "s455", ap_start: "2025-11-01", ap_end: "2026-03-31", loans: [{ date: "2025-10-01", amount: 18_000 }] })!;
    expect(c.text).toContain("2025-04-01 to 2026-03-31");
  });
  it("works out the corporation tax due date from the year end", () => {
    expect(ctDueDate("2026-03-31")).toEqual({ counted: "31 December 2026", due: "1 January 2027" });
    expect(ctDueDate("2025-11-30")).toEqual({ counted: "31 August 2026", due: "1 September 2026" });
    expect(ctDueDate("2025-06-15")).toEqual({ counted: "15 March 2026", due: "16 March 2026" });
    expect(ctDueDate("nonsense")).toBeNull();
    const c = runCalculator({ ...base, calculator: "corporation_tax", profits: 120_000, associated_companies: 0, period_months: 12, ap_end: "2026-03-31" })!;
    expect(c.text).toContain("due on 1 January 2027");
    expect(runCalculator({ ...base, calculator: "corporation_tax", profits: 2_000_000, associated_companies: 0, period_months: 12, ap_end: "2026-03-31" })!.text).not.toContain("due on");
  });
});
