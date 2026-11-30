import type { Lesson } from "../../../types";

export const lesson: Lesson = {
  slug: "quality-management-and-the-audit-file",
  title: "Quality management, the engagement team and the audit file",
  level: "foundation",
  minutes: 30,
  summary:
    "How the firm's system of quality management, the engagement partner's responsibilities and good audit documentation fit together, and what a reviewer asks for when they open a working paper.",
  objectives: [
    "Explain how ISQM (UK) 1 and ISQM (UK) 2 sit above the individual audit and what ISA (UK) 220 adds at engagement level",
    "Describe direction, supervision and review, consultation and the engagement quality review in principle",
    "State what ISA (UK) 230 expects a good audit file to show, including who did the work, when, and what was concluded",
    "Review a junior's working paper and raise the right points: purpose, source, work done, results, conclusion",
    "Write review points and clear them properly, and document scepticism and judgement rather than only ticks",
  ],
  body: [
    {
      kind: "md",
      md: `An audit is only as good as the evidence on the file and the judgement behind it. Two layers of standards sit behind that idea.

- **The firm layer: quality management.** *ISQM (UK) 1* requires the firm to design, operate and monitor a **system of quality management**. The approach is risk-based: the firm identifies the risks to achieving quality objectives (for example, people not being competent, or partners being under commercial pressure) and designs responses to them. *ISQM (UK) 2* deals with **engagement quality reviews** and the people who perform them. Both were issued in July 2021 and took effect on 15 December 2022.
- **The engagement layer.** *ISA (UK) 220 (Revised July 2021)* applies to each audit of financial statements for periods commencing on or after 15 December 2022. It sets out what the **engagement partner** is responsible for, and how the audit team is directed, supervised and reviewed. It relies on the firm's system, but does not replace it.

You will not design the firm's system, but you live inside it every day: the acceptance procedures, the ethics confirmations, the file templates, the review sign-offs and the post-audit reviews are all outputs of it.`,
    },
    {
      kind: "callout",
      tone: "rule",
      title: "Who is responsible for what",
      md: `The **engagement partner** (in a statutory audit, the key audit partner who signs as senior statutory auditor) takes overall responsibility for managing and achieving quality on the engagement. That includes being **sufficiently and appropriately involved** throughout, so that the judgements made and the opinion given are appropriate. Responsibility for quality cannot be delegated to the manager, even though much of the work and first-line review will be.

Check the current text of ISA (UK) 220 and ISQM (UK) 1 on the FRC website for the precise wording.`,
    },
    {
      kind: "md",
      md: `### The elements of quality at engagement level

| Element | What it means in practice |
|---|---|
| **Relevant ethical requirements** | Independence and integrity are confirmed at the start and kept under review. Threats are identified, and safeguards applied or the work declined. See the FRC Ethical Standard. |
| **Acceptance and continuance** | The firm only takes or keeps clients where it is competent, has the resources and has considered the client's integrity. |
| **Resources** | The team has the right skills, time and specialists (for example IT or valuations) for the job. |
| **Direction** | The team is briefed on the client, the risks, the budget and what is expected of them. |
| **Supervision and review** | Work is checked by someone more experienced, in proportion to the risk and the experience of the preparer. |
| **Consultation** | Difficult or contentious matters are discussed with suitably experienced people and the outcome is recorded. |
| **Engagement quality review** | For audits the firm's policy designates (and where required), an objective reviewer who is not on the team considers the significant judgements and the conclusions before the report is issued. |
| **Monitoring** | The firm inspects completed files and learns from the findings. |`,
    },
    {
      kind: "callout",
      tone: "tip",
      title: "Engagement quality review: the principle",
      md: `An **engagement quality review** is an objective evaluation, by someone who is not part of the engagement team, of the significant judgements the team made and the conclusions it reached, before the report is dated. Whether a review is needed on a particular audit is driven by the standard and the firm's own policy, which is written around risk and public interest. For a small private company audit the firm's policy often means there is no engagement quality review unless something about the audit (a high-risk judgement, or an unusual opinion) triggers one. Your firm's quality manual will tell you which. Never assume one is not needed: ask.`,
    },
    {
      kind: "md",
      md: `### ISA (UK) 230: what the audit file is for

The audit file serves three purposes at once: it is **evidence that the audit was planned and performed** in accordance with the standards and legal requirements, it **supports the opinion**, and it **helps the team** manage and review the work. It is also what regulators and the firm's own reviewers inspect afterwards.

ISA (UK) 230 (Revised June 2016) sets the test in terms of a person. The documentation should be sufficient to enable an **experienced auditor, with no previous connection with the audit**, to understand:

1. the nature, timing and extent of the procedures performed;
2. the results of those procedures and the evidence obtained; and
3. the **significant matters** that arose, the conclusions reached on them and the **significant professional judgements** made in reaching those conclusions.

Notice what is *not* in that test: the quantity of paper. A thin file that tells the story clearly beats a thick one that does not.`,
    },
    {
      kind: "table",
      caption: "What a good working paper shows",
      head: ["Element", "Question it answers", "Common failure"],
      rows: [
        ["Heading and reference", "Which client, period, area and index reference?", "Untitled spreadsheet pasted in"],
        ["Objective / assertions", "What risk or assertion is this work addressing?", "Work performed with no link to a risk"],
        ["Source", "Where did the numbers or documents come from, and has the population been proved complete and agreed to the ledger or trial balance?", "Listing of unknown origin"],
        ["Work done", "What exactly was done to each item (inspected, recalculated, confirmed, agreed)?", "Ticks with no key"],
        ["Results", "What was found, including exceptions and how big?", "Differences left unexplained"],
        ["Conclusion", "Is the objective met, and why?", "No conclusion, or just 'OK'"],
        ["Preparer and reviewer", "Who did it and when, and who reviewed it and when?", "Missing initials or dates"],
      ],
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Common mistakes on the file",
      md: `- **Ticks without a legend.** A tick is only evidence if the key says what it means ("agreed to bank statement dated..."). Different ticks should mean different things.
- **A conclusion that restates the work.** "Sample tested, no errors" is a description. "Receivables are fairly stated, because the sample of items covering most of the balance was agreed to cash received after the year end, with no exceptions" is a conclusion.
- **Documenting only the answers.** Where there was a judgement (a provision, an estimate, an unusual transaction) record what the alternatives were and why you chose the one you did.
- **Unresolved review points.** Cleared means a response *and* any extra work done. A note saying "done" tells the next reviewer nothing.
- **Changing the file after the report date without a record.** Any late additions must show who made them, when and why.`,
    },
    {
      kind: "md",
      md: `### Significant matters, judgement and scepticism

ISA (UK) 230 asks you to document significant matters and the judgements behind them. In a normal audit those are things like: the assessed risks of material misstatement, the key estimates, any difficulty in obtaining evidence, disagreements with management, uncorrected misstatements and how you concluded they were immaterial, going concern, and any consultation. If the findings contradict or sit awkwardly against a conclusion, record how you resolved the inconsistency.

**Professional scepticism** is a questioning mind, alertness to conditions that may indicate misstatement and a critical assessment of evidence. It is an attitude, so it is shown on the file by what you *did with what you were told*: you challenged an explanation, corroborated it with something independent, or noted why you were satisfied. "Management said the customer will pay" is not evidence; "management said the customer will pay, so we agreed the post year-end receipt of £Y to the bank statement" is.

### Assembling and retaining the file

The standard requires the final audit file to be **assembled within the period it sets after the date of the auditor's report**, and the firm's quality policy governs how long it is **retained**. After assembly, the working papers may not be deleted or discarded before the end of the retention period. If it is necessary to modify or add to the file after assembly, the reasons, who did it and who reviewed it must be recorded. Check the current text of ISA (UK) 230 and your firm's manual for the specific periods rather than relying on memory.`,
    },
    {
      kind: "md",
      md: `### Review: how to give and clear points

A good **review note** is specific, actionable and traceable: it names the working paper reference, says what is missing or wrong and what would resolve it. "Please improve" is useless; "Agree the 6 selected items to the post year-end receipts and conclude on cut-off" is useful.

A good **response** says what was done and where the evidence is. The reviewer then clears the point when satisfied and, if the answer changes the audit, makes sure the change flows to the conclusion, the summary of misstatements and the completion checklist. A well-run file has a clear status: no open points at the point the report is signed.`,
    },
  ],
  scenario: {
    title: "Reviewing the debtors working paper for Calder Fabrications Ltd",
    narrative: `Calder Fabrications Ltd is a Yorkshire-based manufacturer with turnover of about £6.4m and trade receivables of £428,900 at its year end. A trainee, Aisha, has prepared the trade receivables working paper (reference F10) and passed it to you, the audit manager, for review. It contains a pasted aged debtors listing, 12 items with ticks in a column, and the words "Debtors OK" at the bottom. The trial balance shows receivables of £431,100. There is no source noted for the listing, the ticks have no key, and no initials or dates appear. Nothing links to the risk assessment, where revenue cut-off and recoverability were noted as areas of focus.`,
    walkthrough: [
      {
        kind: "md",
        md: `**Step 1: what is it trying to prove?** Ask Aisha to state the objective at the top. Here: that receivables exist, are owned, are valued at the amount recoverable and are completely and properly recorded. Link it to the risks on the planning file (cut-off and recoverability).

**Step 2: where did the listing come from, and is it complete?** The listing totals £428,900 but the trial balance says £431,100. The difference of £2,200 is unexplained. A listing that has not been agreed to the ledger is not a reliable population, so any testing on it proves nothing about the balance. Ask for a reconciliation (for example, an unallocated credit or a journal posted directly to the control account) and for the source report details: system, report name, date and time it was run.

**Step 3: what was tested, and how were the 12 items chosen?** The ticks do not say. Ask for a key (for example: agreed to invoice and dispatch note; agreed to cash received after year end; confirmed direct with customer) and the basis of selection. Ask what proportion of the balance the 12 items cover and how the unselected items were considered (for example, scanned for old or unusually large balances).

**Step 4: what was found?** If a post year-end receipt exists for only some items, the others need alternative evidence (dispatch notes and invoices before the year end for existence and cut-off, and a view on recoverability). Ask for exceptions to be listed with their amounts and effect.

**Step 5: judgement on recoverability.** The aged analysis shows some old balances. Ask: what provision has the client made, how was it calculated, and is there anything on the file about the largest overdue customers? This is a judgement area, so the reasoning must be written down, together with any evidence of the customer's ability to pay.

**Step 6: the conclusion.** "Debtors OK" does not do the job. Ask for a conclusion that refers to the objective, the work done, the results and any unadjusted difference carried to the summary of misstatements.

**Step 7: sign-off.** The preparer initials and dates the paper; you initial and date your review. Your review notes go on the file as a record, and are cleared only when the answer, and any extra work, has been added.`,
      },
      {
        kind: "table",
        caption: "Review points raised on F10",
        head: ["Ref", "Point", "What would clear it"],
        rows: [
          ["1", "No objective or link to risks", "Add objective and assertions, cross-refer to the risk assessment"],
          ["2", "Listing £428,900 vs trial balance £431,100: £2,200 unexplained", "Reconcile; document the source and date of the report"],
          ["3", "Ticks have no key and selection basis is not stated", "Add key; state how and why the 12 items were chosen and the coverage"],
          ["4", "No results or exceptions recorded", "List exceptions, amounts and effect; extend work if needed"],
          ["5", "No work on recoverability of old balances", "Evaluate provision, with evidence and a documented judgement"],
          ["6", "No conclusion; no preparer or reviewer sign-off", "Write a proper conclusion; initial and date"],
        ],
      },
    ],
  },
  exercises: [
    {
      kind: "classify",
      id: "classify-file-elements",
      prompt:
        "A manager reviews a working paper and notes the following. Decide whether each is a documentation weakness the reviewer should raise, or an acceptable feature of a good working paper.",
      categories: ["Weakness: raise a review point", "Acceptable"],
      items: [
        { text: "A column of ticks with no legend explaining what each tick means", answer: 0, why: "Without a key the reader cannot tell what work was done." },
        { text: "A conclusion that links the work to the objective and states how any difference was dealt with", answer: 1 },
        { text: "A listing that has been agreed to the trial balance, with the report source and date noted", answer: 1, why: "Population completeness is evidenced." },
        { text: "A difference between the listing and the ledger noted as 'immaterial' with no reconciliation", answer: 0, why: "The reason for the difference must be understood and documented." },
        { text: "The preparer's and reviewer's initials and dates on the paper", answer: 1 },
        { text: "A working paper with no indication of which risk it addresses", answer: 0, why: "Work should be traceable to the risk it responds to." },
      ],
      explain:
        "ISA (UK) 230 is about enabling an experienced auditor with no previous connection to understand what was done, what was found and why. Features that support that are acceptable; features that leave the reader guessing need a review point.",
    },
    {
      kind: "numeric",
      id: "sample-coverage",
      prompt:
        "Calder's trade receivables listing totals £428,900. Aisha tested 12 items with a total value of £257,340 (all agreed to cash received after the year end). What percentage of the balance does the tested sample cover? Give your answer as a percentage to the nearest whole number.",
      answer: 60,
      tolerance: 0.5,
      unit: "%",
      working: "£257,340 / £428,900 = 0.6000 = **60%** coverage.",
      explain:
        "Coverage tells a reviewer how much of the balance has been directly evidenced and what is left to consider. It should be written on the file, together with what was done about the untested remainder. The number alone doesn't prove the balance is fairly stated.",
    },
    {
      kind: "mcq",
      id: "who-responsible",
      prompt:
        "Under ISA (UK) 220 (Revised July 2021), who has overall responsibility for managing and achieving quality on an audit engagement?",
      options: [
        "The audit manager, because they review the work",
        "The engagement partner",
        "The firm's compliance officer",
        "The engagement quality reviewer",
      ],
      answer: 1,
      explain:
        "The engagement partner takes overall responsibility. They can delegate tasks, but not that responsibility. The manager reviews and the engagement quality reviewer provides an objective check, but neither replaces the engagement partner's accountability.",
    },
    {
      kind: "multi",
      id: "good-conclusion",
      prompt: "Which of the following belong in the file to support a conclusion on a significant judgement, such as a bad debt provision? Select all that apply.",
      options: [
        "The evidence considered, including contradictory evidence",
        "The alternatives that were considered and why the chosen one was selected",
        "A statement that the director was happy with the figure",
        "The reasoning that links the evidence to the conclusion",
        "A record of anyone consulted and what they advised",
      ],
      answers: [0, 1, 3, 4],
      explain:
        "A significant judgement is evidenced by what was considered, what was rejected and why, and who was consulted. A management comment on its own is a representation, not audit evidence, and it does not show the auditor's own challenge.",
    },
    {
      kind: "mcq",
      id: "isqm-purpose",
      prompt: "What is the main focus of ISQM (UK) 1?",
      options: [
        "How to test a sample of debtors",
        "The firm's system of quality management, designed and operated on a risk-based approach",
        "The content of the audit report",
        "The rules on auditor independence for listed companies only",
      ],
      answer: 1,
      explain:
        "ISQM (UK) 1 is about the firm-level system: identifying quality risks and designing responses. Procedures such as debtor testing sit in the ISAs (UK), the report in ISA (UK) 700 and ethics in the FRC Ethical Standard.",
    },
  ],
  quiz: [
    {
      kind: "mcq",
      id: "q-230-test",
      prompt: "ISA (UK) 230 describes the audit documentation as sufficient when who can understand it?",
      options: [
        "The client's finance director",
        "An experienced auditor with no previous connection to the audit",
        "The engagement partner only",
        "Companies House",
      ],
      answer: 1,
      explain: "The standard uses an experienced auditor with no previous connection to the audit as the yardstick, so the file must stand alone.",
    },
    {
      kind: "mcq",
      id: "q-isqm2",
      prompt: "ISQM (UK) 2 mainly deals with which of the following?",
      options: [
        "Engagement quality reviews",
        "Audit sampling",
        "Group audits",
        "Accounting estimates",
      ],
      answer: 0,
      explain: "ISQM (UK) 2 covers engagement quality reviews and the reviewers. Sampling, group audits and estimates are covered in other ISAs (UK).",
    },
    {
      kind: "mcq",
      id: "q-supervision",
      prompt: "What should determine how much supervision and review a piece of work receives?",
      options: [
        "The length of the working paper",
        "Only the client's size",
        "The risk involved and the experience of the person who did the work",
        "Whether the work was done before the year end",
      ],
      answer: 2,
      explain: "Review is risk-based and adjusted for the experience of the preparer. A high-risk area prepared by a trainee needs more review than a routine area prepared by a manager.",
    },
    {
      kind: "mcq",
      id: "q-ticks",
      prompt: "A working paper has twelve ticks and no key. What is the best description of the problem?",
      options: [
        "Nothing, ticks are universal",
        "The reader cannot tell what work was done, so the evidence of the procedure is weak",
        "The ticks are too small",
        "The paper should be signed by the client",
      ],
      answer: 1,
      explain: "A tick without a key does not show the nature of the procedure. ISA (UK) 230 asks for the nature, timing and extent of procedures to be recorded.",
    },
    {
      kind: "mcq",
      id: "q-scepticism",
      prompt: "Which is the best example of professional scepticism being documented?",
      options: [
        "'Director confirmed the debtor will pay.'",
        "'Director said the debtor will pay; we agreed the post year-end receipt to the bank statement and noted that the payment arrived in full.'",
        "'Debtors reviewed.'",
        "'Nothing unusual noted.'",
      ],
      answer: 1,
      explain: "Scepticism shows in how you handled what you were told: you corroborated it. A bare management assertion, however confident, is not audit evidence.",
    },
    {
      kind: "mcq",
      id: "q-late-changes",
      prompt: "After the audit file has been assembled, a reviewer realises a missing working paper needs to be added. What should be recorded?",
      options: [
        "Nothing; just add it",
        "Backdate the paper to the report date",
        "The reasons for the addition, who made it and who reviewed it, and when",
        "Delete the file and start again",
      ],
      answer: 2,
      explain: "Late additions and changes must be traceable, with the reason and the people involved recorded. Backdating or silent changes undermine the integrity of the file.",
    },
  ],
  sources: [
    { label: "FRC: ISQM (UK) 1", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isqm-uk-1/" },
    { label: "FRC: ISQM (UK) 2", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isqm-uk-2/" },
    { label: "FRC: ISA (UK) 220 (Revised July 2021)", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-220/" },
    { label: "FRC: ISA (UK) 230 (Revised June 2016)", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-230/" },
    { label: "FRC: Ethical Standard for auditors", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/ethical-standard-for-auditors/" },
  ],
};
