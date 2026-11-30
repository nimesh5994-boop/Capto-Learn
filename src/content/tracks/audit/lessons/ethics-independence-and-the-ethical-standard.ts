import type { Lesson } from "../../../types";

export const lesson: Lesson = {
  slug: "ethics-independence-and-the-ethical-standard",
  title: "Ethics, independence and the FRC Ethical Standard",
  level: "foundation",
  minutes: 30,
  summary:
    "The fundamental ethical principles, the FRC Ethical Standard's threats-and-safeguards approach, and how to handle the everyday independence questions a firm that also does accounts and tax for its audit clients will face.",
  objectives: [
    "State the fundamental ethical principles and why objectivity underpins an audit",
    "Identify the five families of threat: self-interest, self-review, advocacy, familiarity and intimidation",
    "Explain the difference between independence of mind and independence in appearance",
    "Assess whether a non-audit service to an audit client is acceptable and what safeguards could apply",
    "Decide when the right answer is to decline the work, or to step back from the audit",
  ],
  body: [
    {
      kind: "md",
      md: `An audit opinion is only worth something if users believe the auditor is **independent**. A lender will not take comfort from a report written by someone whose fee, friendship or own work depends on the answer being favourable. That is why ethics and independence sit at the centre of audit regulation, and why the FRC treats the **Ethical Standard** as binding on every statutory audit.

The current edition is the **Revised Ethical Standard 2024**, published on 15 January 2024 and effective from **15 December 2024**. This lesson teaches the approach and the principles. It deliberately does not quote the Standard's specific limits and definitions (for example on public interest entities, fee thresholds or partner rotation); those are for you to check on the FRC page for the Ethical Standard whenever you apply them.`,
    },
    {
      kind: "md",
      md: `### The fundamental principles

Professional accountants, whichever professional body they belong to, are bound by the same broad set of principles:

- **Integrity**: being straightforward and honest, and not being associated with information you believe is misleading.
- **Objectivity**: not letting bias, conflicts of interest or the influence of others override your professional or business judgement.
- **Professional competence and due care**: having, and keeping up, the knowledge and skill the work needs, and acting diligently.
- **Confidentiality**: not disclosing or using information acquired in the course of work, unless there is a right or duty to do so (for example a legal obligation to report).
- **Professional behaviour**: complying with the law and avoiding conduct that discredits the profession.

For an auditor, objectivity is the principle that independence protects. The Ethical Standard turns these principles into specific requirements for audits and other assurance work.`,
    },
    {
      kind: "md",
      md: `### Two kinds of independence

- **Independence of mind** is the state of mind that lets you reach a conclusion without being affected by influences that compromise professional judgement. It is about what is really going on in your head.
- **Independence in appearance** is avoiding facts and circumstances so significant that a reasonable and informed third party would conclude your integrity, objectivity or scepticism had been compromised. It is about how things look.

You need both. An auditor who is entirely honest but is also a shareholder of the client still fails on appearance. The test is not "would I be influenced?" but "would an informed outsider reasonably think I might be?".`,
    },
    {
      kind: "table",
      caption: "The five families of threat",
      head: ["Threat", "What it means", "Typical audit-firm example"],
      rows: [
        ["Self-interest", "A financial or other interest of the firm or a team member could influence judgement", "The client is a large fee-payer; a partner owns shares in the client; the firm has a loan or fee outstanding for a long time"],
        ["Self-review", "The firm would be reviewing its own earlier work or judgements", "Preparing the accounts you then audit; calculating the tax provision you later audit; the firm valuing an asset in the accounts"],
        ["Advocacy", "The firm is promoting, or seen to be promoting, the client's position", "Negotiating with the bank on the client's behalf; acting as the client's representative in a dispute over a figure in the accounts"],
        ["Familiarity", "Long or close relationships make the firm too sympathetic to the client's interests or too accepting of its work", "The same engagement lead for many years; a team member who has recently joined from the client; a close personal friendship with the finance director"],
        ["Intimidation", "The firm is deterred from acting objectively by actual or perceived pressure", "A dominant owner threatens to move all the firm's work; an unusually aggressive challenge to a judgement; threats of litigation"],
      ],
    },
    {
      kind: "callout",
      tone: "rule",
      title: "The threats-and-safeguards approach",
      md: `The Ethical Standard asks you to **identify** threats to integrity, objectivity and independence, **evaluate** how significant they are, and then either **eliminate** the threat, apply **safeguards** that reduce it to an acceptable level, or, where neither works, **decline or end** the engagement or the service. Some situations are prohibited outright and cannot be safeguarded. The key discipline is that a threat is never "dealt with" by simply noting it: the response must actually work and must be written down.`,
    },
    {
      kind: "md",
      md: `### Non-audit services

Firms that audit private companies usually also do bookkeeping, accounts production, tax compliance and advisory work for them. Providing these services to an audit client is not forbidden in itself, but each one has to be tested against the threats above. The principles to apply:

- **Management must stay management.** The firm must not take decisions that belong to the directors, must not act as management, and must not take responsibility for the accounting records or the financial statements. Management must understand and approve the work and its outcome.
- **Self-review is the main threat in accounts work.** If the firm prepares the accounts, it is then auditing numbers it produced, including the judgements within them. Routine, mechanical help is different from making the accounting judgements (valuations, provisions, estimates) that the audit will have to challenge.
- **Smaller entities.** The Ethical Standard has, in principle, recognised that for the audit of smaller entities a firm may in some circumstances provide limited accounts and similar services, where the threats are properly evaluated and the safeguards below are in place. Whether that route is open for a particular client, and on what conditions, depends on the current text of the Standard and on the entity's status, so check it on the FRC page rather than relying on memory.
- **Safeguards can include** using a separate team for the non-audit work, having an independent partner or reviewer examine the audit judgements affected, getting those charged with governance to approve the services, being open with them about the threats and the safeguards, and documenting each step.
- **Tell those charged with governance.** Communicating the nature of the services, the threats and the safeguards to those charged with governance (the board, or the directors of an owner-managed company) is a central part of the approach, even where the owner is also the person asking for the work.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Consent is not a safeguard",
      md: `The client agreeing to a service does not remove the threat. A director saying "we're happy for you to do it" tells you the client's view, not whether an informed outsider would doubt your objectivity. The same goes for "everyone does it in the profession". The question is always whether the threat is acceptable, and what concrete step reduces it.`,
    },
    {
      kind: "md",
      md: `### Fees, gifts, hospitality and long association

- **Fees.** The firm must be paid a fair fee for the work and must not allow the amount, or the prospect of other work, to affect its judgement. Heavy reliance on one client for fee income is a **self-interest** threat, and so is a large fee overdue for a long time (it can look like a loan to the client). The Standard sets out its own tests and limits: look them up, and monitor the client's share of the firm's income as part of acceptance and each year's reappraisal. Contingent fees for audit work are not acceptable, because the fee would then depend on the result.
- **Gifts and hospitality.** Modest hospitality that is clearly inconsequential does not threaten objectivity. Anything lavish, anything that would look like an inducement, and anything offered in a context where the auditor is making a decision about the client, should be declined. Record what you receive, and follow the firm's policy.
- **Long association.** The longer a person is involved with a client the greater the **familiarity** threat. The Standard addresses this by limiting how long senior people can stay in key roles and through rotation or other safeguards. The actual periods and conditions are in the Standard.
- **Financial interests, family and employment.** Shareholdings in a client, close family relationships with client directors or senior staff, and recruiting from or into the client are all familiar triggers, and your firm's independence procedures should be built to catch them. Every team member should confirm their independence at the start of the audit and again whenever circumstances change.

### Conflicts of interest and confidentiality

A firm may act for two clients with opposing interests (for example the audited company and one of its main creditors, or two parties to a transaction). The firm must identify the conflict, tell those concerned where appropriate, and use safeguards such as separate teams and information barriers. Confidentiality continues to apply, even if the firm acts for both, unless a legal duty or professional right to disclose arises.`,
    },
    {
      kind: "callout",
      tone: "tip",
      title: "When to decline or resign",
      md: `Decline or end the work (or the audit) when the threats are too significant to safeguard, when the client will not accept the necessary safeguards, or when management insists on a role that only the directors can fill. Consider your obligations on **leaving**: if you resign as auditor, the Companies Act requires a statement of the circumstances. We cover that in the engagement-acceptance lesson. Seek advice from your ethics partner or the professional body's helpline before acting, and document the reasoning.`,
    },
  ],
  scenario: {
    title: "Calder Valley Joinery Ltd asks for help with its accounts and a bank loan",
    narrative: `Penrose Marlow LLP audits Calder Valley Joinery Ltd, a private company (not a public interest entity) with turnover of about £6.8m. The firm also does the company's bookkeeping, VAT returns and corporation tax. The finance team is a single part-time bookkeeper, and the managing director, Imran Siddiqui, owns 70% of the company.

In October Imran emails the engagement partner, Sarah: *"The bank will want 'proper' accounts and a funding pack for a £450,000 equipment loan. Can you prepare the year-end accounts and the loan application, and also come with me to the bank meeting to explain the numbers? We'd be happy for you to do it; it's the easiest way."*

Calder Valley contributes £84,000 in audit and other fees to a firm with total fee income of £420,000.`,
    walkthrough: [
      {
        kind: "md",
        md: `**Step 1: break the request into separate services**, because each is assessed separately:

1. Preparing the year-end accounts the firm will audit.
2. Preparing the funding pack and loan application.
3. Attending the bank meeting to "explain the numbers".

**Step 2: identify the threats.**

- **Accounts (service 1): self-review.** The firm would audit its own work, including accounting judgements (stock valuation, work-in-progress, accruals). It also creates a **management-role** risk if the team makes decisions for the company.
- **Loan pack (service 2): self-review and advocacy.** A pack built from the firm's own figures is self-review. Persuading a lender is advocacy. A pack that includes forecasts or projections that the firm has produced and whose reasonableness it will later be judging has both problems.
- **Bank meeting (service 3): advocacy.** Speaking for the client to a third party is advocacy, and it also puts the firm in a position where it may be pressed to vouch for numbers.
- **Self-interest** applies throughout: the client pays **£84,000 of £420,000**, so the firm has a real commercial interest in keeping Imran happy, and the extra work adds to that.
- **Intimidation** is low today but watch it: a 70% owner who says "it's easiest" and is a significant fee contributor can create pressure later.`,
      },
      {
        kind: "table",
        caption: "Assessment and response",
        head: ["Service", "Main threats", "Possible response"],
        rows: [
          [
            "Prepare year-end accounts",
            "Self-review; risk of acting as management",
            "Only if the Standard permits for this entity. Limit to mechanical drafting from the client's own approved ledger; the directors make all judgements and approve the accounts; separate team; independent review of the affected audit areas; inform and get approval from those charged with governance. If the Standard does not permit it, or the work would include the judgements the audit must test, decline."
          ],
          [
            "Prepare loan application and funding pack",
            "Self-review; advocacy",
            "Management prepares the pack and any forecasts; the firm may supply the audited accounts and answer factual questions. Do not produce or promote the case for the loan."
          ],
          [
            "Attend the bank meeting to explain the numbers",
            "Advocacy; pressure to vouch for management's forecasts",
            "Decline to act as the client's advocate. If the bank asks the auditor for information, respond to the bank directly under the engagement terms and with the client's consent, as the auditor."
          ],
        ],
      },
      {
        kind: "md",
        md: `**Step 3: weigh the combination, not only the pieces.** Even if each service is individually manageable, doing all three would make the firm the author, presenter and then the auditor of the financial position on which the bank relies. In combination the threats are not reduced to an acceptable level.

**Step 4: decide.** Sarah's conclusion, agreed with the firm's ethics partner:

- **Accept** limited, mechanical assistance with accounts production only if the current Standard allows it for this entity, with the safeguards above in place, the directors taking responsibility for the judgements, and a written record that those charged with governance were informed.
- **Decline** to prepare the funding pack, and to attend the bank as the client's representative.
- Suggest the client's bookkeeper, with help from a different adviser or a separate firm that is not the auditor, prepare the funding pack and attend the meeting.

**Step 5: communicate and document.** Reply to Imran explaining *why* in plain terms ("an auditor has to be independent so the bank can rely on our report"). Record the threats, the evaluation, the safeguards and the decision on the independence section of the file. Add a note to the audit planning that the self-review safeguards must be revisited if the scope of help changes.

**Step 6: keep watching the fee dependence.** The client is about 20% of the firm's fees (£84,000 / £420,000). Check the Standard for what the limits are and when the matter must be escalated, and report the position to the ethics partner at each reappraisal.`,
      },
      {
        kind: "callout",
        tone: "example",
        title: "What this looks like in the letter",
        md: `A short paragraph in the response to Imran, setting out what the firm can and cannot do and why, is better than a bare "we can't help". It maintains the relationship and shows the client the auditor is protecting the value of the report.`,
      },
    ],
  },
  exercises: [
    {
      kind: "classify",
      id: "classify-threats",
      prompt: "Classify each situation by its main threat to independence.",
      categories: ["Self-interest", "Self-review", "Advocacy", "Familiarity", "Intimidation"],
      items: [
        { text: "The firm prepares the accounts and then audits them.", answer: 1, why: "The firm reviews its own work." },
        { text: "The firm's audit partner holds shares in the audit client.", answer: 0, why: "A financial interest in the client." },
        { text: "The firm negotiates a loan with the client's bank on the client's behalf.", answer: 2, why: "Promoting the client's position to a third party." },
        { text: "The same senior manager has led this client's audit for many years and is a close friend of the finance director.", answer: 3, why: "A long, close relationship." },
        { text: "The owner says all his group's work will move to another firm unless the auditor agrees a disputed accrual.", answer: 4, why: "Pressure that could deter objectivity." },
        { text: "The firm's invoice for last year's audit has been unpaid for many months.", answer: 0, why: "An unpaid fee can look like a loan to the client." },
      ],
      explain:
        "Match the threat to the mechanism: the firm's own interest (self-interest), its own earlier work (self-review), promoting the client (advocacy), too-close relationship (familiarity) or pressure (intimidation). One situation can create more than one threat, but there is a main one.",
    },
    {
      kind: "numeric",
      id: "fee-share",
      prompt:
        "An audit client pays the firm £84,000 in total fees (audit and other services). The firm's total fee income is £420,000. What percentage of the firm's fee income does this client represent? Enter the percentage.",
      answer: 20,
      unit: "%",
      tolerance: 0.1,
      working: "£84,000 / £420,000 = 0.20, which is **20%**.",
      explain:
        "Knowing the percentage is the first step in assessing the self-interest threat from fee dependence. Whether it is acceptable, and what must be done at what level, depends on the limits in the Ethical Standard, which you should check on the FRC page. Never decide it on the basis of a remembered number.",
    },
    {
      kind: "mcq",
      id: "self-review-accounts",
      prompt: "An audit firm that also prepares the accounts of an audit client, including estimating stock and work-in-progress, is mainly exposed to which threat?",
      options: ["Intimidation", "Familiarity", "Self-review", "Advocacy"],
      answer: 2,
      explain:
        "The auditor would be examining figures and judgements that the firm itself produced. Familiarity and intimidation may also arise in practice, but self-review is the main one here. The firm should also make sure that management, not the firm, takes the accounting decisions.",
    },
    {
      kind: "multi",
      id: "valid-safeguards",
      prompt:
        "The audit client wants help with a non-audit service. Which of the following are genuine steps in managing the threats? Select all that apply.",
      options: [
        "Use a team separate from the audit team for the non-audit work",
        "Tell those charged with governance about the service, the threats and the safeguards",
        "Rely on the client's written consent as the safeguard",
        "Have an independent reviewer examine the audit judgements affected",
        "Say nothing on file so that the matter is not seen as a problem",
      ],
      answers: [0, 1, 3],
      explain:
        "A separate team, open communication and an independent review are concrete steps that reduce the threat. Client consent does not reduce the threat, and failing to document it is itself a failing, since you cannot show the threat was considered.",
    },
    {
      kind: "mcq",
      id: "gift",
      prompt: "A client offers the audit senior a case of expensive wine at Christmas, 'to say thanks for a smooth year'. What should happen?",
      options: [
        "Accept it, since the audit is finished",
        "Accept it but do not record it",
        "Decline it, or follow the firm's policy for clearly excessive gifts, and record the offer",
        "Accept it only if the audit partner does not find out",
      ],
      answer: 2,
      explain:
        "Hospitality that is modest and clearly inconsequential is acceptable, but a valuable gift could appear to be an inducement and a threat to objectivity. The right course is to follow the firm's policy and record what happened. Concealment makes matters worse.",
    },
  ],
  quiz: [
    {
      kind: "mcq",
      id: "q-effective-date",
      prompt: "Which edition of the FRC Ethical Standard is current, and when did it take effect?",
      options: [
        "Revised Ethical Standard 2024, effective 15 December 2024",
        "Revised Ethical Standard 2019, effective 15 December 2019",
        "The 2021 edition, effective 15 December 2022",
        "There is no current edition",
      ],
      answer: 0,
      explain: "The Revised Ethical Standard 2024 was published on 15 January 2024 and is effective from 15 December 2024.",
    },
    {
      kind: "mcq",
      id: "q-appearance",
      prompt: "What is 'independence in appearance'?",
      options: [
        "Having a smart office",
        "Avoiding circumstances which an informed third party would reasonably see as compromising integrity, objectivity or scepticism",
        "Being truthful in your own mind",
        "Not meeting the client socially",
      ],
      answer: 1,
      explain: "It is about how the position would look to a reasonable and informed outsider, even if the auditor is in fact entirely objective.",
    },
    {
      kind: "mcq",
      id: "q-management-role",
      prompt: "Which is the clearest example of the firm stepping into a management role for an audit client?",
      options: [
        "Explaining how a tax computation was prepared",
        "Deciding the valuation of stock for the accounts and posting the adjustment",
        "Attending a meeting with the directors to explain audit findings",
        "Giving the board a view on the technical accounting treatment of a transaction",
      ],
      answer: 1,
      explain: "Taking the valuation decision and posting it is a management decision. Giving technical views and explaining findings leaves the decision with the directors.",
    },
    {
      kind: "mcq",
      id: "q-long-association",
      prompt: "Which threat does long association with a client mainly create?",
      options: ["Familiarity", "Advocacy", "Self-review", "Intimidation"],
      answer: 0,
      explain: "Over time, the same people can become too comfortable with the client and too accepting of management's explanations. The Standard addresses this through limits on how long senior people can remain in key roles and through other safeguards.",
    },
    {
      kind: "mcq",
      id: "q-contingent",
      prompt: "Why is an audit fee that depends on the outcome of the audit unacceptable?",
      options: [
        "It would reduce the firm's profit",
        "It creates a self-interest threat that cannot sensibly be safeguarded",
        "It is difficult to invoice",
        "HMRC does not allow it",
      ],
      answer: 1,
      explain: "If the fee depends on the opinion given, the auditor has a direct financial interest in the result. That is a self-interest threat too significant to be reduced by safeguards.",
    },
    {
      kind: "mcq",
      id: "q-numbers",
      prompt: "You need to know the permitted limit for a client's share of the firm's fee income. What should you do?",
      options: [
        "Use the number the partner remembers",
        "Use the number in last year's training slides",
        "Check the current Ethical Standard on the FRC website",
        "Ignore it for small clients",
      ],
      answer: 2,
      explain: "The specific limits and definitions are set by the current Standard and can change. Always confirm the current text rather than rely on memory.",
    },
  ],
  sources: [
    { label: "FRC: Ethical Standard for Auditors", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/ethical-standard-for-auditors/" },
    { label: "FRC: ISA (UK) 200", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-200/" },
    { label: "FRC: ISA (UK) 220 (Revised July 2021)", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-220/" },
    { label: "FRC: ISQM (UK) 1", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isqm-uk-1/" },
    { label: "FRC: ISA (UK) 260", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-260/" },
  ],
};
