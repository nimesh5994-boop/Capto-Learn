import type { Lesson } from "../../../types";

export const lesson: Lesson = {
  slug: "audit-reports-and-modified-opinions",
  title: "The audit report: opinions, modifications and reporting by exception",
  level: "advanced",
  minutes: 40,
  summary:
    "The structure of the UK auditor's report under ISA (UK) 700, who signs it and what is published, the Companies Act matters it covers, modified opinions under ISA (UK) 705, emphasis of matter and other matter paragraphs, and how to choose the right opinion from a set of facts.",
  objectives: [
    "Describe the sections of a UK auditor's report on a private company's financial statements and what each is for",
    "State who signs the report, how the senior statutory auditor is named and what appears on published and filed copies",
    "List the matters the Companies Act requires the auditor to cover and the matters reported by exception",
    "Choose between unmodified, qualified, adverse and disclaimer of opinion using the cause and pervasiveness decision table",
    "Distinguish a modified opinion from an emphasis of matter or other matter paragraph, and know when key audit matters arise",
  ],
  body: [
    {
      kind: "md",
      md: `The audit report is the one product that the outside world sees. Everything on the file exists to support what it says, and a mistake in it (the wrong opinion, a missing section, the wrong date) can be as damaging as a mistake in the work. This lesson is about structure and decision-making: what goes in, what each opinion type means and how to pick the right one.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Two texts of ISA (UK) 700: know which one applies",
      md: `The text in force is **ISA (UK) 700 (Revised November 2019)**. A **Revised May 2026** text was published by the FRC on 24 June 2026 and applies to periods commencing on or after **15 December 2026**. On the date of writing it is not yet effective for any period.

This lesson teaches the in-force structure in principle. For periods starting on or after 15 December 2026, read the May 2026 text on the FRC site and update your report template. The same date applies to the 2026 revisions of ISA (UK) 570 and ISA (UK) 240.`,
    },
    {
      kind: "table",
      caption: "The structure of the UK auditor's report on the financial statements of a private company (in-force text, in principle)",
      head: ["Section", "What it does"],
      rows: [
        ["Opinion", "States the entity, the financial statements audited (by name and period), and the opinions: that they give a true and fair view, are properly prepared in accordance with the applicable framework, and comply with the Companies Act 2006"],
        ["Basis for opinion", "States that the audit was conducted in accordance with ISAs (UK), refers to the auditor's responsibilities section, confirms independence and ethical compliance, and says whether the evidence obtained is sufficient and appropriate"],
        ["Conclusions relating to going concern", "Reports on the auditor's conclusion on the directors' use of the going concern basis, and whether a material uncertainty was identified. A material uncertainty with adequate disclosure appears in its own section (ISA (UK) 570)"],
        ["Other information", "Identifies the other information (for example the directors' report) and says the auditor has not audited it, nor expresses an opinion on it, apart from the opinions the law requires"],
        ["Opinions on other matters prescribed by the Companies Act 2006", "States whether the directors' report (and strategic report, if any) is consistent with the financial statements and prepared in accordance with legal requirements. The consistency statement is verified on gov.uk; check the current text for the further wording"],
        ["Matters on which we are required to report by exception", "Reports where adequate accounting records were not kept, or where the auditor did not receive all the information and explanations needed. Check the current text for the further matters"],
        ["Responsibilities of the directors", "Explains directors' responsibility for the financial statements, internal control and the going concern assessment"],
        ["Auditor's responsibilities", "Explains the objectives of the audit, reasonable assurance, and the auditor's responsibilities, including on irregularities and fraud"],
        ["Use of the report", "States that the report is made solely to the company's members as a body, for the purposes the Companies Act sets out"],
        ["Signature and date", "The senior statutory auditor signs in their own name on behalf of the firm, with the firm's name as statutory auditor, address and date"],
      ],
    },
    {
      kind: "md",
      md: `### What the Companies Act requires the report to cover

The gov.uk description of the audit report lists these contents: identification of the accounts audited; the scope, the auditing standards and the reporting framework used; an opinion that the accounts comply with the **Companies Act 2006**; an opinion that they give a **true and fair view**; and a statement whether the **directors' report and any strategic report are consistent with the accounts**. Those are the matters the auditor affirmatively opines on.

The auditor also reports **by exception**, which means the report says something only if there is a problem. The verified matters are:

- **Adequate accounting records** were not kept; and
- The auditor **did not receive all the information and explanations** needed for the audit.

The report must say so when either applies. Further matters (for example, on directors' remuneration disclosures, or where the accounts are not in agreement with the records) appear in the standard UK report wording, but check the current text of the standard and the Companies Act rather than relying on a list from memory.`,
    },
    {
      kind: "callout",
      tone: "rule",
      title: "Who signs, and what readers see",
      md: `- The **senior statutory auditor** signs and dates the original report **in their own name, on behalf of the firm**.
- **Published copies** must state the **senior statutory auditor's name**.
- **Copies filed at Companies House** state the **firm and the senior statutory auditor**, and **do not have to be signed**.
- The name can be left off published copies only where the company has passed a **special resolution** under **section 506**, and the report must then say so.

Do not confuse "the person who signs" with "the engagement partner": the senior statutory auditor is the person who has been designated as such for the audit. Only an individual who holds a current audit-practising certificate from a recognised supervisory body can act as one.`,
    },
    {
      kind: "md",
      md: `### Modified opinions: ISA (UK) 705

Most reports have an **unmodified** (clean) opinion. An opinion is **modified** when one of two things is true, and you then decide how serious it is.

**The two causes**

1. **Material misstatement.** The financial statements are materially misstated: for example a figure is wrong, a policy is inappropriate or a required disclosure is missing or misleading.
2. **Inability to obtain sufficient appropriate audit evidence.** A limitation on the scope of the audit, whether imposed by management or the circumstances, stops you getting the evidence needed to conclude, and alternative procedures cannot fill the gap.

**Pervasiveness.** This is the judgement that decides how severe the modification is. Effects are pervasive where they are not confined to particular items, accounts or disclosures; or, if confined, they represent or could represent a substantial proportion of the financial statements; or, in relation to disclosures, are fundamental to the users' understanding of the financial statements.`,
    },
    {
      kind: "table",
      caption: "Decision table: cause and pervasiveness decide the opinion",
      head: ["Cause", "Material but not pervasive", "Material and pervasive"],
      rows: [
        ["Financial statements are materially misstated", "**Qualified** opinion: 'except for' the effect of the matter", "**Adverse** opinion: financial statements do not give a true and fair view"],
        ["Unable to obtain sufficient appropriate evidence (limitation on scope)", "**Qualified** opinion: 'except for' the possible effects of the matter", "**Disclaimer of opinion**: no opinion is expressed. Consider whether to resign where practicable"],
      ],
    },
    {
      kind: "md",
      md: `**What changes in the report.** The opinion section is headed *Qualified opinion*, *Adverse opinion* or *Disclaimer of opinion*. The **Basis for opinion** section becomes *Basis for qualified opinion* (and so on) and explains the matter and, for a misstatement, quantifies the effect where practicable. If you disclaim, you say you were not able to obtain sufficient appropriate evidence to provide a basis for an opinion, and that is a statement, not an opinion. A disclaimer is the correct outcome when the limitation is pervasive. It is not a way of getting out of a hard audit.

**Management's response matters.** If management imposes a limitation after you are appointed and will not remove it, you consider the implications. A limitation that is both imposed by management and likely to be pervasive may mean withdrawal where the law permits, and you communicate with those charged with governance.`,
    },
    {
      kind: "md",
      md: `### Emphasis of matter and other matter paragraphs: ISA (UK) 706

These **do not modify the opinion**. An **emphasis of matter** paragraph refers to something already **properly presented or disclosed** in the financial statements which is of such importance that it is fundamental to users' understanding (for example a major uncertainty about the outcome of litigation, or a significant event after the year end). An **other matter** paragraph refers to a matter **not presented or disclosed** in the financial statements which is relevant to users' understanding of the audit, the auditor's responsibilities or the report, for example where the prior year's financial statements were audited by another auditor.

Two rules to remember. First, an emphasis of matter paragraph is **never a substitute for a modified opinion**: if the disclosure is inadequate, you modify. Second, a material uncertainty related to going concern has its own section and is not an emphasis of matter.

### Key audit matters: ISA (UK) 701

Key audit matters are those the auditor judges to have been of most significance in the audit, and the report describes them and how they were addressed. They are **required for listed entities**, and also arise where the law or the engagement requires them, or where the auditor chooses to include them. For most private-company audits they do not appear, so check whether the client's circumstances bring them in, and see the standard for details.`,
    },
    {
      kind: "md",
      md: `### Comparatives, opening balances and the report date

- **Comparatives (ISA (UK) 710).** The audit opinion covers the current period's financial statements, but the corresponding figures are part of them. If the prior period's figures contain a material misstatement that has not been corrected, or have been audited by someone else, the report deals with that. When the previous period was audited by a predecessor, consider whether an other matter paragraph is needed.
- **Opening balances in a first-year audit (ISA (UK) 510).** You must obtain sufficient appropriate evidence that opening balances do not contain misstatements that materially affect the current period. If you cannot, you have a limitation on scope for that item.
- **The report date.** The report is dated no earlier than the date on which you have obtained sufficient appropriate evidence on which to base the opinion, including evidence that those with the recognised authority have taken responsibility for the financial statements. That is why the report date follows the completion work: reviews, representations, subsequent events up to the report date and the directors' approval.

### Modified reports and Companies House

The consequences of a modified audit report for filing and for the company's other obligations are a legal question. The checks behind this lesson did not cover whether a qualified report changes anything at Companies House, so do not advise a client on it from memory: read the Companies House guidance and the relevant sections of the Act first. What is clear is that the report must be accurate whatever the filing consequences.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Common mistakes",
      md: `- Using an emphasis of matter paragraph when the right answer is a qualification (inadequate disclosure).
- Giving a qualified opinion where the facts are pervasive, or a disclaimer where the effect is confined.
- Forgetting that a disclaimer and an adverse opinion are about two different causes: a limitation versus a misstatement.
- Signing or dating the report before the completion steps are cleared.
- Omitting the senior statutory auditor's name from published copies without a section 506 special resolution.
- Forgetting the by-exception statements when records are inadequate. A clean opinion on a company with inadequate records is not possible.`,
    },
  ],
  scenario: {
    title: "Three fact patterns, three opinions",
    narrative: `You are the manager reviewing three completed audits ahead of partner sign-off. Overall materiality is shown for each. For every one, decide the correct type of report and explain why.

**Pattern A: Dunmore Logistics Ltd (materiality £120,000).** The company lent **£210,000** to a business controlled by one of its directors during the year. The loan is on commercial terms, is recorded in the ledger, but is **not disclosed** as a related-party transaction. The directors refuse to add the note. Everything else in the financial statements is fairly stated.

**Pattern B: Fenwick Fabrics Ltd (materiality £85,000).** The auditor was not able to attend the year-end stock count at the company's **overseas warehouse**, which holds stock of **£340,000** (about 9% of total assets). Management refused to allow an auditor to attend on the date, the stock has moved since, and no alternative procedure (such as roll-back from a later count, or third-party records) gives reliable evidence. All the rest of the audit is satisfactory.

**Pattern C: Marlow Developments Ltd (materiality £200,000).** The company recognised all income on its long-term contracts when they were signed instead of as work was done. The effect is to overstate turnover, profit, debtors and equity, and understate deferred income. The overstatement is about **£4.2m** in total, over half of reported net assets. Management says its policy is "industry practice" and will not change it.`,
    walkthrough: [
      {
        kind: "md",
        md: `**Pattern A: cause is a misstatement (omitted disclosure).** The omitted note is material, since £210,000 exceeds £120,000 materiality, but it affects a single disclosure. The financial statements are otherwise fairly stated, so the effect is **not pervasive**. The result is a **qualified opinion** ("except for"). Include the omitted information in the basis for qualified opinion where practicable, since the directors have not given it, and say the financial statements do not disclose the loan and its terms. An emphasis of matter paragraph would be wrong because the matter is not disclosed in the financial statements. Also consider whether the omission affects any matters reported by exception.

**Pattern B: cause is inability to obtain evidence.** The possible effect is material (stock of £340,000 against materiality of £85,000), but it is confined to a single balance and the rest is satisfactory. It is **not pervasive**. The result is a **qualified opinion** ("except for the possible adjustments, if any, that might have been found to be necessary had we been able to attend the count"). Report the limitation in the basis section. Consider also the by-exception statement: if the lack of access also means you did not receive all the information and explanations you needed, the report must say so. Communicate the limitation to those charged with governance.

**Pattern C: cause is a misstatement, and it is pervasive.** £4.2m is many times materiality, it affects turnover, profit, debtors, deferred income and equity, and it is more than half of net assets. It is not confined to particular items and it would mislead a reader about the company's whole performance. The result is an **adverse opinion**: the financial statements do not give a true and fair view. A qualified opinion would understate the problem.`,
      },
      {
        kind: "table",
        caption: "Summary of the three decisions",
        head: ["Pattern", "Cause", "Pervasive?", "Opinion"],
        rows: [
          ["A: undisclosed related-party loan", "Misstatement (omitted disclosure)", "No", "Qualified"],
          ["B: stock count access denied", "Inability to obtain evidence", "No", "Qualified (limitation)"],
          ["C: income recognised up front", "Misstatement", "Yes", "Adverse"],
        ],
      },
      {
        kind: "md",
        md: `**What would change the answer?** If in Pattern B the stock were most of the company's assets and the company's main activity, the possible effect would be pervasive and the right outcome would be a **disclaimer of opinion**. If Pattern A's director had provided the note, the opinion would be unmodified. A reviewer should always test the decision by asking two questions in order: what is the cause, and is it pervasive?`,
      },
    ],
  },
  exercises: [
    {
      kind: "classify",
      id: "classify-opinion-type",
      prompt:
        "Choose the correct opinion for each fact pattern. Assume the amounts are material and that, unless stated, nothing else is wrong.",
      categories: ["Unmodified", "Qualified (except for)", "Adverse", "Disclaimer of opinion"],
      items: [
        { text: "A confined misstatement: stock of one product line is overstated by more than materiality, all else is fair", answer: 1, why: "Material misstatement, not pervasive: qualified." },
        { text: "Management restricts access to nearly all accounting records and the auditor cannot audit any significant balance", answer: 3, why: "Inability to obtain evidence, pervasive: disclaimer." },
        { text: "Group-wide revenue recognition is wrong and affects turnover, profit, debtors and equity throughout the financial statements", answer: 2, why: "Material misstatement, pervasive: adverse." },
        { text: "The auditor could not confirm one bank account with a material balance; all other evidence is satisfactory", answer: 1, why: "Limitation, material but not pervasive: qualified." },
        { text: "A going concern material uncertainty is fully and adequately disclosed in the notes", answer: 0, why: "Unmodified, with a separate Material uncertainty related to going concern section." },
        { text: "A required note on a single related-party loan is omitted, the amount is material, and everything else is fairly stated", answer: 1, why: "Material misstatement by omitted disclosure, confined to one note: qualified." },
      ],
      explain:
        "Ask what caused the problem (a misstatement or a limitation) and whether the effect is pervasive. Misstatement leads to qualified or adverse; limitation leads to qualified or disclaimer. A properly disclosed uncertainty does not modify the opinion.",
    },
    {
      kind: "mcq",
      id: "ssa-signing",
      prompt: "Who signs the original auditor's report, and in what name?",
      options: [
        "Any partner, in the firm's name only",
        "The senior statutory auditor, in their own name on behalf of the firm",
        "The company's directors",
        "The audit junior who prepared the file",
      ],
      answer: 1,
      explain:
        "The senior statutory auditor signs and dates the original in their own name on behalf of the firm. Published copies state the senior statutory auditor's name; filed copies state the firm and the senior statutory auditor and need not be signed.",
    },
    {
      kind: "mcq",
      id: "name-omitted",
      prompt:
        "A company asks that the senior statutory auditor's name be left off the published copies of the report. When can this be done?",
      options: [
        "Whenever the directors prefer",
        "Only if the company has passed a special resolution under section 506, and the report must say so",
        "Only if the audit was not qualified",
        "Never, under any circumstances",
      ],
      answer: 1,
      explain:
        "The name can be omitted from published copies only under a special resolution (section 506), and the report must state that the name has been omitted.",
    },
    {
      kind: "multi",
      id: "by-exception",
      prompt:
        "Which of these must be reported by exception on the verified description of the UK audit report? Select all that apply.",
      options: [
        "Adequate accounting records were not kept",
        "The auditor did not receive all the information and explanations needed",
        "The company made a loss",
        "The directors chose not to pay a dividend",
        "A particular supplier was late in paying",
      ],
      answers: [0, 1],
      explain:
        "The verified by-exception statements are inadequate accounting records and not receiving all the information and explanations needed. A loss, a dividend decision or a late payer are not matters the auditor reports by exception.",
    },
    {
      kind: "mcq",
      id: "emphasis-vs-qualified",
      prompt:
        "A note about a major uncertainty on a court case is fully and properly disclosed. Which report treatment is appropriate if you want to draw the reader's attention to it?",
      options: [
        "A qualified opinion",
        "An emphasis of matter paragraph, with an unmodified opinion",
        "A disclaimer of opinion",
        "An adverse opinion",
      ],
      answer: 1,
      explain:
        "Emphasis of matter points to a matter that is adequately presented or disclosed and fundamental to users' understanding. It does not modify the opinion. If disclosure were inadequate, a modification would be needed.",
    },
  ],
  quiz: [
    {
      kind: "mcq",
      id: "q-700-edition",
      prompt: "Which text of ISA (UK) 700 is in force for a year ending in 2026?",
      options: [
        "Revised May 2026, in force from publication",
        "Revised November 2019; the May 2026 text applies to periods commencing on or after 15 December 2026",
        "Revised 2013",
        "ISA (UK) 700 has been withdrawn",
      ],
      answer: 1,
      explain: "The November 2019 text is in force. The May 2026 revision was published on 24 June 2026 and applies to periods commencing on or after 15 December 2026.",
    },
    {
      kind: "mcq",
      id: "q-qualified-cause",
      prompt: "A material misstatement that is confined to one balance gives rise to:",
      options: ["An adverse opinion", "A disclaimer", "A qualified opinion", "An emphasis of matter"],
      answer: 2,
      explain: "Material but not pervasive misstatement: qualified. If it were pervasive, the opinion would be adverse.",
    },
    {
      kind: "mcq",
      id: "q-disclaimer",
      prompt: "When is a disclaimer of opinion the right outcome?",
      options: [
        "When the auditor cannot obtain sufficient appropriate evidence and the possible effects are material and pervasive",
        "When the financial statements are materially and pervasively misstated",
        "When management disagrees with the auditor",
        "When the audit has taken longer than planned",
      ],
      answer: 0,
      explain: "A disclaimer follows a limitation with pervasive possible effects. A pervasive misstatement gives an adverse opinion.",
    },
    {
      kind: "mcq",
      id: "q-filed",
      prompt: "A copy of the audit report filed at Companies House:",
      options: [
        "Must be signed by the senior statutory auditor",
        "States the firm and the senior statutory auditor and need not be signed",
        "Must be signed by every director",
        "Must not include the opinion",
      ],
      answer: 1,
      explain: "Filed copies state the firm and the senior statutory auditor and do not have to be signed. Published copies state the senior statutory auditor's name.",
    },
    {
      kind: "mcq",
      id: "q-report-date",
      prompt: "Why does the audit report date follow the completion work?",
      options: [
        "The date is set by the year end only",
        "It cannot be earlier than the point at which sufficient appropriate evidence has been obtained to support the opinion",
        "Companies House sets the date",
        "The date is chosen by the directors",
      ],
      answer: 1,
      explain: "The report is dated once sufficient appropriate evidence has been obtained, which includes the completion procedures and the directors taking responsibility for the financial statements.",
    },
    {
      kind: "mcq",
      id: "q-kam",
      prompt: "Key audit matters (ISA (UK) 701) are:",
      options: [
        "Required in every private company audit",
        "Required for listed entities and where the law or engagement requires them, or the auditor chooses to include them",
        "Only given in a disclaimer",
        "Included in the management letter only",
      ],
      answer: 1,
      explain: "They are a feature of listed-entity reports and arise elsewhere only where required or chosen.",
    },
  ],
  sources: [
    { label: "FRC: ISA (UK) 700 Forming an opinion and reporting on financial statements", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-700/" },
    { label: "FRC: ISA (UK) 705 Modifications to the opinion in the independent auditor's report", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-705/" },
    { label: "FRC: ISA (UK) 706 Emphasis of matter and other matter paragraphs", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-706/" },
    { label: "FRC: ISA (UK) 701 Communicating key audit matters", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-701/" },
    { label: "FRC: ISA (UK) 710 Comparative information", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-710/" },
    { label: "Life of a company: annual requirements, part 1 accounts (gov.uk)", url: "https://www.gov.uk/government/publications/life-of-a-company-annual-requirements/life-of-a-company-part-1-accounts" },
  ],
  review: { status: "draft" },
};
