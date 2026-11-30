import type { Lesson } from "../../../types";

export const lesson: Lesson = {
  slug: "engagement-acceptance-and-the-engagement-letter",
  title: "Accepting an audit engagement and the engagement letter",
  level: "foundation",
  minutes: 30,
  summary:
    "How a firm decides whether to take on an audit, what ISA (UK) 210 expects before the work starts, what goes in the engagement letter, and how appointment, removal and resignation work for a private company's auditor.",
  objectives: [
    "List the acceptance procedures: integrity, competence and resources, independence, client due diligence and professional clearance",
    "Explain the preconditions for an audit under ISA (UK) 210",
    "Set out the main contents of an audit engagement letter and when to reissue it",
    "Describe how a private company's auditor is appointed, re-appointed, removed or resigns, including the statement of circumstances",
    "Connect acceptance decisions to firm-level quality management (ISQM (UK) 1) and ISA (UK) 220",
  ],
  body: [
    {
      kind: "md",
      md: `The riskiest moment in an audit relationship is often the start. A firm that takes on a client with dishonest management, an unrealistic expectation of what an audit is, or a problem that has already driven another auditor away, can find itself exposed to regulatory, legal and reputational risk long before it signs an opinion. **Acceptance** is the structured process of deciding whether to take on (or continue) an audit. **ISA (UK) 210**, *Agreeing the terms of audit engagements*, deals with the agreement the firm reaches with the client; the wider acceptance and continuance decision sits within the firm's quality management system.

Written well, the engagement letter also protects the client: it states what the audit will and will not do, who is responsible for what, and what the report will look like.`,
    },
    {
      kind: "md",
      md: `### Acceptance procedures

Before accepting a new audit, or continuing an existing one, firms normally work through these questions:

1. **Integrity of the client and its management.** Is there anything about the owners' and directors' honesty, reputation or record (including with HMRC, lenders or regulators) that raises doubt? Ask around, search public sources and speak to the previous auditor. Management integrity affects whether you can rely on the explanations and representations you will be given.
2. **Competence, capability and resources.** Does the firm have people with the right skills and knowledge of the sector, enough staff at the right times, and time to meet the deadline? An audit of a manufacturer with stock and costing issues needs different skills from a services business.
3. **Independence and ethics.** Complete the independence checks covered in the previous lesson: financial interests, relationships, other services, fees and conflicts. Identify any threat, decide on safeguards, and document it, before you accept.
4. **Client due diligence under the money laundering regulations.** Audit firms are in the regulated sector for anti-money laundering purposes. They must identify and verify the client and its beneficial owners and understand the nature of the business, proportionate to the risk, and have a risk assessment on file. Follow the firm's AML policy and your professional body's guidance.
5. **Professional clearance with the previous auditor.** With the **client's permission**, the proposed auditor contacts the outgoing one to ask whether there is any professional reason for not accepting the appointment, and whether the incumbent has anything the firm should know. If the client will not permit contact, that is a red flag; the firm should consider carefully whether to accept at all.
6. **Risk assessment of the engagement.** Combine the above into a conclusion on the level of risk (for example "normal" or "higher") and the extent of partner and review involvement, and record who approved it.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Do not let commercial pressure skip a step",
      md: `A common failing is to accept first and run the checks later because the client is keen to start, the fee is attractive or the deadline is close. The checks must be completed **before** accepting. If something comes to light after acceptance that would have led the firm to decline, the firm needs to consider whether it can continue, and the matter must be documented and escalated.`,
    },
    {
      kind: "md",
      md: `### Preconditions for an audit (ISA (UK) 210)

Before agreeing to an audit, the auditor establishes that the conditions for it exist. In outline:

- **The financial reporting framework is acceptable.** For a UK private company this will normally be FRS 102 (or FRS 101, FRS 105 or UK-adopted international accounting standards where appropriate), prepared under the Companies Act, to give a true and fair view. If the framework is unsuitable, an audit cannot be agreed in a form that meets the user's needs.
- **Management acknowledges and understands its responsibilities.** In broad terms: to prepare the financial statements in accordance with the framework; to maintain the internal control it determines is needed so that the statements are free from material misstatement; and to give the auditor access to all the relevant information, additional information requested, and unrestricted access to people within the entity from whom evidence is needed.
- **There is no limitation on scope that would make an opinion impossible.** If management imposes a limitation before acceptance, such as refusing to let you attend the stock count or contact certain parties, the auditor should usually decline a limited audit that is a statutory engagement, because a disclaimer of opinion cannot satisfy the legal requirement for an audit.

If the preconditions are not met, the auditor does not accept the engagement unless required to by law. Where law or regulation requires the audit, the firm considers what the legal consequences are of proceeding.`,
    },
    {
      kind: "table",
      caption: "What the engagement letter should contain",
      head: ["Section", "What it says"],
      rows: [
        ["Objective and scope", "That the audit is a statutory audit under the Companies Act and is carried out in accordance with ISAs (UK), and its scope"],
        ["Responsibilities of the directors", "Preparing accounts that give a true and fair view; keeping adequate accounting records; internal control; giving the auditor full access and information; fraud and compliance with laws"],
        ["Responsibilities of the auditor", "Obtaining reasonable assurance, forming and reporting an opinion, the limits of an audit (including its inherent limitations), and the duties to report by exception"],
        ["Reporting framework", "The financial reporting framework (for example FRS 102) and the Companies Act"],
        ["Form and content of the report", "The expected form of the audit report and the possibility that the opinion or wording may need to change if circumstances require it"],
        ["Other reporting", "Reports by exception (for example if accounting records were not kept or the information and explanations needed were not received) and communications with those charged with governance"],
        ["Practicalities", "Timetable, access, fees and the basis on which they are charged, use of the firm's other services, any use of experts or other firms, limitation of liability if agreed, and the firm's data and complaints terms"],
      ],
    },
    {
      kind: "callout",
      tone: "tip",
      title: "Written, signed and specific",
      md: `Get the letter **signed by a director** (not just emailed) before the work starts. A signed letter is evidence that management understands its own responsibilities, which is the second precondition. Use plain wording about reasonable assurance: it is the best defence against the expectation gap.`,
    },
    {
      kind: "md",
      md: `### Recurring audits

For a continuing client the firm does not normally issue a new letter every year, but it must consider whether the existing one still fits. Circumstances that suggest **reissuing or amending** the letter include: a change in the nature or size of the business; a change in ownership or senior management; a change in the financial reporting framework or applicable law; a change in the terms or scope of the engagement (for example a new group structure or added services); and any indication that management has misunderstood its responsibilities. Many firms also reissue or reconfirm on a routine cycle. The firm should record that it considered the point each year.

### Appointment, re-appointment and removal (private companies)

- The **directors** make the **first** appointment of the auditor of a private company.
- After that the **members** appoint or re-appoint the auditor, by written resolution or at a meeting, within **28 days** of the accounts being sent to members. If the auditor is not re-appointed, the existing auditor stays in office.
- Members holding **5%** (or fewer if the articles say so) can force a resolution to remove the auditor. Removal needs **28 days' notice**, and the company must file form **AA03** within **14 days**.

### When an auditor leaves

When an auditor ceases to hold office, whether by resignation, removal or not seeking re-appointment, they must deliver to the company's registered office a **statement of the reasons** for ceasing (and of any other matters the members and creditors should know about), with some exceptions: for example a company exempt from audit that says so on its balance sheet, or a company in liquidation. The company sends a copy to the members, unless it is not a public interest entity and the auditor says no reasons need to be raised. If no court application follows within **21 days**, the auditor must send a copy to **Companies House** within a further **7 days**.

For the **proposed** auditor, this is why professional clearance matters. The previous auditor's statement and any answers they give are a primary source for what has gone wrong.`,
    },
    {
      kind: "md",
      md: `### How quality management affects acceptance

**ISQM (UK) 1** (issued July 2021, effective 15 December 2022) requires every audit firm to design, implement and operate a **system of quality management**. In principle, that includes policies for deciding whether to accept or continue client relationships and specific engagements, based on the firm's capacity, ethical requirements and the integrity of the client. **ISA (UK) 220 (Revised July 2021)**, which applies for periods commencing on or after 15 December 2022, makes the **engagement partner** responsible for the overall quality of the engagement and for checking that the firm's acceptance and continuance procedures have been followed, and that conclusions reached are appropriate.

For you as a trainee this means: do not treat acceptance as a form to be signed. The firm's quality management system sets its policies; the engagement partner is accountable for applying them; and your documentation is the evidence that they were applied.`,
    },
  ],
  scenario: {
    title: "Tamworth Precision Castings Ltd: a prospective new audit client",
    narrative: `Tamworth Precision Castings Ltd is a family-owned manufacturer of metal components with turnover of about £22m, 85 employees and a balance sheet of £12m, so it is outside the audit exemption and requires a statutory audit. Its owner and managing director, Gordon Tamworth, holds 75% of the shares, and his daughter holds the rest.

Gordon approached your firm, Hale & Frost LLP, in November. Your firm audits mid-size private companies in the Midlands. The partner, Anita, asks you to prepare the acceptance file.

Facts gathered so far:
- The company's previous auditors resigned in the spring. Gordon says "it was a fee dispute" but is **reluctant** to give permission to contact them.
- In the first meeting Gordon said he wanted "an audit that doesn't hold things up", and asked if the firm "could sign the report before the stock count if the numbers look right".
- Gordon's family pays rent to a property company he owns for the factory. It is not mentioned in last year's accounts.
- The finance director left six months ago. The remaining team is a part-qualified accountant and a bookkeeper.
- The firm has capacity, a manufacturing specialist, and no existing relationship with the family.`,
    walkthrough: [
      {
        kind: "md",
        md: `**Step 1: Preconditions.** The framework (FRS 102 under the Companies Act) is suitable. But the comment about signing before the stock count suggests **management does not yet understand its responsibilities** or the scope of an audit: the auditor must be able to obtain sufficient appropriate evidence, including attendance at the stock count or other procedures over stock. An audit cannot be limited in advance. Note this and address it in the engagement letter and a face-to-face meeting.

**Step 2: Integrity.** Several concerns, individually explainable but cumulatively worrying:

- A previous auditor **resigned**, and the client is reluctant to let you contact them.
- An **unrecorded related party** (the rent to Gordon's property company) that ISA 550 requires to be identified and disclosed. It might be an oversight, but it is a clue about how complete the disclosures are.
- A desire to rush the work.

**Step 3: Competence and resources.** The firm has the skills (a manufacturing specialist) and the capacity. The finance team is weak, meaning more audit work and more risk of misstatement. Plan for that and price it.

**Step 4: Independence.** No existing relationship; no financial interests. Check the team members' confirmations, family or business connections, and that no other service (for example help preparing accounts, given the weak finance function) will compromise independence. Note that the weak finance function is likely to prompt requests for accounts preparation, so apply the previous lesson.

**Step 5: Client due diligence.** Identify Gordon and his daughter as beneficial owners, verify identity, confirm the company details at Companies House, and understand the source of the business. Carry out the firm's risk assessment. A resignation and reluctance to engage raise the risk rating.

**Step 6: Professional clearance.** Write to Gordon: *"We cannot accept the appointment without contacting your previous auditors. This is a standard step. Please give written permission."* If he refuses, this is a strong reason to **decline**. If he agrees, write to the previous auditor and read their reply together with the **statement of circumstances** they must have delivered to the registered office when they resigned, (the company's copy should be available, and a copy would have been filed at Companies House if required). Ask for it as part of due diligence.`,
      },
      {
        kind: "table",
        caption: "Acceptance assessment (summary)",
        head: ["Area", "Finding", "Conclusion"],
        rows: [
          ["Preconditions", "Suitable framework; misunderstanding of scope (sign before stock count)", "Resolve before engagement: explain in writing and in person"],
          ["Integrity", "Previous auditor resigned; reluctance to permit contact; unrecorded related party", "Higher risk; cannot conclude until clearance is complete"],
          ["Competence and resources", "Capacity and skills available; weak finance function", "Acceptable; plan more time and a senior review"],
          ["Independence", "No threats found; watch for requests for accounts help", "Acceptable subject to confirmations"],
          ["Client due diligence", "Owners identifiable; risk raised by other factors", "Complete before accepting"],
          ["Professional clearance", "Not yet given permission", "Outstanding: precondition to accepting"],
        ],
      },
      {
        kind: "md",
        md: `**Step 7: The decision.** Anita's conclusion is conditional:

1. **Do not accept yet.** Make acceptance conditional on written permission to contact the previous auditor, a satisfactory reply and review of their statement of circumstances, and clarity from Gordon that the audit scope will include the stock count and all procedures the firm judges necessary.
2. If Gordon **refuses permission**, or if the previous auditor's reply or statement discloses fraud, serious disputes about information or an unresolved concern about integrity, **decline** the appointment and record the reasons.
3. If the outcome is satisfactory, accept as a **higher-risk** engagement, with a manager and the engagement partner closely involved, an engagement quality review considered under the firm's policy, an increased fee for the weaker finance function, and the related-party issue raised at planning.
4. **Appointment mechanics.** The directors would make the first appointment as new auditors (if the previous auditor left and the members did not appoint a successor), or the members would appoint, depending on the position at the time. Check the company's records and Companies House and ensure that the appointment is valid before starting work.
5. Issue the **engagement letter** for Gordon's signature before fieldwork, covering the points in the table above, with specific wording on the stock count.`,
      },
      {
        kind: "callout",
        tone: "warning",
        title: "Why 'fee dispute' is not enough",
        md: `A client's own explanation for the previous auditor's departure is not evidence. You need the previous auditor's response and the statement of circumstances. Where they conflict with what the client told you, that conflict is itself a finding about integrity.`,
      },
    ],
  },
  exercises: [
    {
      kind: "classify",
      id: "classify-acceptance-points",
      prompt: "A firm is considering accepting a new audit. Classify each fact.",
      categories: ["Must be resolved before accepting", "A red flag needing further inquiry", "Normal: no concern"],
      items: [
        { text: "The client will not allow the proposed auditor to contact the previous auditor.", answer: 0, why: "Professional clearance is part of acceptance; refusal is a serious red flag, and the firm should not proceed without it." },
        { text: "The previous auditor resigned during the year and the client gives only a vague reason.", answer: 1, why: "The statement of circumstances and the previous auditor's reply should be examined." },
        { text: "The client wants the engagement letter to be signed before the audit begins.", answer: 2, why: "That is what the firm should want too." },
        { text: "The directors are unaware that they are responsible for the accounting records.", answer: 0, why: "A precondition under ISA (UK) 210 is that management acknowledges its responsibilities." },
        { text: "The firm has no one with experience of the client's industry and no way of getting any.", answer: 0, why: "Competence and resources must be adequate before accepting." },
        { text: "A new owner has recently acquired the company from a seller whose identity is unclear.", answer: 1, why: "Beneficial ownership and the source of funds need client due diligence." },
        { text: "The client is a stable family company that has been audited annually without disputes.", answer: 2, why: "Nothing here raises a concern, although the usual procedures are still carried out." },
      ],
      explain:
        "Anything that is a precondition for the audit or a required acceptance step must be complete before you accept. Warning signs do not always lead to refusal, but they require inquiry and a documented conclusion.",
    },
    {
      kind: "numeric",
      id: "statement-days",
      prompt:
        "An auditor has resigned and delivered a statement of reasons to the company. No court application follows within 21 days, after which the auditor has a further 7 days to send a copy to Companies House. What is the total number of days from the start of the 21-day period?",
      answer: 28,
      unit: "days",
      tolerance: 0,
      working:
        "If no court application follows within 21 days, the auditor sends a copy to Companies House within a **further 7 days**.\n\n21 + 7 = **28 days** from the start of the process.",
      explain:
        "The 7 days run after the 21-day period for a court application ends. So the latest date for the copy to reach Companies House is 28 days in total.",
    },
    {
      kind: "mcq",
      id: "first-appointment",
      prompt: "Who makes the first appointment of the auditor of a private company?",
      options: ["The members by ordinary resolution", "The directors", "Companies House", "The previous auditor"],
      answer: 1,
      explain: "The directors make the first appointment. After that, the members appoint or re-appoint within 28 days of the accounts being sent to members, and the existing auditor stays in office if there is no re-appointment.",
    },
    {
      kind: "multi",
      id: "letter-contents",
      prompt: "Which of the following should an audit engagement letter normally cover? Select all that apply.",
      options: [
        "The directors' responsibilities for the accounts, accounting records and internal control",
        "The auditor's responsibilities and the inherent limitations of an audit",
        "The reporting framework to be used",
        "The form of the audit report and reports by exception",
        "A promise that the audit will find all fraud",
        "A guarantee that the opinion will be unmodified",
      ],
      answers: [0, 1, 2, 3],
      explain:
        "A good letter sets out both parties' responsibilities, the framework and the form of reporting. No auditor can promise to detect all fraud or to give an unmodified opinion: the opinion depends on the evidence and the accounts.",
    },
    {
      kind: "mcq",
      id: "reissue-letter",
      prompt: "For a continuing client, which circumstance most clearly suggests that the engagement letter should be reissued or amended?",
      options: [
        "A new year has started and the client is unchanged",
        "The client has been acquired by a new owner and the board has changed",
        "The audit senior has changed",
        "The firm has moved to a new office",
      ],
      answer: 1,
      explain: "A change in ownership and management can change the risks, the responsibilities and the people who must acknowledge them. A new year alone, a staff change on the firm's side or a change of office does not alter the terms.",
    },
  ],
  quiz: [
    {
      kind: "mcq",
      id: "q-clearance",
      prompt: "Why do you ask the client for permission before contacting the previous auditor?",
      options: [
        "To save the firm's time",
        "Because confidentiality means the firm cannot contact the previous auditor without the client's consent",
        "Because ISA (UK) 210 forbids contact",
        "Because the previous auditor must be paid first",
      ],
      answer: 1,
      explain: "Information about the client is confidential. The firm needs the client's permission to approach the previous auditor, and refusal is itself a warning sign.",
    },
    {
      kind: "mcq",
      id: "q-removal",
      prompt: "A company wants to remove its auditor. What does the gov.uk guidance say?",
      options: [
        "7 days' notice, and form AA03 within 28 days",
        "28 days' notice, and form AA03 within 14 days",
        "14 days' notice, and form AA03 within 28 days",
        "No notice is needed",
      ],
      answer: 1,
      explain: "Removal needs 28 days' notice, and the company files form AA03 within 14 days. Members with 5% (or fewer if the articles say) can force a resolution.",
    },
    {
      kind: "mcq",
      id: "q-statement",
      prompt: "An auditor who ceases to hold office normally delivers which of the following to the registered office?",
      options: [
        "A copy of the audit file",
        "A statement of the reasons for ceasing and of any matters members and creditors should know about",
        "A bill for outstanding fees",
        "Nothing",
      ],
      answer: 1,
      explain: "A statement of reasons and other relevant matters is required, with specific exceptions such as a company that is exempt from audit and says so on its balance sheet, or one in liquidation.",
    },
    {
      kind: "mcq",
      id: "q-isqm1",
      prompt: "What is the main effect of ISQM (UK) 1 on acceptance decisions?",
      options: [
        "It sets the audit fee",
        "It requires the firm to have a system of quality management, including policies on accepting and continuing relationships",
        "It replaces the engagement letter",
        "It applies only to listed company audits",
      ],
      answer: 1,
      explain: "ISQM (UK) 1, effective 15 December 2022, requires firm-wide quality management. Acceptance and continuance policies sit within it, and the engagement partner applies them to each audit under ISA (UK) 220.",
    },
    {
      kind: "mcq",
      id: "q-precondition",
      prompt: "A director says 'the accounts are the auditor's job, we just provide the receipts.' What does this suggest?",
      options: [
        "A normal division of work",
        "That management may not acknowledge its responsibility for preparing the accounts, which is a precondition for the audit",
        "That the audit exemption applies",
        "That the firm should reduce its fee",
      ],
      answer: 1,
      explain: "Management must acknowledge responsibility for preparing the accounts and for internal control. Without that, the precondition in ISA (UK) 210 is not met, and the firm should address it before accepting.",
    },
    {
      kind: "mcq",
      id: "q-reappoint",
      prompt: "The members do not re-appoint the auditor at the meeting after the accounts have been sent out. What is the position?",
      options: [
        "The auditor is automatically dismissed",
        "The existing auditor stays in office",
        "The directors must appoint a new auditor within 7 days",
        "The company is exempt from audit",
      ],
      answer: 1,
      explain: "If the auditor is not re-appointed, the existing auditor stays in office. Removal requires a separate process with proper notice.",
    },
  ],
  sources: [
    { label: "FRC: ISA (UK) 210", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-210/" },
    { label: "FRC: ISA (UK) 220 (Revised July 2021)", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-220/" },
    { label: "FRC: ISQM (UK) 1", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isqm-uk-1/" },
    { label: "FRC: Ethical Standard for Auditors", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/ethical-standard-for-auditors/" },
    { label: "GOV.UK: Life of a company, part 1 (accounts)", url: "https://www.gov.uk/government/publications/life-of-a-company-annual-requirements/life-of-a-company-part-1-accounts" },
    { label: "GOV.UK: Prepare and file your annual accounts", url: "https://www.gov.uk/annual-accounts" },
  ],
};
