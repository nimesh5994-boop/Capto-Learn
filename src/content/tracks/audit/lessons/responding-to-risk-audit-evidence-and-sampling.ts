import type { Lesson } from "../../../types";

export const lesson: Lesson = {
  slug: "responding-to-risk-audit-evidence-and-sampling",
  title: "Responding to risk: audit evidence, tests of controls and sampling",
  level: "practitioner",
  minutes: 40,
  summary:
    "How the auditor turns assessed risks into further audit procedures: tests of controls versus substantive procedures, what makes evidence sufficient, appropriate and reliable, the main procedure types, and how audit sampling is designed, projected and evaluated, with outlines of accounting estimates and related parties.",
  objectives: [
    "Explain how ISA (UK) 330 links assessed risks to overall responses and further audit procedures",
    "Decide when tests of controls are appropriate and when a substantive-only approach is the sensible choice",
    "Judge the reliability of audit evidence using the standard hierarchy, and name the main procedure types",
    "Design and evaluate a sample: population, sampling unit, tolerable and expected misstatement, sampling risk",
    "Project a sample misstatement to the population by three simple methods and compare it with tolerable misstatement",
    "Describe at outline level the auditor's approach to accounting estimates and related parties",
  ],
  body: [
    {
      kind: "md",
      md: `The risk assessment (ISA (UK) 315, covered earlier in the course) identifies where the financial statements could be materially misstated. This lesson is about what the auditor does next. The standards involved are **ISA (UK) 330** (the auditor's responses to assessed risks) and **ISA (UK) 500** (audit evidence), with **ISA (UK) 505** (external confirmations), **520** (analytical procedures), **530** (audit sampling), **540** (accounting estimates) and **550** (related parties) as the detailed building blocks. Check the current text of each on the FRC site before relying on this summary on a real file.

The golden thread is simple: **the response must be tailored to the risk**. The higher the assessed risk, the more persuasive the evidence needed.`,
    },
    {
      kind: "md",
      md: `### Overall responses and further audit procedures (ISA (UK) 330)

There are two layers:

1. **Overall responses** to the risks at the financial statement level: the choice and supervision of the engagement team (more experienced staff or specialists for higher risk areas), emphasising scepticism, adding **unpredictability** to the nature, timing and extent of procedures, and changes to the general approach (for example performing more work at the year end rather than at an interim visit).
2. **Further audit procedures** responsive to risks at the assertion level. Their **nature** (what), **timing** (when) and **extent** (how much) must be linked to the assessed risks. They are of two types:

| | Tests of controls | Substantive procedures |
|---|---|---|
| What they test | Whether a control **operated effectively** to prevent, or detect and correct, material misstatement | Whether the figures and disclosures are actually **correct** |
| Forms | Inspection of evidence of the control operating, reperformance, observation, enquiry combined with other procedures | **Tests of detail** (a sample of invoices, balances or items) and **substantive analytical procedures** |
| Required when | The auditor intends to rely on the controls to reduce substantive work, **or** substantive procedures alone cannot provide sufficient appropriate evidence (for example where a system is highly automated and evidence exists only electronically) | **Always** for each material class of transaction, account balance and disclosure, whatever the assessed risk; and for significant risks, substantive procedures that are specifically responsive are essential |`,
    },
    {
      kind: "callout",
      tone: "tip",
      title: "Substantive-only is normal for many small private companies",
      md: `A small owner-managed company often has few formal controls: the director signs the cheques, reviews the bank and approves invoices informally. There may be nothing documented to test, and testing informal controls costs more than it saves. The efficient approach is frequently **substantive-only** for most areas. It is still legitimate, but the auditor must be confident the substantive work **alone** gives sufficient appropriate evidence, and must still understand the controls relevant to the audit (ISA (UK) 315). Where the company uses a system that records and processes transactions electronically with no paper trail, a substantive-only approach may simply not be possible.`,
    },
    {
      kind: "callout",
      tone: "rule",
      title: "Sufficient and appropriate evidence (ISA (UK) 500)",
      md: `The auditor designs and performs procedures that are appropriate in the circumstances to obtain **sufficient appropriate** audit evidence.

- **Sufficiency** is the *quantity* of evidence, driven by the assessed risk (more risk, more evidence) and by the quality of the evidence (better quality, less is needed).
- **Appropriateness** is the *quality*: its **relevance** to the assertion being tested and its **reliability**.

You cannot compensate for poor-quality evidence simply by collecting more of it.`,
    },
    {
      kind: "table",
      caption: "Reliability of evidence: the usual hierarchy (general principles, not absolute rules)",
      head: ["More reliable", "Less reliable", "Why"],
      rows: [
        ["Obtained from **independent external sources** (a bank confirmation, a supplier statement received directly)", "Obtained from **inside the entity** (internal schedules, management representations)", "The entity cannot influence what a third party sends the auditor"],
        ["Where the entity's **controls over the information are effective**", "Where controls are weak or absent", "Reliable systems produce reliable records"],
        ["**Direct** from the auditor's own work (observation, recalculation, inspection)", "**Indirect**, by inference (enquiry alone)", "Direct knowledge needs no interpretation"],
        ["**Documentary** evidence, on paper or electronic", "**Oral** evidence (an explanation from a manager)", "Oral evidence needs corroboration"],
        ["**Original** documents", "**Photocopies, scans or faxes**", "Copies are easier to alter and the original may differ"],
      ],
    },
    {
      kind: "md",
      md: `### The procedures that gather evidence

- **Inspection**: examining records, documents or tangible assets (invoices, contracts, title deeds, a vehicle).
- **Observation**: watching a process or procedure being performed (a stock count), valuable but limited to the moment you watch.
- **External confirmation** (ISA (UK) 505): evidence obtained as a direct written response from a third party (bank, debtor, solicitor). The auditor controls the selection, sending and receipt of the request. If a confirmation is not received, the auditor performs **alternative procedures** (for example, subsequent cash receipts for a debtor).
- **Recalculation**: checking the arithmetic accuracy of documents or records (depreciation, accruals).
- **Reperformance**: independently carrying out a procedure or control that the entity performed (the bank reconciliation).
- **Analytical procedures** (ISA (UK) 520): evaluating financial information by studying plausible relationships (gross margin, payroll against headcount). As a substantive procedure the auditor forms an **expectation** precise enough to identify a material misstatement, defines how large a difference they will accept without investigation, and investigates differences beyond that. Analytical procedures are also used at planning and as an overall review near the end.
- **Enquiry**: seeking information from knowledgeable people, inside or outside the entity. Evidence from enquiry alone is rarely sufficient, so corroborate it.

Most substantive tests combine several procedures. A debtors circularisation (confirmation) is followed by inspection of post year-end cash receipts when a balance is not confirmed.`,
    },
    {
      kind: "md",
      md: `### Audit sampling (ISA (UK) 530)

Sampling means applying procedures to **less than 100%** of the items in a population so that **every sampling unit has a chance of selection**, in order to draw conclusions about the whole population. It is not the only way to select items: the auditor can also test **all** items (sensible where there are few, or where each is large or risky), select **specific items** (key items, unusual items, items above tolerable misstatement), or use analytical procedures. Those selections are not samples, and their results cannot be projected to a population.

**Key terms**

- **Population**: the complete set of data from which the sample is drawn (the sales ledger balances at year end). It must be appropriate and **complete** for the objective: if the list of debtors omits some, any conclusion applies only to the list.
- **Sampling unit**: the individual item selected: a customer account, an invoice, or an individual pound (monetary unit sampling).
- **Tolerable misstatement**: a monetary amount set by the auditor, derived from performance materiality, such that the auditor is seeking assurance that the actual misstatement in the population does not exceed it.
- **Expected misstatement**: the misstatement the auditor expects to find. A higher expectation (for example from errors found last year) means a larger sample, because the sample must show the error is still within tolerable limits.
- **Sampling risk**: the risk that the conclusion from the sample would differ from testing the whole population. It is unavoidable and is controlled by sample size. **Non-sampling risk** (wrong procedure, misreading evidence) is not related to sample size and is controlled by good planning, supervision and review.

**Statistical** sampling uses random selection and probability theory to measure sampling risk. **Non-statistical** sampling uses judgement. Both can be valid if the sample is representative and enough: the standard does not require statistics. Selection methods include random, systematic, monetary unit sampling, and haphazard (no structured technique, but avoiding bias).`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Evaluating the sample: anomalies and projection",
      md: `For tests of details the auditor **projects** the misstatements found in the sample to the population, then compares the projection with tolerable misstatement. Three simple methods:

- **Error rate (ratio of error to value):** misstatement in sample ÷ value of sample = error rate. Multiply by the population value.
- **Ratio estimation:** ratio of audited value to book value in the sample × population book value gives an estimated audited value. The difference from book is the misstatement.
- **Difference estimation:** average misstatement per item in the sample × number of items in the population.

An **anomaly** is a misstatement shown to be a one-off and **not representative** of the population (for example, a single system glitch that has been fixed). The auditor may exclude it from the projection but only after obtaining a **high degree of certainty** it really is isolated, and the misstatement itself is still dealt with as a known error. Do not label awkward errors as anomalies to keep the projection down.

If the projected misstatement is **close to or above tolerable misstatement**, there is an unacceptable risk the real misstatement exceeds tolerable: ask management to investigate, extend the sample, or perform other procedures.`,
    },
    {
      kind: "md",
      md: `### Accounting estimates and related parties in outline

**Accounting estimates (ISA (UK) 540).** These range from depreciation and bad debt provisions to stock valuation and deferred tax. The auditor obtains an understanding of how management identifies the need for estimates and makes them, including the **methods, assumptions and data** used, and assesses **estimation uncertainty**. In responding to risk they may test how management made the estimate, develop their own point estimate or range, or review events up to the date of the report. A retrospective look at **last year's estimates against what happened** helps spot bias. Throughout, the auditor evaluates whether there are **indicators of management bias**. The more uncertain the estimate, the more evidence is needed, and the more disclosure of the uncertainty may matter.

**Related parties (ISA (UK) 550).** Related party relationships and transactions carry higher risk because they may not be at arm's length and may be concealed. The auditor enquires of management about the identity of related parties and transactions, stays alert for indicators during the audit (for example unusually favourable terms, or transactions with no obvious commercial logic), considers whether significant transactions are **outside the normal course of business**, and assesses whether they are properly authorised, accounted for and disclosed. The engagement team discusses related parties as part of its risk assessment discussions. For owner-managed companies, directors' loans and transactions with the directors' other companies are the usual hotspots.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Common mistakes",
      md: `- Choosing a test of controls **only because the file template includes it**, when there is no documented control to rely on.
- **Sampling a population that is incomplete**, so the conclusion does not cover the items that matter.
- **Projecting a sample that was not representative**: key items and judgementally selected items cannot be projected to the population.
- Treating a **non-response** to a confirmation as "no exceptions".
- Concluding on **enquiry alone**.
- Ignoring **qualitative** features of misstatements found in the sample: if they are all in one direction, or all involve one team member or process, ask why.
- Taking a sample size from last year's file without reconsidering **assessed risk, expected misstatement and tolerable misstatement**.`,
    },
  ],
  scenario: {
    title: "Sandford Wholesale Ltd: testing and projecting the trade debtors balance",
    narrative: `Sandford Wholesale Ltd, a family-owned wholesaler of catering equipment in Leeds, has a 30 June year end. **Trade debtors at the year end are £1,250,000.** Debtors are assessed as a significant area because of cut-off and credit note risks, but the company has weak controls over credit notes, so the audit takes a substantive approach.

Overall materiality is **£42,000** and the **tolerable misstatement for debtors is £28,000** (derived by the engagement team from performance materiality).

The sales ledger has been checked to the trial balance, so the population is complete. The team:

- tests **five large balances** (key items) totalling **£500,000**, all of them, by confirmation;
- samples the remaining population of **200 accounts worth £750,000** (an average of £3,750 each) using a systematic selection from a random start, choosing **40 accounts** with a total book value of **£150,000**.`,
    walkthrough: [
      {
        kind: "md",
        md: `**Step 1: Key items (100% tested).** Confirmations agree for four of the five. For one customer the balance is overstated by **£2,000** because a credit note issued in June had not been posted. This is a known (factual) misstatement and is **not projected**: it is in a group of items tested in full.

**Step 2: Sample results.** Of the 40 accounts, three are misstated, all overstatements:
- £1,500: cash received on 29 June but not allocated to the account (unallocated receipt).
- £3,000: a pricing error on an invoice for a bulk order.
- £1,500: goods returned in June, with no credit note raised.

Total misstatement in the sample: £1,500 + £3,000 + £1,500 = **£6,000**.

**Step 3: Consider anomalies.** The errors are different in nature but all connected to credit notes and cash allocation, the area where controls are weak. They are not isolated, so none is treated as an anomaly.

**Step 4: Project to the population (three methods, same answer here).**`,
      },
      {
        kind: "table",
        caption: "Projecting the sample misstatement to the 200-account population",
        head: ["Method", "Working", "Projected misstatement"],
        rows: [
          ["Error rate", "£6,000 ÷ £150,000 = 4%; 4% × £750,000", "**£30,000**"],
          ["Ratio estimation", "Audited sample £144,000 ÷ book £150,000 = 0.96; 0.96 × £750,000 = £720,000 estimated audited value; £750,000 − £720,000", "**£30,000**"],
          ["Difference estimation", "£6,000 ÷ 40 accounts = £150 per account; £150 × 200 accounts", "**£30,000**"],
        ],
      },
      {
        kind: "md",
        md: `The three methods agree because the sample is exactly proportionate to the population here (the sample is 20% of both items and value). In real data they usually give *different* answers: ratio estimation works best when misstatements are proportional to size, difference estimation when they are roughly constant regardless of size. Say which you used and why.

**Step 5: Add the key item error.**
Projected misstatement from the sampled population: **£30,000**.
Known misstatement in the key items: **£2,000**.
Total estimated misstatement in debtors: **£32,000**.

**Step 6: Compare with tolerable misstatement.** £32,000 is **above** the tolerable misstatement of £28,000 by £4,000. It is below overall materiality of £42,000, but tolerable misstatement is the number that matters for a sample. The audit cannot yet conclude that debtors are not materially misstated.

**Step 7: Decide what to do.**
- The errors actually found (£2,000 + £6,000 = £8,000) are factual and management should correct them.
- The remaining £24,000 (4% × the £600,000 of accounts not tested) is an estimate that cannot be corrected account by account. Ask management to **investigate the cause**. All three errors point at credit notes and cash allocation, so it could review all June credit notes and unallocated cash, which might reduce or confirm the projection.
- Alternatively **extend the sample**, or perform targeted procedures on post year-end credit notes and cash receipts.
- Consider the control weakness for the **management letter** and communicate any uncorrected misstatements under ISA (UK) 450 (see the previous lesson).

**Conclusion.** Further work is needed before concluding on trade debtors. The projected misstatement exceeds tolerable misstatement, so the sampling risk is unacceptable without more evidence.`,
      },
    ],
  },
  exercises: [
    {
      kind: "classify",
      id: "classify-evidence-reliability",
      prompt: "Classify each piece of evidence as relatively more or less reliable, applying the general reliability hierarchy.",
      categories: ["More reliable", "Less reliable"],
      items: [
        { text: "A bank confirmation received directly by the auditor from the bank", answer: 0, why: "Independent external source, controlled by the auditor." },
        { text: "The finance director's verbal explanation of why a customer has not paid", answer: 1, why: "Oral and from inside the entity: needs corroboration." },
        { text: "The auditor's own recalculation of the depreciation charge", answer: 0, why: "Direct evidence from the auditor's own work." },
        { text: "A photocopy of a signed contract provided by management", answer: 1, why: "Copies are weaker than originals." },
        { text: "The auditor's observation of the year-end stock count", answer: 0, why: "Direct, first-hand evidence (though limited to the time observed)." },
        { text: "An untested aged debtors schedule produced by the client's accounts clerk", answer: 1, why: "Internally generated and not yet checked for completeness and accuracy." },
      ],
      explain:
        "External beats internal, direct beats indirect, documentary beats oral, and originals beat copies. These are general principles: any piece of evidence can be unreliable in particular circumstances, so the auditor still considers the specific source and any conflicting evidence.",
    },
    {
      kind: "numeric",
      id: "project-error-rate",
      prompt:
        "A sample of trade debtors with a book value of £80,000 was drawn from a population worth £960,000. The sample contained overstatements totalling £2,400. Using the error rate method, what is the projected misstatement in the population (£)?",
      answer: 28800,
      unit: "£",
      working: "Error rate: £2,400 ÷ £80,000 = 3%.\nProjected misstatement: 3% × £960,000 = **£28,800**.",
      explain:
        "The error rate method assumes errors are proportional to value. The result is the auditor's best estimate of the total misstatement in the whole population, to be compared with tolerable misstatement.",
    },
    {
      kind: "numeric",
      id: "project-ratio",
      prompt:
        "A sample of stock items has a book value of £120,000 and an audited value of £117,000. The population book value is £1,500,000. Using ratio estimation, what is the projected overstatement of the population (£)?",
      answer: 37500,
      unit: "£",
      working:
        "Ratio: £117,000 ÷ £120,000 = 0.975.\nEstimated audited value: 0.975 × £1,500,000 = £1,462,500.\nProjected overstatement: £1,500,000 − £1,462,500 = **£37,500**.",
      explain:
        "Ratio estimation applies the sample's audited-to-book ratio to the population's book value. The overstatement is the difference between book value and the estimated audited value (equivalently 2.5% × £1,500,000).",
    },
    {
      kind: "numeric",
      id: "project-difference",
      prompt:
        "A sample of 50 invoices from a population of 400 invoices contained overstatements totalling £1,750. Using difference estimation (average misstatement per item × number of items), what is the projected misstatement in the population (£)?",
      answer: 14000,
      unit: "£",
      working: "Average misstatement per item: £1,750 ÷ 50 = £35.\nProjected misstatement: £35 × 400 = **£14,000**.",
      explain:
        "Difference estimation takes the mean error per sampled item and scales it up by the number of items in the population. It works best when errors do not depend on the size of the item.",
    },
    {
      kind: "mcq",
      id: "conclude-on-projection",
      prompt:
        "On a test of purchase ledger balances the projected misstatement is £28,800. Tolerable misstatement was set at £24,000 and overall materiality is £40,000. What is the most appropriate response?",
      options: [
        "Conclude that the balance is fairly stated because £28,800 is below overall materiality",
        "Treat the excess as an anomaly and exclude it",
        "Recognise that the projection exceeds tolerable misstatement, so ask management to investigate and correct, extend the testing, or perform other procedures",
        "Increase tolerable misstatement to £30,000 so that the sample passes",
      ],
      answer: 2,
      explain:
        "For a sample, the comparison is with tolerable misstatement, not overall materiality. The projection exceeds it, so there is an unacceptable risk that the actual misstatement exceeds tolerable. Raising tolerable misstatement after the event, or calling errors anomalies without a high degree of certainty, would be unjustifiable.",
    },
  ],
  quiz: [
    {
      kind: "mcq",
      id: "q-330-controls",
      prompt: "When must the auditor perform tests of controls?",
      options: [
        "On every audit, for every control",
        "When they intend to rely on controls, or when substantive procedures alone cannot provide sufficient appropriate evidence",
        "Only for listed companies",
        "Only if management asks for them",
      ],
      answer: 1,
      explain: "Controls testing is required when the auditor's approach relies on controls operating effectively, or when substantive procedures alone are not enough. Otherwise substantive-only can be appropriate.",
    },
    {
      kind: "mcq",
      id: "q-substantive-always",
      prompt: "Which statement about substantive procedures is correct?",
      options: [
        "They can be omitted if controls testing shows no exceptions",
        "They must be designed for each material class of transactions, account balance and disclosure, regardless of assessed risk",
        "They are only required for significant risks",
        "They are only performed after year end",
      ],
      answer: 1,
      explain: "Substantive procedures are required for each material class, balance and disclosure whatever the assessed risk, and controls testing can only reduce their extent, not remove them.",
    },
    {
      kind: "mcq",
      id: "q-oral-vs-doc",
      prompt: "A director tells the auditor that a large customer's balance is recoverable because 'they always pay in the end'. What should the auditor do?",
      options: [
        "Accept the explanation: directors know their customers",
        "Treat it as enquiry evidence only and obtain corroboration, such as post year-end receipts or customer correspondence",
        "Ask the director to put it in a representation letter instead of performing any other work",
        "Ignore it",
      ],
      answer: 1,
      explain: "Oral evidence from inside the entity is among the least reliable and needs corroboration. A representation does not replace other audit evidence.",
    },
    {
      kind: "mcq",
      id: "q-non-response",
      prompt: "A customer fails to reply to a debtors confirmation request. What does the auditor do?",
      options: [
        "Treat the balance as confirmed",
        "Perform alternative procedures, such as inspecting subsequent cash receipts and underlying documents",
        "Write the balance off",
        "Ask the company's accounts clerk to ring the customer and report back",
      ],
      answer: 1,
      explain: "Non-response requires alternative procedures. The auditor must keep control of the confirmation process, so asking the client to ring the customer defeats the point.",
    },
    {
      kind: "mcq",
      id: "q-sampling-risk",
      prompt: "Which of the following reduces sampling risk?",
      options: [
        "Increasing the sample size",
        "Using haphazard selection instead of random selection",
        "Using a more experienced reviewer",
        "Switching from statistical to non-statistical sampling",
      ],
      answer: 0,
      explain: "Sampling risk falls as the sample approaches the whole population. A better reviewer addresses non-sampling risk, and neither selection method nor sampling approach on its own changes sampling risk.",
    },
    {
      kind: "mcq",
      id: "q-estimates-bias",
      prompt: "Which procedure is particularly useful for spotting management bias in accounting estimates?",
      options: [
        "Reviewing the outcome of prior-period estimates against what actually happened",
        "Asking management whether it is biased",
        "Increasing materiality",
        "Relying on the accounts preparer's working papers",
      ],
      answer: 0,
      explain: "A retrospective review shows whether last year's estimates were consistently optimistic. It also informs how much to trust this year's.",
    },
  ],
  sources: [
    { label: "FRC: ISA (UK) 330 The auditor's responses to assessed risks", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-330/" },
    { label: "FRC: ISA (UK) 500 Audit evidence", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-500/" },
    { label: "FRC: ISA (UK) 520 Analytical procedures", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-520/" },
    { label: "FRC: ISA (UK) 530 Audit sampling", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-530/" },
    { label: "FRC: ISA (UK) 540 Auditing accounting estimates and related disclosures", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-540/" },
    { label: "FRC: ISA (UK) 550 Related parties", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-550/" },
  ],
};
