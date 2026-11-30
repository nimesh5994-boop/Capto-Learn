import type { Lesson } from "../../../types";

export const lesson: Lesson = {
  slug: "audit-overview-and-the-isa-uk-framework",
  title: "What an audit is, who needs one and how ISAs (UK) fit together",
  level: "foundation",
  minutes: 30,
  taxYear: "2026/27",
  summary:
    "Why audits exist and what they can and cannot promise, who must have one (and the small-company exemption), who can act as statutory auditor, and how the ISAs (UK) are organised around scepticism, judgement and the split between management's and the auditor's responsibilities.",
  objectives: [
    "Explain the purpose of an audit and why the assurance given is reasonable, not absolute",
    "Apply the small-company audit exemption (any 2 of 3 tests) and spot the companies that can never use it",
    "Describe the members' right to require an audit, the dormant exemption and the filing deadline",
    "Say who can act as a statutory auditor and where the ISAs (UK) come from",
    "Distinguish management's responsibilities from the auditor's, and explain professional scepticism and judgement",
  ],
  body: [
    {
      kind: "md",
      md: `An audit is an independent examination of a company's financial statements, carried out so that the people who rely on them (shareholders, lenders, suppliers, HMRC and others) can have more confidence that they are **free from material misstatement** and give a **true and fair view**. The directors prepare the accounts; the auditor does not. The auditor gathers evidence, forms an opinion and reports on it.

Two phrases do a lot of work in that sentence:

- **Material misstatement.** The audit is not a check of every transaction. It is designed to detect errors and fraud that are large enough, alone or together, to influence the decisions of someone reading the accounts. What counts as "large enough" is a judgement (we come to materiality in a later lesson).
- **Reasonable assurance.** This is a high level of assurance, but never a guarantee. Testing is done on a sample basis, internal control has inherent limits, most evidence is persuasive rather than conclusive, and fraud involving collusion or forgery can be hard to spot. An unmodified audit opinion therefore means "we found no material problem", not "there is no problem".`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "The expectation gap",
      md: `Clients often assume an audit means "the auditors checked everything and would have found any fraud". That is not what the standards promise. Explain reasonable assurance clearly in the engagement letter and at planning meetings. Much of the criticism of auditors comes from this mismatch between what the public expects and what an audit is designed to deliver.`,
    },
    {
      kind: "md",
      md: `### Who needs an audit?

Under the Companies Act 2006 the default is that a company's annual accounts must be audited, unless an exemption applies. For a UK private company the most common exemption is the **small company audit exemption**. The size tests are the same 2-of-3 idea you may know from the small companies regime. A company qualifies if it meets **any two** of these three:`,
    },
    {
      kind: "table",
      caption: "Small company audit exemption: size tests (any 2 of 3)",
      head: ["Test", "Financial years beginning on or after 6 April 2025", "Financial years from 1 January 2016 to 5 April 2025"],
      rows: [
        ["Turnover", "no more than £15m", "no more than £10.2m"],
        ["Balance sheet total", "no more than £7.5m", "no more than £5.1m"],
        ["Average number of employees", "no more than 50", "no more than 50"],
      ],
    },
    {
      kind: "callout",
      tone: "rule",
      title: "Which thresholds apply is decided by when the year begins",
      md: `The higher limits apply to financial years **beginning on or after 6 April 2025**. A company with a 31 March year end whose current year began on 1 April 2025 is still tested against the **old** £10.2m and £5.1m limits. The first year to use the new limits is the year beginning 1 April 2026. "No more than" means a company sitting exactly on a limit still passes that test.`,
    },
    {
      kind: "md",
      md: `Meeting the size tests is not always enough. The following **cannot** use the exemption, so an audit is required:

- public companies (unless dormant or a subsidiary exemption applies);
- authorised insurance companies and insurance market activity;
- banking companies and e-money issuers;
- MiFID investment firms and UCITS management companies;
- master trust scheme funders, special register bodies, and pensions or labour relations bodies;
- a parent or subsidiary in a group that was not a **small group** or was an ineligible group (the group tests are net £15m or gross £18m turnover, net £7.5m or gross £9m balance sheet, and 50 employees, again 2 of 3).

Companies whose shares trade on a regulated market also need an audit.`,
    },
    {
      kind: "md",
      md: `### Other routes in and out

- **Members can force an audit.** Holders of at least **10%** of the nominal value of the issued share capital (or of any class), or for a guarantee company at least 10% of the members, can require an audit even though the company is small. Notice must be in writing, delivered to the registered office, arrive at least **one month before the end of the financial year** being audited, and must not be given before that year begins. The two gov.uk pages word the 10% slightly differently, so teach the principle and check section 476 for the exact test in a real case.
- **Dormant companies (section 480).** Dormant means no significant accounting transactions in the period. Share subscription payments, Companies House fees and late-filing penalties are disregarded. A company is exempt if dormant since formation, or dormant since the end of the previous year and entitled to the small companies regime. The exemption is lost as soon as the company starts trading.
- **What the directors must say.** Where the company takes the exemption its balance sheet must contain statements that it is entitled to the exemption under section 477, that members have not required an audit under section 476, that the directors acknowledge their responsibilities for accounting records and for the accounts, and that the accounts are prepared under the small companies regime. From **1 April 2028** an enhanced directors' statement, naming the exemption, is required.
- **Filing.** Private companies must file accounts with Companies House within **9 months** of the accounting reference date (public companies 6 months). Audited accounts are filed with the audit report.`,
    },
    {
      kind: "md",
      md: `### Who can be the statutory auditor?

For a statutory audit under the Companies Act, the person or firm must hold a current **audit-practising certificate** from a **recognised supervisory body**. gov.uk lists **ICAS, ICAEW, Chartered Accountants Ireland and ACCA**. Not every member of those bodies is eligible: being a chartered or certified accountant is not the same as being registered to audit. The public register of statutory auditors is kept at auditregister.org.uk. Check it, and check the audit firm's registration, whenever you are unsure who may sign.

The person who signs the report is the **senior statutory auditor**. They sign and date the original in their own name on behalf of the firm. Published copies must state their name, with a narrow exception under a special resolution (section 506), and the report must then say so.`,
    },
    {
      kind: "md",
      md: `### Where the ISAs (UK) come from and how they are organised

Audits in the UK are carried out in accordance with **International Standards on Auditing (UK)**, written and published by the **Financial Reporting Council (FRC)**. They are based on the international standards but adapted for UK law and practice. Each standard has its own page on the FRC website, with an edition label (for example "Revised July 2020") and an effective date. **Always check the FRC page for the edition currently in force**, because several standards are being revised.

You do not need to memorise every standard. It helps to see them in groups:

| Group | What it deals with |
|---|---|
| General principles and responsibilities (the 200 series) | The overall objectives of the auditor, agreeing the terms of the engagement, quality management at engagement level, documentation, fraud, laws and regulations, communication with those charged with governance |
| Risk assessment and response (300 and 400 series) | Planning, understanding the entity and assessing the risks of material misstatement, materiality, and designing and performing work in response |
| Audit evidence (500 series) | Sufficient appropriate evidence, confirmations, analytical procedures, sampling, accounting estimates, related parties, subsequent events |
| Using the work of others (600 series) | Group audits, internal auditors, auditors' experts |
| Conclusions and reporting (700 series) | Forming the opinion, the form and content of the report, modifications, emphasis of matter, other information |
| Specialised areas (800 series) | Special-purpose frameworks and other special engagements |

Two firm-level standards sit alongside the ISAs. **ISQM (UK) 1** (issued July 2021, effective 15 December 2022) requires every audit firm to design and run a system of quality management, and **ISQM (UK) 2** deals with engagement quality reviews. **ISA (UK) 220 (Revised July 2021)** applies quality management at the level of each individual audit. The **FRC Ethical Standard** (Revised Ethical Standard 2024, effective 15 December 2024) covers integrity, objectivity and independence, and is covered in the next lesson.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Standards in transition",
      md: `On the date this lesson was checked (30 November 2026), the FRC had published revised versions of **ISA (UK) 240** (fraud), **ISA (UK) 570** (going concern) and **ISA (UK) 700** (forming the opinion and reporting), each effective for periods commencing on or after **15 December 2026**. For audits of earlier periods the current editions still apply. Know which edition governs the period you are auditing, and confirm on the FRC page.`,
    },
    {
      kind: "md",
      md: `### The 200 series at a glance

The 200 series sets the frame for everything else. **ISA (UK) 200** states the auditor's overall objectives: to obtain reasonable assurance about whether the financial statements as a whole are free from material misstatement, and to report in line with the findings. It requires the auditor to comply with ethical requirements, to plan and perform the audit with **professional scepticism**, and to exercise **professional judgement**. The other 200-series standards deal with specific general matters: agreeing terms of engagement, quality management for an audit, documentation, fraud, laws and regulations, communication with those charged with governance, and communicating deficiencies in internal control.

- **Professional scepticism** is a questioning mind and a critical assessment of evidence. It is not cynicism and it is not assuming dishonesty. It is being alert to information that contradicts what you were told, to conditions that suggest fraud, and to evidence that is too convenient. It also means not accepting an explanation merely because management is friendly or you have audited the client for years.
- **Professional judgement** is applying training, knowledge and experience to the facts: setting materiality, deciding how much evidence is enough, judging whether an estimate is reasonable. Judgement must be documented well enough that an experienced auditor with no previous connection to the audit could understand how you got there.

### Management and auditor: who is responsible for what?

| Management and the directors | The auditor |
|---|---|
| Keep adequate accounting records | Obtain sufficient appropriate evidence on the financial statements |
| Prepare financial statements that give a true and fair view under the applicable framework | Express an opinion on them in a report |
| Design and operate internal control that prevents and detects fraud and error | Identify and assess the risk of material misstatement and respond to it |
| Give the auditor access to all records, information and people needed | Report on the matters the Companies Act requires by exception |
| Prevent and detect fraud and comply with laws | Communicate significant findings to those charged with governance |

The distinction is the reason the firm obtains management's acknowledgement of its responsibilities at the start of the engagement and a written representation at the end. Equally, it is not the auditor's job to prepare the accounts, which is why helping to prepare them raises an independence question (see the next lesson).

### What the audit report must contain

The report identifies the accounts audited, the scope, the auditing standards and the reporting framework. It gives an opinion that the accounts comply with the Companies Act 2006 and an opinion that they give a **true and fair view**. It states whether the directors' report and any strategic report are consistent with the accounts, and it reports by exception if adequate accounting records were not kept or the auditor did not receive all the information and explanations needed.`,
    },
    {
      kind: "callout",
      tone: "tip",
      title: "Practical habit: file the thresholds, not just the answer",
      md: `Each year, record the three figures, the threshold edition you applied and the date the financial year began. Exemption status can change year on year, and an inherited file that says only "exempt" is no use when the company's year-end falls either side of 6 April 2025 or when it is close to a limit.`,
    },
  ],
  scenario: {
    title: "Pennine Packaging Ltd: planning for the year ahead",
    narrative: `Pennine Packaging Ltd is a growing owner-managed manufacturer. It has a 31 March year end, is a stand-alone private company (no parent or subsidiaries) and is not in any of the excluded sectors. The two directors, Hasan and Ruth, hold 88% of the shares between them. A minority investor, Callum Ferris, holds the other 12%.

Pennine has always been audited, and Hasan asks you at the year-end planning meeting: *"We've been told the limits went up. Could we stop having an audit from this year?"*

| | Year ended 31 March 2026 (began 1 April 2025) | Forecast year to 31 March 2027 (begins 1 April 2026) |
|---|---:|---:|
| Turnover | £13.9m | £14.6m |
| Balance sheet total | £6.8m | £7.9m |
| Average employees | 44 | 47 |`,
    walkthrough: [
      {
        kind: "md",
        md: `**Step 1: check the company is eligible at all.** Stand-alone, private, not insurance, banking, investment business or pensions. No exclusion applies.

**Step 2: decide which thresholds apply to which year.** The year ended 31 March 2026 **began on 1 April 2025**, before 6 April 2025, so the **old** limits apply (£10.2m turnover, £5.1m balance sheet, 50 employees). The year to 31 March 2027 begins on 1 April 2026, so the **new** limits apply (£15m, £7.5m, 50).

**Step 3: test each year, two of three.**`,
      },
      {
        kind: "table",
        caption: "2-of-3 tests",
        head: ["Year", "Turnover", "Balance sheet", "Employees", "Tests met", "Exempt on size?"],
        rows: [
          ["31 March 2026 (old limits)", "£13.9m vs £10.2m: fail", "£6.8m vs £5.1m: fail", "44 vs 50: pass", "1 of 3", "No: audit required"],
          ["31 March 2027 (new limits)", "£14.6m vs £15m: pass", "£7.9m vs £7.5m: fail", "47 vs 50: pass", "2 of 3", "Yes, on size"],
        ],
      },
      {
        kind: "md",
        md: `**Step 4: note how close the margins are.** Turnover has only **£0.4m** of headroom (£15m less £14.6m) and the balance sheet is already over. If turnover grows by about 3% from the forecast, Pennine would meet only the employee test and need an audit. Employees have room, but the company is hiring.

**Step 5: look at the members' right.** Callum holds 12%, which is above the 10% level. He can require an audit by giving written notice at the registered office. That notice must arrive at least **one month before the end of the year** to be audited (here, before the end of February 2027 at the latest for a 31 March year end, and no earlier than 1 April 2026). Even if Pennine qualifies on size, Callum can override the exemption. Ask Hasan whether Callum is likely to want one, and whether the shareholders' agreement or the bank requires an audit anyway.

**Step 6: consider the other users.** Lenders often require audited accounts in facility letters whatever the Companies Act says. Check the bank covenants before advising Hasan to drop the audit.

**Step 7: conclude and document.** The conclusion for Hasan is: *"On the forecast figures Pennine would qualify for the exemption for the year to 31 March 2027, but only just on turnover. The decision isn't ours or yours alone: Callum can require an audit, the bank may insist on one, and the directors would need to include the exemption statements in the balance sheet. We recommend confirming the bank's position and Callum's views before the new year begins, and we'll re-test on actual figures at the year end."* File the test, the thresholds used and the date you did it.`,
      },
      {
        kind: "callout",
        tone: "warning",
        title: "The trap in this scenario",
        md: `Using the new £15m limit for the year ended 31 March 2026 would make turnover (£13.9m) look like a pass and the company appear exempt. It began before 6 April 2025, so the old £10.2m limit applies and the company needed an audit.`,
      },
    ],
  },
  exercises: [
    {
      kind: "classify",
      id: "classify-exemption",
      prompt:
        "All of these companies have financial years beginning after 6 April 2025. Classify each one: can it use the small company audit exemption on the facts given (ignoring any members' notice)?",
      categories: ["Exemption available", "Audit required"],
      items: [
        { text: "Turnover £14.8m, balance sheet £7.6m, 49 employees. Stand-alone private company.", answer: 0, why: "Turnover and employees pass: 2 of 3." },
        { text: "Turnover £15.4m, balance sheet £7.4m, 51 employees. Stand-alone private company.", answer: 1, why: "Only the balance sheet test is met: 1 of 3." },
        { text: "Turnover £15.0m, balance sheet £7.5m, 50 employees. Stand-alone private company.", answer: 0, why: "Each limit is 'no more than', so sitting exactly on all three limits passes all three." },
        { text: "Turnover £9m, balance sheet £3m, 12 employees. An authorised insurance company.", answer: 1, why: "Authorised insurance companies are excluded however small they are." },
        { text: "Turnover £12m, balance sheet £5m, 30 employees. A subsidiary of a group that was not a small group.", answer: 1, why: "A group that was not small is an ineligible group, which blocks the exemption." },
        { text: "Turnover £20m, balance sheet £9m, 40 employees. Stand-alone private company.", answer: 1, why: "Only the employee test is met." },
        { text: "Turnover £11m, balance sheet £4m, 22 employees. A public company that is not dormant.", answer: 1, why: "A public company that is not dormant cannot use the exemption." },
      ],
      explain:
        "First check the exclusions (public, regulated sectors, ineligible groups), then count how many of the three size tests are met. You need at least two, and each limit is 'no more than', so a company exactly on a limit still passes that test.",
    },
    {
      kind: "numeric",
      id: "tests-met",
      prompt:
        "A stand-alone private company, with a financial year beginning on 1 July 2025, has turnover of £15.8m, a balance sheet total of £7.2m and an average of 52 employees. How many of the three size tests does it meet?",
      answer: 1,
      unit: "",
      tolerance: 0,
      working:
        "Year begins after 6 April 2025, so the limits are £15m, £7.5m and 50.\n\n- Turnover £15.8m > £15m: **fail**\n- Balance sheet £7.2m <= £7.5m: **pass**\n- Employees 52 > 50: **fail**\n\nTests met = **1**. At least 2 are needed, so an audit is required.",
      explain:
        "The company meets only the balance sheet test. It needs two of the three, so the exemption is not available and the statutory audit is required.",
    },
    {
      kind: "numeric",
      id: "turnover-headroom",
      prompt:
        "A company's forecast turnover for a year beginning 1 October 2026 is £14.35m. By how much, in pounds, could turnover rise before it breaches the turnover limit?",
      answer: 650000,
      unit: "£",
      tolerance: 1,
      working:
        "The year begins after 6 April 2025, so the turnover limit is £15m.\n\n£15,000,000 - £14,350,000 = **£650,000**.\n\nAt exactly £15m the test is still passed ('no more than').",
      explain:
        "Headroom is the limit minus the forecast. It matters because a company that is close to a limit needs a plan for what happens if it overshoots, since passing only one of the three tests means a statutory audit.",
    },
    {
      kind: "multi",
      id: "who-can-audit",
      prompt:
        "From the bodies listed on gov.uk as recognised supervisory bodies, which of these can grant the audit-practising certificate needed to act as a statutory auditor? Select all that apply.",
      options: ["ICAEW", "ACCA", "ICAS", "Chartered Accountants Ireland", "AAT", "CIMA"],
      answers: [0, 1, 2, 3],
      explain:
        "gov.uk lists ICAS, ICAEW, Chartered Accountants Ireland and ACCA. AAT and CIMA are not on that list. Remember that membership of a listed body does not by itself entitle someone to audit: they must hold a current audit-practising certificate and be on the register.",
    },
    {
      kind: "mcq",
      id: "reasonable-assurance",
      prompt:
        "A director says: 'We have a clean audit report, so the auditors have confirmed there is no fraud in the business.' What is the best response?",
      options: [
        "Correct: an unmodified opinion is a guarantee that there is no fraud.",
        "Incorrect: the audit gives reasonable, not absolute, assurance that the accounts are free from material misstatement, whether from fraud or error.",
        "Incorrect: auditors are not concerned with fraud at all.",
        "Correct, but only because the auditor checked every transaction.",
      ],
      answer: 1,
      explain:
        "An audit gives reasonable assurance about material misstatement, which includes material fraud, but it is not a guarantee. The auditor does not check every transaction, and fraud involving collusion or forgery can be hard to detect. The responsibility for preventing and detecting fraud rests with management.",
    },
  ],
  quiz: [
    {
      kind: "mcq",
      id: "q-new-limits",
      prompt: "A company's financial year runs from 1 January 2025 to 31 December 2025. Which turnover limit applies to the audit exemption?",
      options: ["£15m", "£10.2m", "£18m", "£7.5m"],
      answer: 1,
      explain:
        "The year began before 6 April 2025, so the previous limits (£10.2m turnover, £5.1m balance sheet, 50 employees) apply. £15m applies only to years beginning on or after 6 April 2025.",
    },
    {
      kind: "mcq",
      id: "q-members-right",
      prompt: "Members with at least 10% of the shares want the company to have an audit although it qualifies as small. When must their written notice arrive?",
      options: [
        "At any time before the accounts are filed",
        "At least one month before the end of the financial year to be audited, and not before that year begins",
        "Within 28 days of the accounts being sent to members",
        "Within 9 months of the year end",
      ],
      answer: 1,
      explain:
        "The notice goes to the registered office, must arrive at least one month before the end of the year to be audited, and cannot be given before that year starts.",
    },
    {
      kind: "mcq",
      id: "q-filing",
      prompt: "By when must a private company normally file its accounts at Companies House?",
      options: ["3 months after the year end", "6 months after the accounting reference date", "9 months after the accounting reference date", "12 months after the accounting reference date"],
      answer: 2,
      explain: "Private companies have 9 months from the accounting reference date; public companies have 6 months.",
    },
    {
      kind: "mcq",
      id: "q-responsibility",
      prompt: "Who is responsible for preparing the financial statements and maintaining internal control?",
      options: ["The auditor", "The directors", "The shareholders", "The FRC"],
      answer: 1,
      explain:
        "The directors (management) prepare the accounts and design and operate internal control. The auditor forms and reports an opinion on the accounts. Mixing up the two roles is the root of several independence problems.",
    },
    {
      kind: "mcq",
      id: "q-scepticism",
      prompt: "Which best describes professional scepticism?",
      options: [
        "Assuming management is dishonest",
        "Having a questioning mind and critically assessing audit evidence",
        "Refusing to accept any management explanation",
        "Testing every transaction",
      ],
      answer: 1,
      explain:
        "Scepticism is a questioning mind and critical assessment of evidence, including alertness to contradictory evidence. It is not an assumption of bad faith, and it does not mean rejecting every explanation.",
    },
    {
      kind: "mcq",
      id: "q-edition",
      prompt: "Where should you check which edition of an ISA (UK) is in force for the period you are auditing?",
      options: [
        "Your memory of last year's file",
        "The edition label and effective date on the standard's page on the FRC website",
        "Companies House",
        "The client's engagement letter",
      ],
      answer: 1,
      explain:
        "The FRC publishes the standards and shows each one's edition and effective date. Several standards (such as ISA (UK) 240, 570 and 700) have revisions published that take effect for periods commencing on or after 15 December 2026.",
    },
  ],
  sources: [
    { label: "GOV.UK: Audit exemptions for private limited companies", url: "https://www.gov.uk/audit-exemptions-for-private-limited-companies" },
    { label: "GOV.UK: Life of a company, part 1 (accounts)", url: "https://www.gov.uk/government/publications/life-of-a-company-annual-requirements/life-of-a-company-part-1-accounts" },
    { label: "GOV.UK: Prepare and file your annual accounts", url: "https://www.gov.uk/annual-accounts" },
    { label: "FRC: ISA (UK) 200", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-200/" },
    { label: "FRC: Auditing standards (index)", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/" },
    { label: "Companies Act 2006 s477: small companies audit exemption", url: "https://www.legislation.gov.uk/ukpga/2006/46/section/477" },
  ],
};
