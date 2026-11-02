/*
 * The facts the legal pages state about the company and how data is kept. Change them here and every page follows.
 * Bump LEGAL_VERSION whenever the Terms or Privacy Notice change in a way people should re-accept: everyone is asked to
 * accept again at their next sign-in.
 */

/** Date-based version recorded against each acceptance. */
export const LEGAL_VERSION = "2026-11-02";
export const LEGAL_EFFECTIVE = "2 November 2026";

export const COMPANY = {
  name: "Capto Cloud Ltd",
  group: "Affinity Associates Group",
  product: "Capto Learn",
  /** Set when a monitored address exists; pages fall back to "your firm's administrator" until then. */
  contactEmail: "" as string,
  /** Registered office and company number, shown when set. */
  registeredOffice: "" as string,
  companyNumber: "" as string,
  /** ICO registration number, shown when set. */
  icoNumber: "" as string,
};

/** How long data is kept. Pages quote these, so they stay in step with what is promised. */
export const RETENTION = {
  closedAccountDays: 90,
  candidateMonths: 12,
  emailLogMonths: 12,
};

export const SUBPROCESSORS = [
  {
    name: "Vercel Inc.",
    purpose: "Hosts the application and serves pages.",
    data: "Everything sent to or from the service passes through the host; request logs (IP address, browser type, page requested) are kept for operational and security purposes.",
  },
  {
    name: "Neon, Inc.",
    purpose: "Hosts the database.",
    data: "Account details, learning records, saved research, tax planning scenarios, assessments, audit logs and email logs.",
  },
  {
    name: "Anthropic, PBC",
    purpose: "Provides the AI that writes Ask Capto and tax planning answers, and the web search used for standards questions.",
    data: "The question or scenario text you submit and the extracts of official sources used to answer it. Names and account details are not sent as part of a question unless you type them into it.",
  },
  {
    name: "Resend, Inc.",
    purpose: "Sends email (invitations, reminders, the weekly digest, assessment receipts).",
    data: "Recipient email address, message content, and delivery events (delivered, opened, clicked, bounced).",
  },
] as const;
