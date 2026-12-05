/*
 * Playbooks: small rule-based bots, one per kind of question, each a recipe that (1) recognises the question, (2) reads
 * the user's own figures out of it, (3) runs Capto's tested calculators over the verified HMRC rates, and (4) returns the
 * pieces of the answer: a headline built from the calculated numbers, the figures used, the assumptions made, and what
 * to look up in the stored guidance. No AI is involved, and nothing here states a rule from memory: every rate, band and
 * date comes from the calculators or the verified dataset. Pure (no I/O), so it is unit-tested.
 */
import { gbp, rateReader } from "@/lib/calc/common";
import { mileage } from "@/lib/calc/employment/mileage";
import { class1 } from "@/lib/calc/employment/nic";
import { stampDutyLandTax } from "@/lib/calc/capital/sdlt";
import { salaryDividend } from "@/lib/calc/business/salaryDividend";
import { filingDate, normalDueDate } from "@/lib/calc/business/corporationTaxPeriod";
import { longDate, taxYearOf } from "@/lib/calc/business/dates";
import { currentTaxYear, rate, ratesFor, TAX_YEARS } from "@/content/rates";
import { asksForFigure, matchRates } from "@/content/rates/match";
import { periodStart, render, runCalculator, type Calculation, type NumbersSpec } from "@/lib/research/numbersBot";
import { amountNear, dateNear, type Amount, type Facts } from "./facts";

export interface Q {
  raw: string;
  lower: string;
  facts: Facts;
  now: Date;
}

export interface Built {
  id: string;
  title: string;
  /** The short answer: built from calculated numbers. */
  headline: string;
  calculation: Calculation | null;
  /** The user's own facts, as read. */
  statedFacts: string[];
  /** What was assumed where the question was silent. */
  assumptions: string[];
  /** What to look up in the stored guidance and lessons for the rule behind the numbers. */
  guidanceQuery: string;
  /** Words that mark a passage as on this topic: a quoted sentence or example must contain at least one. */
  topicTerms: string[];
  taxYear: string | null;
  /** Verified-dataset entries behind a figure, as sources (V1…): each was checked against an official page on a recorded date. */
  rateDocs?: { id: string; kind: "official"; url: string; title: string; publisher: string; text: string }[];
  /** Computed (not quoted) comparison shown with the figures, e.g. the same rate in earlier years. */
  table?: { title: string; rows: [string, string][] };
}

export interface Playbook {
  id: string;
  title: string;
  /** 0 = not this kind of question; higher = more sure. */
  score(q: Q): number;
  build(q: Q): Built | null;
}

const BASE: NumbersSpec = {
  calculator: "none", tax_year: "", illustrative: false, reason: "",
  non_savings_income: null, savings_income: null, dividends: null,
  gains: null, badr_gains: null, other_taxable_income: null, losses_brought_forward: null,
  profits: null, associated_companies: null, period_months: null,
  ap_start: null, ap_end: null, loans: [], repayments: [],
};

const WORD_NUM: Record<string, number> = { no: 0, none: 0, zero: 0, one: 1, a: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };
const tyNow = (q: Q) => q.facts.taxYear ?? currentTaxYear(q.now);
const has = (q: Q, re: RegExp) => re.test(q.lower);
const pct = (x: number) => `${Math.round(x * 100) / 100}%`;

/** The tax year to use for a date-driven answer: the one the date falls in, when we hold data for it. */
function yearFor(q: Q, iso: string | null): string {
  if (q.facts.taxYear) return q.facts.taxYear;
  const ty = iso ? taxYearOf(iso) : currentTaxYear(q.now);
  return ratesFor(ty) ? ty : currentTaxYear(q.now);
}

function pickAmount(q: Q, label: RegExp, used: Set<Amount>): Amount | null {
  const a = amountNear(q.raw, q.facts, label, used) ?? null;
  if (a) used.add(a);
  return a;
}

/* ------------------------------------------------------------------------------------------------ s455 */

const s455: Playbook = {
  id: "s455",
  title: "Tax on a director's loan (s455)",
  score: (q) => (q.facts.amounts.length && (has(q, /s\.?\s?455/) || has(q, /loans? to (a )?participators?|director'?s? loan|\bdla\b|overdrawn (director|loan)|loan (from|to) (the |our |his |her )?(company|director)|borrow(ed)? from (the |his |her |our )?company/) || (has(q, /\bdirector\b|\bshareholder\b|\bparticipator\b/) && has(q, /\b(owes?|owing|owed|borrow\w*|loan\w*|overdrawn|withdr\w+|drew|drawn|took|taken|lent|advance\w*)\b/))) ? 0.9 : 0),
  build(q) {
    const f = q.facts;
    const used = new Set<Amount>();
    const amount = pickAmount(q, /loan|overdrawn|borrow\w*|withdr\w+|took|taken|advance|drew|drawn|balance|owes?|owing|owed/i, used) ?? (f.amounts.length === 1 ? f.amounts[0] : null);
    const yearEnd = f.yearEnd;
    if (!amount || !yearEnd) return null;
    const assumptions: string[] = ["The company is a close company and the director is a participator"];
    let loanDate = dateNear(q.raw, f, /loan|borrow\w*|took|taken|withdr\w+|advance|drew|drawn|made on|lent|lend/i);
    if (!loanDate || loanDate === yearEnd || loanDate > yearEnd) {
      loanDate = yearEnd;
      assumptions.push("The loan date wasn't given, so the rate is taken as at the year end");
    }
    const repaidOn = dateNear(q.raw, f, /repa(?:id|y|yment)|paid back|cleared|settled|released|written off/i);
    const repaidAmt = pickAmount(q, /repa(?:id|y|yment)|paid back|cleared|settled/i, used)?.value ?? amount.value;
    const repayments = repaidOn && repaidOn > yearEnd ? [{ date: repaidOn, amount: Math.min(repaidAmt, amount.value), kind: /released|written off/.test(q.lower) ? ("release" as const) : ("repayment" as const) }] : [];
    if (!repayments.length) assumptions.push("The loan is still outstanding 9 months and 1 day after the year end (nothing repaid, released or written off)");
    const ty = yearFor(q, loanDate);
    const calc = runCalculator({ ...BASE, calculator: "s455", tax_year: ty, ap_end: yearEnd, loans: [{ date: loanDate, amount: amount.value }], repayments });
    if (!calc) return null;
    const due = normalDueDate(yearEnd);
    // With no loan date the rate may depend on when in the period the loan was made: show both ends if they differ.
    let table: Built["table"];
    let range = "";
    if (assumptions.some((a) => a.includes("loan date wasn't given")) && !repayments.length) {
      const apStart = periodStart(null, yearEnd, []);
      const early = apStart ? runCalculator({ ...BASE, calculator: "s455", tax_year: yearFor(q, apStart), ap_end: yearEnd, loans: [{ date: apStart, amount: amount.value }], repayments }) : null;
      if (early && early.tax !== calc.tax) {
        const [lo, hi] = early.tax < calc.tax ? [early.tax, calc.tax] : [calc.tax, early.tax];
        range = ` The rate depends on when the loan was made and it changed during your period, so the tax is between ${gbp(lo)} and ${gbp(hi)}: ${gbp(early.tax)} if it was made at the start of the period, ${gbp(calc.tax)} if at the end.`;
        table = { title: "s455 on the same loan by the date it was made", rows: [[`Made on ${longDate(apStart!)}`, gbp(early.tax)], [`Made on ${longDate(yearEnd)}`, gbp(calc.tax)]] };
      }
    }
    const rateTxt = calc.tax && !repayments.length ? ` (${pct((calc.tax / amount.value) * 100)} of ${gbp(amount.value)})` : "";
    const headline = repayments.length
      ? `After the ${repayments[0].kind} on ${longDate(repayments[0].date)}, the s455 position on this ${gbp(amount.value)} loan is ${calc.tax === 0 ? "no tax left to pay" : `${gbp(calc.tax)} of tax`}. The s455 tax would have been due ${longDate(due)}.`
      : `The s455 tax on this ${gbp(amount.value)} loan is ${gbp(calc.tax)}${rateTxt}, due ${longDate(due)} (9 months and 1 day after your year end), unless the loan is repaid, released or written off before then.${range}`;
    return {
      id: "s455", title: "Tax on a director's loan (s455)", headline, calculation: calc,
      statedFacts: [`Loan ${gbp(amount.value)}`, `Year end ${longDate(yearEnd)}`, ...(f.dates.length && loanDate !== yearEnd ? [`Loan made ${longDate(loanDate)}`] : []), ...(repayments.length ? [`${repayments[0].kind === "release" ? "Released" : "Repaid"} ${gbp(repayments[0].amount)} on ${longDate(repayments[0].date)}`] : [])],
      assumptions, table, topicTerms: ["455", "participator", "loan"], guidanceQuery: "loans to participators section 455 charge close company repayment relief CT600A", taxYear: ty,
    };
  },
};

/* ------------------------------------------------------------------------------------------------ corporation tax */

const corporationTaxBook: Playbook = {
  id: "corporation_tax",
  title: "Corporation tax on profits, and when it is due",
  score(q) {
    const topic = has(q, /corporation tax|\bct\b|\bct600\b|marginal relief|small profits|company tax return|\blimited company\b|\bltd\b/);
    const dateAsk = has(q, /\b(when|due|deadline|pay by|payment date|file|filing|submit)\b/) && !!q.facts.yearEnd;
    return topic && (q.facts.amounts.length || dateAsk) ? 0.85 : 0;
  },
  build(q) {
    const f = q.facts;
    const used = new Set<Amount>();
    const profit = pickAmount(q, /profits?|taxable|made|earned|trading income|income|turnover/i, used) ?? (has(q, /profit|how much (corporation )?tax|tax on/) ? (f.amounts[0] ?? null) : null);
    const yearEnd = f.yearEnd;
    const assocRaw = q.lower.match(/(\d+|no|none|one|two|three|four|five|six)\s+associated compan/);
    const associated = assocRaw ? (WORD_NUM[assocRaw[1]] ?? Number(assocRaw[1])) : null;
    const monthsRaw = q.lower.match(/(\d{1,2})[\s-]*month (?:accounting )?period/);
    const months = monthsRaw ? Number(monthsRaw[1]) : 12;
    const assumptions: string[] = [];
    if (associated === null) assumptions.push("A standalone company with no associated companies");
    if (!monthsRaw) assumptions.push("A 12-month accounting period");
    const ty = yearFor(q, yearEnd);
    const wantsFiling = has(q, /\b(file|filing|submit|ct600|return)\b/);
    const stated = [...(profit ? [`Taxable profit ${gbp(profit.value)}`] : []), ...(yearEnd ? [`Year end ${longDate(yearEnd)}`] : []), ...(associated !== null ? [`${associated} associated compan${associated === 1 ? "y" : "ies"}`] : [])];

    if (profit) {
      if (months > 12 || months < 1) return null;
      const calc = runCalculator({ ...BASE, calculator: "corporation_tax", tax_year: ty, profits: profit.value, associated_companies: associated ?? 0, period_months: months, ap_end: yearEnd });
      if (!calc) return null;
      const eff = profit.value ? ` (${pct((calc.tax / profit.value) * 100)} of profit)` : "";
      const mr = /Less marginal relief/.test(calc.text) ? " Marginal relief applies, because the profit is between the lower and upper limits." : "";
      const dates = yearEnd ? ` It is due ${longDate(normalDueDate(yearEnd))}, 9 months and 1 day after your year end${wantsFiling ? `, and the CT600 return is due ${longDate(filingDate(yearEnd))}` : ""}.` : "";
      return { id: "corporation_tax", title: "Corporation tax on profits, and when it is due", headline: `Corporation tax on ${gbp(profit.value)} of profit is ${gbp(calc.tax)}${eff}.${mr}${dates}`, calculation: calc, statedFacts: stated, assumptions, topicTerms: ["corporation tax", "small profits", "main rate", "marginal relief", "associated compan"], guidanceQuery: "corporation tax small profits rate main rate marginal relief associated companies payment date", taxYear: ty };
    }
    if (!yearEnd) return null;
    const due = normalDueDate(yearEnd);
    const file = filingDate(yearEnd);
    const calc: Calculation = {
      title: "corporation tax dates", tax: 0, taxYear: ty, illustrative: false,
      text: `Capto calculation — corporation tax dates (${ty}). Dates are counted by code from the year end.\nFigures taken from the question:\n- Year end ${longDate(yearEnd)}\nWorking:\n- Payment due 9 months and 1 day after the year end: ${longDate(due)}\n- Company Tax Return (CT600) due 12 months after the year end: ${longDate(file)}\nNotes:\n- A large company pays by quarterly instalments instead.`,
    };
    return { id: "corporation_tax", title: "Corporation tax dates", headline: `For a year end of ${longDate(yearEnd)}, corporation tax is due ${longDate(due)} (9 months and 1 day later) and the CT600 return is due ${longDate(file)} (12 months after the year end).`, calculation: calc, statedFacts: stated, assumptions: ["The company is not large (large companies pay by quarterly instalments)"], topicTerms: ["corporation tax", "company tax return", "9 months", "ct600"], guidanceQuery: "corporation tax payment date 9 months and 1 day company tax return filing deadline 12 months", taxYear: ty };
  },
};

/* ------------------------------------------------------------------------------------------------ income tax / take-home */

function incomeSplit(q: Q) {
  const used = new Set<Amount>();
  const dividends = pickAmount(q, /dividends?/i, used);
  const interest = pickAmount(q, /interest|savings/i, used);
  const salary = pickAmount(q, /salary|wages?|earn\w*|income|pay|paid|profits?|pension|rent\w*/i, used) ?? (!dividends && !interest ? (q.facts.amounts[0] ?? null) : null);
  return { salary, dividends, interest };
}

const incomeTaxBook: Playbook = {
  id: "income_tax",
  title: "Income tax, dividend tax and take-home pay",
  score(q) {
    if (!q.facts.amounts.length) return 0;
    if (has(q, /salary.*dividend|dividend.*salary|extract|remuneration/) && has(q, /company|director|ltd|profit/)) return 0;
    if (has(q, /income tax|tax on (my|his|her|their|the|a)? ?(salary|income|wages|earnings|dividends?|pay)|dividend tax|tax on dividends?|take.?home|net pay|net salary|after tax|how much tax (do|does|will|would|should)|tax (do|does) (i|he|she|they|we) pay/)) return 0.8;
    // "How much tax on £10,000 of dividends and a £30,000 salary", "Tax on £8,000 interest and £40,000 salary".
    if (has(q, /\btax\b/) && has(q, /salary|wages?|dividends?|interest|earn\w*|income|pension/) && !has(q, /corporation|capital gain|\bcgt\b|stamp|sdlt|loan|s455|\bvat\b|company profit|inherit|\biht\b/)) return 0.7;
    return 0;
  },
  build(q) {
    const { salary, dividends, interest } = incomeSplit(q);
    if (!salary && !dividends && !interest) return null;
    const ty = tyNow(q);
    const calc = runCalculator({ ...BASE, calculator: "income_tax", tax_year: ty, non_savings_income: salary?.value ?? null, dividends: dividends?.value ?? null, savings_income: interest?.value ?? null });
    if (!calc) return null;
    const total = (salary?.value ?? 0) + (dividends?.value ?? 0) + (interest?.value ?? 0);
    const takeHome = has(q, /take.?home|net pay|net salary|after tax|in (my|his|her) pocket/) && salary && !dividends && !interest && !has(q, /self.?employed|sole trader|freelanc|partner/);
    const assumptions = ["UK resident, taxed at England, Wales and Northern Ireland rates", "No other income, reliefs or tax-code adjustments"];
    const stated = [...(salary ? [`Salary or other income ${gbp(salary.value)}`] : []), ...(dividends ? [`Dividends ${gbp(dividends.value)}`] : []), ...(interest ? [`Interest ${gbp(interest.value)}`] : [])];
    if (takeHome) {
      try {
        const R = rateReader(ty);
        const nic = class1(R, "annual", "A", salary!.value, { showEmployer: false }).employee;
        const net = Math.round((salary!.value - calc.tax - nic) * 100) / 100;
        const text = `${calc.text}\nTake-home pay:\n- Gross pay: ${gbp(salary!.value)}\n- Less income tax: ${gbp(calc.tax)}\n- Less employee National Insurance (category A): ${gbp(nic)}\n- Take-home pay: ${gbp(net)} a year (${gbp(net / 12)} a month)`;
        return { id: "income_tax", title: "Take-home pay", headline: `On ${gbp(salary!.value)} a year you would pay ${gbp(calc.tax)} income tax and ${gbp(nic)} employee National Insurance, leaving ${gbp(net)} a year (${gbp(net / 12)} a month).`, calculation: { ...calc, text }, statedFacts: stated, assumptions: [...assumptions, "No pension, student loan or benefits in kind", "National Insurance category A"], topicTerms: ["personal allowance", "national insurance", "income tax"], guidanceQuery: "income tax rates and bands personal allowance employee national insurance", taxYear: ty };
      } catch {
        /* fall through to income tax alone */
      }
    }
    const eff = total ? ` — ${pct((calc.tax / total) * 100)} of ${gbp(total)}` : "";
    return { id: "income_tax", title: "Income tax", headline: `${dividends && !salary && !interest ? `Tax on ${gbp(total)} of dividends` : `Income tax on ${stated.length > 1 ? "this income" : gbp(total)}`} for ${ty} is ${gbp(calc.tax)}${eff}.${dividends ? ` The first ${rate(ty, "it.dividend-allowance")?.value ?? "part"} of dividends is covered by the dividend allowance.` : ""}`, calculation: calc, statedFacts: stated, assumptions, topicTerms: dividends ? ["dividend"] : ["personal allowance", "basic rate", "income tax", "tax band"], guidanceQuery: dividends ? "dividend tax rates dividend allowance ordinary upper additional rate" : "income tax rates and bands personal allowance basic rate higher rate", taxYear: ty };
  },
};

/* ------------------------------------------------------------------------------------------------ salary v dividends */

const salaryDividendBook: Playbook = {
  id: "salary_dividend",
  title: "Salary or dividends: the lowest-tax mix",
  score: (q) => (q.facts.amounts.length && has(q, /salary.*dividend|dividend.*salary|profit extraction|extract (the )?profit|best way (to )?(pay|take|extract)|optimal salary|tax.efficient|remuneration/) && has(q, /company|director|ltd|limited|profit/) ? 0.9 : 0),
  build(q) {
    const used = new Set<Amount>();
    const profit = pickAmount(q, /profits?|made|earn\w*|turnover|£/i, used) ?? q.facts.amounts[0] ?? null;
    if (!profit || profit.value < 1) return null;
    const dirs = q.lower.match(/(\d+|two|three|four)\s+(?:director|shareholder|owner)/);
    const directors = dirs ? (WORD_NUM[dirs[1]] ?? Number(dirs[1])) : 1;
    if (directors < 1 || directors > 6) return null;
    const ty = tyNow(q);
    try {
      const res = salaryDividend({ taxYear: ty, profitBeforePay: profit.value, directors, otherIncome: 0, employmentAllowance: false, otherStaffEmployerNic: 0, associatedCompanies: 0, mode: "distribute" });
      const best = res.scenarios.find((s) => s.key === res.bestKey);
      if (!best) return null;
      const calc = render("salary and dividends", [`Company profit before director's pay ${gbp(profit.value)}`, `${directors} director${directors > 1 ? "s" : ""}, equal shares`], res, false);
      const each = directors > 1 ? " each" : "";
      return {
        id: "salary_dividend", title: "Salary or dividends: the lowest-tax mix",
        headline: `On ${gbp(profit.value)} of profit the lowest total tax comes from a salary of ${gbp(best.salary)}${each} with the rest paid as dividends (${gbp(best.dividend)}${each}). Total tax and National Insurance is ${gbp(best.totalTax)} and ${gbp(best.netCash)}${each} reaches the director${directors > 1 ? "s" : ""}.`,
        calculation: calc, statedFacts: [`Profit before directors' pay ${gbp(profit.value)}`, `${directors} director${directors > 1 ? "s" : ""}`],
        assumptions: ["No other income for the director(s)", "No Employment Allowance claimed", "A standalone company, all post-tax profit paid out as dividends"],
        topicTerms: ["salary", "dividend", "national insurance", "secondary threshold"], guidanceQuery: "director salary dividend secondary threshold primary threshold employer national insurance dividend tax", taxYear: ty,
      };
    } catch {
      return null;
    }
  },
};

/* ------------------------------------------------------------------------------------------------ CGT */

const cgtBook: Playbook = {
  id: "cgt",
  title: "Capital gains tax on a disposal",
  score(q) {
    if (!q.facts.amounts.length) return 0;
    return has(q, /capital gains?|\bcgt\b|chargeable gain|\bbadr\b|business asset disposal|sold (my|his|her|the|a|our)|sale of (a |the |my )?(shares?|property|house|flat|business|rental)|gain of|\bgain\b/) ? 0.8 : 0;
  },
  build(q) {
    const used = new Set<Amount>();
    let gain = pickAmount(q, /gains?/i, used)?.value ?? null;
    const assumptions = ["Gain is after costs and any losses", "UK resident individual, England, Wales and Northern Ireland rates"];
    const sold = amountNear(q.raw, q.facts, /sold|sale|proceeds/i);
    const bought = amountNear(q.raw, q.facts, /bought|paid|cost|purchase\w*|acquired/i);
    if (gain === null && sold && bought && sold !== bought) gain = Math.max(0, sold.value - bought.value);
    if (gain === null) return null;
    const incomeAmt = amountNear(q.raw, q.facts, /salary|income|earn\w*|wages?|taxable/i, used);
    const ty = tyNow(q);
    let taxableIncome = 0;
    if (incomeAmt) {
      try {
        taxableIncome = Math.max(0, incomeAmt.value - rateReader(ty).gbp("it.personal-allowance"));
      } catch {
        return null;
      }
    } else assumptions.push("No other taxable income (so the basic rate band is fully available)");
    const badr = has(q, /\bbadr\b|business asset disposal|entrepreneurs/);
    const calc = runCalculator({ ...BASE, calculator: "cgt", tax_year: ty, gains: gain, badr_gains: badr ? gain : 0, other_taxable_income: taxableIncome });
    if (!calc) return null;
    return {
      id: "cgt", title: "Capital gains tax on a disposal",
      headline: `Capital gains tax on a ${gbp(gain)} gain for ${ty} is ${gbp(calc.tax)}${gain ? ` (${pct((calc.tax / gain) * 100)} of the gain)` : ""}, after the annual exempt amount.`,
      calculation: calc, statedFacts: [`Gain ${gbp(gain)}`, ...(incomeAmt ? [`Other income ${gbp(incomeAmt.value)}`] : []), ...(badr ? ["Business Asset Disposal Relief claimed"] : [])],
      assumptions, topicTerms: badr ? ["business asset disposal", "badr"] : ["capital gains", "annual exempt", "chargeable gain"], guidanceQuery: badr ? "business asset disposal relief rate lifetime limit qualifying conditions" : "capital gains tax annual exempt amount rates basic rate higher rate", taxYear: ty,
    };
  },
};

/* ------------------------------------------------------------------------------------------------ mileage */

const mileageBook: Playbook = {
  id: "mileage",
  title: "Approved mileage claim",
  score: (q) => (q.facts.miles && has(q, /mileage|miles|\bamap\b|\bmap\b|claim/) ? 0.85 : 0),
  build(q) {
    const miles = q.facts.miles!;
    const vehicle = has(q, /motorbike|motorcycle|motor cycle/) ? "motorcycle" : has(q, /\bcycle\b|bicycle|\bbike\b/) ? "cycle" : "car";
    const ty = tyNow(q);
    try {
      const res = mileage({ taxYear: ty, vehicle, businessMiles: miles, paid: { mode: "total", value: 0 } });
      const calc = render("approved mileage", [`${miles.toLocaleString("en-GB")} business miles in a ${vehicle === "car" ? "car or van" : vehicle}`], { ...res, tax: res.approved }, false);
      return { id: "mileage", title: "Approved mileage claim", headline: `${miles.toLocaleString("en-GB")} business miles in a ${vehicle === "car" ? "car or van" : vehicle} gives an approved amount of ${gbp(res.approved)} for ${ty} that can be paid tax- and NIC-free.`, calculation: calc, statedFacts: [`${miles.toLocaleString("en-GB")} business miles`, `Vehicle: ${vehicle}`], assumptions: vehicle === "car" && !q.facts.miles ? [] : ["Own vehicle, nothing paid yet", "All miles are business miles in one tax year"], topicTerms: ["mileage allowance", "approved amount", "approved mileage", "amap"], guidanceQuery: "approved mileage allowance payments 45p 25p per mile first 10,000 miles", taxYear: ty };
    } catch {
      return null;
    }
  },
};

/* ------------------------------------------------------------------------------------------------ SDLT */

const sdltBook: Playbook = {
  id: "sdlt",
  title: "Stamp Duty Land Tax on a purchase",
  score: (q) => (q.facts.amounts.length && has(q, /stamp duty|\bsdlt\b|land tax/) ? 0.9 : 0),
  build(q) {
    const price = pickAmount(q, /price|buy\w*|bought|purchase\w*|house|flat|property|£|worth/i, new Set()) ?? q.facts.amounts[0];
    if (!price) return null;
    const commercial = has(q, /commercial|non.?residential|office|shop|warehouse|factory|land only/);
    const company = has(q, /\bcompany\b|\bltd\b|limited company|\bspv\b/);
    const ftb = has(q, /first.?time buyer/);
    const additional = has(q, /second (home|property|house)|additional (dwelling|property|home)|buy.to.let|\bbtl\b|investment property|rental property|already own/);
    const nonRes = has(q, /non.?resident|overseas (buyer|purchaser)|live abroad/);
    const ty = tyNow(q);
    try {
      const res = stampDutyLandTax({ taxYear: ty, propertyType: commercial ? "non-residential" : "residential", price: price.value, purchaser: company ? "company" : "individual", firstTimeBuyer: ftb, additionalDwelling: additional, nonResident: nonRes });
      const calc = render("Stamp Duty Land Tax", [`Purchase price ${gbp(price.value)}`, commercial ? "Non-residential property" : "Residential property", company ? "Bought by a company" : "Bought by an individual", ...(ftb ? ["First-time buyer"] : []), ...(additional ? ["Additional dwelling (higher rates)"] : []), ...(nonRes ? ["Non-UK resident purchaser"] : [])], res, false);
      return { id: "sdlt", title: "Stamp Duty Land Tax on a purchase", headline: `Stamp Duty Land Tax on ${gbp(price.value)} is ${gbp(res.tax)}${res.effectiveRate !== null ? ` — an effective rate of ${pct(res.effectiveRate * 100)}` : ""}.`, calculation: calc, statedFacts: [`Price ${gbp(price.value)}`], assumptions: [...(commercial || company || ftb || additional || nonRes ? [] : ["A UK-resident individual buying their only or main home, not a first-time buyer"]), "England and Northern Ireland (Scotland and Wales have different taxes)"], topicTerms: ["stamp duty", "sdlt", "land tax"], guidanceQuery: "stamp duty land tax residential rates bands higher rates additional dwellings first-time buyers relief", taxYear: ty };
    } catch {
      return null;
    }
  },
};

/* ------------------------------------------------------------------------------------------------ figures from the verified dataset */

/** Questions that want an explanation, a date or a process, not a figure: never answered from the rates table alone. */
const NOT_A_FIGURE = /\b(how (do|does|can|should|would)|who can|who is|deadline|penalt\w*|process|why|difference|can (i|a|we)|do (i|we) need|when (is|are|do|does|can)|explain|scheme work|works?)\b/;

/** Everyday names for a group of figures, so "the corporation tax rate" shows every rate and limit that matters. */
const TOPICS: [RegExp, string[]][] = [
  [/\bcorporation tax rates?\b|\brates? of corporation tax\b|\bct rates?\b|\bcompany tax rates?\b/, ["ct.main-rate", "ct.small-profits-rate", "ct.lower-limit", "ct.upper-limit"]],
  [/\bcapital gains tax rates?\b|\brates? of (capital gains tax|cgt)\b|\bcgt rates?\b/, ["cgt.basic-rate", "cgt.higher-rate", "cgt.badr-rate", "cgt.annual-exempt-amount"]],
  [/\bincome tax (rates?|bands?)\b|\btax bands?\b/, ["it.personal-allowance", "it.basic-rate", "it.higher-rate", "it.additional-rate"]],
  [/\bdividend (tax )?rates?\b/, ["it.dividend-ordinary-rate", "it.dividend-upper-rate"]],
];

function figureHits(raw: string, lower: string, data: NonNullable<ReturnType<typeof ratesFor>>) {
  for (const [re, ids] of TOPICS) {
    if (!re.test(lower)) continue;
    const all = data.sections.flatMap((sec) => sec.items.map((item) => ({ item, section: sec.title })));
    const hits = ids.map((id) => all.find((x) => x.item.id === id)).filter((x): x is NonNullable<typeof x> => !!x);
    if (hits.length) return hits;
  }
  return matchRates(raw, data, 3);
}

const ratesLookup: Playbook = {
  id: "rates",
  title: "A rate, threshold or allowance",
  score(q) {
    // A question with the user's own figures wants those worked through, not a rate from the table.
    if (q.facts.amounts.length || !asksForFigure(q.raw) || NOT_A_FIGURE.test(q.lower)) return 0;
    const years = [q.facts.taxYear, currentTaxYear(q.now)].filter((y): y is string => !!y);
    for (const y of years) {
      const data = ratesFor(y);
      if (data && figureHits(q.raw, q.lower, data).length) return 0.6;
    }
    return 0;
  },
  build(q) {
    const ty = tyNow(q);
    const data = ratesFor(ty) ?? ratesFor(currentTaxYear(q.now));
    if (!data) return null;
    const hits = figureHits(q.raw, q.lower, data);
    if (!hits.length) return null;
    const lead = hits[0];
    // The same figure in every year we hold, matched by id, so a "current and previous" question sees both.
    const rows: [string, string][] = [];
    for (const y of TAX_YEARS) {
      const it = y.sections.flatMap((s) => s.items).find((i) => i.id === lead.item.id);
      if (it) rows.push([y.taxYear, it.value + (it.note ? ` — ${it.note}` : "")]);
    }
    const others = hits.slice(1).map((h) => `${h.item.label} ${h.item.value}`);
    const note = (n?: string) => (n ? n.replace(/\.+$/, "") : "");
    const rateDocs = hits.map((h, i) => ({ id: `V${i + 1}`, kind: "official" as const, url: h.item.source.url, title: `${h.item.label} (${data.taxYear})`, publisher: `Capto verified rates · ${data.taxYear} · checked against ${h.item.source.title} on ${data.checkedOn}`, text: `${h.section} — ${h.item.label} for ${data.taxYear}: ${h.item.value}${h.item.note ? `. ${h.item.note}` : ""}` }));
    return {
      id: "rates", title: "A rate, threshold or allowance",
      headline: `${lead.item.label} for ${data.taxYear}: ${lead.item.value}.${lead.item.note ? ` ${note(lead.item.note)}.` : ""}${others.length ? ` Also relevant: ${others.join("; ")}.` : ""}`,
      rateDocs, calculation: null, statedFacts: [], assumptions: data.taxYear !== q.facts.taxYear && !q.facts.taxYear ? [`The current tax year (${data.taxYear}), as none was given`] : [],
      topicTerms: [lead.item.label.split(/\s+[—–(]/)[0].toLowerCase()], guidanceQuery: q.raw, taxYear: data.taxYear,
      table: rows.length > 1 ? { title: `${lead.item.label} by tax year`, rows } : undefined,
    };
  },
};

export const PLAYBOOKS: Playbook[] = [s455, corporationTaxBook, salaryDividendBook, incomeTaxBook, cgtBook, mileageBook, sdltBook, ratesLookup];

/** The best playbook that recognises the question and can build an answer from its figures, or null. */
export function pickPlaybook(q: Q): Built | null {
  const ranked = PLAYBOOKS.map((p) => ({ p, s: p.score(q) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);
  for (const { p } of ranked) {
    const built = p.build(q);
    if (built) return built;
  }
  return null;
}

