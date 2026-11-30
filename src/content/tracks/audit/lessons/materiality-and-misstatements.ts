import type { Lesson } from "../../../types";

export const lesson: Lesson = {
  slug: "materiality-and-misstatements",
  title: "Materiality, performance materiality and evaluating misstatements",
  level: "practitioner",
  minutes: 35,
  summary:
    "How an auditor sets overall materiality, performance materiality and a clearly trivial threshold, why the choice of benchmark is a judgement, and how misstatements found during the audit are accumulated, classified and weighed against materiality.",
  objectives: [
    "Explain materiality as a judgement about what would influence the economic decisions of users, not a formula",
    "Calculate overall materiality, performance materiality and a clearly trivial threshold from a benchmark and a firm's stated methodology",
    "Distinguish factual, judgemental and projected misstatements, and corrected from uncorrected ones",
    "Aggregate uncorrected misstatements, compare them with materiality, and consider qualitative factors",
    "Know what must be communicated to management and those charged with governance",
  ],
  body: [
    {
      kind: "md",
      md: `Every audit is a balance between cost and assurance. The auditor cannot check everything, and does not need to: the aim is **reasonable assurance** that the financial statements are free from **material** misstatement. Materiality is therefore the yardstick for almost every decision in the audit, from how many invoices to test to whether an unadjusted error leads to a modified opinion.

The two standards behind this lesson are **ISA (UK) 320** (materiality in planning and performing an audit) and **ISA (UK) 450** (evaluation of misstatements identified during the audit). Both are in the June 2016 edition on the FRC site. Read the current text before relying on this lesson for a real file.`,
    },
    {
      kind: "callout",
      tone: "rule",
      title: "The idea behind materiality",
      md: `Misstatements, including omissions, are material if they could reasonably be expected to **influence the economic decisions that users make on the basis of the financial statements**. That is a judgement about the users as a group (for a private company typically shareholders, lenders, HMRC and suppliers), made in the light of the size and nature of the item and the circumstances. It is **not** a mechanical percentage, and the auditor does not need to consider the effect on individual users, who may differ widely in their needs.`,
    },
    {
      kind: "md",
      md: `### Three thresholds, three jobs

| Threshold | What it is for |
|---|---|
| **Overall (financial statements as a whole) materiality** | The level above which uncorrected misstatements, individually or in aggregate, would be material. It drives the audit opinion. |
| **Performance materiality** | An amount **below** overall materiality, used when designing and performing procedures. It exists to reduce to an appropriately low level the probability that uncorrected and *undetected* misstatements together exceed overall materiality. |
| **Clearly trivial threshold** | Misstatements below this are so small that they need not be accumulated. "Trivial" does not mean "just below materiality": it means clearly inconsequential, whatever criteria are applied. |

Why have performance materiality at all? Because the audit only samples and estimates. If the auditor aimed to find errors only up to materiality itself, a handful of undetected errors added to the ones found could push the total over the line. Performance materiality is the safety margin. Where particular classes of transactions, balances or disclosures could influence users at a lower amount (related party transactions and directors' remuneration are classic examples), the auditor also sets a **lower specific materiality** for them.`,
    },
    {
      kind: "table",
      caption: "Choosing a benchmark: the judgement is in picking the one that matters to the users",
      head: ["Benchmark", "Typically suits", "Why it may not"],
      rows: [
        ["Profit before tax (normalised)", "A stable, profit-making trading company where users focus on earnings", "Unusable if profit is near zero, volatile or loss-making; one-off items distort it"],
        ["Revenue", "Break-even or loss-making businesses, start-ups, low-margin distributors", "Ignores cost control; large revenue can dwarf a very small profit"],
        ["Gross profit", "Trading businesses where margin is the key measure", "Misclassification between cost of sales and overheads moves it"],
        ["Total assets / net assets", "Property investment, holding and asset-based companies", "Poor reflection of performance for a trading company"],
        ["Total expenditure", "Charities and other not-for-profit entities, where there is no profit motive", "Less natural for a profit-seeking company"],
      ],
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Percentages are firm methodology, not a rule in the standard",
      md: `You will see audit manuals say "5% of profit before tax" or "1% of revenue". **Those figures come from each firm's own methodology**, set by its technical department, and they vary between firms and between types of client. ISA (UK) 320 does not prescribe a percentage. In this lesson every percentage is stated as "the firm's methodology applies..." for exactly that reason. In a real audit, use whatever percentage and range your own firm's methodology specifies, and document why the point chosen within the range is right for *this* client (risk, public interest, ownership structure, whether covenants are close).`,
    },
    {
      kind: "md",
      md: `### Setting and revisiting materiality

Materiality is set at the **planning** stage using the information then available, typically the draft or forecast results. It is not set once and forgotten. The auditor **revises** it if circumstances change during the audit or new information emerges, for example if the final profit comes out well below the forecast, or if the auditor becomes aware of information that would have led to a different figure originally. If revised materiality is lower, the auditor must consider whether performance materiality and the planned procedures are still appropriate.

**Document** the benchmark, the percentage, the resulting overall figure, performance materiality, and the clearly trivial threshold, together with any revision and the reasons. Under ISA (UK) 230 a reviewer should be able to see why the numbers were chosen.`,
    },
    {
      kind: "md",
      md: `### Evaluating misstatements (ISA (UK) 450)

During the audit the auditor accumulates misstatements other than those that are clearly trivial. Three types are worth telling apart:

- **Factual misstatements**: no doubt about them. A cut-off error found on a specific invoice, an unrecorded accrual evidenced by a bill.
- **Judgemental misstatements**: arise from management's judgements about accounting estimates, or the selection or application of accounting policies, which the auditor considers unreasonable. Example: depreciation lives the auditor thinks are far too long.
- **Projected misstatements**: the auditor's best estimate of misstatement in a **population**, extrapolated from misstatements found in a sample (covered in the next lesson on sampling).

The auditor asks management to **correct** all accumulated misstatements, other than the clearly trivial ones. Management may agree to some and refuse others, which leaves **uncorrected misstatements**. The auditor then compares the **aggregate of the uncorrected misstatements** with overall materiality, and considers each class of transactions, account balance or disclosure too. Before doing so, the auditor reassesses materiality in case it still looks appropriate in the light of the actual results.`,
    },
    {
      kind: "callout",
      tone: "tip",
      title: "Net or gross? Say which you used",
      md: `Misstatements go in both directions: some overstate profit and some understate it. Firms differ on whether they compare the **net** effect or the **gross** (sum of the absolute amounts) with materiality, and a prudent file shows both. A small net figure can hide large offsetting errors that say something worrying about the quality of the ledger. Also look at the effect on **individual balances**: an error might leave profit unchanged but overstate debtors and creditors by the same amount, which matters for a client with a banking covenant or a borrowing-base facility.`,
    },
    {
      kind: "md",
      md: `### Qualitative factors: small can still be material

A misstatement can be material by nature even when it is far below the numerical figure. Consider whether it:

- affects **compliance with loan covenants** or other contractual commitments, or turns a loss into a profit or a net liability into a net asset;
- concerns **related party transactions** or **directors' remuneration**, which users scrutinise closely, or conceals an unlawful act;
- relates to a **segment or disclosure** that users regard as key, or affects management bonuses or other remuneration-linked targets;
- may be an indicator of **fraud** or deliberate bias (for example, errors that all favour the directors).

If the cause of an error suggests more may exist, the auditor should consider extending procedures rather than just recording it.

### Communication

The auditor communicates **on a timely basis** all accumulated misstatements to the appropriate level of management and asks for correction. They also communicate **uncorrected misstatements** (and their effect, individually and in aggregate, on the opinion) to **those charged with governance** and ask for their reasons for not correcting. The auditor then obtains a **written representation** from management and, where applicable, those charged with governance that they believe the effects of uncorrected misstatements are immaterial. For a small private company those charged with governance are often the same directors who prepared the accounts, so the discussion needs to be documented rather than assumed. For public interest entities there are further reporting requirements, which this lesson does not cover.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Common mistakes",
      md: `- **Reverse-engineering materiality** to make the uncorrected total fit under it. Materiality is set at planning, from the benchmark, not after the misstatements are known.
- **Using a profit benchmark on a loss-making company** without normalising, giving a figure of nil or a tiny amount.
- **Treating the clearly trivial threshold as "everything below materiality is fine"**. Items under it are ignored; items over it are accumulated even if they look immaterial on their own, because the aggregate matters.
- **Ignoring projected misstatements** or judgemental ones because "they are only estimates".
- **Failing to revisit** materiality when the draft profit moves materially.
- **Not communicating** uncorrected misstatements to those charged with governance, or accepting "we will adjust it next year" with no record of why.`,
    },
  ],
  scenario: {
    title: "Hartley Fabrication Ltd: from benchmark to conclusion",
    narrative: `Hartley Fabrication Ltd is a privately owned steel fabricator in Sheffield with a 31 March year end. It is audited (the company is part of a larger group, so the small company exemption is not available). Turnover is **£8,400,000**, and the draft **profit before tax is £420,000**. The two directors-shareholders are paid a bonus linked to profit, and a bank facility carries a covenant on interest cover, which was last met comfortably.

**The firm's methodology** (set by the firm, not the standard) is: for a stable profit-making private trading company, overall materiality at **5% of profit before tax**, performance materiality at **75% of overall materiality** and a clearly trivial threshold at **5% of overall materiality**.

At the end of fieldwork the following misstatements have been accumulated:

| Ref | Description | Type | Effect on profit | Status |
|---|---|---|---:|---|
| A | Stock count sheets: quantities overstated on two items | Factual | Overstated by £6,200 | Management refuses to adjust |
| B | Utilities accrual omitted (bill received after year end) | Factual | Overstated by £3,400 | Management has corrected |
| C | Depreciation on machinery: auditor's view of useful life gives a higher charge | Judgemental | Overstated by £5,500 | Management disagrees |
| D | Debtors circularisation sample, projected to the population | Projected | Overstated by £4,800 | Management refuses to adjust |
| E | Insurance prepayment not recognised | Factual | Understated by £2,100 | Management refuses to adjust |
| F | Stationery wrongly coded to repairs: no effect on profit | Factual | £800 classification only | Not accumulated |`,
    walkthrough: [
      {
        kind: "md",
        md: `**Step 1: Benchmark.** Profit is stable and positive, and users (the bank and the shareholders) focus on earnings, so profit before tax is appropriate. Revenue would also be a sensible cross-check. Record why.

**Step 2: Overall materiality.** The firm's methodology gives 5% × £420,000 = **£21,000**.

**Step 3: Performance materiality.** 75% × £21,000 = **£15,750**.

**Step 4: Clearly trivial.** 5% × £21,000 = **£1,050**. Item F (£800) is below it and a classification error with no profit effect, so it is not accumulated.

**Step 5: Accumulate misstatements** other than clearly trivial ones (items A to E). Item B has been corrected by management, so it drops out of the uncorrected total.

**Step 6: Aggregate the uncorrected misstatements.**`,
      },
      {
        kind: "table",
        caption: "Uncorrected misstatements affecting profit",
        head: ["Ref", "Overstates profit", "Understates profit"],
        rows: [
          ["A (factual)", "£6,200", ""],
          ["C (judgemental)", "£5,500", ""],
          ["D (projected)", "£4,800", ""],
          ["E (factual)", "", "£2,100"],
          ["**Total**", "**£16,500**", "**£2,100**"],
          ["**Net overstatement of profit**", "**£14,400**", ""],
          ["**Gross (sum of absolute amounts)**", "**£18,600**", ""],
        ],
      },
      {
        kind: "md",
        md: `**Step 7: Compare with materiality.** Net £14,400 and gross £18,600 are both below overall materiality of £21,000. The net figure is also just below performance materiality of £15,750. On the numbers alone the financial statements are not materially misstated.

**Step 8: Do not stop at the arithmetic.**
- The headroom is thin. The net uncorrected misstatements use up 14,400 / 21,000 of materiality (about two thirds), leaving £6,600. Undetected errors could take the total over.
- **Direction of bias.** Three of the four uncorrected items flatter profit, and the directors' bonus is profit-linked. That pattern is a qualitative factor and a possible sign of management bias.
- **Covenant.** Overstated profit also flatters interest cover. Recompute the covenant with the uncorrected misstatements removed: if it would be breached, the misstatements are qualitatively material whatever their size.
- **Corrected item B** is evidence that the year-end accruals process is weak, which could justify extending cut-off testing.

**Step 9: Communicate.** Report A to E to management, ask for correction, and report the uncorrected items and their effect to the directors in their governance capacity (here the same people), asking for their reasons. Obtain the representation that they consider the effect immaterial, and record the whole discussion on file.

**Conclusion.** Subject to the covenant recomputation, the uncorrected misstatements are below materiality and an unmodified opinion is supportable on this point. Without the covenant check and the bias consideration the file would not be complete.`,
      },
    ],
  },
  exercises: [
    {
      kind: "classify",
      id: "classify-misstatement-types",
      prompt: "Classify each item the audit team has found as a factual, judgemental or projected misstatement.",
      categories: ["Factual", "Judgemental", "Projected"],
      items: [
        { text: "A supplier invoice dated 28 March for goods received on 2 April was included in year-end stock purchases", answer: 0, why: "A specific, evidenced cut-off error with no doubt over it." },
        { text: "The auditor considers the 25-year useful life on plant to be unreasonable and calculates the extra depreciation under a 12-year life", answer: 1, why: "It arises from a disagreement over an accounting estimate." },
        { text: "Three errors found in a sample of 40 sales ledger balances are extrapolated to the unsampled balances", answer: 2, why: "Extrapolating from a sample to the population gives a projected misstatement." },
        { text: "An accrual for audit fees was omitted: the engagement letter evidences the amount", answer: 0, why: "Clearly evidenced, so factual." },
        { text: "Management's bad debt provision is £9,000 lower than the amount the auditor considers reasonable on the evidence of customer payment history", answer: 1, why: "Differences in estimates which the auditor considers unreasonable are judgemental." },
      ],
      explain:
        "Factual misstatements are beyond doubt. Judgemental ones arise from estimates or policy choices the auditor considers unreasonable. Projected ones are the auditor's best estimate of error in a population extrapolated from a sample. All three are accumulated, and all three count toward the comparison with materiality.",
    },
    {
      kind: "numeric",
      id: "calc-overall-materiality",
      prompt:
        "A privately owned distributor has draft profit before tax of £380,000. The firm's methodology (a firm policy, not an ISA requirement) sets overall materiality at 5% of profit before tax for this type of client. What is overall materiality?",
      answer: 19000,
      unit: "£",
      working: "£380,000 × 5% = **£19,000**.",
      explain:
        "The benchmark amount times the percentage the firm's methodology specifies. The percentage itself is not in the standard and varies between firms, so on a real file use your own firm's policy and document why the chosen benchmark and point in the range suit this client.",
    },
    {
      kind: "numeric",
      id: "calc-performance-materiality",
      prompt:
        "Continuing the same audit: the firm's methodology sets performance materiality at 70% of overall materiality. Using the overall materiality you calculated (£19,000), what is performance materiality?",
      answer: 13300,
      unit: "£",
      working: "£19,000 × 70% = **£13,300**.",
      explain:
        "Performance materiality is always set below overall materiality. It leaves a margin for misstatements the audit does not detect, so that undetected plus uncorrected misstatements together are unlikely to exceed overall materiality. The 70% is the firm's own choice in this exercise; the standard does not specify one.",
    },
    {
      kind: "numeric",
      id: "calc-net-uncorrected",
      prompt:
        "Overall materiality is £19,000 and performance materiality is £13,300. Uncorrected misstatements affecting profit: stock overstated £4,200 (overstates profit); accrued costs omitted £7,300 (overstates profit); judgemental depreciation difference £5,100 (overstates profit); revenue cut-off error £1,900 (understates profit). What is the **net overstatement of profit** from the uncorrected misstatements, in pounds?",
      answer: 14700,
      unit: "£",
      working:
        "Overstatements: £4,200 + £7,300 + £5,100 = £16,600.\nUnderstatement: £1,900.\nNet overstatement of profit: £16,600 − £1,900 = **£14,700**.\n\nCompare: £14,700 is above performance materiality (£13,300) but below overall materiality (£19,000). Headroom to overall materiality is £19,000 − £14,700 = £4,300.",
      explain:
        "Misstatements in opposite directions offset in the net figure, but the gross total is £18,500, which is much closer to materiality. The net total exceeds performance materiality, which is a signal that the risk of undetected misstatement bringing the total over £19,000 is no longer low: consider extending testing, and ask management to correct.",
    },
    {
      kind: "multi",
      id: "multi-qualitative-factors",
      prompt:
        "A client's overall materiality is £50,000 and uncorrected misstatements total £12,000. Which of the following would be **qualitative** reasons for treating a misstatement as material even though it is below £50,000? Select all that apply.",
      options: [
        "It would turn a covenant compliance position into a breach",
        "It conceals an unauthorised payment to a director",
        "It is a factual error rather than a judgemental one",
        "It is a misstatement of a related party disclosure that users scrutinise",
        "It is the single largest of the accumulated misstatements",
      ],
      answers: [0, 1, 3],
      explain:
        "Covenant breaches, concealed payments to directors and related party disclosures all change how users would react regardless of size. Whether an error is factual or judgemental says nothing about its materiality, and being the largest item does not make it material when the total is well below the threshold.",
    },
  ],
  quiz: [
    {
      kind: "mcq",
      id: "q-materiality-definition",
      prompt: "Which best describes materiality for the purposes of ISA (UK) 320?",
      options: [
        "A fixed percentage of profit set by the standard",
        "A judgement about what could reasonably be expected to influence users' economic decisions",
        "The amount above which the auditor must report to Companies House",
        "The total of all misstatements found in the audit",
      ],
      answer: 1,
      explain: "Materiality is a judgement about users' decisions. The standard does not prescribe percentages, and firms set their own methodologies.",
    },
    {
      kind: "mcq",
      id: "q-performance-materiality-purpose",
      prompt: "Why is performance materiality set below overall materiality?",
      options: [
        "To make the audit sample larger purely for cost reasons",
        "To reduce the probability that uncorrected plus undetected misstatements together exceed overall materiality",
        "Because the standard says it must be exactly half",
        "To allow the clearly trivial threshold to be ignored",
      ],
      answer: 1,
      explain: "It is a safety margin for errors the audit will not find. The standard does not fix its size.",
    },
    {
      kind: "mcq",
      id: "q-benchmark-nfp",
      prompt: "Which benchmark is generally most appropriate for the audit of a charity with no profit motive?",
      options: ["Profit before tax", "Total expenditure (or income)", "Share capital", "Directors' remuneration"],
      answer: 1,
      explain: "A not-for-profit entity's users focus on how funds are used, so expenditure or income is typically a sensible benchmark. Profit is not what they care about.",
    },
    {
      kind: "mcq",
      id: "q-revisit",
      prompt: "Draft profit before tax at planning was £500,000, but the year-end figure falls to £260,000. What should the auditor do about materiality?",
      options: [
        "Nothing: materiality is fixed at planning",
        "Revise materiality if the original figure is no longer appropriate, and reconsider performance materiality and procedures",
        "Switch to whichever benchmark gives the highest figure",
        "Replace materiality with the clearly trivial threshold",
      ],
      answer: 1,
      explain: "Materiality must be revised if circumstances change or new information emerges. A substantially lower profit may justify a lower figure, which then affects the work already done.",
    },
    {
      kind: "mcq",
      id: "q-trivial",
      prompt: "A misstatement is below the clearly trivial threshold. What is the correct treatment?",
      options: [
        "It need not be accumulated",
        "It must be corrected immediately",
        "It must be reported to those charged with governance",
        "It must be added to performance materiality",
      ],
      answer: 0,
      explain: "Clearly trivial misstatements need not be accumulated. If the auditor is unsure whether an item is clearly trivial, it is not, and is accumulated.",
    },
    {
      kind: "mcq",
      id: "q-tcwg",
      prompt: "What should the auditor do with uncorrected misstatements?",
      options: [
        "Delete them from the file once management disagrees",
        "Communicate them, and their effect on the opinion, to those charged with governance, request correction, and ask for the reasons if not corrected",
        "Report them directly to Companies House",
        "Wait until next year's audit",
      ],
      answer: 1,
      explain: "Communication, a request for correction, and obtaining management's reasons and written representations are all part of evaluating uncorrected misstatements.",
    },
  ],
  sources: [
    { label: "FRC: ISA (UK) 320 Materiality in planning and performing an audit", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-320/" },
    { label: "FRC: ISA (UK) 450 Evaluation of misstatements identified during the audit", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-450/" },
    { label: "FRC: ISA (UK) 230 Audit documentation", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-230/" },
    { label: "FRC: ISA (UK) 260 Communication with those charged with governance", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-260/" },
    { label: "FRC: Auditing standards index", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/" },
  ],
};
