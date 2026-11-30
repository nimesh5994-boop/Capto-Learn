import type { Lesson } from "../../../types";

export const lesson: Lesson = {
  slug: "going-concern-isa-uk-570",
  title: "Going concern: evaluating management's assessment",
  level: "advanced",
  minutes: 35,
  summary:
    "How to evaluate management's going concern assessment under ISA (UK) 570: the period covered, forecasts and their assumptions, facilities and covenants, director support, indicators and mitigating factors, and how the conclusion drives the audit report.",
  objectives: [
    "Explain who is responsible for the going concern assessment and what the auditor's responsibility is instead",
    "Plan and perform procedures on management's assessment: period, forecasts, facilities, covenants, post year-end results and group or director support",
    "Recognise going concern indicators (financial, operating and other) and weigh them against mitigating factors",
    "Decide between no material uncertainty, a material uncertainty with adequate disclosure, inadequate disclosure and an inappropriate going concern basis, and state the effect on the report",
    "Handle management that will not extend its assessment, and obtain written representations on going concern",
  ],
  body: [
    {
      kind: "md",
      md: `Almost every set of financial statements is prepared on the **going concern basis**: the assumption that the company will carry on in business for the foreseeable future and will realise its assets and settle its liabilities in the normal course. If that assumption is wrong, assets and liabilities would need to be measured and presented very differently. That is why going concern sits at the centre of nearly every audit, and why it is one of the areas where a weak file hurts most when something later goes wrong.

The auditor's job is **not** to decide whether the company will survive. It is to conclude on whether management's use of the going concern basis is appropriate, and whether a material uncertainty exists that should be disclosed. That distinction runs through the whole lesson.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Two texts of ISA (UK) 570: know which one applies",
      md: `The text in force is **ISA (UK) 570 (Revised September 2019)**. A **Revised March 2026** text was published by the FRC on 30 April 2026 and applies to periods commencing on or after **15 December 2026**. On the date of writing it is not yet effective for any period.

This lesson teaches the in-force text in principle. When you plan audits for periods starting on or after 15 December 2026, read the March 2026 text on the FRC site for changes to the requirements and application material. Do not assume the procedures below will be unchanged.`,
    },
    {
      kind: "md",
      md: `### Who is responsible for what

- **Management (the directors)** must assess whether the company can continue as a going concern, using the period required by the applicable financial reporting framework. They are also responsible for the disclosures that framework requires. For a UK company that is usually FRS 102 or FRS 105 (small entities), or UK-adopted international standards. Where the framework sets a specific minimum assessment period, use that. If you are not certain what it is for the framework in question, check the framework itself rather than recall it.
- **The auditor** obtains sufficient appropriate evidence about the appropriateness of management's use of the basis, concludes whether a material uncertainty exists, and reports accordingly.

The auditor cannot make the going concern assessment for the directors. Where management has done little, the auditor's duty is to evaluate what exists and, where needed, ask management to do more, not to build the forecast themselves.`,
    },
    {
      kind: "table",
      caption: "Going concern indicators: the three families to look for",
      head: ["Family", "Typical examples", "Where you will see them on the file"],
      rows: [
        [
          "Financial",
          "Net current liabilities; net liabilities; borrowings near maturity with no realistic refinancing; negative operating cash flows; arrears of dividends or creditor payments; failure to comply with loan terms; adverse key ratios; reliance on short-term borrowing for long-term assets",
          "Balance sheet, cash flow, bank statements, covenant calculations, aged creditors",
        ],
        [
          "Operating",
          "Loss of a major customer, licence or supplier; loss of key management; labour difficulties; shortages of critical supplies; a new competitor",
          "Minutes, sales ledger analysis, management accounts commentary, inquiry",
        ],
        [
          "Other",
          "Non-compliance with capital or statutory requirements; pending litigation that could not be met; changes in law that harm the business; uninsured catastrophes",
          "Legal letters, board minutes, regulator correspondence, insurance schedules",
        ],
      ],
    },
    {
      kind: "md",
      md: `### The auditor's procedures

Start at planning: **risk assessment** (ISA (UK) 315) should include whether there are events or conditions that cast doubt on going concern, and you revisit it at the end. Then, once you hold management's assessment:

1. **Evaluate management's assessment.** Understand the process, the period it covers and how it was documented. Check it covers the period required by the framework and that it is **updated** to a recent date. If the period is shorter than the framework requires, ask management to extend it.
2. **Test the forecasts.** Cash flow and profit forecasts only help if the data and assumptions behind them are reliable. Compare last year's forecast with the outturn to judge management's track record, tie the opening position to the audited balance sheet, check the mechanics, and challenge the assumptions on sales, margins, payment terms and capital expenditure. Ask whether the assumptions are consistent with the rest of the audit (for example, impairment and recoverability of debtors).
3. **Look at events after the year end.** Review post year-end management accounts, orders, cash receipts and bank statements up to as near the report date as practicable.
4. **Read the borrowing documents.** Obtain the facility letter or loan agreement, check the **expiry or renewal date**, the **security**, and any **covenants**. Re-perform the covenant calculations at each test date and on the forecast, and see how much headroom there is.
5. **Support from others.** If continued trading relies on a director, shareholder or group company, obtain evidence of the **intention** to support (typically a letter) and of the **ability** to give it (financial information on the supporter, bank statements, group accounts). A letter alone proves intention only.
6. **Other matters.** Review legal letters and minutes for contingent liabilities, regulatory issues or claims, and check whether any other events and conditions have emerged since management's assessment.
7. **Written representations.** Ask management to confirm in writing its plans for future action and their feasibility, and its view on the going concern basis.`,
    },
    {
      kind: "callout",
      tone: "tip",
      title: "Challenge the forecast with a sensitivity, not just a re-add",
      md: `Re-adding a forecast proves arithmetic, not reasonableness. Ask management to run a downside: for example, slower debtor collection, a drop in sales of a stated percentage, or the loss of one large customer. Then compare the result to the facility and covenant headroom. If a plausible downside breaches a limit, you have found the sensitive assumption the disclosure must talk about.`,
    },
    {
      kind: "md",
      md: `### Mitigating factors

Indicators are weighed against **management's plans and other mitigating factors**: disposing of assets, rescheduling or refinancing debt, cutting costs or capital expenditure, raising new equity or director loans. Test each plan on two things: **is it feasible** in the circumstances, and **would it actually improve** the position within the period? A plan the company controls (cutting a budget) is stronger evidence than one dependent on a third party's discretion (a bank that has not yet approved a renewal).`,
    },
    {
      kind: "md",
      md: `### Material uncertainty and the report

After your procedures you reach one of four positions. Remember the first test is whether the going concern basis is appropriate at all. The second is whether a **material uncertainty** exists, meaning events or conditions that may cast significant doubt on the ability to continue, such that the disclosure matters to a reader of the accounts.`,
    },
    {
      kind: "table",
      caption: "Conclusion and effect on the report",
      head: ["Your conclusion", "What the financial statements do", "Effect on the auditor's report"],
      rows: [
        [
          "Basis appropriate, no material uncertainty",
          "Nothing special beyond any normal disclosure",
          "Unmodified opinion. The going concern conclusion statement in the report says no material uncertainty was identified",
        ],
        [
          "Basis appropriate, material uncertainty exists, disclosure adequate",
          "Discloses the events, the uncertainty, management's plans and that the company may be unable to realise assets and discharge liabilities in the normal course",
          "Unmodified opinion with a separate section headed **Material uncertainty related to going concern**, which draws attention to the note",
        ],
        [
          "Basis appropriate, material uncertainty exists, disclosure inadequate",
          "Does not make the required disclosure, or makes it incompletely",
          "Qualified or adverse opinion (ISA (UK) 705) depending on materiality and pervasiveness. The report states the reason and points to the missing disclosure",
        ],
        [
          "Going concern basis is **inappropriate** (and used)",
          "Prepared on the going concern basis when it should not be",
          "Adverse opinion (ISA (UK) 705)",
        ],
      ],
    },
    {
      kind: "callout",
      tone: "rule",
      title: "Do not use an emphasis of matter for a material uncertainty",
      md: `A material uncertainty that is adequately disclosed has its own dedicated section in the report. An emphasis of matter paragraph (ISA (UK) 706) is not the right place for it, and a clean report that is silent about a real uncertainty is wrong. A going concern note that merely says "the directors consider the going concern basis appropriate" without explaining the uncertainty is **not** adequate disclosure.`,
    },
    {
      kind: "md",
      md: `### If management is unwilling to extend or make its assessment

If the period covered by management's assessment is shorter than required and management will not extend it, or management will not make an assessment at all, the auditor considers the implications for the report. Without management's assessment there is a limitation on the evidence available, so the auditor considers a **qualified opinion or a disclaimer of opinion** under ISA (UK) 705. Escalate to those charged with governance before concluding: explain what you need and why.`,
    },
    {
      kind: "callout",
      tone: "warning",
      title: "Common mistakes",
      md: `- Accepting a forecast that stops at the start of the loss-making season, or only covers a shorter period than the framework requires.
- Treating a director's letter of support as sufficient without evidence the director can actually afford to give it.
- Relying on an expected renewal that has not been signed. Look for the term sheet, the bank's credit approval or a signed letter.
- Concluding "no material uncertainty" because the company has always survived. Past survival is not evidence of future funding.
- Forgetting to go back to going concern after the post-balance-sheet review has moved the picture.`,
    },
  ],
  scenario: {
    title: "Calder Retail Ltd: losses, a facility due for renewal and a letter of support",
    narrative: `Calder Retail Ltd is a private company with 11 shops and an online store. The year ended 30 June 2026 shows turnover of £16.8m and a loss of £385,000 (prior year: profit £52,000). Net current liabilities are £310,000 at the year end. Funding is a **£750,000 overdraft facility** with its bank, due for **renewal on 31 January 2027**. The facility carries a covenant that EBITDA must be at least **2.25 times** interest, tested on a rolling 12-month basis each quarter.

Management's cash flow forecast runs to 30 November 2027. It shows **peak borrowing of £688,000** in October 2027, against the £750,000 limit, with forecast receipts of **£1,350,000** in the peak month. It is based on a recovery in like-for-like sales and a rent reduction negotiated on two stores. Forecast EBITDA for the 12 months to 30 June 2027 is **£412,000** against forecast interest of **£165,000**.

The bank has indicated verbally that it expects to renew, but nothing is signed. The managing director, Helen Calder, who owns 70% of the shares, has signed a letter saying she intends to support the company financially "if required". The audit report is due in mid-December 2026. Your task: evaluate management's assessment and conclude on the report.`,
    walkthrough: [
      {
        kind: "md",
        md: `**Step 1: identify the indicators.** Loss, net current liabilities, reliance on a short-term overdraft that expires within about six weeks of the report date, a covenant with falling headroom, and a forecast that depends on a sales recovery. These are financial indicators; the rent renegotiation is an operating item. Mitigating factors on the table are the bank's verbal indication and Helen's letter.

**Step 2: check the period and updating.** The forecast runs to 30 November 2027. Check against the framework's required period measured from the date the directors approve the accounts. Ask that it is updated to cover the full required period if approval slips. Also ask management to bring the forecast forward with actual trading for July to November 2026.`,
      },
      {
        kind: "table",
        caption: "Key sensitivity calculations (all re-performed from the forecast)",
        head: ["Test", "Working", "Result"],
        rows: [
          ["Facility headroom at forecast peak", "£750,000 - £688,000", "£62,000"],
          ["Downside: receipts in the peak month 4% lower", "4% x £1,350,000 = £54,000", "Peak borrowing £742,000"],
          ["Headroom after downside", "£750,000 - £742,000", "£8,000 (about 1.1% of the facility)"],
          ["Forecast interest cover", "£412,000 / £165,000", "2.50 times"],
          ["Minimum EBITDA to pass 2.25x", "2.25 x £165,000", "£371,250"],
          ["EBITDA headroom", "£412,000 - £371,250", "£40,750 (9.9% of forecast EBITDA)"],
        ],
      },
      {
        kind: "md",
        md: `**Step 3: test the forecast and its reliability.** Last year's forecast was £140,000 optimistic on EBITDA. Management's like-for-like recovery assumption is not supported by the first five months of trading, which are flat. Re-run the forecast with flat sales: this takes EBITDA below the covenant minimum, so the covenant is **breached** in the second quarter of 2027 under a realistic downside. That is the key finding.

**Step 4: the facility.** Obtain the facility letter and the latest covenant compliance certificates. Confirm the expiry date and that nothing else, such as a change of control or a security clause, applies. Obtain written evidence of the bank's position: at present there is only a verbal indication, which is not enough, because only the bank can renew. Ask management to request a signed renewal or the bank's written credit approval before the report is signed.

**Step 5: the director's support.** Obtain Helen's personal financial information (or her holding company's) and check there is genuine capacity: for instance, liquid assets of at least the amount of the downside. A willing but unfunded supporter is no mitigation. A letter saying she intends to support "if required" is also weak on the first leg, because it does not commit her to anything. Seek a letter that is clear about the amount and period, and consider whether it should be legally binding.

**Step 6: post year-end events and other evidence.** Review post-year-end management accounts, the bank statements to the date of review and legal letters. No litigation is identified. Review board minutes for any discussion of covenant waivers.

**Step 7: conclude.** Suppose, after your work, that the bank has still not confirmed renewal, Helen's letter is supported by evidence she can fund £250,000, and the downside indicates the forecast peak could breach the facility by a small margin and the covenant by more. The going concern basis is **still appropriate** (support is credible) but there **is a material uncertainty** because a sensible downside breaches the covenant and the renewal is unconfirmed. The directors' note discloses the facility expiry, the covenant sensitivity, the dependence on bank renewal and Helen's support, and that the company may be unable to realise its assets and discharge its liabilities in the normal course of business.

**Step 8: the report.** The disclosure is **adequate**. Issue an unmodified opinion with a separate section headed **Material uncertainty related to going concern** that cross-refers to the note. If the directors had instead said only that they "consider the going concern basis appropriate" while knowing of the covenant risk, the disclosure would be inadequate and you would qualify or issue an adverse opinion, depending on pervasiveness. Finally, obtain written representations covering the directors' plans, their feasibility, the bank discussions and Helen's intentions, and communicate the matter to those charged with governance.`,
      },
    ],
  },
  exercises: [
    {
      kind: "classify",
      id: "classify-indicators",
      prompt: "Classify each event or condition as a financial, operating or other going concern indicator.",
      categories: ["Financial", "Operating", "Other"],
      items: [
        { text: "The overdraft facility expires four weeks after the report date and has not been renewed", answer: 0, why: "Borrowings near maturity with no refinancing is a classic financial indicator." },
        { text: "The company's largest customer, 40% of sales, has terminated its contract", answer: 1, why: "Loss of a major customer is an operating indicator." },
        { text: "Pending litigation where any award would exceed the company's net assets", answer: 2, why: "A claim the company could not meet is an 'other' indicator." },
        { text: "Negative operating cash flow in each of the last three quarters", answer: 0, why: "Financial: it shows cash being consumed." },
        { text: "The finance director and operations director have both resigned and no replacements are identified", answer: 1, why: "Loss of key management is an operating indicator." },
        { text: "A change in regulation means the company's core product can no longer be sold in the UK", answer: 2, why: "Changes in law that harm the business are an 'other' indicator." },
      ],
      explain:
        "The categories help you cover the whole picture, but the label matters less than weighing each indicator against mitigating factors. Financial indicators are those visible in the numbers and funding; operating ones relate to the trading business and its people; 'other' catches legal, regulatory and similar matters.",
    },
    {
      kind: "numeric",
      id: "facility-headroom-downside",
      prompt:
        "A retailer has a £750,000 overdraft facility. The forecast peak borrowing is £688,000, in a month when forecast receipts are £1,350,000. Management agrees a downside where receipts in that month are 4% lower and no costs fall. What is the facility headroom, in pounds, after the downside?",
      answer: 8000,
      unit: "£",
      explain:
        "The shortfall in receipts increases borrowing pound for pound because no costs fall. Compare the new peak with the limit: a very small remaining headroom means the disclosure needs to explain how sensitive the position is.",
      working:
        "4% x £1,350,000 = £54,000 shortfall.\nPeak borrowing after downside = £688,000 + £54,000 = £742,000.\nHeadroom = £750,000 - £742,000 = **£8,000**.",
    },
    {
      kind: "numeric",
      id: "covenant-ebitda-headroom",
      prompt:
        "A loan covenant requires EBITDA to be at least 2.25 times interest. Forecast interest is £165,000 and forecast EBITDA is £412,000. By how many pounds could EBITDA fall before the covenant is breached?",
      answer: 40750,
      unit: "£",
      explain:
        "Work out the minimum EBITDA the covenant requires, then deduct it from the forecast. The cushion is only about a tenth of forecast EBITDA, which is thin for a business whose forecasts have been optimistic.",
      working:
        "Minimum EBITDA = 2.25 x £165,000 = £371,250.\nHeadroom = £412,000 - £371,250 = **£40,750**.\nAs a percentage of forecast EBITDA: £40,750 / £412,000 = 9.9%.",
    },
    {
      kind: "mcq",
      id: "report-effect",
      prompt:
        "You conclude that the going concern basis is appropriate but a material uncertainty exists. The directors' note describes the facility expiry, the covenant sensitivity, the reliance on the bank's renewal and director support, and states the company may be unable to realise its assets and discharge its liabilities in the normal course. What is the correct effect on the report?",
      options: [
        "Unmodified opinion with a separate Material uncertainty related to going concern section",
        "Qualified opinion because a material uncertainty exists",
        "Adverse opinion because the company may fail",
        "Unmodified opinion with an emphasis of matter paragraph and no separate section",
      ],
      answer: 0,
      explain:
        "Adequate disclosure of a material uncertainty leads to an unmodified opinion plus a dedicated section. Qualified or adverse opinions arise when disclosure is inadequate or the basis is inappropriate. A material uncertainty is not itself a reason to modify the opinion.",
    },
    {
      kind: "multi",
      id: "support-letter-evidence",
      prompt:
        "A company depends on a shareholder's support. Which of these procedures help you evaluate the **ability** of that shareholder to provide it? Select all that apply.",
      options: [
        "Obtain financial information on the shareholder, such as bank statements and asset evidence",
        "Re-read the support letter to check it is signed and dated",
        "Review the shareholder's own accounts or group accounts for liquidity",
        "Consider whether the shareholder has the means to meet the amount the forecast depends on",
        "Accept the shareholder's verbal confirmation that funds exist",
      ],
      answers: [0, 2, 3],
      explain:
        "Ability needs evidence of means: financial information, accounts and a comparison with the amount needed. A signed letter shows intention only, and verbal confirmation is weak evidence. Both fall short of showing capacity.",
    },
  ],
  quiz: [
    {
      kind: "mcq",
      id: "q-responsibility",
      prompt: "Who is primarily responsible for assessing whether the company is a going concern?",
      options: ["The auditor", "The directors (management)", "The bank", "Companies House"],
      answer: 1,
      explain: "Management prepares the assessment and disclosures. The auditor evaluates it and concludes on the appropriateness of the basis and any material uncertainty.",
    },
    {
      kind: "mcq",
      id: "q-edition",
      prompt: "Which edition of ISA (UK) 570 applies to a normal audit of a year ending in 2026, per the FRC's published effective dates?",
      options: [
        "The March 2026 text, applying from publication",
        "The September 2019 text; the March 2026 text applies to periods commencing on or after 15 December 2026",
        "Neither: ISA (UK) 570 has been withdrawn",
        "The 2016 text",
      ],
      answer: 1,
      explain: "The September 2019 text is in force; the March 2026 revision applies to periods commencing on or after 15 December 2026.",
    },
    {
      kind: "mcq",
      id: "q-inadequate",
      prompt: "A material uncertainty exists, and the directors have not disclosed it. What is the effect on the report?",
      options: [
        "An unmodified opinion with a Material uncertainty section",
        "A qualified or adverse opinion because of inadequate disclosure",
        "No effect, as the auditor can mention it in the management letter",
        "A disclaimer in every case",
      ],
      answer: 1,
      explain: "Where a material uncertainty exists and disclosure is inadequate, the opinion is qualified or adverse, depending on materiality and pervasiveness.",
    },
    {
      kind: "mcq",
      id: "q-letter",
      prompt: "A support letter from a director alone is not enough because:",
      options: [
        "Directors cannot give support",
        "It evidences intention, but not the director's ability to give support",
        "It must be notarised",
        "It must be filed at Companies House",
      ],
      answer: 1,
      explain: "A letter shows intent. The auditor still needs evidence of capacity, such as financial information about the supporter.",
    },
    {
      kind: "mcq",
      id: "q-unwilling",
      prompt: "Management will not extend its going concern assessment to the period required, despite being asked. What should the auditor consider?",
      options: [
        "Prepare the forecast for the directors",
        "The implications for the opinion, including a qualified opinion or a disclaimer because of a limitation on evidence",
        "Ignore it, since the directors take the responsibility",
        "Resign immediately in all cases",
      ],
      answer: 1,
      explain: "Without an assessment for the required period there is a limitation on the auditor's evidence, so the auditor considers qualification or a disclaimer under ISA (UK) 705 after discussion with those charged with governance.",
    },
    {
      kind: "mcq",
      id: "q-emphasis",
      prompt: "Where should an adequately disclosed material uncertainty related to going concern be reported?",
      options: [
        "In an emphasis of matter paragraph under ISA (UK) 706",
        "In a separate section headed Material uncertainty related to going concern",
        "In the key audit matters section only",
        "Only in the management letter",
      ],
      answer: 1,
      explain: "ISA (UK) 570 requires a separate section. An emphasis of matter is not the right vehicle.",
    },
  ],
  sources: [
    { label: "FRC: ISA (UK) 570 Going concern", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-570/" },
    { label: "FRC: ISA (UK) 700 Forming an opinion and reporting on financial statements", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-700/" },
    { label: "FRC: ISA (UK) 705 Modifications to the opinion", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-705/" },
    { label: "FRC: ISA (UK) 706 Emphasis of matter and other matter paragraphs", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-706/" },
    { label: "FRC: ISA (UK) 580 Written representations", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-580/" },
    { label: "FRC: ISA (UK) 315 Identifying and assessing risks of material misstatement", url: "https://www.frc.org.uk/library/standards-codes-policy/audit-assurance-and-ethics/auditing-standards/isa-uk-315/" },
  ],
  review: { status: "draft" },
};
