/*
 * The numbers bot for Ask Capto. A question that turns on a tax figure is worked out by Capto's tested calculators,
 * reading every rate from the verified HMRC dataset, instead of the model doing sums. The model only (a) picks which
 * calculator applies and (b) copies the figures the user stated into it; the arithmetic, rates, bands and allowances
 * are code. The result becomes a source ("C1") whose text the worked example must use, so every figure in the example
 * can be traced. Pure (no I/O), so it is unit-tested.
 */
import { z } from "zod";
import { capitalGainsTax, validateCapitalGainsTax } from "@/lib/calc/capitalGainsTax";
import { corporationTax, validateCorporationTax } from "@/lib/calc/corporationTax";
import { incomeTax, validateIncomeTax } from "@/lib/calc/incomeTax";
import { s455Charge, validateS455 } from "@/lib/calc/business/s455";
import { gbp, type CalcResult } from "@/lib/calc/common";

export const CALC_SOURCE_ID = "C1";

const nn = z.number().nullable();

/**
 * Flat (not a union) so it works as a structured-output schema. Every field the question doesn't give stays null,
 * except when `illustrative` is true, where simple round figures may be used and the example says so.
 */
export const NumbersSchema = z.object({
  calculator: z
    .enum(["none", "income_tax", "cgt", "corporation_tax", "s455"])
    .describe(
      "none = no calculator fits or a needed figure is missing. income_tax = UK-resident individual's income tax on salary/other income, interest and dividends (England, Wales, NI). cgt = capital gains tax for an individual. corporation_tax = a company's CT incl. marginal relief. s455 = tax on a close company's loans to a participator/director."
    ),
  tax_year: z.string().describe('Tax year in "2026/27" form: the one the question concerns, else the current one.'),
  illustrative: z.boolean().describe("True only if the question gave no figures and you used simple round ones so a worked example can be shown."),
  reason: z.string().describe("One sentence: why this calculator, or why none."),
  non_savings_income: nn.describe("income_tax: salary, profits, pension, property income (taxable, after reliefs)."),
  savings_income: nn.describe("income_tax: interest."),
  dividends: nn.describe("income_tax: dividends received."),
  gains: nn.describe("cgt: total chargeable gains."),
  badr_gains: nn.describe("cgt: the part qualifying for Business Asset Disposal Relief."),
  other_taxable_income: nn.describe("cgt: taxable income after the personal allowance."),
  losses_brought_forward: nn.describe("cgt: capital losses brought forward."),
  profits: nn.describe("corporation_tax: taxable total profits."),
  associated_companies: nn.describe("corporation_tax: number of associated companies, not counting this one."),
  period_months: nn.describe("corporation_tax: length of the accounting period in months."),
  ap_start: z.string().nullable().describe("s455: accounting period start, YYYY-MM-DD."),
  ap_end: z.string().nullable().describe("s455 or corporation_tax: accounting period end (year end), YYYY-MM-DD; null if not given."),
  loans: z.array(z.object({ date: z.string().describe("YYYY-MM-DD"), amount: z.number() })).describe("s455: loans or advances made in the period and still outstanding at its end. Empty for other calculators."),
  repayments: z
    .array(z.object({ date: z.string().describe("YYYY-MM-DD"), amount: z.number(), kind: z.enum(["repayment", "release"]) }))
    .describe("s455: repayments or releases after the period end, in date order. Empty if none."),
});
export type NumbersSpec = z.infer<typeof NumbersSchema>;

export interface Calculation {
  title: string;
  /** The text the answer's worked example must use; also the evidence its figures are traced against. */
  text: string;
  tax: number;
  taxYear: string;
  illustrative: boolean;
}

export function render(title: string, facts: string[], res: CalcResult, illustrative: boolean): Calculation {
  const lines = res.working.map((w) => (w.kind === "note" ? `- ${w.label}` : `- ${w.label}: ${gbp(w.amount)}`));
  const text = [
    `Capto calculation — ${title} (${res.taxYear}). Every rate, band and allowance is read from Capto's verified HMRC dataset.`,
    illustrative ? "These figures are illustrative round figures chosen because the question gave none." : "Figures taken from the question:",
    ...facts.map((f) => `- ${f}`),
    "Working:",
    ...lines,
    `Result: ${gbp(res.tax)}`,
    ...(res.notes.length ? ["Notes:", ...res.notes.map((n) => `- ${n}`)] : []),
  ].join("\n");
  return { title, text, tax: res.tax, taxYear: res.taxYear, illustrative };
}

/**
 * The accounting period's start: as given when it is on or before the first loan, otherwise (a year end only was stated,
 * or the model used the loan date) the day after the previous year end, assuming a 12-month period.
 */
export function periodStart(given: string | null, end: string, loanDates: string[]): string | null {
  const first = [...loanDates].sort()[0];
  if (given && (!first || given <= first) && given < end) return given;
  const e = new Date(`${end}T00:00:00Z`);
  if (Number.isNaN(e.getTime())) return null;
  e.setUTCFullYear(e.getUTCFullYear() - 1);
  e.setUTCDate(e.getUTCDate() + 1);
  return e.toISOString().slice(0, 10);
}

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const longDate = (d: Date) => `${d.getUTCDate()} ${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

/**
 * When corporation tax is due for a company not paying by instalments: 9 months and 1 day after the period end.
 * A period ending on the last day of a month is counted to the last day of the month 9 months on (so 30 November
 * gives 1 September, 31 March gives 1 January). Null for an invalid date.
 */
export function ctDueDate(end: string): { due: string; counted: string } | null {
  const e = new Date(`${end}T00:00:00Z`);
  if (Number.isNaN(e.getTime())) return null;
  const lastOfMonth = new Date(Date.UTC(e.getUTCFullYear(), e.getUTCMonth() + 1, 0)).getUTCDate() === e.getUTCDate();
  const m = e.getUTCMonth() + 9;
  const day = lastOfMonth ? 0 : Math.min(e.getUTCDate(), new Date(Date.UTC(e.getUTCFullYear(), m + 1, 0)).getUTCDate());
  const nine = lastOfMonth ? new Date(Date.UTC(e.getUTCFullYear(), m + 1, 0)) : new Date(Date.UTC(e.getUTCFullYear(), m, day));
  const due = new Date(nine.getTime() + 86_400_000);
  return { due: longDate(due), counted: longDate(nine) };
}

/** Runs the chosen calculator. Null when none applies, a figure is missing, or the calculator rejects the inputs. */
export function runCalculator(s: NumbersSpec): Calculation | null {
  const ty = s.tax_year;
  try {
    switch (s.calculator) {
      case "income_tax": {
        const input = { taxYear: ty, nonSavingsIncome: s.non_savings_income ?? 0, savingsIncome: s.savings_income ?? 0, dividends: s.dividends ?? 0, region: "rUK" as const };
        if (input.nonSavingsIncome + input.savingsIncome + input.dividends <= 0 || validateIncomeTax(input).length) return null;
        const facts = [
          ...(input.nonSavingsIncome ? [`Salary and other non-savings income ${gbp(input.nonSavingsIncome)}`] : []),
          ...(input.savingsIncome ? [`Savings income ${gbp(input.savingsIncome)}`] : []),
          ...(input.dividends ? [`Dividends ${gbp(input.dividends)}`] : []),
          "UK resident, England, Wales and Northern Ireland rates",
        ];
        return render("income tax", facts, incomeTax(input), s.illustrative);
      }
      case "cgt": {
        if (s.gains == null) return null;
        const input = { taxYear: ty, gains: s.gains, badrGains: s.badr_gains ?? 0, otherTaxableIncome: s.other_taxable_income ?? 0, lossesBroughtForward: s.losses_brought_forward ?? 0 };
        if (validateCapitalGainsTax(input).length) return null;
        const facts = [`Chargeable gains ${gbp(input.gains)}`, `Other taxable income ${gbp(input.otherTaxableIncome)}`, ...(input.badrGains ? [`Of which BADR gains ${gbp(input.badrGains)}`] : []), ...(input.lossesBroughtForward ? [`Losses brought forward ${gbp(input.lossesBroughtForward)}`] : [])];
        return render("capital gains tax", facts, capitalGainsTax(input), s.illustrative);
      }
      case "corporation_tax": {
        if (s.profits == null) return null;
        const input = { taxYear: ty, profits: s.profits, associatedCompanies: s.associated_companies ?? 0, periodMonths: s.period_months ?? 12 };
        if (validateCorporationTax(input).length) return null;
        const facts = [`Taxable total profits ${gbp(input.profits)}`, `Associated companies ${input.associatedCompanies}`, `Accounting period ${input.periodMonths} months`];
        const calc = render("corporation tax", facts, corporationTax(input), s.illustrative);
        // Due date, when the year end was stated and the company is not large enough to pay by instalments.
        const due = s.ap_end ? ctDueDate(s.ap_end) : null;
        if (!due || input.profits > 1_500_000 / (input.associatedCompanies + 1)) return calc;
        const apEnd = longDate(new Date(`${s.ap_end}T00:00:00Z`));
        return { ...calc, text: `${calc.text}
- Due date: the tax is due 9 months and 1 day after the period end of ${apEnd}: 9 months after is ${due.counted}, so it is due on ${due.due}. (A large company, with profits over £1.5 million divided by one plus its associated companies, pays by quarterly instalments instead.)` };
      }
      case "s455": {
        if (!s.ap_end || !s.loans.length) return null;
        const apStart = periodStart(s.ap_start, s.ap_end, s.loans.map((l) => l.date));
        if (!apStart) return null;
        const input = { taxYear: ty, apStart, apEnd: s.ap_end, loans: s.loans, repayments: s.repayments };
        if (validateS455(input).length) return null;
        const facts = [`Accounting period ${apStart} to ${s.ap_end}`, ...s.loans.map((l) => `Loan of ${gbp(l.amount)} made ${l.date}, outstanding at the period end`), ...s.repayments.map((r) => `${r.kind === "release" ? "Release" : "Repayment"} of ${gbp(r.amount)} on ${r.date}`)];
        return render("s455 tax on a loan to a participator", facts, s455Charge(input), s.illustrative);
      }
      default:
        return null;
    }
  } catch {
    // MissingRateError (no verified data for that year) or CalcInputError: no calculation rather than a guess.
    return null;
  }
}

/** Instruction added to the answering model when a calculation is supplied. */
export const CALC_INSTRUCTION = `A Capto calculation is supplied as source ${CALC_SOURCE_ID}. It was computed by code from verified HMRC rates, so it is correct for the facts it lists.
- The worked example must be this calculation: copy its figures and result exactly. Do not recompute, round differently, or substitute other figures.
- If it lists illustrative figures, say in the example that the figures are illustrative.
- If it does not fit what the user actually asked (for example the facts differ), say so plainly and do not present it as the answer.
- You may cite ${CALC_SOURCE_ID} for the figures it contains; explain the rule behind each step from the official passages.`;
