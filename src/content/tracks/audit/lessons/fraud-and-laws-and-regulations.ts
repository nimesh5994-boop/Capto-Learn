import type { Lesson } from "../../../types";

export const lesson: Lesson = {
  slug: "fraud-and-laws-and-regulations",
  title: "Fraud, laws and regulations",
  level: "practitioner",
  minutes: 35,
  summary:
    "The auditor's responsibilities for fraud under ISA (UK) 240 and for laws and regulations under ISA (UK) 250: the fraud triangle, presumed risks, management override, the response to a suspected fraud and how the audit interacts with money laundering rules.",
  objectives: [
    "Explain who is responsible for preventing and detecting fraud, and what the auditor's responsibility actually is",
    "Classify fraud risk factors as incentive or pressure, opportunity, or rationalisation",
    "Describe the presumed fraud risks and the procedures that respond to revenue recognition and management override",
    "Distinguish laws with a direct effect on the accounts from other laws and regulations, and describe the auditor's procedures under ISA (UK) 250",
    "Handle a suspected fraud or non-compliance: escalate, avoid tipping off, and consider reporting",
    "Know that a revised ISA (UK) 240 takes effect for periods commencing on or after 15 December 2026",
  ],
  body: [
    {
      kind: "md",
      md: `Fraud is the area where audit work is most often judged with hindsight. When a fraud emerges after an audit, the question asked is "should the auditor have spotted it?" The honest answer under the standards is: **the auditor is not a guarantor**, but must plan and perform the audit with professional scepticism, and must respond properly to the fraud risks the circumstances present.

This lesson covers **ISA (UK) 240** (the auditor's responsibilities relating to fraud in an audit of financial statements) and **ISA (UK) 250** (consideration of laws and regulations).`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "ISA (UK) 240 is changing: check which edition applies",
      md: `The edition in force for most audits today is **ISA (UK) 240 (Revised May 2021)**. The FRC has also published a **Revised March 2026** edition (published 30 April 2026), which takes effect for audits of financial statements for periods **commencing on or after 15 December 2026**. A company with a 31 December year end will first be affected by the audit of the year beginning 1 January 2027. This lesson teaches the principles of the current edition; read the 2026 text on the FRC site and expect your firm's methodology, working papers and training to be updated before then. Do not assume the new standard changes nothing, and do not assume particular changes from this lesson.`,
    },
    {
      kind: "md",
      md: `### Who is responsible for what?

| | Responsibility |
|---|---|
| **Management and those charged with governance** | **Primary responsibility** for the prevention and detection of fraud, by designing and operating internal controls and promoting a culture of honesty and ethical behaviour. |
| **The auditor** | To obtain **reasonable assurance** that the financial statements as a whole are free from material misstatement, **whether due to fraud or error**, and to report in accordance with the findings. The inherent limitations of an audit (sampling, judgement, concealment, collusion) mean there is an unavoidable risk that some material misstatements will not be detected, even when the audit is properly planned and performed. |

**Fraud** is an intentional act by one or more individuals among management, those charged with governance, employees or third parties involving the use of deception to obtain an unjust or illegal advantage. The standard focuses on two types of intentional misstatement: **fraudulent financial reporting** (misstating the accounts to deceive users, such as inflating revenue) and **misappropriation of assets** (theft, often accompanied by false records to hide it). Whether an act is fraud is a legal question, not one for the auditor: the auditor's concern is whether the misstatement is intentional.

Fraud by **management** is more dangerous than fraud by employees, because management is in a position to manipulate records and override controls that would otherwise stop it.`,
    },
    {
      kind: "table",
      caption: "The fraud triangle: three conditions that tend to be present together",
      head: ["Element", "What it means", "Examples in a private company"],
      rows: [
        ["**Incentive or pressure**", "A reason to commit fraud", "Bonus tied to profit; a bank covenant close to breach; pressure to meet a forecast to secure refinancing or a sale; personal financial difficulty"],
        ["**Opportunity**", "A circumstance that makes fraud possible", "No review of manual journals; one person controls recording and payments; dominant director; no independent non-executive oversight; complex or unusual transactions"],
        ["**Rationalisation or attitude**", "A way to justify the act", "'Everyone manages the year-end numbers'; 'it is only a timing difference and will reverse'; a dismissive attitude to controls; a history of disputes with auditors or regulators"],
      ],
    },
    {
      kind: "md",
      md: `### Professional scepticism and the planning discussion

The auditor maintains **professional scepticism** throughout: a questioning mind, alertness to evidence that contradicts other evidence, and to information that brings the reliability of documents and management's answers into question. Past experience of the client's honesty does not remove the need for scepticism, and the auditor may accept records as genuine **unless there is reason to believe otherwise**: if a document looks altered or inconsistent, investigate. If conditions raise doubt about a document's authenticity, the auditor investigates further and considers the effect on the audit.

The engagement team **discusses** how and where the financial statements might be susceptible to material misstatement due to fraud, including how fraud might be perpetrated and concealed. The key members of the team must take part, with a challenging mindset. Any members who are not present are briefed afterwards.

The auditor **makes enquiries** of management (and others in the entity as appropriate) about their assessment of fraud risk, their process for identifying and responding to it, any known or suspected fraud, and communications with employees about ethics. The auditor also enquires of **those charged with governance** and, where there is one, of internal audit, about how they oversee management's processes, and whether they know of any actual or suspected fraud. In a small owner-managed company the directors are the management, and the discussion should be tailored accordingly.`,
    },
    {
      kind: "callout",
      tone: "rule",
      title: "The presumed risks",
      md: `The standard requires the auditor to treat two matters as fraud risks in every audit:

1. **Revenue recognition**: there is a presumption that there are risks of fraud in revenue recognition. The auditor evaluates which types of revenue, transactions or assertions give rise to such risks. The presumption can be rebutted where the auditor concludes it does not apply, but the reasons must be documented.
2. **Management override of controls**: this risk exists in every entity because management can override controls that otherwise appear to work. It **cannot be rebutted**.

Risks identified as fraud risks are **significant risks**, so the auditor obtains an understanding of the related controls and designs responses specific to them.`,
    },
    {
      kind: "md",
      md: `### Responding to the assessed fraud risks

There are three tiers of response, in the same pattern as ISA (UK) 330:

**1. Overall responses.** Assign staff with the right skills and experience, increase supervision, consider the accounting policies chosen (especially subjective ones), and build in **unpredictability** in the selection of the nature, timing and extent of procedures (for example visiting a location unannounced, or testing balances not normally tested).

**2. Procedures at the assertion level.** For revenue, think about what could go wrong: premature recognition, fictitious sales, side agreements, round-sum entries. Typical procedures are detailed **cut-off testing** against despatch or delivery evidence, external **confirmation** of balances and terms, and review of credit notes issued after the year end.

**3. Procedures responding to management override.** Whatever the assessed risk, the standard requires the auditor to:
- **Test journal entries** and other adjustments: identify and select journals (especially those posted at the period end, by senior people, outside business hours, with unusual descriptions or round numbers, or to seldom-used accounts), consider the need to test journals throughout the period, and enquire of those involved about inappropriate activity.
- **Review accounting estimates for bias**, including a retrospective review of last year's significant estimates against outcomes.
- Evaluate the **business rationale** of significant transactions that are **outside the normal course of business** or look unusual given what the auditor understands of the entity.`,
    },
    {
      kind: "md",
      md: `### If fraud is suspected or found

When the auditor identifies a misstatement they must consider whether it **may be indicative of fraud**. If it may be, they consider the implications for other aspects of the audit, particularly the reliability of management's representations, because collusion could mean an isolated instance is not isolated. In practice:

1. **Document** the facts and what you know. Do not conduct your own investigation beyond audit procedures.
2. **Escalate** within the firm: to the engagement partner (and the firm's money laundering reporting officer (MLRO) if there are grounds to suspect criminal property: see the callout below), and follow the firm's consultation policy.
3. Reassess the **risk assessment** and extend or change procedures. Consider whether management representations remain reliable.
4. **Communicate on a timely basis** with the appropriate level of management, and with those charged with governance where the suspected fraud involves management, employees with significant roles in internal control, or others where the fraud results in material misstatement. Where management is the suspect, communicate with those charged with governance and consider whether a conflict exists. If the people responsible are the only governance, take advice before deciding what to say.
5. Consider **legal and ethical duties**: whether to report to a regulator or other authority, balanced against the duty of **confidentiality**, which the law or the public interest may override. Take legal or professional advice.
6. Consider the effect on the **audit opinion** and whether the auditor can continue. In exceptional circumstances the auditor may consider **withdrawing** from the engagement where permitted, again after taking legal advice and bearing in mind the statutory rules on resignation.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Money laundering, tipping off and the audit",
      md: `Separately from the audit standards, the **practice itself** has anti-money laundering duties under the Proceeds of Crime Act 2002 and the Money Laundering Regulations. If a member of the audit team suspects that a person has benefited from crime, the matter must go to the firm's **MLRO** through the firm's internal reporting route, who decides on any external report. Two points matter for the audit:

- **Do not tip off.** Telling the client, or anyone else, that a report has been or may be made, or that an investigation is under way, in a way that could prejudice it, can itself be an offence. This can sit uncomfortably with the audit duty to communicate with those charged with governance: take guidance from the MLRO **before** raising a suspicion with the client or asking further questions about it.
- **Do not decide it alone.** Whether the facts amount to a reportable suspicion is for the MLRO. Follow the firm's AML policy and read the current guidance. This lesson does not set out the detailed rules.`,
    },
    {
      kind: "md",
      md: `### Laws and regulations (ISA (UK) 250)

Management is responsible for ensuring the entity complies with the laws and regulations that apply to it. The auditor is **not responsible for preventing non-compliance** and cannot be expected to detect all of it. They are responsible for obtaining reasonable assurance that the financial statements are free from material misstatement, **including** misstatement caused by non-compliance with laws and regulations. The standard distinguishes two categories:

1. **Laws with a direct effect on the amounts and disclosures** in the financial statements, such as tax legislation, pension requirements and the Companies Act itself. The auditor obtains **sufficient appropriate evidence** of compliance with these, since the amounts depend on them.
2. **Other laws and regulations** that do not directly affect the accounts but may be fundamental to the entity's ability to operate or avoid penalties: licences, environmental and health and safety rules, data protection, financial services regulation. Non-compliance could have a material effect, for example via fines or loss of licence. Here the auditor performs **limited procedures**: enquiring of management and those charged with governance about compliance, and inspecting correspondence with licensing and regulatory authorities.

Throughout, the auditor obtains a general understanding of the legal and regulatory framework and how the entity complies, remains **alert** to instances of non-compliance, and obtains **written representations** that management has disclosed all known or suspected non-compliance.

**If non-compliance is identified or suspected**, the auditor obtains an understanding of the act and the circumstances, evaluates the possible effect on the financial statements (fines, penalties, contingent liabilities, going concern), discusses it with management and, if appropriate, those charged with governance, and considers whether it indicates a **fraud** (ISA (UK) 240) or affects the reliability of representations. They then consider whether the matter must be **reported** externally. The UK version of ISA (UK) 250 includes additional material about reporting to regulators in certain regulated sectors, and the auditor's duty of confidentiality may be overridden by a legal requirement or the public interest. These are areas where you take the firm's technical advice rather than deciding alone.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Common mistakes",
      md: `- Rebutting the revenue presumption **by default** because "it is a services company", without documenting why.
- Treating journal testing as a **data-analytics exercise** and failing to follow up on the unusual items with enquiry and corroboration.
- Accepting a manager's explanation for a strange journal **without evidence**.
- Discussing a suspicion with the client's directors **before** talking to the MLRO.
- Recording "no fraud identified" in the file without showing what was done.
- Treating a **director's loan account** as an area for tax only: it is also a related party and override risk.`,
    },
  ],
  scenario: {
    title: "Brindle Packaging Ltd: three red flags at the year end",
    narrative: `Brindle Packaging Ltd makes corrugated packaging in Bolton and has a 31 December year end. **Annual revenue is £11,200,000.** The company is owner-managed by two directors: the managing director (MD) and the finance director (FD), both shareholders. The FD receives an annual bonus **only if EBITDA exceeds a target**, and the bank's covenant on net debt to EBITDA has been **close to breach** all year. There are no non-executive directors.

During the audit three things emerge:

1. **Revenue spike.** Revenue recorded in the last fortnight of December is **£1,350,000**, compared with a fortnightly average for the rest of the year of about £430,000. Without the spike the draft EBITDA would fail the covenant test.
2. **Unusual journal.** A **manual journal for £385,000** (debit trade debtors, credit revenue, narrative "sales accrual, Kestrel Retail") was posted by the FD at **23:40 on 31 December**. A £385,000 credit note to Kestrel Retail was raised on 9 January.
3. **Director's loan anomaly.** The FD's loan account (owed to the company) was **£96,000 at the previous year end**. It is **nil** at this year end, cleared by a journal on 30 December crediting the loan account and debiting "bonus accrual", with no board minute and **no cash movement**.`,
    walkthrough: [
      {
        kind: "md",
        md: `**Step 1: Fraud triangle.**
- *Incentive/pressure:* EBITDA-linked bonus; covenant close to breach.
- *Opportunity:* the FD controls the ledger and can post journals; no non-executive oversight; one of only two directors.
- *Rationalisation/attitude:* nothing yet documented, so enquire and observe (does the FD describe the year-end entries as normal?).

All three conditions are plausibly present, so **fraud risk is high**.

**Step 2: Assess the risks.**
- *Revenue recognition* (presumed): cannot be rebutted here. Risk of **premature recognition and cut-off** manipulation at the year end.
- *Management override* (always): the late-night manual journal by the FD is exactly the sort of entry the auditor's journal selection criteria target.
- *Related party / director's loan:* an anomalous clearing of a director's loan by a non-cash journal may be concealing a loan to the director or a disguised payment.

**Step 3: Quantify the spike.** £1,350,000 ÷ £11,200,000 = **12.05%** of annual revenue in one fortnight, where an even spread would give 1/26 = 3.85%. The spike is about 3.1 times the average fortnight (£1,350,000 ÷ £430,000), a strong analytical indicator.

**Step 4: Design responses.**
- *Overall:* partner involvement, a more experienced senior on revenue and journals, unpredictability in the nature of the cut-off testing, and a team discussion that explicitly covers the FD.
- *Revenue:* test all large sales in the last three weeks of December against despatch notes, signed delivery receipts and customer orders; confirm the Kestrel Retail balance and terms **directly** with the customer; inspect all credit notes after the year end; check cash received in January.
- *Management override:* extend journal testing to all manual journals above a low threshold in December and January, and test the £385,000 journal back to support. Ask the FD to explain, and corroborate the explanation independently.
- *Director's loan:* obtain bank statements to check whether any cash moved, inspect board minutes and any bonus approval, trace the "bonus accrual" to the payroll and the tax treatment, and consider the related party disclosure.

**Step 5: What the evidence shows.** The credit note on 9 January, with no delivery note for the Kestrel sale, suggests the £385,000 was **not a genuine December sale**, and removing it (with the other late entries) would breach the covenant. It looks like intentional misstatement to hit the bank's test and secure the bonus.

**Step 6: Respond to the suspected fraud.**
1. Document the facts. Do not accuse anyone.
2. **Escalate** to the engagement partner and consult the firm's MLRO, because there may be a bonus paid on false profits and potentially a criminal offence. Take guidance from the MLRO before saying anything to the directors that could amount to tipping off.
3. Reassess the risk assessment and the reliability of **all management representations**, including those given by the FD.
4. Because the FD is involved, communicate with the **MD** as the other director (the closest to governance here), after the MLRO's guidance and taking advice, and document the response.
5. Consider the effect on the accounts: the £385,000 must be reversed and the loan account restated. The audit opinion would be affected if management does not correct. Consider whether any external reporting duty arises, taking legal advice.
6. Consider whether the auditor can continue if the MD does not act.

**Step 7: ISA (UK) 250 angle.** An incorrect covenant compliance certificate to the bank is also a potential breach of the loan agreement and may be a criminal matter. Include it in the evaluation, and the bonus raises PAYE and corporation tax questions.`,
      },
    ],
  },
  exercises: [
    {
      kind: "classify",
      id: "classify-fraud-risk-factors",
      prompt: "Classify each circumstance at a client as incentive/pressure, opportunity or rationalisation/attitude.",
      categories: ["Incentive or pressure", "Opportunity", "Rationalisation or attitude"],
      items: [
        { text: "The finance director's bonus is paid only if EBITDA exceeds a set target", answer: 0, why: "A direct personal incentive to report higher profit." },
        { text: "The finance director can post manual journals with no independent review", answer: 1, why: "A control gap that makes manipulation possible." },
        { text: "The finance director says everyone smooths the numbers at year end and the bank expects it", answer: 2, why: "A justification for the behaviour." },
        { text: "The company's bank covenant has almost no headroom", answer: 0, why: "The pressure to meet an external target." },
        { text: "There are only two directors, no non-executives, and nobody reviews management's accounting judgements", answer: 1, why: "Weak oversight gives the opportunity." },
        { text: "Management routinely dismisses audit adjustments as red tape and disputes each one", answer: 2, why: "A dismissive attitude to controls and to correct reporting." },
      ],
      explain:
        "Fraud risk factors are not evidence that fraud has occurred: they are circumstances that make it more likely. The triangle helps the team to think systematically about where manipulation could happen. The same fact can sometimes be argued two ways, so state which element it addresses.",
    },
    {
      kind: "classify",
      id: "classify-procedures-to-responses",
      prompt: "Match each procedure to the type of response it represents under ISA (UK) 240.",
      categories: ["Overall response", "Assertion-level response to the revenue risk", "Response to management override"],
      items: [
        { text: "Assign a more experienced senior and increase partner review of the revenue area", answer: 0, why: "Staffing and supervision are overall responses." },
        { text: "Vary the timing and nature of the work so that the client cannot predict it", answer: 0, why: "Unpredictability is an overall response." },
        { text: "Match sales in the last three weeks of December to despatch notes and signed delivery receipts", answer: 1, why: "Detailed cut-off testing for revenue." },
        { text: "Send external confirmations of year-end balances and sales terms to large customers", answer: 1, why: "External evidence for the revenue assertion." },
        { text: "Select manual journals posted at the period end by senior staff and trace them to support", answer: 2, why: "Journal entry testing responds to override risk." },
        { text: "Compare last year's significant estimates with actual outcomes", answer: 2, why: "A retrospective review for bias." },
        { text: "Assess the business rationale for a large unusual transaction outside the normal course of business", answer: 2, why: "Significant unusual transactions are an override response." },
      ],
      explain:
        "The standard's responses fall into three groups. Overall responses are about the team and the approach. Assertion-level responses address the specific revenue assertion. The override responses (journal testing, estimates bias, unusual transactions) apply to every audit because the override risk cannot be rebutted.",
    },
    {
      kind: "mcq",
      id: "mcq-on-suspecting-fraud",
      prompt:
        "During the audit you find evidence that the finance director may have fabricated a customer order to inflate year-end revenue. What is the most appropriate first step?",
      options: [
        "Confront the finance director immediately and say you are considering reporting the matter to the authorities",
        "Ignore it: the amount is below materiality, so it cannot affect the audit",
        "Document the facts, escalate to the engagement partner (and the MLRO where criminal property may be involved), reassess risk, and take guidance before communicating so as to avoid tipping off",
        "Tell the finance director's staff so that they can be on their guard",
      ],
      answer: 2,
      explain:
        "Escalate and document first, then reassess the audit and consider communication with those charged with governance and any reporting duty. Confronting the individual risks tipping off and compromises the audit. Ignoring it because it looks small is wrong, as fraud involving management is qualitatively significant, and telling junior staff damages confidentiality.",
    },
    {
      kind: "numeric",
      id: "revenue-spike-percentage",
      prompt:
        "A client's annual revenue is £11,200,000, of which £1,350,000 was recorded in the last fortnight of the year. What percentage of annual revenue was recorded in that fortnight? (Give the answer to 1 decimal place.)",
      answer: 12.05,
      tolerance: 0.1,
      unit: "%",
      working:
        "£1,350,000 ÷ £11,200,000 = 0.1205 = **12.05%**.\n\nIf revenue were evenly spread, a fortnight would be 1/26 = 3.85%, so the last fortnight carries over three times its pro rata share.",
      explain:
        "An analytical comparison like this does not prove fraud, since seasonality or a genuine large order may explain it, but it flags where cut-off and fictitious-sales risks need targeted testing.",
    },
    {
      kind: "multi",
      id: "multi-240-statements",
      prompt: "Which of the following statements about the in-force ISA (UK) 240 are correct? Select all that apply.",
      options: [
        "Management and those charged with governance have primary responsibility for preventing and detecting fraud",
        "The auditor must obtain absolute assurance that the financial statements are free from fraud",
        "The risk of management override of controls is present in every entity and cannot be rebutted",
        "There is a presumption that revenue recognition is a fraud risk, which can be rebutted only with documented reasons",
        "If the auditor suspects fraud, the first step is to tell the client, so it can investigate",
      ],
      answers: [0, 2, 3],
      explain:
        "The first, third and fourth statements are right. The auditor gives reasonable (not absolute) assurance, and inherent limitations mean some fraud will go undetected. Telling the client first risks tipping off, and the right route is to escalate within the firm, reassess the audit and take guidance on communicating and reporting.",
    },
  ],
  quiz: [
    {
      kind: "mcq",
      id: "q-240-responsibility",
      prompt: "Who has primary responsibility for the prevention and detection of fraud in a company?",
      options: [
        "The external auditor",
        "Management, together with those charged with governance",
        "Companies House",
        "HMRC",
      ],
      answer: 1,
      explain: "Management and those charged with governance are primarily responsible. The auditor obtains reasonable assurance about material misstatement, including that caused by fraud.",
    },
    {
      kind: "mcq",
      id: "q-triangle",
      prompt: "A director fears losing their home if the company fails and has personally guaranteed the overdraft. Which element of the fraud triangle is this?",
      options: ["Opportunity", "Incentive or pressure", "Rationalisation", "None: it is irrelevant to the audit"],
      answer: 1,
      explain: "Personal financial pressure is a classic incentive. It does not mean fraud has occurred, but it raises the risk.",
    },
    {
      kind: "mcq",
      id: "q-override",
      prompt: "A small company's audit risk assessment concludes that management override is 'low risk' because the directors are honest. Is that acceptable?",
      options: [
        "Yes, if the directors have been honest in the past",
        "Yes, for any company with fewer than 10 employees",
        "No: the risk of management override cannot be rebutted and must be addressed in every audit",
        "Only if those charged with governance sign a letter saying so",
      ],
      answer: 2,
      explain: "Management override is treated as a fraud risk in every audit. The auditor tests journals, reviews estimates for bias, and evaluates unusual transactions whatever their view of the directors.",
    },
    {
      kind: "mcq",
      id: "q-250-direct",
      prompt: "Which of these is most likely to be a law with a direct effect on the amounts in the financial statements?",
      options: ["Corporation tax legislation", "A local planning permission condition", "An environmental permit", "A health and safety inspection notice"],
      answer: 0,
      explain: "Tax legislation determines amounts such as the tax charge and the liability, so the auditor needs evidence of compliance. The others are laws that may matter, but their effect on the numbers is indirect.",
    },
    {
      kind: "mcq",
      id: "q-tipping-off",
      prompt: "Why must the auditor be careful before asking management follow-up questions about a suspected money laundering matter?",
      options: [
        "Management might be annoyed",
        "Tipping off the client that a report has been or may be made could itself be an offence, so guidance should come from the firm's MLRO first",
        "Because audit standards prohibit enquiries about fraud",
        "Because the client may then withdraw its engagement letter",
      ],
      answer: 1,
      explain: "Tipping off is a separate offence. The firm's MLRO decides what can safely be said, and the audit team follows that guidance.",
    },
    {
      kind: "mcq",
      id: "q-240-2026",
      prompt: "Which statement about the 2026 revision of ISA (UK) 240 is correct?",
      options: [
        "It is already in force for all audits",
        "It was withdrawn and will not take effect",
        "It is published and applies to audits of periods commencing on or after 15 December 2026",
        "It applies only to listed companies",
      ],
      answer: 2,
      explain: "The Revised March 2026 text takes effect for periods commencing on or after 15 December 2026. Until then the May 2021 edition is the one in force.",
    },
  ],
  sources: [
    { label: "FRC: ISA (UK) 240 The auditor's responsibilities relating to fraud", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-240/" },
    { label: "FRC: ISA (UK) 250 Consideration of laws and regulations", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-250/" },
    { label: "FRC: ISA (UK) 260 Communication with those charged with governance", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-260/" },
    { label: "FRC: ISA (UK) 330 The auditor's responses to assessed risks", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-330/" },
    { label: "FRC: ISA (UK) 580 Written representations", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-580/" },
    { label: "FRC: Ethical Standard for auditors", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/ethical-standard-for-auditors/" },
  ],
};
