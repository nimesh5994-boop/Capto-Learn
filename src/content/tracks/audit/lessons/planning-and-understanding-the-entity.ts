import type { Lesson } from "../../../types";

export const lesson: Lesson = {
  slug: "planning-and-understanding-the-entity",
  title: "Planning the audit and understanding the entity",
  level: "practitioner",
  minutes: 35,
  summary:
    "How to plan an audit of a private company: the overall strategy and detailed plan, the understanding of the entity, its framework and its system of internal control that ISA (UK) 315 requires, and how the plan is communicated to the team and to those charged with governance.",
  objectives: [
    "Distinguish the overall audit strategy from the detailed audit plan (ISA (UK) 300) and say what each covers",
    "List what ISA (UK) 315 expects you to understand about the entity, its environment and the applicable financial reporting framework",
    "Describe the five components of the entity's system of internal control and the role of IT and general IT controls",
    "Use preliminary analytical procedures to focus planning, and recognise the extra planning needed for first-year audits, groups and new systems",
    "Outline a planning memo and timetable, and know what to discuss with those charged with governance under ISA (UK) 260",
  ],
  body: [
    {
      kind: "md",
      md: `Planning is not a phase you finish before the real work. It is a continuing process that starts after the previous audit is completed (or on appointment) and runs until the report is signed. Good planning makes the audit **effective** (it focuses on what could be materially wrong) and **efficient** (it avoids wasted work).

*ISA (UK) 300* deals with planning. It expects the engagement partner and other key members of the team to be involved, and it divides planning into two documents, which on a small audit may be one short memo:

- The **overall audit strategy**: the scope, timing and direction of the audit. It sets the characteristics of the engagement, the reporting objectives, the important factors that shape the team's effort, and the nature, timing and extent of resources needed.
- The **audit plan** (detailed): the specific procedures for risk assessment, for further audit procedures in response to the assessed risks, and any other procedures needed to meet the standards.

The plan is updated as the audit proceeds. If you find something unexpected, you change the plan and write down why.`,
    },
    {
      kind: "table",
      caption: "What goes into the strategy and plan",
      head: ["Area", "Questions to settle", "Example for a small private company"],
      rows: [
        ["Scope", "Which framework (for example FRS 102 or UK-adopted IFRS)? Any group or component work? Any additional reporting?", "Single company, FRS 102 Section 1A or the full standard, no group"],
        ["Timing", "Year end, interim visits, stock count attendance, fieldwork, report deadline", "Year end, a pre-year-end visit, stock count, final fieldwork three weeks after the year end"],
        ["Direction", "Materiality, risk areas, extent of reliance on controls, use of IT specialists, use of data analysis", "Revenue and stock as key areas; controls testing where an efficient route"],
        ["Resources", "Who, how many days, what experience, what specialists", "Partner, manager, senior and a trainee, IT audit support for the new system"],
        ["Briefing", "How the team is told about the client, the risks and the budget", "Team meeting before fieldwork; planning memo circulated"],
      ],
    },
    {
      kind: "callout",
      tone: "tip",
      title: "Scale the plan to the audit",
      md: `ISA (UK) 300 is explicitly scalable. For a small, straightforward company the strategy might be a page and the plan a set of standard programmes tailored to the client. What matters is that the plan responds to the risks you identified. A generic programme with no link to the client's actual risks is the mark of poor planning, not of efficiency.`,
    },
    {
      kind: "md",
      md: `### Understanding the entity: the ISA (UK) 315 framework

*ISA (UK) 315 (Revised July 2020)*, effective for periods beginning on or after 15 December 2021, requires the auditor to perform risk assessment procedures to understand the entity and its environment, the applicable financial reporting framework and the entity's system of internal control. The point of this understanding is to give a basis for **identifying and assessing the risks of material misstatement**. That is the topic of the next lesson. Without it, any further work is guesswork.

The standard expects you to understand, in particular:

1. **The entity and its environment**: its organisational structure, ownership, governance and business model; the industry, regulatory and other external factors; and how it measures and reviews its financial performance. This includes how it uses IT in its business model.
2. **The applicable financial reporting framework** and the entity's accounting policies: how those policies fit the entity, whether they have changed and why, and how the entity applies the framework to its own transactions.
3. **The entity's system of internal control**, described below.

Risk assessment procedures include enquiries of management and others, **analytical procedures**, **observation and inspection**, and may use information from previous audits and from acceptance or continuance. Enquiry alone is not enough. Corroborate what you are told.`,
    },
    {
      kind: "md",
      md: `### The system of internal control: five components

ISA (UK) 315 (Revised July 2020) structures the understanding of internal control into five components.

| Component | What you are trying to understand | Typical small-company evidence |
|---|---|---|
| **Control environment** | Management's attitude to controls, integrity and ethical values, how governance oversees, and how responsibilities are assigned | The tone set by the owner-manager, whether anyone independent oversees the finance function, how competent the finance team is |
| **The entity's risk assessment process** | How management identifies business risks relevant to financial reporting and decides what to do about them | Often informal in small companies: ask the directors what keeps them awake |
| **The process to monitor the system of internal control** | How management checks that controls are working and fixes weaknesses | Management accounts review, exception reports, internal review of bank reconciliations |
| **The information system and communication** | How transactions are captured, processed and reported in the ledgers and the financial statements, and how roles are communicated | Walkthrough of sales to cash, purchases to payment, payroll; the journal process |
| **Control activities** | Controls directly relevant to risks of material misstatement: authorisation, reconciliations, segregation of duties, access controls | Approval limits, three-way match, bank reconciliation review, journal authorisation |

A distinction matters: the understanding of the first three components is mostly "indirect" (they set the context), while the information system and control activities are where specific controls over risks are identified. The standard requires the auditor to identify certain controls (for example, those addressing significant risks, journal entries and those for which substantive procedures alone cannot provide enough evidence) and to evaluate their design and whether they have been implemented. Evaluate design and implementation first; test operating effectiveness only if you plan to rely on the control to reduce substantive work, or if substantive procedures alone cannot give enough evidence.

**IT and general IT controls.** Most entities use IT, so the auditor must understand the IT environment relevant to the financial statements: the applications, the infrastructure, and who manages them. **General IT controls (GITCs)** support the continued effective operation of applications and typically cover access security, program change management and IT operations. Where the audit plans to rely on automated controls, report outputs or data, the GITCs over them matter, because an automated control is only reliable if the system around it is. In a small company running off-the-shelf accounting software, the work may be limited to understanding who has access, who can post and change, and whether reports used as evidence are complete and accurate. The key point is to recognise when the IT use creates a risk (for example, a **new system** bringing migration and cut-over risk) and to bring in specialist support where necessary.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Common mistakes in understanding the entity",
      md: `- **Copying last year's understanding forward** without checking what has changed. New systems, new staff, new products and new financing all create new risks.
- **Describing controls from the manual rather than from what happens.** A walkthrough of one transaction, from start to finish, shows what actually operates.
- **Treating informality as a weakness in itself.** A small owner-managed business may have effective, informal monitoring through the owner's close involvement. Assess it honestly, and also consider the risk of management override, which is higher where one person controls everything.
- **Testing controls the audit will not rely on.** If you do not intend to rely on it, evaluating design and implementation is normally enough.`,
    },
    {
      kind: "md",
      md: `### Preliminary analytical procedures

Analytical procedures at the planning stage compare current-year figures with prior years, budgets and industry expectations, and look at relationships between figures (for example, revenue against receivables, gross margin and payroll against headcount). They help you identify **unusual or unexpected relationships**, which may indicate risks of material misstatement. At the planning stage they are typically based on management accounts and so are fairly high-level, which means they help you **target** the risk assessment rather than provide audit evidence. Compare to an expectation you form *before* you look at the result; otherwise you are just describing numbers.

### First-year audits and opening balances

On a first-year audit, closing balances from the previous period are the opening balances. The auditor must obtain sufficient appropriate evidence that opening balances do not contain misstatements that materially affect the current period, that the prior period's closing balances were correctly brought forward, and that accounting policies are applied consistently. The extra work depends on the risk: reading the predecessor's report and, with permission, their working papers, testing material opening balances directly, and considering extra substantive work. Also consider the **professional clearance** and independence points on taking over the audit, and plan extra time because you know less about the client.

### Group audits and component auditors

Where the financial statements include **components** audited by someone else (a subsidiary or branch, for example), *ISA (UK) 600 (Revised September 2022)* applies, for periods commencing on or after 15 December 2023. In outline, the group engagement team is responsible for the group opinion, applies a risk-based approach to the group, decides what work is needed on components and by whom, and directs, supervises and reviews the component auditors' work and evaluates whether it is sufficient. The group team must be satisfied that component auditors are competent and understand what is wanted. Check the current standard for the detailed requirements.

### Communicating with those charged with governance

*ISA (UK) 260* requires the auditor to communicate with those charged with governance: for a private company usually the directors, or the audit committee if there is one. At the planning stage, that means telling them about the **auditor's responsibilities**, the **planned scope and timing** of the audit, and significant risks identified, so that they can raise anything relevant, such as concerns about management, fraud risks or changes in the business. At the end of the audit there is further communication of findings (covered in a later lesson). Planning communication should be two-way: it is an opportunity to learn.`,
    },
    {
      kind: "callout",
      tone: "rule",
      title: "Plan-to-risk: the thread through the audit",
      md: `Planning feeds the risk assessment (ISA (UK) 315), which drives the response (ISA (UK) 330), which is documented (ISA (UK) 230). If you cannot trace an audit procedure back to a risk, and each risk back to something you learned about the entity, the file has a gap.`,
    },
  ],
  scenario: {
    title: "Planning the audit of Harbourside Distribution Ltd",
    narrative: `Harbourside Distribution Ltd supplies catering equipment to restaurants and hotels from a warehouse in Bristol. Turnover for the year to 31 March 2027 is expected to be about £9.2m, with stock around £1.4m and 38 staff. The directors are two brothers who own all the shares. It is a continuing client, but on **1 October 2026** the company replaced its old accounts package and stock system with a new integrated finance and warehouse system. Data was migrated over a weekend, and the finance manager who led the project left in December. You are the audit manager planning the year-end audit. Your firm has not audited the system before.`,
    walkthrough: [
      {
        kind: "md",
        md: `**Step 1: update your understanding of the entity.** Hold a planning meeting with the directors and the finance team. Find out what changed: new system, new finance manager, any new customers or suppliers, financing changes, pricing or product changes. The new system and the departure of the person who led it are the two headline changes.

**Step 2: understand the framework and policies.** Check the accounting framework (here, FRS 102) and policies, in particular revenue recognition (point of delivery or collection by the customer) and stock valuation, and whether they changed with the new system, for example if the system uses a different costing basis.

**Step 3: understand the system of internal control.** Walk one sales transaction and one purchase through the new system, from order to cash or payment. Ask about **cut-over**: how the opening data were migrated, how they were reconciled to the old system's closing balances, and who signed that off. Find out who has access to post journals, change master data and edit stock, whether those rights are controlled, and how program changes are managed. Note that the control environment is shaped by two owner-managers, so management override needs specific attention.

**Step 4: preliminary analytics.** Prior year revenue was £9,200,000. The directors expect about 4% growth. Compare management accounts to expectation (see the exercise below), and look at gross margin by month, particularly around October, and at stock days. Differences from expectation are the starting point for questions, not conclusions.

**Step 5: decide on resources and specialists.** Because the audit has not seen this system before and migration is a risk, include an IT audit specialist for the system understanding and for testing reports or data conversions on which the audit will rely. Decide the team: partner, manager, senior and a trainee, and set budget hours with a higher share of senior time than last year.

**Step 6: decide the approach.** Provisionally: substantive approach for revenue and stock with testing of the data migration; controls evaluated where the standard requires it and tested only if the team intends to rely on them. Plan attendance at the year-end stock count, given the system change.

**Step 7: draft the memo and timetable, brief the team and communicate with the directors.** Send the directors a short planning letter covering responsibilities, scope, timing and the significant risks identified, and ask whether they are aware of anything else. Hold a team briefing that includes the risks, who is doing what, and the importance of challenge.`,
      },
      {
        kind: "table",
        caption: "Planning memo outline and timetable",
        head: ["Section / milestone", "Content", "Timing"],
        rows: [
          ["1. Client and engagement background", "Business, ownership, team, independence confirmed, previous audit issues", "Week of 11 Jan 2027"],
          ["2. Changes since last year", "New system from 1 Oct 2026, finance manager left, any new products or customers", "Week of 11 Jan 2027"],
          ["3. Framework and accounting policies", "FRS 102, revenue and stock policy, any changes", "Week of 11 Jan 2027"],
          ["4. Understanding internal control", "Five components, IT environment, cut-over, walkthrough results", "Week of 18 Jan 2027"],
          ["5. Preliminary analytics and initial risks", "Expectations, unusual movements, links to risk assessment", "Week of 18 Jan 2027"],
          ["6. Materiality and approach", "Set per firm methodology; extent of controls reliance", "Week of 25 Jan 2027"],
          ["7. Resources and budget", "Team, specialists, hours", "Week of 25 Jan 2027"],
          ["8. Timetable and deadlines", "Stock count 31 Mar 2027; fieldwork from late April 2027; clearance and sign-off; accounts filing deadline is 9 months after year end", "Agreed with client"],
          ["9. Communication with those charged with governance", "Planning letter and meeting", "Before fieldwork"],
        ],
      },
    ],
  },
  exercises: [
    {
      kind: "classify",
      id: "classify-components",
      prompt: "Match each observation at Harbourside to the component of the system of internal control it best illustrates.",
      categories: ["Control environment", "Information system and communication", "Control activities", "Monitoring of the system of internal control"],
      items: [
        { text: "The directors set a clear tone that errors must be reported and corrected", answer: 0 },
        { text: "Sales orders flow from the system to dispatch to invoicing, and are posted to the ledger and the financial statements", answer: 1, why: "This is how transactions are captured, processed and reported." },
        { text: "Journals above a set value are approved by a second person before posting", answer: 2, why: "A specific authorisation control." },
        { text: "The finance manager reviews exception reports each month and follows up unexplained items", answer: 3, why: "Management checking that the controls are working." },
        { text: "Staff understand their roles in the new system because management briefed them and set out responsibilities", answer: 0, why: "Assigning authority and responsibility is part of the control environment." },
      ],
      explain:
        "The control environment is about attitudes, governance and assignment of responsibilities. The information system is how transactions are processed and reported. Control activities are specific procedures that address risks. Monitoring is how management assesses whether the system is working over time.",
    },
    {
      kind: "numeric",
      id: "analytical-expectation",
      prompt:
        "Prior year revenue for Harbourside was £9,200,000. Directors expect 4% growth. Management accounts show current year revenue of £10,120,000. By how much does actual revenue exceed your expectation, in pounds?",
      answer: 552000,
      tolerance: 0.5,
      unit: "£",
      working: "Expected revenue = £9,200,000 × 1.04 = £9,568,000.\nDifference = £10,120,000 − £9,568,000 = **£552,000** above expectation.",
      explain:
        "The difference (about 5.8% of expectation) is unusual relative to the directors' own forecast. It is not evidence of error on its own, but it signals an area to ask about: price rises, volume, new customers, or cut-off and recording problems around the new system. Document the explanation and corroborate it.",
    },
    {
      kind: "numeric",
      id: "budget-hours",
      prompt:
        "The audit budget is 180 hours in total. The plan allocates 6% to the partner, 14% to the manager and 30% to the senior. How many hours remain for the trainee?",
      answer: 90,
      tolerance: 0.5,
      unit: "",
      working: "6% + 14% + 30% = 50% allocated.\nRemaining = 50% × 180 = **90 hours**.",
      explain:
        "A budget by grade shows whether senior and partner time are proportionate to the risk. If risk is higher this year (new system), a plan that allocates the same hours to the junior as in a low-risk year may mean too little senior review.",
    },
    {
      kind: "mcq",
      id: "when-reliance",
      prompt: "Which statement best describes the auditor's approach to testing the operating effectiveness of controls?",
      options: [
        "Always test every control in the system",
        "Never test controls in a small company",
        "Test operating effectiveness where the audit plans to rely on the control, or where substantive procedures alone cannot provide sufficient appropriate evidence",
        "Test only the controls that the client says are important",
      ],
      answer: 2,
      explain:
        "The auditor must understand controls and evaluate design and implementation in the required areas, but testing operating effectiveness is needed only where reliance is planned or where substantive procedures alone cannot give enough evidence. Automated controls, such as those in an integrated system, are a common case.",
    },
    {
      kind: "multi",
      id: "new-system-planning",
      prompt: "Which of the following are sensible planning responses to the new finance system at Harbourside? Select all that apply.",
      options: [
        "Ask how data were migrated and reconciled to the old system's closing balances",
        "Consider whether an IT audit specialist is needed",
        "Rely on last year's understanding of internal control",
        "Understand who has access to post journals and change master data",
        "Reduce the stock count attendance because the system tracks stock",
      ],
      answers: [0, 1, 3],
      explain:
        "A new system means risks around migration, access and changes. Last year's understanding is out of date. A system that records stock does not remove the need to check physical existence: the count is, if anything, more important when the stock records have just been migrated.",
    },
  ],
  quiz: [
    {
      kind: "mcq",
      id: "q-strategy-plan",
      prompt: "In ISA (UK) 300, what is the difference between the overall audit strategy and the audit plan?",
      options: [
        "They are the same thing",
        "The strategy sets scope, timing and direction; the plan sets out the specific procedures",
        "The strategy is for the client and the plan is for the team",
        "The plan is prepared after the audit",
      ],
      answer: 1,
      explain: "The strategy is the overall approach: scope, timing and direction. The plan is more detailed and covers the risk assessment procedures and the further audit procedures.",
    },
    {
      kind: "mcq",
      id: "q-315-edition",
      prompt: "Which edition of ISA (UK) 315 applies to periods beginning on or after 15 December 2021?",
      options: ["Revised July 2020", "Revised June 2016", "Revised March 2026", "Revised September 2022"],
      answer: 0,
      explain: "ISA (UK) 315 (Revised July 2020) is effective for periods beginning on or after 15 December 2021. Check the FRC page for the current edition.",
    },
    {
      kind: "mcq",
      id: "q-gitc",
      prompt: "What do general IT controls (GITCs) typically support?",
      options: [
        "The continued effective operation of IT applications and the reliability of automated controls and data",
        "The client's marketing",
        "The calculation of materiality",
        "The length of the audit report",
      ],
      answer: 0,
      explain: "GITCs such as access security and change management underpin the reliability of the applications. If they are weak, automated controls and system-generated reports may not be dependable.",
    },
    {
      kind: "mcq",
      id: "q-enquiry-alone",
      prompt: "Is enquiry of management alone sufficient as a risk assessment procedure?",
      options: [
        "Yes, if the director is experienced",
        "Yes, in a small company",
        "No, enquiries must be combined with other procedures, such as analytical procedures, observation or inspection",
        "Only for first-year audits",
      ],
      answer: 2,
      explain: "Enquiry is a starting point, but the auditor corroborates what they are told by other risk assessment procedures.",
    },
    {
      kind: "mcq",
      id: "q-group",
      prompt: "In a group audit under ISA (UK) 600 (Revised September 2022), who is responsible for the group opinion?",
      options: [
        "The component auditors",
        "The group engagement partner and team",
        "The parent company's directors alone",
        "Companies House",
      ],
      answer: 1,
      explain: "The group engagement team is responsible for the group audit opinion. It directs, supervises and reviews component auditors' work and evaluates whether it is sufficient.",
    },
    {
      kind: "mcq",
      id: "q-tcwg",
      prompt: "What should the auditor communicate to those charged with governance at the planning stage (ISA (UK) 260)?",
      options: [
        "Nothing until the audit ends",
        "The auditor's responsibilities, the planned scope and timing, and significant risks, and invite their input",
        "Only the audit fee",
        "The draft audit opinion",
      ],
      answer: 1,
      explain: "Planning communication covers responsibilities, scope and timing, and significant risks, and gives those charged with governance a chance to raise matters relevant to the audit.",
    },
  ],
  sources: [
    { label: "FRC: ISA (UK) 300 Planning an audit of financial statements", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-300/" },
    { label: "FRC: ISA (UK) 315 (Revised July 2020)", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-315/" },
    { label: "FRC: ISA (UK) 260 Communication with those charged with governance", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-260/" },
    { label: "FRC: ISA (UK) 510 Initial audit engagements: opening balances", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-510/" },
    { label: "FRC: ISA (UK) 520 Analytical procedures", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-520/" },
    { label: "FRC: ISA (UK) 600 (Revised September 2022)", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-600/" },
  ],
};
