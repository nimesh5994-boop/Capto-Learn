import { describe, expect, it } from "vitest";
import { runCalculator, type NumbersSpec } from "./numbersBot";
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
});
