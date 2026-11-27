/*
 * The practical task bank. DRAFT: every model answer must be read and approved by a qualified accountant before the
 * tasks are used to make a hiring decision. Expected figures are computed from the trial balance data below (not typed
 * in by hand), and practicalTasks.test.ts checks every trial balance balances and every set of accounts ties up.
 */
import type { AcceptedLine, FigureItem, JournalItem, PracticalTask } from "./practical";

const dr = (amount: number, ...accounts: string[]): AcceptedLine => ({ accounts, side: "dr", amount });
const cr = (amount: number, ...accounts: string[]): AcceptedLine => ({ accounts, side: "cr", amount });
const n = (v: number | null | undefined) => v ?? 0;
const gbp = (v: number) => v.toLocaleString("en-GB");

type TbLine = [account: string, debit: number, credit: number];
const tbTable = (lines: TbLine[]) =>
  `| Account | Debit £ | Credit £ |\n|---|---:|---:|\n${lines.map(([a, d, c]) => `| ${a} | ${d ? gbp(d) : ""} | ${c ? gbp(c) : ""} |`).join("\n")}\n| **Total** | **${gbp(lines.reduce((s, l) => s + l[1], 0))}** | **${gbp(lines.reduce((s, l) => s + l[2], 0))}** |`;

/* ───────────── Journals: limited company ───────────── */

const CHART_CO = [
  "Bank", "Trade receivables", "Trade payables", "VAT control", "Director's loan account", "Inventory (balance sheet)", "Closing inventory (cost of sales)",
  "Purchases", "Cost of sales", "Sales", "Wages", "Light and heat", "Insurance", "Stationery", "Irrecoverable debts expense", "Depreciation expense",
  "Accumulated depreciation - equipment", "Equipment at cost", "Accruals", "Prepayments", "Share capital", "Suspense",
];

const journalsCompany: PracticalTask = {
  id: "journals-kestrel",
  kind: "journals",
  title: "Year-end journals for Kestrel Print Ltd",
  narrative: `**Kestrel Print Ltd** is a VAT-registered limited company with a year end of **31 December 2026**. It accounts for VAT on the standard basis. Prepare the journals below for the year end. For each, choose the accounts from the lists and enter the amounts. Use whole pounds.`,
  accounts: CHART_CO,
  journals: [
    {
      id: "j1",
      title: "Depreciation",
      instruction: "Equipment cost **£18,000**. It is depreciated at **20% a year straight line**. Record the charge for the year.",
      marks: 4,
      solutions: [[dr(3600, "Depreciation expense"), cr(3600, "Accumulated depreciation - equipment")]],
      explanation: "£18,000 × 20% = £3,600. Debit the expense, credit accumulated depreciation (not the asset cost).",
    },
    {
      id: "j2",
      title: "Accrued electricity",
      instruction: "An electricity bill of **£480** for November and December has not been received or recorded. Record it.",
      marks: 4,
      solutions: [[dr(480, "Light and heat"), cr(480, "Accruals")]],
      explanation: "The cost belongs to this year. Debit the expense, credit accruals.",
    },
    {
      id: "j3",
      title: "Prepaid insurance",
      instruction: "An annual insurance premium of **£2,400** was paid on **1 November 2026** for 12 months and charged in full to insurance. Record the year-end adjustment.",
      marks: 5,
      solutions: [[dr(2000, "Prepayments"), cr(2000, "Insurance")]],
      explanation: "10 months (January to October 2027) are prepaid: £2,400 × 10/12 = £2,000. Debit prepayments, credit insurance.",
    },
    {
      id: "j4",
      title: "Irrecoverable debt with VAT relief",
      instruction: "A customer debt of **£1,200 including £200 VAT** is irrecoverable. It is more than six months overdue, the output VAT was paid, and the conditions for VAT bad debt relief are met. Record the write-off.",
      marks: 5,
      solutions: [[dr(1000, "Irrecoverable debts expense"), dr(200, "VAT control"), cr(1200, "Trade receivables")]],
      explanation: "Only the net £1,000 is an expense. The £200 VAT is recovered through VAT bad debt relief (debit VAT control). The gross debt leaves receivables.",
    },
    {
      id: "j5",
      title: "Expense paid personally by the director",
      instruction: "A director paid **£360 including £60 VAT** for stationery personally. The receipt is in the company's name. Record it.",
      marks: 5,
      solutions: [[dr(300, "Stationery"), dr(60, "VAT control"), cr(360, "Director's loan account")]],
      explanation: "The company owes the director £360. The net £300 is stationery and the £60 VAT is input tax.",
    },
    {
      id: "j6",
      title: "Closing inventory",
      instruction: "Closing inventory at 31 December is **£9,400**. The opening inventory has already been included in cost of sales. Record the closing inventory.",
      marks: 5,
      solutions: [
        [dr(9400, "Inventory (balance sheet)"), cr(9400, "Closing inventory (cost of sales)")],
        [dr(9400, "Inventory (balance sheet)"), cr(9400, "Cost of sales")],
        [dr(9400, "Inventory (balance sheet)"), cr(9400, "Purchases")],
      ],
      explanation: "Closing inventory is a current asset, with the credit reducing cost of sales for the year.",
    },
  ],
  figures: [],
};

/* ───────────── Journals: sole trader ───────────── */

const CHART_ST = [
  "Bank", "Trade receivables", "Trade payables", "Capital", "Drawings", "Purchases", "Sales", "Wages", "Motor expenses", "Loan interest", "Depreciation expense",
  "Accumulated depreciation - vehicles", "Accumulated depreciation - equipment", "Vehicles at cost", "Equipment at cost", "Accruals", "Prepayments", "Bank loan",
  "Loss on disposal of asset", "Profit on disposal of asset", "Suspense",
];

const journalsSoleTrader: PracticalTask = {
  id: "journals-oakley",
  kind: "journals",
  title: "Year-end journals for a sole trader, Oakley Joinery",
  narrative: `**Oakley Joinery** is a sole trader business, not VAT registered, with a year end of **31 March 2027**. Prepare the journals below. For each, choose the accounts from the lists and enter the amounts. Use whole pounds.`,
  accounts: CHART_ST,
  journals: [
    {
      id: "j1",
      title: "Goods taken for own use",
      instruction: "The owner took goods from stock for personal use. The goods cost **£250**.",
      marks: 4,
      solutions: [[dr(250, "Drawings"), cr(250, "Purchases")]],
      explanation: "Goods taken are drawings at cost, and the credit reduces purchases.",
    },
    {
      id: "j2",
      title: "Capital introduced",
      instruction: "The owner paid **£5,000** of personal money into the business bank account.",
      marks: 4,
      solutions: [[dr(5000, "Bank"), cr(5000, "Capital")]],
      explanation: "Money introduced by a sole trader is capital, not income.",
    },
    {
      id: "j3",
      title: "Private use of the van",
      instruction: "Motor expenses are **£4,500**. The owner uses the van privately **20%** of the time. Record the private use.",
      marks: 5,
      solutions: [[dr(900, "Drawings"), cr(900, "Motor expenses")]],
      explanation: "£4,500 × 20% = £900 is a personal cost: debit drawings, credit motor expenses.",
    },
    {
      id: "j4",
      title: "Accrued wages",
      instruction: "Wages of **£1,150** for the last week of March were paid in April and have not been recorded.",
      marks: 4,
      solutions: [[dr(1150, "Wages"), cr(1150, "Accruals")]],
      explanation: "The cost belongs to this year. Debit wages, credit accruals.",
    },
    {
      id: "j5",
      title: "Depreciation (reducing balance)",
      instruction: "Equipment has a net book value of **£6,800** before the year's charge. Depreciate it at **15% reducing balance**.",
      marks: 4,
      solutions: [[dr(1020, "Depreciation expense"), cr(1020, "Accumulated depreciation - equipment")]],
      explanation: "£6,800 × 15% = £1,020. Credit accumulated depreciation, not the asset cost.",
    },
    {
      id: "j6",
      title: "Loan interest owing",
      instruction: "A **£20,000** bank loan carries interest at **6% a year**. Three months' interest has not been paid or recorded.",
      marks: 4,
      solutions: [[dr(300, "Loan interest"), cr(300, "Accruals")]],
      explanation: "£20,000 × 6% × 3/12 = £300 owed at the year end.",
    },
    {
      id: "j7",
      title: "Disposal of a van",
      instruction: "A van with cost **£12,000** and accumulated depreciation **£9,000** was sold for **£2,500**, received in the bank. Record the disposal.",
      marks: 6,
      solutions: [[dr(2500, "Bank"), dr(9000, "Accumulated depreciation - vehicles"), dr(500, "Loss on disposal of asset"), cr(12000, "Vehicles at cost")]],
      explanation: "NBV £3,000 less proceeds £2,500 is a £500 loss. Remove the cost and the accumulated depreciation, record the proceeds and the loss.",
    },
  ],
  figures: [],
};

/* ───────────── Trial balance: limited company (semi-experienced) ───────────── */

const TB1: TbLine[] = [
  ["Sales", 0, 412000],
  ["Purchases", 231500, 0],
  ["Opening inventory", 18200, 0],
  ["Wages", 74300, 0],
  ["Rent", 24000, 0],
  ["Light and heat", 6100, 0],
  ["Insurance", 3600, 0],
  ["Motor expenses", 9800, 0],
  ["Office costs", 7450, 0],
  ["Equipment at cost", 60000, 0],
  ["Accumulated depreciation - equipment", 0, 18000],
  ["Trade receivables", 41300, 0],
  ["Bank", 12650, 0],
  ["Trade payables", 0, 29400],
  ["VAT control", 0, 6800],
  ["PAYE and NIC control", 0, 2900],
  ["Bank loan (repayable in 2029)", 0, 25000],
  ["Share capital", 0, 10000],
  ["Retained earnings brought forward", 0, 8000],
  ["Dividends paid", 23200, 0],
];

const tb1 = (() => {
  const sales = 412000;
  const closingInv = 21400;
  const cos = 18200 + 231500 - closingInv;
  const gp = sales - cos;
  const dep = Math.round(60000 * 0.2);
  const lh = 6100 + 1150;
  const ins = 3600 - 900;
  const irrec = 2400;
  const expenses = 74300 + 24000 + lh + ins + 9800 + 7450 + irrec + dep;
  const np = gp - expenses;
  const nbv = 60000 - (18000 + dep);
  const receivables = 41300 - irrec;
  const ca = closingInv + receivables + 900 + 12650;
  const cl = 29400 + 6800 + 2900 + 1150;
  const nca = ca - cl;
  const na = nbv + nca - 25000;
  const re = 8000 + np - 23200;
  return { sales, cos, gp, dep, expenses, np, nbv, ca, cl, nca, na, re };
})();

const tbSemi: PracticalTask = {
  id: "tb-harbour",
  kind: "tb",
  title: "Adjust the trial balance for Harbour Fabrics Ltd",
  narrative: `**Harbour Fabrics Ltd** is a small VAT-registered limited company. Its trial balance at **31 March 2027** is below. Ignore corporation tax.

${tbTable(TB1)}

**Year-end notes**
1. Closing inventory is **£21,400**.
2. Equipment is depreciated at **20% a year straight line on cost**.
3. An electricity bill of **£1,150** for the last quarter has not been recorded.
4. **£900** of the insurance charge is paid in advance.
5. A customer debt of **£2,400** (no VAT) is irrecoverable and is to be written off.
6. The bank loan is repayable in 2029.

Journal the three adjustments marked below, then enter the figures from the finished accounts.`,
  accounts: [
    "Depreciation expense", "Accumulated depreciation - equipment", "Light and heat", "Accruals", "Prepayments", "Insurance", "Irrecoverable debts expense", "Trade receivables",
    "Inventory (balance sheet)", "Closing inventory (cost of sales)", "Cost of sales", "Bank", "VAT control", "Suspense",
  ],
  journals: [
    { id: "j1", title: "Depreciation (note 2)", instruction: "Record the depreciation charge.", marks: 3, solutions: [[dr(tb1.dep, "Depreciation expense"), cr(tb1.dep, "Accumulated depreciation - equipment")]], explanation: "£60,000 × 20% = £12,000." },
    { id: "j2", title: "Electricity accrual (note 3)", instruction: "Record the unrecorded bill.", marks: 3, solutions: [[dr(1150, "Light and heat"), cr(1150, "Accruals")]], explanation: "Debit the expense, credit accruals." },
    { id: "j3", title: "Irrecoverable debt (note 5)", instruction: "Record the write-off.", marks: 3, solutions: [[dr(2400, "Irrecoverable debts expense"), cr(2400, "Trade receivables")]], explanation: "No VAT is involved, so the whole £2,400 is an expense." },
  ],
  figures: ((): FigureItem[] => {
    const f = (id: string, label: string, marks: number, expected: number, explanation: string, followThrough?: FigureItem["followThrough"]): FigureItem => ({ id, label, marks, expected, explanation, followThrough });
    return [
      f("dep", "Depreciation charge for the year (£)", 2, tb1.dep, "£60,000 × 20%."),
      f("cos", "Cost of sales (£)", 3, tb1.cos, "Opening inventory + purchases − closing inventory = £18,200 + £231,500 − £21,400."),
      f("gp", "Gross profit (£)", 2, tb1.gp, "Sales − cost of sales.", (g) => tb1.sales - n(g.cos)),
      f("exp", "Total expenses (£)", 4, tb1.expenses, "Wages, rent, light and heat £7,250, insurance £2,700, motor, office, irrecoverable debt £2,400 and depreciation £12,000."),
      f("np", "Net profit for the year (£)", 3, tb1.np, "Gross profit − total expenses.", (g) => n(g.gp) - n(g.exp)),
      f("nbv", "Equipment net book value (£)", 2, tb1.nbv, "Cost £60,000 less accumulated depreciation £30,000."),
      f("ca", "Total current assets (£)", 3, tb1.ca, "Inventory £21,400 + receivables £38,900 + prepayments £900 + bank £12,650."),
      f("cl", "Creditors due within one year (£)", 3, tb1.cl, "Payables, VAT, PAYE and the £1,150 accrual. The loan is due after more than a year."),
      f("na", "Net assets (£)", 3, tb1.na, "Fixed assets + net current assets − the long-term loan.", (g) => n(g.nbv) + (n(g.ca) - n(g.cl)) - 25000),
      f("re", "Retained earnings carried forward (£)", 3, tb1.re, "Brought forward £8,000 + net profit − dividends £23,200.", (g) => 8000 + n(g.np) - 23200),
    ];
  })(),
};

/* ───────────── Trial balance: complex (experienced) ───────────── */

const SALES2 = 1240000;
const DIVIDENDS2 = 120000;
const TB2_BEFORE_RE: TbLine[] = [
  ["Sales", 0, SALES2],
  ["Bad debts recovered", 0, 1500],
  ["Bank interest received", 0, 50],
  ["Purchases", 612000, 0],
  ["Opening inventory", 54000, 0],
  ["Wages and salaries", 268000, 0],
  ["Directors' remuneration", 60000, 0],
  ["Rent and rates", 48000, 0],
  ["Light and heat", 14200, 0],
  ["Insurance", 9600, 0],
  ["Repairs", 11300, 0],
  ["Professional fees", 8400, 0],
  ["Plant and machinery at cost", 320000, 0],
  ["Plant and machinery accumulated depreciation", 0, 128000],
  ["Suspense (sale proceeds of an old machine)", 0, 7500],
  ["Trade receivables", 188000, 0],
  ["Allowance for doubtful debts", 0, 6000],
  ["Bank", 24300, 0],
  ["Trade payables", 0, 96500],
  ["VAT control", 0, 22400],
  ["PAYE and NIC control", 0, 17800],
  ["Bank loan", 0, 150000],
  ["Deferred tax provision", 0, 8000],
  ["Share capital", 0, 50000],
  ["Dividends paid", DIVIDENDS2, 0],
];
/** The balancing credit: retained earnings brought forward is whatever makes the trial balance agree. */
const RE_BF2 = TB2_BEFORE_RE.reduce((s, l) => s + l[1], 0) - TB2_BEFORE_RE.reduce((s, l) => s + l[2], 0);
const TB2: TbLine[] = [...TB2_BEFORE_RE, ["Retained earnings brought forward", 0, RE_BF2]];

const tb2 = (() => {
  const closingInv = 61800;
  const cos = 54000 + 612000 - closingInv;
  const gp = SALES2 - cos;
  const costAfter = 320000 - 40000;
  const accAfter = 128000 - 30000 + 0;
  const lossOnDisposal = 40000 - 30000 - 7500;
  const depBase = costAfter - accAfter;
  const dep = Math.round(depBase * 0.2);
  const lh = 14200 + 2600;
  const ins = 9600 - 2400;
  const rent = 48000 - 4000;
  const prof = 8400 + 6000;
  const irrec = 3000;
  const recAfterWriteOff = 188000 - irrec;
  const allowance = Math.round(recAfterWriteOff * 0.05);
  const allowanceCharge = allowance - 6000;
  const expenses = 268000 + 60000 + rent + lh + ins + 11300 + prof + dep + lossOnDisposal + irrec + allowanceCharge;
  const pbt = gp + 1500 + 50 - expenses;
  const ct = Math.round(pbt * 0.25);
  const dtClosing = Math.round(41000 * 0.25);
  const dtCharge = dtClosing - 8000;
  const taxCharge = ct + dtCharge;
  const pat = pbt - taxCharge;
  const nbv = depBase - dep;
  const ca = closingInv + (recAfterWriteOff - allowance) + (2400 + 4000) + 24300;
  const accruals = 2600 + 6000;
  const cl = 96500 + 22400 + 17800 + accruals + ct + 30000;
  const nca = ca - cl;
  const na = nbv + nca - 120000 - dtClosing;
  const re = RE_BF2 + pat - DIVIDENDS2;
  return { closingInv, cos, gp, lossOnDisposal, dep, depBase, allowanceCharge, allowance, expenses, pbt, ct, dtClosing, dtCharge, taxCharge, pat, nbv, ca, cl, nca, na, re, accruals };
})();

const tbComplex: PracticalTask = {
  id: "tbc-marlowe",
  kind: "tb-complex",
  title: "Complex year end for Marlowe Engineering Ltd",
  narrative: `**Marlowe Engineering Ltd** is a VAT-registered limited company with a year end of **31 March 2027**. Its trial balance is below. Assume corporation tax at **25%** of profit before tax.

${tbTable(TB2)}

**Year-end notes**
1. Closing inventory is **£61,800**.
2. The suspense account holds **£7,500** received for an old machine that has been sold. The machine cost **£40,000** and had accumulated depreciation of **£30,000**. The cost and accumulated depreciation are still in the plant and machinery balances.
3. Depreciate plant and machinery at **20% reducing balance** on the net book value **after** dealing with the disposal. No depreciation is charged on the disposed machine.
4. Accrue light and heat of **£2,600** and audit fees of **£6,000**.
5. Prepayments: insurance **£2,400** and rent **£4,000** (both included in the TB charges).
6. Write off an irrecoverable debt of **£3,000** (no VAT). Then set the allowance for doubtful debts at **5% of the remaining trade receivables**.
7. The bad debts recovered of **£1,500** relate to a debt written off in a previous year and are correctly credited to income.
8. The deferred tax liability at the year end should be **£10,250**. The opening provision in the trial balance is shown.
9. **£30,000** of the bank loan is repayable within one year.

Journal the four adjustments marked below, then enter the figures from the finished accounts.`,
  accounts: [
    "Plant and machinery at cost", "Plant and machinery accumulated depreciation", "Suspense (sale proceeds of an old machine)", "Loss on disposal of asset", "Profit on disposal of asset", "Bank",
    "Depreciation expense", "Corporation tax charge", "Corporation tax payable", "Deferred tax charge", "Deferred tax provision", "Irrecoverable debts expense", "Trade receivables",
    "Allowance for doubtful debts", "Accruals", "Prepayments", "Light and heat", "Professional fees", "Insurance", "Rent and rates",
  ],
  journals: [
    {
      id: "j1",
      title: "Disposal of the old machine (note 2)",
      instruction: "Clear the suspense account and record the disposal.",
      marks: 6,
      solutions: [[dr(7500, "Suspense (sale proceeds of an old machine)"), dr(30000, "Plant and machinery accumulated depreciation"), dr(tb2.lossOnDisposal, "Loss on disposal of asset"), cr(40000, "Plant and machinery at cost")]],
      explanation: "NBV £10,000 less proceeds £7,500 = £2,500 loss. Remove the cost and accumulated depreciation, and use the proceeds held in suspense.",
    },
    { id: "j2", title: "Depreciation (note 3)", instruction: "Record the year's depreciation.", marks: 3, solutions: [[dr(tb2.dep, "Depreciation expense"), cr(tb2.dep, "Plant and machinery accumulated depreciation")]], explanation: `NBV after the disposal is £${gbp(tb2.depBase)}; 20% = £${gbp(tb2.dep)}.` },
    { id: "j3", title: "Corporation tax charge", instruction: "Record the corporation tax for the year.", marks: 3, solutions: [[dr(tb2.ct, "Corporation tax charge"), cr(tb2.ct, "Corporation tax payable")]], explanation: `25% of profit before tax of £${gbp(tb2.pbt)} = £${gbp(tb2.ct)}.` },
    { id: "j4", title: "Deferred tax (note 8)", instruction: "Adjust the deferred tax provision to the required balance.", marks: 3, solutions: [[dr(tb2.dtCharge, "Deferred tax charge"), cr(tb2.dtCharge, "Deferred tax provision")]], explanation: `Closing £10,250 less opening £8,000 = £${gbp(tb2.dtCharge)} further charge.` },
  ],
  figures: ((): FigureItem[] => {
    const f = (id: string, label: string, marks: number, expected: number, explanation: string, followThrough?: FigureItem["followThrough"]): FigureItem => ({ id, label, marks, expected, explanation, followThrough });
    return [
      f("cos", "Cost of sales (£)", 2, tb2.cos, "£54,000 + £612,000 − £61,800."),
      f("gp", "Gross profit (£)", 2, tb2.gp, "Sales less cost of sales.", (g) => SALES2 - n(g.cos)),
      f("loss", "Loss on disposal (£)", 2, tb2.lossOnDisposal, "NBV £10,000 less proceeds £7,500."),
      f("dep", "Depreciation charge (£)", 2, tb2.dep, "20% of the NBV after the disposal."),
      f("allow", "Charge for doubtful debts (£)", 3, tb2.allowanceCharge, "New allowance 5% of £185,000 = £9,250, less the opening £6,000."),
      f("pbt", "Profit before tax (£)", 4, tb2.pbt, "Gross profit plus other income less all expenses.", (g) => n(g.gp) + 1550 - (tb2.expenses - tb2.dep - tb2.lossOnDisposal - tb2.allowanceCharge + n(g.dep) + n(g.loss) + n(g.allow))),
      f("ct", "Corporation tax (£)", 2, tb2.ct, "25% of profit before tax.", (g) => Math.round(n(g.pbt) * 0.25)),
      f("dt", "Deferred tax charge for the year (£)", 2, tb2.dtCharge, "Closing £10,250 less opening £8,000."),
      f("pat", "Profit after tax (£)", 3, tb2.pat, "Profit before tax less corporation tax and the deferred tax charge.", (g) => n(g.pbt) - n(g.ct) - n(g.dt)),
      f("nbv", "Plant and machinery net book value (£)", 2, tb2.nbv, "NBV after disposal less the year's depreciation."),
      f("ca", "Total current assets (£)", 3, tb2.ca, "Inventory + net receivables (after the allowance) + prepayments + bank."),
      f("cl", "Creditors due within one year (£)", 4, tb2.cl, "Payables, VAT, PAYE, accruals, corporation tax and the current part of the loan."),
      f("na", "Net assets (£)", 3, tb2.na, "Fixed assets + net current assets − the long-term loan − the deferred tax provision.", (g) => n(g.nbv) + (n(g.ca) - n(g.cl)) - 120000 - 10250),
      f("re", "Retained earnings carried forward (£)", 3, tb2.re, "Brought forward + profit after tax − dividends £120,000.", (g) => RE_BF2 + n(g.pat) - DIVIDENDS2),
    ];
  })(),
};

export const PRACTICAL_TASKS: PracticalTask[] = [journalsCompany, journalsSoleTrader, tbSemi, tbComplex];
export const taskById = (id: string): PracticalTask | undefined => PRACTICAL_TASKS.find((t) => t.id === id);

/** Figures exposed for tests that check the data ties up. */
export const _checks = { TB1, TB2, tb1, tb2, RE_BF2, SALES2, DIVIDENDS2 };
export type { JournalItem };
