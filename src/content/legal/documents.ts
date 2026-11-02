import { COMPANY, RETENTION, SUBPROCESSORS } from "./config";
import type { LegalDoc } from "./types";

/** How to reach the company, using only the details that have been set. */
export const contactLine = (): string =>
  COMPANY.contactEmail
    ? `Contact ${COMPANY.name} at ${COMPANY.contactEmail}, or your firm's administrator.`
    : `Contact your firm's administrator, or ${COMPANY.name} using the contact details in your invitation email.`;

const company = `${COMPANY.name}${COMPANY.companyNumber ? ` (company number ${COMPANY.companyNumber})` : ""}${COMPANY.registeredOffice ? `, registered office ${COMPANY.registeredOffice}` : ""}`;

export const privacy: LegalDoc = {
  slug: "privacy",
  title: "Privacy Notice",
  summary: "What personal data Capto Learn holds, why, who it is shared with, how long it is kept, and your rights.",
  audience: "Everyone who uses Capto Learn: firm owners, staff and reviewers.",
  sections: [
    {
      heading: "Who we are",
      paras: [
        `${company}, part of the ${COMPANY.group}, runs ${COMPANY.product}. For the personal data of people who hold an account, ${COMPANY.name} is the data controller.`,
        `Your firm decides what client information it puts into ${COMPANY.product}, for example in a question or tax planning scenario. For that content your firm is the controller and ${COMPANY.name} acts as its processor, following the firm's instructions and the Terms of Use.${COMPANY.icoNumber ? ` Our ICO registration number is ${COMPANY.icoNumber}.` : ""}`,
        contactLine(),
      ],
    },
    {
      heading: "What we collect",
      bullets: [
        "Account details: name, email address, job title, phone number and professional qualifications if you add them, your role, and a hashed (not readable) password.",
        "Learning activity: lessons completed, quiz and practice answers, scores, certificates, CPD records you log, and the training your firm assigns you.",
        "Research content: questions you ask Ask Capto, the answers and sources, saved and reviewed answers, tax planning scenarios and their reports, and any notes or reviews added to them.",
        "Firm administration: invitations, team and role changes, and an audit log of significant actions with who did them.",
        "Email records: which emails we sent you and whether they were delivered, opened or clicked, so we can show your firm that invitations arrived.",
        "Technical data: your IP address, browser type and the pages requested, in the hosting provider's logs, and the sign-in session cookie.",
      ],
    },
    {
      heading: "Why we use it, and our legal basis",
      bullets: [
        "To provide the service your firm has contracted for (account, training, research, reminders): performance of a contract with your firm, and our legitimate interest in running the service you use.",
        "To keep the service secure and prevent misuse (audit logs, session security, rate limits): legitimate interests.",
        "To send service emails such as invitations, assignments and reminders: contract and legitimate interests. The weekly digest and training reminders can be switched off in My account.",
        "To improve the accuracy of answers and content, for example by reviewing answers marked as unhelpful: legitimate interests, using as little personal data as possible.",
        "To meet legal obligations, for example keeping accounting records: legal obligation.",
      ],
    },
    {
      heading: "Who we share it with",
      paras: [
        "Within your firm, people with the right permissions can see your learning progress and saved research, and your firm's administrators can see the audit log.",
        "We use a small number of service providers (sub-processors) to run the service. They are listed on the Sub-processors page with what each one does and what data it handles. We do not sell personal data and we do not use it for advertising.",
        "We may disclose data where the law requires it, or to protect our rights or the safety of others.",
      ],
    },
    {
      heading: "International transfers",
      paras: [
        "Some of our providers process data outside the UK. Where they do, we rely on appropriate safeguards such as the UK International Data Transfer Addendum or UK adequacy regulations, as set out in the providers' data processing terms.",
      ],
    },
    {
      heading: "How long we keep it",
      bullets: [
        "Account, learning, research and planning data: for as long as your firm's account is active. Firm administrators can remove people, and individual saved items can be deleted.",
        `When a firm's account closes, we delete or anonymise its data within ${RETENTION.closedAccountDays} days, except records we must keep for legal, accounting or security reasons.`,
        `Email delivery records: ${RETENTION.emailLogMonths} months.`,
        `Candidate assessment records: ${RETENTION.candidateMonths} months after the test, unless the firm that invited the candidate asks us to delete them sooner. See the Candidate Assessment Notice.`,
      ],
    },
    {
      heading: "Your rights",
      paras: [
        "You can ask us to give you a copy of your personal data, correct it, delete it, restrict or stop how we use it, or send it to you in a portable format. You can object to processing based on legitimate interests. Some rights depend on the circumstances.",
        "For client data your firm entered, please contact your firm first, as it is the controller. We will help your firm respond.",
        `${contactLine()} If you are not happy with our response, you can complain to the Information Commissioner's Office at ico.org.uk.`,
      ],
    },
    {
      heading: "Security",
      paras: [
        "Passwords are stored hashed. Sessions use a signed, HTTP-only cookie. Access is limited by role, every significant action is logged, and data is encrypted in transit. No system is perfectly secure; tell us at once if you think your account has been compromised.",
      ],
    },
    {
      heading: "Changes to this notice",
      paras: ["We will update this page when our practices change and ask you to accept important changes the next time you sign in. The version date is shown at the top of every legal page."],
    },
  ],
};

export const terms: LegalDoc = {
  slug: "terms",
  title: "Terms of Use",
  summary: "The rules for using Capto Learn, including what the research answers are and are not.",
  audience: "Firms that subscribe to Capto Learn and the people they give accounts to.",
  sections: [
    {
      heading: "The service",
      paras: [
        `${COMPANY.product} is a training and research service for UK accountancy practices, provided by ${company}. It includes courses, tools and calculators, guidance search, Ask Capto, tax planning scenarios and related features. Access is by invitation only.`,
      ],
    },
    {
      heading: "A research aid, not advice",
      bullets: [
        "Ask Capto, tax planning reports, calculators and lessons are research aids for qualified accountancy staff. They are not tax, legal, accounting or investment advice to the public.",
        "Answers come from official sources and our own lessons and are checked by software, but they can still be wrong, incomplete or out of date. Always apply professional judgement, check the source linked and follow your firm's review process before relying on anything with a client.",
        "Tax law changes. Rates and rules are correct as at the date shown on each page; you are responsible for checking they apply to your client's circumstances and dates.",
      ],
    },
    {
      heading: "Accounts and security",
      bullets: [
        "Your firm is responsible for who it invites, the roles it gives them, and removing access when people leave.",
        "Keep your password private and do not share an account. Tell us promptly if you suspect misuse.",
        "Assessment links sent to job candidates are single-use and for the named person only.",
      ],
    },
    {
      heading: "Acceptable use",
      bullets: [
        "Use the service for lawful professional purposes only.",
        "Do not enter more personal data than you need. Avoid client names and identifiers in questions and scenarios; describe the facts instead.",
        "Do not try to bypass access controls, probe the service for weaknesses, scrape it, or overload it.",
        "Do not copy, resell or redistribute our lessons or content outside your firm without our written permission.",
        "Do not use the AI features to produce material you know to be false or misleading.",
      ],
    },
    {
      heading: "Your content and our content",
      paras: [
        "You keep the rights in the content you put in. You give us permission to process it only to provide the service to you, as described in the Privacy Notice.",
        `Our lessons, software and design belong to ${COMPANY.name}. Official guidance quoted in the service is Crown copyright, reused under the Open Government Licence v3.0 with attribution and a link to the source.`,
      ],
    },
    {
      heading: "Data protection",
      paras: [
        "For client data your firm enters, your firm is the controller and we are its processor. We will process it only on your firm's documented instructions, keep it confidential, use the sub-processors listed on the Sub-processors page, help your firm respond to data subject requests, tell your firm without undue delay if we become aware of a personal data breach affecting it, and delete or return the data when the account closes. A separate data processing agreement is available on request.",
      ],
    },
    {
      heading: "Availability and changes",
      paras: [
        "We work to keep the service available but do not promise it will be uninterrupted or error-free. We may change or withdraw features, and will give reasonable notice of material changes. We may suspend an account that breaks these terms or puts the service at risk.",
      ],
    },
    {
      heading: "Liability",
      paras: [
        "Nothing in these terms limits liability that cannot be limited by law, including for death or personal injury caused by negligence or for fraud.",
        "Subject to that, we are not liable for loss that arises from relying on an answer, report or tool without the checks described above, or for indirect or consequential loss, or loss of profit. Our total liability in connection with the service in any 12 months is limited to the fees your firm paid for that period.",
      ],
    },
    {
      heading: "Ending the agreement",
      paras: [
        `Your firm can stop using the service at any time. When an account closes we handle the data as set out in the Privacy Notice (within ${RETENTION.closedAccountDays} days).`,
      ],
    },
    {
      heading: "Law and disputes",
      paras: ["These terms are governed by the law of England and Wales, and the courts of England and Wales have jurisdiction, unless the law gives you the right to go elsewhere.", contactLine()],
    },
  ],
};

export const cookies: LegalDoc = {
  slug: "cookies",
  title: "Cookie Notice",
  summary: "The cookies and browser storage Capto Learn uses. There are no advertising or tracking cookies.",
  audience: "Everyone who visits the site.",
  sections: [
    {
      heading: "What we use",
      paras: [
        "Capto Learn uses only the cookies and browser storage it needs to work. It does not use advertising, analytics or tracking cookies, so there is no cookie banner to accept.",
      ],
      bullets: [
        "cp_session (cookie): keeps you signed in. It is HTTP-only, set when you sign in and removed when you sign out or it expires. It is strictly necessary.",
        "capto_iv (cookie): used only during a job candidate's assessment to tie the test to the browser that started it. It is strictly necessary for that test.",
        "capto-theme and a few other settings (browser local storage, not cookies): remember your light or dark choice, how you like lessons and flashcards displayed, and your recent pages. They stay on your device and are not sent to us.",
      ],
    },
    {
      heading: "Strictly necessary",
      paras: ["Cookies that are strictly necessary to provide a service you asked for do not need your consent under UK law, but we tell you about them here."],
    },
    {
      heading: "Changes",
      paras: ["If we ever add analytics or other optional cookies, we will ask for your consent first and update this page."],
    },
  ],
};

export const ai: LegalDoc = {
  slug: "ai",
  title: "AI and Accuracy Notice",
  summary: "How Ask Capto and tax planning use AI, how answers are checked, and what you must still do.",
  audience: "Everyone who uses Ask Capto or tax planning.",
  sections: [
    {
      heading: "How answers are made",
      bullets: [
        "Ask Capto searches official sources (HMRC manuals, GOV.UK and Companies House guidance), Capto's own lessons and, for accounting standards and professional questions, the pages of standard-setters and professional bodies.",
        "An AI model then writes an answer using only those sources. Every quotation is checked word for word against the source text by software; a quotation that does not match is shown as unverified.",
        "Tax planning breaks a scenario into separate questions, researches each one, and writes a report from the findings only. Figures in the report are compared with the sources and with Capto's verified rates tables, and anything not found is flagged.",
        "Verified rates and allowances come from Capto's own dataset, each figure checked against an official page on a recorded date.",
      ],
    },
    {
      heading: "What the AI can get wrong",
      bullets: [
        "It can misunderstand a question, miss a relevant rule, or rely on a source that has since changed.",
        "Short extracts from standard-setters' pages may not give the full wording of a standard; answers say so where that happens.",
        "A confidence rating is shown with each answer. It reflects how well the sources cover the question, not the probability that the answer is right.",
        "Examples and illustrations use round or invented figures unless they come from your question, and say so.",
      ],
    },
    {
      heading: "What you must do",
      bullets: [
        "Treat every answer as a starting point for a qualified person to check, not a final answer.",
        "Open the linked sources for anything you will rely on, and check dates and tax years.",
        "Use the review controls to record when a colleague has checked an answer or scenario.",
        "Do not put more personal data than necessary into a question; describe the facts without names.",
      ],
    },
    {
      heading: "How your data is used with AI",
      paras: [
        "Your question and the extracts of sources used to answer it are sent to our AI provider, Anthropic, to generate the answer. Under Anthropic's commercial API terms, content sent through the API is not used to train its models. The provider is listed on the Sub-processors page.",
        "No decision about a person is made solely by AI. Where AI helps with an assessment of job candidates, results support, and do not replace, a human decision.",
      ],
    },
  ],
};

export const candidates: LegalDoc = {
  slug: "candidates",
  title: "Candidate Assessment Notice",
  summary: "What is recorded when you sit a knowledge test sent by a firm, and who sees it.",
  audience: "Job candidates who are sent an assessment link.",
  sections: [
    {
      heading: "Who is responsible",
      paras: [
        `A firm that is considering you for a job has sent you a knowledge test through ${COMPANY.product}. That firm decides to use the test and is the controller of the results. ${COMPANY.name} provides the platform and acts as the firm's processor.`,
      ],
    },
    {
      heading: "What is recorded",
      bullets: [
        "The name and email address the firm gave us, and the role you applied for.",
        "The declaration you sign: your typed name, the time, your IP address and browser details.",
        "Your answers, your score, and the questions you were given.",
        "Integrity events during the test: when you leave the page or exit full screen, how long you were away, and attempts to copy or paste. No camera, microphone or screen recording is used.",
      ],
    },
    {
      heading: "Why, and who sees it",
      paras: [
        "The test checks your own knowledge without outside help. The firm sees your answers, your score and the integrity log, and decides how to use them. The log is a prompt for the firm to ask you about it, not proof of anything, and no decision is made by software alone.",
        "A candidate can ask the firm for a different arrangement, such as extra time or an alternative format, before starting.",
      ],
    },
    {
      heading: "How long it is kept",
      paras: [`Assessment records are kept for ${RETENTION.candidateMonths} months after the test, unless the firm asks us to delete them sooner.`],
    },
    {
      heading: "Your rights",
      paras: [
        "You can ask the firm, or us on its behalf, for a copy of your data, to correct it, or to delete it. You can complain to the Information Commissioner's Office at ico.org.uk.",
        contactLine(),
      ],
    },
  ],
};

export const subprocessors: LegalDoc = {
  slug: "subprocessors",
  title: "Sub-processors",
  summary: "The providers that help us run Capto Learn and what each one handles.",
  audience: "Firms and anyone who wants to know where their data goes.",
  sections: [
    {
      heading: "Our providers",
      paras: ["These providers process personal data on our behalf. We will update this list, and tell customers of material changes, if it changes."],
      bullets: SUBPROCESSORS.map((s) => `${s.name}: ${s.purpose} Data: ${s.data}`),
    },
  ],
};

export const LEGAL_DOCS: LegalDoc[] = [terms, privacy, ai, cookies, candidates, subprocessors];

export const legalDoc = (slug: string): LegalDoc | undefined => LEGAL_DOCS.find((d) => d.slug === slug);
