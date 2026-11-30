import type { Lesson } from "../../../types";

export const lesson: Lesson = {
  slug: "risk-assessment-and-significant-risks",
  title: "Identifying and assessing the risks of material misstatement",
  level: "practitioner",
  minutes: 35,
  summary:
    "How ISA (UK) 315 (Revised July 2020) asks you to identify and assess risks of material misstatement: inherent and control risk, the spectrum of inherent risk, inherent risk factors, assertions, significant risks, presumed fraud risks, and how the assessment drives the response.",
  objectives: [
    "Define the risk of material misstatement and separate inherent risk from control risk",
    "Use the inherent risk factors and the spectrum of inherent risk to rate a risk",
    "Link each risk to the assertion it affects, for classes of transactions, balances and disclosures",
    "Identify significant risks and risks where substantive procedures alone cannot give sufficient evidence",
    "Recognise the presumed fraud risks under ISA (UK) 240 and connect each assessed risk to a planned response",
  ],
  body: [
    {
      kind: "md",
      md: `The auditor's whole approach is risk-based. You do not check everything. You work out **where the financial statements are most likely to be materially wrong** and put your effort there. That judgement is the **risk assessment**, and it is required by *ISA (UK) 315 (Revised July 2020)*, which applies to periods beginning on or after 15 December 2021. The risk assessment is what makes an audit defensible: if something is later found to be wrong, the first question is whether you saw the risk and responded to it.

A **risk of material misstatement (RMM)** is a risk that the financial statements are materially misstated before the audit. It has two components that you assess together:

- **Inherent risk**: the susceptibility of an assertion about a class of transactions, account balance or disclosure to a misstatement that could be material, **before considering any controls**.
- **Control risk**: the risk that a misstatement that could occur and could be material will not be prevented, or detected and corrected on a timely basis, by the entity's controls.

The auditor does not control these risks; they exist in the entity. What the auditor controls is **detection risk**, by setting the nature, timing and extent of procedures. The higher the RMM, the more persuasive the evidence required.`,
    },
    {
      kind: "md",
      md: `### Two levels of risk

- **Financial statement level**: risks that relate pervasively to the financial statements as a whole and potentially affect many assertions. Examples: weak control environment, unreliable management, a new system across the whole business, going concern doubt, or management with strong incentives to manipulate results. These shape the *overall* response, such as the seniority of staff, the level of supervision and the unpredictability of procedures.
- **Assertion level**: risks affecting a specific assertion about a specific class of transactions, balance or disclosure. These shape the *specific* further audit procedures.

### The spectrum of inherent risk and inherent risk factors

The 2020 revision treats inherent risk as a **spectrum** from low to high rather than a handful of boxes. The position on the spectrum depends on the likelihood and magnitude of a possible misstatement, and on the **inherent risk factors**:

| Factor | Meaning | Example |
|---|---|---|
| **Complexity** | The more complex the area, the more room for error | Multi-element contracts with software, support and services |
| **Subjectivity** | Judgement needed to measure or choose between alternatives | Stage of completion, development cost capitalisation, expected credit losses |
| **Change** | Events or conditions that alter the business or the accounting | New system, new product, new accounting policy |
| **Uncertainty** | Cannot be measured precisely from available information | Outcome of litigation, forecasts underlying impairment |
| **Susceptibility to misstatement due to management bias or other fraud risk factors** | Incentive, opportunity or attitude that could lead to deliberate bias | A bonus tied to reported profit |

Ask of every area: what could go wrong, how likely is it, how big could it be, and which of these factors raise it?`,
    },
    {
      kind: "md",
      md: `### Assertions

Assertions are the representations, explicit or otherwise, that management makes in the financial statements. The auditor considers them to identify the types of potential misstatement. They are grouped as follows (check the exact wording in ISA (UK) 315).

| Category | Assertions |
|---|---|
| **Classes of transactions and events** | Occurrence, completeness, accuracy, cut-off, classification |
| **Account balances** at the period end | Existence, rights and obligations, completeness, accuracy, valuation and allocation |
| **Presentation and disclosure** | Occurrence and rights and obligations, completeness, classification and understandability, accuracy and valuation |

Typical links: overstated revenue is an **occurrence** problem (transactions that did not happen); unrecorded liabilities are a **completeness** problem (the direction of testing is from source documents to the ledger); revenue booked in the wrong period is **cut-off**; stock carried above net realisable value is **valuation and allocation**.

Always say which direction you are worried about. Overstatement and understatement call for different tests. To test overstatement of a balance, start from the ledger and go back to the evidence; to test understatement, start from independent sources and see whether they are in the ledger.`,
    },
    {
      kind: "callout",
      tone: "rule",
      title: "Significant risks",
      md: `A **significant risk** is an identified risk of material misstatement **for which the assessment of inherent risk is close to the upper end of the spectrum**, because of the degree to which inherent risk factors affect the likelihood or magnitude of a misstatement. It is not simply "a big balance" and not simply "a risk we want to look at". The consequences are important:

- the auditor must obtain an understanding of the controls relevant to that risk, and evaluate whether they are designed effectively and implemented;
- the response must include substantive procedures **specifically responsive** to the risk;
- if the response relies only on substantive procedures, they must include tests of detail; and
- the matter normally features in communication with those charged with governance and, for audits of PIEs, in key audit matters.

Under the standards, the auditor classifies a risk as significant on its inherent risk assessment, **without taking account of controls**.`,
    },
    {
      kind: "md",
      md: `### Risks where substantive procedures alone are not sufficient

For some risks it is not possible, or not practicable, to obtain sufficient appropriate evidence from substantive procedures alone. This happens when routine transactions are **highly automated with little or no manual intervention**: for example, revenue from thousands of small online subscriptions, where the only evidence of the transaction is electronic. In those cases, the auditor must identify the relevant controls and test their operating effectiveness, as substantive procedures on their own would be insufficient. This is another reason to understand IT early in planning.

### Presumed fraud risks

*ISA (UK) 240* deals with the auditor's responsibilities relating to fraud in an audit. Two risks are commonly treated as presumed fraud risks in every audit:

- **Revenue recognition.** The standard presumes that there are risks of fraud in revenue recognition, and the auditor considers which types of revenue, transactions or assertions give rise to them. The presumption may be rebutted in some circumstances (for example, a single simple type of revenue with no incentive), but the reasons must be documented.
- **Management override of controls.** Management is in a position to perpetrate fraud by overriding controls that otherwise appear to operate effectively. This risk is always present, and cannot be rebutted. The standard has required work on journal entries, estimates and significant unusual transactions.

Both are treated as significant risks. Check the current text on the FRC website: a revised ISA (UK) 240 (March 2026) was published on 30 April 2026 and applies to periods commencing on or after 15 December 2026, so for a year ending before then the previous text still applies. Your firm's methodology will say which text a given file uses.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Common mistakes in risk assessment",
      md: `- **Rating risks after considering controls.** Inherent risk is assessed before controls. A good control reduces control risk, not inherent risk.
- **Listing risks without assertions.** "Revenue" is not a risk. "Revenue is overstated because annual licences are recognised on invoice rather than over the subscription term (occurrence and cut-off)" is.
- **Standard risk lists copied from last year.** Risks change with the business.
- **Responses that do not match the risk.** A risk of overstatement answered with a test that starts from independent source documents does nothing.
- **Marking too many risks as significant.** If everything is significant, nothing is. The extra work required for significant risks is only proportionate when the label is reserved for the genuinely high-risk items.
- **Ignoring fraud risk factors** because the management team is well known and trusted.`,
    },
    {
      kind: "md",
      md: `### From risk to response: ISA (UK) 330 in outline

*ISA (UK) 330* requires the auditor to design and implement **overall responses** to the assessed risks at the financial statement level, and **further audit procedures** (tests of controls and substantive procedures) whose nature, timing and extent respond to the assessed risks at the assertion level.

- **Nature**: the type of procedure (inspection, inspection of evidence from outside the entity, recalculation, confirmation, analytical procedures). Higher risk calls for more persuasive evidence, such as external evidence.
- **Timing**: when to perform it. Higher risk and a weak control environment push work towards the period end.
- **Extent**: how much to do: sample sizes, number of locations, scope.

The assessment is not fixed: if evidence gained during the audit contradicts the original assessment, revise it and the planned procedures, and document why.`,
    },
  ],
  scenario: {
    title: "Risk assessment for Orbit Cloud Software Ltd",
    narrative: `Orbit Cloud Software Ltd develops and sells accounting add-on software to small businesses in the UK. Its year end is 31 December 2026. Revenue of about £7.8m mostly comes from annual subscriptions invoiced in advance, with a number of customers on multi-year deals that include implementation services. The company also capitalises some development costs. The sales director and the managing director are on a **year-end bonus scheme**: the bonus pool equals 10% of profit before bonus above £2,000,000 and is calculated from the draft management accounts at the year end. Profit before bonus is currently forecast at £2,600,000. A new finance director joined in June, replacing a long-serving controller. The company has a small finance team and little segregation of duties between invoicing and the posting of journals.`,
    walkthrough: [
      {
        kind: "md",
        md: `**Step 1: financial statement level risks.** Two points. First, the bonus scheme gives management an incentive to increase profit before the year end (susceptibility to management bias), which is a pervasive incentive across many areas, particularly revenue and estimates. Second, a new finance director and limited segregation of duties raise the control environment and management override concerns. These affect the overall response: use more experienced staff on revenue and journals, add unpredictable elements to testing, and increase supervision.

**Step 2: revenue.** Annual subscriptions invoiced in advance must be recognised over the period of the service. The main risks are cut-off (recognising too much in the current year) and occurrence (fictitious or premature sales), with a presumed fraud risk in revenue recognition. The bonus makes this risk more acute. Complexity increases with multi-element contracts. Assess as high, significant, fraud risk.

**Step 3: management override.** Always a significant risk. Response: test journals (including post-year-end and unusual), review estimates for bias and examine significant unusual transactions.

**Step 4: bonus accrual.** Completeness of the liability: if the accrual is omitted or understated, costs are understated. Subjective inputs are limited, because the pool is a formula, but the formula depends on profit, which is itself the number at risk. Assess as medium (moderate inherent risk). Not significant, but linked to the revenue and override risks.

**Step 5: development costs.** Capitalisation of costs and later impairment or amortisation depend on judgements about technical feasibility and the future benefit. Subjectivity and uncertainty are high, and capitalising more also increases profit, which feeds the bonus. Assess as high, valuation and allocation and occurrence. Classify as significant, because the position is near the upper end of the spectrum.

**Step 6: high-volume automated revenue.** If a large part of the subscription revenue is billed and collected through an automated billing platform, with limited manual intervention, consider whether substantive procedures alone are sufficient. If not, controls over the billing platform must be tested, with general IT controls.

**Step 7: tie to responses and document.** The table below summarises.`,
      },
      {
        kind: "table",
        caption: "Risk assessment table",
        head: ["Risk", "Assertion", "Inherent risk", "Significant?", "Planned response"],
        rows: [
          ["Revenue recognised too early (annual and multi-year contracts)", "Cut-off, occurrence", "High", "Yes (presumed fraud risk)", "Test a sample of contracts to the service period and recalculate deferred income; test sales near the year end; evaluate billing system controls"],
          ["Management override, including journals and estimates", "All, mainly occurrence and valuation", "High", "Yes (always)", "Journal testing with risk criteria; review key estimates for bias; assess unusual transactions"],
          ["Development costs capitalised that do not meet the criteria, or are not recoverable", "Occurrence, valuation and allocation", "High", "Yes", "Test costs to time records and invoices; evaluate technical feasibility evidence and recoverability; challenge assumptions"],
          ["Bonus accrual omitted or understated", "Completeness, accuracy", "Medium", "No", "Recalculate the pool using audited profit; agree to the scheme rules; check post year-end payment"],
          ["Subscription income cannot be tested by substantive procedures alone because of automation", "Occurrence, accuracy", "Medium to high", "Consider: needs controls testing", "Understand and test automated billing controls and GITCs, then supplement with targeted substantive tests"],
          ["Trade receivables not recoverable", "Valuation and allocation", "Medium", "No", "Post year-end receipts; consider ageing and the provision method"],
        ],
      },
    ],
  },
  exercises: [
    {
      kind: "classify",
      id: "classify-assertions",
      prompt: "Match each possible misstatement at Orbit to the assertion it most directly affects.",
      categories: ["Occurrence", "Completeness", "Cut-off", "Valuation and allocation", "Classification"],
      items: [
        { text: "Revenue recorded for a subscription where the customer never signed a contract", answer: 0, why: "Transactions recorded that did not take place." },
        { text: "Subscription income for January to March 2027 recognised in December 2026", answer: 2, why: "Transactions recorded in the wrong period." },
        { text: "The year-end bonus liability is not recorded", answer: 1, why: "A liability that should be recorded has been left out." },
        { text: "Development costs capitalised at an amount that cannot be recovered from future income", answer: 3, why: "The asset is carried above its recoverable amount." },
        { text: "Deferred income that falls due within one year presented as due after more than one year", answer: 4, why: "A presentation problem: it is in the wrong category." },
      ],
      explain:
        "Match the type of error to the assertion: things that did not happen (occurrence), things missing (completeness), the wrong period (cut-off), amounts carried at the wrong value (valuation and allocation) and items shown in the wrong category (classification).",
    },
    {
      kind: "numeric",
      id: "deferred-income",
      prompt:
        "On 1 October 2026 Orbit invoiced 150 customers £1,200 each for 12 months' service starting that day, and recognised the whole amount as revenue in December 2026. The year end is 31 December 2026. How much revenue should be deferred at the year end (the amount by which revenue is overstated), in pounds?",
      answer: 135000,
      tolerance: 0.5,
      unit: "£",
      working: "Service provided to 31 December = 3 of 12 months. Service not yet provided = 9 months.\nPer customer deferred = £1,200 × 9/12 = £900.\n150 × £900 = **£135,000**.",
      explain:
        "Revenue is recognised as the service is provided. Only three of the twelve months have been delivered by the year end, so nine twelfths is deferred income (a liability). This is the cut-off risk in practice: if the whole amount is recognised in the year, revenue and profit are overstated.",
    },
    {
      kind: "numeric",
      id: "bonus-incentive",
      prompt:
        "The bonus pool is 10% of profit before bonus above £2,000,000. If the £135,000 revenue overstatement above were not corrected, by how much would the bonus pool be higher than it should be, in pounds? (Assume no other changes and that profit was above £2,000,000 after correcting.)",
      answer: 13500,
      tolerance: 0.5,
      unit: "£",
      working: "Overstated profit before bonus = £135,000.\nExtra pool = 10% × £135,000 = **£13,500**.",
      explain:
        "Because profit above the threshold feeds the pool at 10%, each pound of overstated revenue increases the bonus by 10p. The incentive is the reason that the audit treats revenue and override as fraud risks here and why the incentive is a financial statement level factor.",
    },
    {
      kind: "mcq",
      id: "significant-risk-def",
      prompt: "Which of the following best describes a significant risk under ISA (UK) 315 (Revised July 2020)?",
      options: [
        "Any risk relating to a material balance",
        "An identified risk of material misstatement whose inherent risk is assessed close to the upper end of the spectrum",
        "Any risk that the client's controls are weak",
        "A risk that the auditor has not yet considered",
      ],
      answer: 1,
      explain:
        "A significant risk is defined by inherent risk near the upper end of the spectrum, assessed before controls. A large balance is not significant on that basis alone, and weak controls affect control risk rather than defining a risk as significant.",
    },
    {
      kind: "mcq",
      id: "risk-direction",
      prompt: "For the risk that revenue is overstated, which approach to testing is best aligned with the risk?",
      options: [
        "Start from a sample of dispatches and agree them to the ledger",
        "Start from a sample of ledger entries and agree them back to contracts, delivery or service evidence",
        "Review the draft accounts for consistency",
        "Ask management whether revenue is overstated",
      ],
      answer: 1,
      explain:
        "Overstatement means items are recorded that should not be, so the test starts from the ledger and goes back to support. Starting from dispatches tests completeness (understatement).",
    },
  ],
  quiz: [
    {
      kind: "mcq",
      id: "q-components",
      prompt: "Which two components make up the risk of material misstatement?",
      options: [
        "Detection risk and sampling risk",
        "Inherent risk and control risk",
        "Business risk and audit risk",
        "Fraud risk and error risk",
      ],
      answer: 1,
      explain: "RMM is assessed through inherent risk and control risk. Detection risk is the auditor's own response, set in the light of the RMM.",
    },
    {
      kind: "mcq",
      id: "q-spectrum",
      prompt: "What does the 'spectrum of inherent risk' mean?",
      options: [
        "Risk can only be low or high",
        "Inherent risk ranges from lower to higher depending on likelihood, magnitude and the inherent risk factors",
        "Risks are ranked by balance size",
        "Inherent risk is assessed after controls",
      ],
      answer: 1,
      explain: "The 2020 revision of ISA (UK) 315 treats inherent risk as a continuum. Where a risk sits depends on likelihood, magnitude and factors such as complexity and subjectivity.",
    },
    {
      kind: "mcq",
      id: "q-override",
      prompt: "Why is management override of controls treated as a risk in every audit?",
      options: [
        "Because management are always dishonest",
        "Because management is in a position to override controls that otherwise appear to work, and the way it might happen is unpredictable",
        "Because the audit fee is higher",
        "Because it is a requirement of company law only",
      ],
      answer: 1,
      explain: "It is not an allegation, but a recognition that management can override controls. The risk cannot be rebutted, so work on journals, estimates and significant unusual transactions is always required.",
    },
    {
      kind: "mcq",
      id: "q-fs-level",
      prompt: "Which of these is a financial statement level risk?",
      options: [
        "Stock obsolescence in one warehouse",
        "A weak control environment and a domineering owner-manager",
        "An error in a single depreciation calculation",
        "One customer's debt may be irrecoverable",
      ],
      answer: 1,
      explain: "Pervasive issues such as the control environment affect the financial statements as a whole, and lead to overall responses. The other options are assertion-level risks.",
    },
    {
      kind: "mcq",
      id: "q-subst-alone",
      prompt: "When may substantive procedures alone be insufficient?",
      options: [
        "When transactions are highly automated with little or no manual intervention",
        "When the client is small",
        "When the year end is in December",
        "When materiality is low",
      ],
      answer: 0,
      explain: "In highly automated environments, the evidence exists only electronically, so the auditor needs to test the controls that make the data reliable.",
    },
    {
      kind: "mcq",
      id: "q-response",
      prompt: "Which best describes the link between assessed risk and the auditor's response under ISA (UK) 330?",
      options: [
        "The same procedures are performed on every audit",
        "The nature, timing and extent of further procedures respond to the assessed risks",
        "Only tests of controls are needed for high risks",
        "The response is decided after the audit report",
      ],
      answer: 1,
      explain: "ISA (UK) 330 requires further audit procedures responsive to the assessed risks. The higher the risk, the more persuasive the evidence and the more likely the work is near the period end.",
    },
  ],
  sources: [
    { label: "FRC: ISA (UK) 315 (Revised July 2020)", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-315/" },
    { label: "FRC: ISA (UK) 240 The auditor's responsibilities relating to fraud", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-240/" },
    { label: "FRC: ISA (UK) 330 The auditor's responses to assessed risks", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-330/" },
    { label: "FRC: ISA (UK) 200 Overall objectives of the independent auditor", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-200/" },
    { label: "FRC: ISA (UK) 500 Audit evidence", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-500/" },
  ],
};
