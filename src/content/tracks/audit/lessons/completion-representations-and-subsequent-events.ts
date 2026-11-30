import type { Lesson } from "../../../types";

export const lesson: Lesson = {
  slug: "completion-representations-and-subsequent-events",
  title: "Completing the audit: reviews, representations, subsequent events and governance communications",
  level: "advanced",
  minutes: 35,
  summary:
    "The completion stage end to end: final analytical review, evaluating uncorrected misstatements, subsequent events (ISA (UK) 560), written representations (ISA (UK) 580), reporting to those charged with governance (ISA (UK) 260 and 265), other information (ISA (UK) 720) and partner sign-off.",
  objectives: [
    "Work through a completion checklist and know what must be cleared before the report is signed",
    "Evaluate uncorrected misstatements against materiality and decide when management must be pressed to adjust",
    "Apply the ISA (UK) 560 principles to the three periods: to the report date, between report date and issue, and after issue",
    "Explain what written representations are, what they cannot do and what follows from a refusal",
    "Decide what to communicate to those charged with governance and which control deficiencies must be in writing",
    "Describe the auditor's work on other information, including the consistency opinion on the directors' report",
  ],
  body: [
    {
      kind: "md",
      md: `Completion is where audits are won or lost. Fieldwork can be tidy and still produce a wrong opinion if a late event is missed, an outstanding confirmation is quietly waved through, or management's refusal to sign something is treated as an administrative nuisance. The partner signs the report on the strength of the whole file, so this stage is about making sure that the file supports the opinion you are about to give.`,
    },
    {
      kind: "table",
      caption: "A completion checklist: what has to be done, and why",
      head: ["Step", "What you do", "Why it matters"],
      rows: [
        ["Final analytical review", "Compare the finished financial statements with your understanding of the entity and the expectations you formed at planning, using the same tools as risk assessment (ISA (UK) 520)", "A last test for anything that does not make sense overall, such as a margin move that nobody explained"],
        ["Uncorrected misstatements", "Accumulate unadjusted differences, evaluate them individually and in aggregate against materiality (ISA (UK) 450), and ask management to correct them", "Uncorrected items are the auditor's responsibility once known; a decision not to adjust must be justified"],
        ["Disclosure checklist", "Confirm the financial statements comply with the framework and the Companies Act disclosure requirements", "A true and fair view needs the right disclosures, not just the right numbers"],
        ["Going concern", "Re-visit your conclusion in light of post year-end evidence (ISA (UK) 570)", "The picture can change between the forecast date and the report date"],
        ["Subsequent events", "Perform procedures up to the report date (ISA (UK) 560)", "Events after the year end can show conditions at the year end"],
        ["Litigation and claims", "Obtain responses to legal letters and review them (ISA (UK) 501)", "Unresolved confirmations leave a gap in the evidence"],
        ["Written representations", "Obtain a signed letter from management (ISA (UK) 580)", "Confirms responsibilities and supports, but does not replace, other evidence"],
        ["Governance communications", "Prepare reports to those charged with governance (ISA (UK) 260, 265)", "A statutory and professional duty, and a chance to resolve issues"],
        ["Other information", "Read the directors' report and anything else published with the accounts (ISA (UK) 720)", "Inconsistencies can undermine the accounts and the opinion"],
        ["Review and sign-off", "Clear every review point; the partner (and EQR if required) reviews the file and signs off", "The partner cannot give an opinion without having reviewed the work and the significant judgements"],
      ],
    },
    {
      kind: "md",
      md: `### Evaluating uncorrected misstatements

During the audit you keep a schedule of misstatements found. At the end, for each item that is not clearly trivial, you decide whether it is **factual** (a clear error), **judgemental** (a difference in estimate) or **projected** (extrapolated from a sample). You then evaluate the total, together with their effect on key ratios, covenants and trends, against materiality. Refer back to the materiality lesson for how that level was set and revised.

Important points when you evaluate:

- Look at the **aggregate** as well as individual items. Many small errors in the same direction can be material together.
- Consider **qualitative** factors: an error that turns a profit into a loss, breaches a covenant, or affects directors' remuneration may matter at a lower amount.
- If the aggregate is near the materiality level, the risk that undetected misstatements exist is high, so consider whether more work is needed.
- Ask management to correct **all** misstatements you have accumulated. If management refuses, understand why, and communicate the uncorrected items and their effect to those charged with governance, asking them for a written representation about the effect.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Do not net off the wrong way",
      md: `Overstatements of profit and understatements of profit do not simply cancel when you decide whether the financial statements are materially misstated. Consider each line item (the effect on each balance) and on the key figures. A £60,000 overstatement of debtors does not become acceptable because a £60,000 overstatement of creditors offsets it in total assets and liabilities.`,
    },
    {
      kind: "md",
      md: `### Subsequent events: ISA (UK) 560

The standard deals with three periods. The treatment of the event in the financial statements is a matter for the financial reporting framework (for FRS 102, section 32 on events after the end of the reporting period). The auditor's job is to make sure it was properly dealt with.

1. **Between the period end and the date of the auditor's report.** The auditor must perform procedures designed to identify events that may need adjustment or disclosure. Typical procedures: ask management what procedures have been put in place; read minutes of meetings after the year end; review the latest management accounts and forecasts; ask about litigation and claims; look at cash receipts and payments after the year end; and review post year-end sales and stock movements.
2. **After the report date but before the financial statements are issued.** The auditor has no duty to look for further facts, but management must tell the auditor if it becomes aware of any. If a fact becomes known which would have caused the report to be changed, discuss it with management, consider whether the financial statements need amending, and if they do, extend the procedures and give a new or amended report.
3. **After the financial statements have been issued.** There is still no duty to search, but if a fact comes to light which might have changed the report, discuss it with management and consider legal advice, since statutory procedures may be needed to revise accounts that have already gone to members or been filed. Ask what management intends to do. If it will not take the action needed, consider how to deal with the users who may be relying on the report.

The general accounting position is that **adjusting** events provide further evidence of conditions that existed at the period end, so the numbers are changed. **Non-adjusting** events relate to conditions that arose after the period end, so the numbers stay but a material event is disclosed. Think of it as: did the event *confirm something that was already true* at the year end?`,
    },
    {
      kind: "table",
      caption: "Typical events and their usual accounting treatment under the FRS 102 section 32 principles",
      head: ["Event after the year end", "Usual treatment", "Reason"],
      rows: [
        ["A customer with an overdue balance at the year end goes into administration", "Adjusting", "Confirms the debt was impaired at the year end"],
        ["Court settles a case for which a provision was made at the year end", "Adjusting", "Gives evidence of the obligation at the year end"],
        ["Stock held at the year end is sold below cost", "Adjusting", "Evidence of net realisable value at the year end"],
        ["Discovery of an error or fraud showing the financial statements are wrong", "Adjusting", "The financial statements were incorrect at the year end"],
        ["A fire destroys a warehouse", "Non-adjusting", "The condition arose after the year end; disclose if material"],
        ["A dividend is declared after the year end", "Non-adjusting", "Not a liability at the year end; disclose"],
        ["A major acquisition or restructuring is announced", "Non-adjusting", "A post year-end decision; disclose if material"],
        ["A sharp fall in exchange rates", "Non-adjusting", "Arises after the year end"],
      ],
    },
    {
      kind: "md",
      md: `### Written representations: ISA (UK) 580

**Written representations** are statements by management, in a letter to the auditor, that confirm certain matters or support other audit evidence. Two groups of matter are central: that management has fulfilled its responsibilities for the preparation of the financial statements (and for providing the auditor with all relevant information and access), and any other representations the auditor considers necessary for specific matters, such as related parties, the completeness of information about litigation, and management's plans for going concern.

Key principles:

- **Representations supplement, but do not replace, other evidence.** A representation that stock is fully recoverable does not justify skipping a net realisable value test. Management's confirmation is not independent evidence about facts.
- **They are dated close to the date of the auditor's report**, so that they speak at the time the opinion is given. Check the current text for exactly how close.
- **A refusal is a significant issue.** If management does not provide a representation, or you doubt its integrity, you discuss it with management, re-evaluate how far you can rely on other representations and evidence, and consider the effect on the opinion. If management will not confirm its responsibilities for the financial statements, or if the doubts about integrity are so serious that the representations are unreliable, the auditor disclaims an opinion where the standard requires it. A refusal about a narrower matter may be a limitation on evidence.`,
    },
    {
      kind: "md",
      md: `### Communicating with those charged with governance (ISA (UK) 260) and about deficiencies (ISA (UK) 265)

**Those charged with governance** are the people responsible for overseeing the entity's direction and accountability. In a small owner-managed company that may be the same directors who run it; in a larger company it may include non-executives or an audit committee. The standard sets out what you communicate and requires you to do it on a timely basis.

Matters normally covered: the auditor's responsibilities in relation to the financial statement audit; the planned scope and timing; **significant findings** (including significant accounting practices and difficulties in the audit); **independence** matters; and **uncorrected misstatements** and any significant written representations requested. Under ISA (UK) 265, significant deficiencies in internal control identified during the audit are communicated **in writing** to those charged with governance on a timely basis, and other deficiencies that merit management's attention are communicated to management.

A **significant deficiency** is one that, in the auditor's professional judgement, is of sufficient importance to merit the attention of those charged with governance. Judge it by the likelihood and potential magnitude of misstatement, not by whether a misstatement actually happened.`,
    },
    {
      kind: "callout",
      tone: "tip",
      title: "The management letter",
      md: `In practice the written communication to the board is a single report, often called a **management letter** or audit completion report. A good one is short: significant findings first, uncorrected items listed with amounts, then control deficiencies ranked by importance with a clear recommendation and a response column. Write every point so a director who hasn't been on the audit can see the issue, the risk and the fix. Agree it with management for factual accuracy before it goes to the board, but do not let that negotiation remove a point.`,
    },
    {
      kind: "md",
      md: `### Other information: ISA (UK) 720

Other information is financial and non-financial information included in a document alongside the financial statements, such as the **directors' report** and any strategic report. The auditor **reads** it and considers whether there is a **material inconsistency** with the financial statements or with the knowledge gained in the audit. If there is a material inconsistency or a material misstatement of fact, discuss it with management and, if it is not corrected, consider the effect on the report and communicate with those charged with governance.

The UK report also deals with the directors' report. Per the verified gov.uk description of the audit report, it includes a statement on whether the directors' report and any strategic report are **consistent with the accounts**. The UK standards extend this to other matters on those reports, such as whether they have been prepared in accordance with legal requirements and whether you identified any material misstatements in them, so check the current text for the precise wording.`,
    },
    {
      kind: "callout",
      tone: "rule",
      title: "Review and sign-off",
      md: `Before the report is signed: every review point raised by the manager and partner is **cleared and documented**; the file shows significant judgements and how they were resolved; any engagement quality review that is required has finished; and the file contains the evidence for the opinion. Under ISQM (UK) 1 and ISA (UK) 220 the engagement partner is responsible for the quality of the engagement. The time allowed to finalise the file after the report date is set by the standard (ISA (UK) 230 and ISQM): follow it rather than a rule of thumb.`,
    },
  ],
  scenario: {
    title: "Whitby Engineering Ltd: three problems at the completion meeting",
    narrative: `Whitby Engineering Ltd, a precision-parts manufacturer with turnover of £21m, has a 31 July 2026 year end. Overall materiality is **£150,000**, and the firm's policy is to accumulate differences above **£7,500**. It is early November. The audit report is due to be signed the week after next. Three issues are open.

**1. A customer has gone into administration.** On 14 September 2026, Hartley Fabrications Ltd went into administration. At the year end Hartley owed Whitby **£184,000**, of which more than half was overdue by 90 days and in dispute. Whitby has a **£40,000** specific provision against it. The administrators have indicated a likely dividend of **10p in the pound** to unsecured creditors. Management says it is "an after-year-end event, so disclose it, don't adjust".

**2. An outstanding legal letter.** Whitby's solicitors have not replied to the confirmation request about a product-liability claim of uncertain value that the directors say is "without merit". The reminder was sent three weeks ago.

**3. A refused representation.** The finance director has signed all of the draft representation letter except the statement that all related parties and transactions have been disclosed. He says he is "not sure about" a company owned by a director's brother that supplies castings.

The schedule of uncorrected misstatements, other than Hartley, shows: stock overvaluation **£36,000**, a sales cut-off error **£28,000**, an unrecorded accrual **£14,500**, and a stationery misclassification **£5,000**.`,
    walkthrough: [
      {
        kind: "md",
        md: `**Hartley: adjusting or not?** Under the FRS 102 section 32 principles, the question is whether the administration provides evidence of a condition that existed at the year end. Hartley was already overdue and in dispute at 31 July, so the debt was impaired at that date and the administration confirms it. The event is therefore **adjusting-type**: management's view is wrong. The recoverable amount is estimated from the administrators' indication.

Recoverable: 10% x £184,000 = £18,400. Total loss: £184,000 - £18,400 = £165,600. Less existing provision of £40,000, the **additional provision is £125,600**.

On its own £125,600 is below materiality of £150,000, but it is far above the £7,500 threshold and, added to the others, it is material in aggregate. Ask management to adjust. Check, too, the knock-on effects: the going concern and covenant position, and whether Whitby has other balances with Hartley or its group, post year-end sales to Hartley and any credit insurance.`,
      },
      {
        kind: "table",
        caption: "Uncorrected misstatements if management still refuses to adjust Hartley",
        head: ["Item", "Amount", "In the schedule?"],
        rows: [
          ["Hartley additional provision", "£125,600", "Yes"],
          ["Stock overvaluation", "£36,000", "Yes"],
          ["Sales cut-off error", "£28,000", "Yes"],
          ["Unrecorded accrual", "£14,500", "Yes"],
          ["Stationery misclassification", "£5,000", "No, below the £7,500 accumulation threshold"],
          ["**Aggregate**", "**£204,100**", "Exceeds materiality of £150,000 by £54,100"],
        ],
      },
      {
        kind: "md",
        md: `**Conclusion on misstatements.** If the Hartley adjustment stays uncorrected, the aggregate is £204,100, which exceeds materiality by £54,100: the financial statements would be materially misstated, and unless corrected the opinion has to be qualified for the misstatement. If management adjusts Hartley, the remaining £78,500 is below materiality, though the stock error needs a hard look at your stock work, since it suggests the actual error could be larger. Communicate all of the uncorrected items to the board.

**The legal letter.** An unanswered confirmation is a gap, not an administrative detail. Chase again and ask management to contact the solicitors; review the minutes, the correspondence file, the insurance position (product liability cover and any notification) and the directors' reasons for the "without merit" assessment. If the solicitors do not respond, consider whether alternative procedures give enough evidence. If not, there is a **limitation on scope** and you consider a modification. Do not sign relying on the directors' say-so alone: management's view that the claim has no merit is exactly the thing the legal evidence is there to test.

**The refused representation.** The related-party representation is not a trivial point. The finance director's hesitation suggests there may be an undisclosed related-party relationship, which is a fraud risk factor (ISA (UK) 550) and affects whether you can rely on **other** representations. Steps: discuss with him and the board; obtain a list from every director and check the director's brother's company against the purchase ledger and Companies House records; ask for the transactions, terms and balances; if related parties are confirmed, make sure they are disclosed. If, after that, management still will not give the representation, you re-evaluate management's integrity and the reliability of all representations, and consider the effect on the opinion. A representation cannot be substituted by other evidence if it is about management's responsibilities, so a refusal to confirm those responsibilities leads to a disclaimer. For a narrower item such as this one, treat it as a limitation on evidence if your own procedures cannot establish completeness, and modify accordingly.

**Subsequent events and governance communications.** Extend your post year-end procedures to as close to the report date as practicable, and update the going concern work for Hartley's loss. Prepare the written communication to the board: the Hartley adjustment, uncorrected items, the related-party concern, any significant deficiency (for example the absence of a process to identify related parties), and the independence confirmation. Date the written representations close to the report date.`,
      },
    ],
  },
  exercises: [
    {
      kind: "classify",
      id: "classify-events",
      prompt:
        "Apply the FRS 102 section 32 principles that sit behind ISA (UK) 560. Classify each event after the year end, assuming it is material.",
      categories: ["Adjusting-type (change the numbers)", "Non-adjusting-type (disclose, do not adjust)"],
      items: [
        { text: "A customer that was 120 days overdue and disputing its invoice at the year end goes into administration", answer: 0, why: "Confirms the debt was impaired at the year end." },
        { text: "A fire destroys a factory after the year end", answer: 1, why: "A new condition after the year end; disclose." },
        { text: "Stock on hand at the year end is sold below cost a month later because of obsolescence", answer: 0, why: "Provides evidence of net realisable value at the year end." },
        { text: "The directors declare a dividend after the year end", answer: 1, why: "Not a liability at the year end." },
        { text: "A court settles a claim for which the company had a provision at the year end", answer: 0, why: "Confirms an existing obligation and its amount." },
        { text: "The company announces a major acquisition after the year end", answer: 1, why: "A post year-end decision; disclosure only." },
        { text: "A fraud is found, showing the year-end stock was overstated", answer: 0, why: "Shows the financial statements were incorrect at the year end." },
      ],
      explain:
        "The test is whether the event gives evidence about a condition that existed at the reporting date. Evidence of existing conditions leads to adjustment; new conditions lead to disclosure only.",
    },
    {
      kind: "numeric",
      id: "hartley-adjustment",
      prompt:
        "At the year end a customer owes £184,000 and a £40,000 specific provision is held. After the year end the customer enters administration and the administrators indicate a dividend of 10p in the pound. Treating the administration as adjusting, what additional provision is needed, in pounds?",
      answer: 125600,
      unit: "£",
      explain:
        "Estimate what will be recovered, then work out the total loss and deduct the provision already made. The additional charge is what is left.",
      working:
        "Expected recovery = 10% x £184,000 = £18,400.\nTotal loss = £184,000 - £18,400 = £165,600.\nAdditional provision = £165,600 - £40,000 = **£125,600**.",
    },
    {
      kind: "numeric",
      id: "uncorrected-aggregate",
      prompt:
        "Overall materiality is £150,000 and the firm accumulates differences above £7,500. Unadjusted differences: £125,600, £36,000, £28,000, £14,500 and £5,000. What is the total accumulated on the schedule, in pounds?",
      answer: 204100,
      unit: "£",
      explain:
        "The £5,000 item is below the firm's accumulation threshold, so it is not on the schedule. The total is above materiality, so on the face of it the misstatement is material in aggregate.",
      working:
        "£125,600 + £36,000 + £28,000 + £14,500 = **£204,100**. The £5,000 item is excluded as it is below £7,500.\nExcess over materiality = £204,100 - £150,000 = £54,100.",
    },
    {
      kind: "mcq",
      id: "significant-deficiency",
      prompt:
        "During the audit you find that one person can create suppliers, approve invoices and release payments, with no review. No fraud has been found. What is the right treatment under ISA (UK) 265?",
      options: [
        "Mention it to management verbally only because no loss has occurred",
        "Treat it as a significant deficiency if your judgement says it merits attention, and communicate it in writing to those charged with governance on a timely basis",
        "Communicate it to Companies House",
        "Wait until the following year's audit to see whether a loss occurs",
      ],
      answer: 1,
      explain:
        "Significant deficiencies are judged by likelihood and potential magnitude of misstatement, not by whether a loss has happened. Significant deficiencies must be communicated in writing to those charged with governance on a timely basis; less important ones go to management.",
    },
    {
      kind: "multi",
      id: "governance-matters",
      prompt: "Which of these would you normally communicate to those charged with governance under ISA (UK) 260? Select all that apply.",
      options: [
        "The planned scope and timing of the audit",
        "Significant findings from the audit",
        "Uncorrected misstatements",
        "Matters bearing on the audit team's independence",
        "The firm's fee profit margin on the engagement",
      ],
      answers: [0, 1, 2, 3],
      explain:
        "The standard sets out the auditor's responsibilities, planned scope and timing, significant findings, independence matters and uncorrected misstatements. The firm's internal profitability is not a matter for governance.",
    },
  ],
  quiz: [
    {
      kind: "mcq",
      id: "q-560-periods",
      prompt: "Under ISA (UK) 560 for which period must the auditor perform procedures to identify subsequent events?",
      options: [
        "From the period end to the date of the auditor's report",
        "From the report date until the accounts are filed",
        "For the whole of the following year",
        "None: this is management's responsibility only",
      ],
      answer: 0,
      explain: "The auditor must perform procedures up to the date of the report. After the report date there is no duty to search, but the auditor must act on facts that come to light.",
    },
    {
      kind: "mcq",
      id: "q-580-replace",
      prompt: "A written representation from management that stock is fully recoverable means the auditor can reduce NRV testing. True or false?",
      options: ["True, representations are strong evidence", "False, representations supplement but do not replace other audit evidence", "True, but only for private companies", "False, but only if the figure is material"],
      answer: 1,
      explain: "Management's statement is not independent evidence about the underlying fact.",
    },
    {
      kind: "mcq",
      id: "q-refusal",
      prompt: "Management refuses to sign a requested representation. What should the auditor do first?",
      options: [
        "Delete the representation from the letter and carry on",
        "Discuss with management, reconsider their integrity and the reliability of other representations, and consider the effect on the opinion",
        "Sign the audit report anyway as the matter is administrative",
        "Report the director to Companies House",
      ],
      answer: 1,
      explain: "A refusal is a significant matter: it may indicate integrity concerns or a limitation on the evidence, and may lead to modification or a disclaimer.",
    },
    {
      kind: "mcq",
      id: "q-720",
      prompt: "The auditor reads the directors' report and finds a figure that conflicts with the accounts. What does ISA (UK) 720 require the auditor to do?",
      options: [
        "Ignore it, since only the financial statements are audited",
        "Discuss it with management and consider the effect on the report if not corrected",
        "Amend the directors' report directly",
        "Resign from the audit",
      ],
      answer: 1,
      explain: "Other information is not audited, but a material inconsistency must be raised with management and, if uncorrected, it affects the report.",
    },
    {
      kind: "mcq",
      id: "q-aggregate",
      prompt: "Which approach to evaluating uncorrected misstatements is right?",
      options: [
        "Compare each item with materiality; the aggregate does not matter",
        "Consider each item and the aggregate, including qualitative factors such as covenants",
        "Net overstatements against understatements and compare the net figure only",
        "Ignore anything management says is a judgement",
      ],
      answer: 1,
      explain: "Individually immaterial items can be material together, and qualitative factors such as covenant compliance can make small items matter.",
    },
    {
      kind: "mcq",
      id: "q-date-reps",
      prompt: "When should the letter of representation be dated?",
      options: [
        "At the start of fieldwork",
        "Close to the date of the auditor's report",
        "After the accounts are filed",
        "On the date of the AGM",
      ],
      answer: 1,
      explain: "The representations should cover the period up to the point the opinion is given, so they are dated close to the report date. Check the current text of ISA (UK) 580 for the precise requirement.",
    },
  ],
  sources: [
    { label: "FRC: ISA (UK) 560 Subsequent events", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-560/" },
    { label: "FRC: ISA (UK) 580 Written representations", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-580/" },
    { label: "FRC: ISA (UK) 260 Communication with those charged with governance", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-260/" },
    { label: "FRC: ISA (UK) 265 Communicating deficiencies in internal control", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-265/" },
    { label: "FRC: ISA (UK) 720 The auditor's responsibilities relating to other information", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-720/" },
    { label: "FRC: ISA (UK) 450 Evaluation of misstatements identified during the audit", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-450/" },
  ],
  review: { status: "draft" },
};
