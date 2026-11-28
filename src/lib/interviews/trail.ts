/*
 * The full trail for one interview test, in time order: each email sent about it (invitation to the candidate, receipt to the
 * candidate, report to HR) with whether it was delivered, opened, clicked or bounced, plus what the candidate then did
 * (opened the link, started, finished). Pure functions only, so the rules can be unit-tested.
 *
 * "Email opened" depends on a tracking pixel that many mail apps block or pre-load, so it can be missing for someone who did
 * read the email, or present when a scanner loaded it. "Candidate opened the link" is recorded by this app itself and is the
 * dependable signal; the trail shows both and says which is which.
 */
import { deliveryStatus, type DeliveryStatus, type TrackedEmail } from "@/lib/emailTracking";

export type TrailEmail = TrackedEmail & { toEmail: string; subject: string; sentAt: Date; openCount: number; clickCount: number; error: string | null };

export type TrailTest = {
  candidateEmail: string | null;
  firstOpenedAt: Date | null;
  startedAt: Date | null;
  completedAt: Date | null;
};

export type TrailItem = { at: Date; label: string; tone: "ok" | "problem" | "neutral" };

export type EmailRole = "invitation" | "receipt" | "report";

/** The first email to the candidate's address is the invitation; any later one is the receipt sent when they finish. Anything else went to HR. */
export function classifyEmails<T extends { toEmail: string; sentAt: Date }>(test: Pick<TrailTest, "candidateEmail">, emails: T[]): { email: T; role: EmailRole }[] {
  const candidate = test.candidateEmail?.toLowerCase() ?? null;
  const sorted = [...emails].sort((a, b) => a.sentAt.getTime() - b.sentAt.getTime());
  let invitationTaken = false;
  return sorted.map((email) => {
    if (candidate && email.toEmail.toLowerCase() === candidate) {
      if (!invitationTaken) {
        invitationTaken = true;
        return { email, role: "invitation" as const };
      }
      return { email, role: "receipt" as const };
    }
    return { email, role: "report" as const };
  });
}

const ROLE_LABEL: Record<EmailRole, string> = { invitation: "Invitation email", receipt: "Receipt email", report: "HR report email" };

export function buildTrail(test: TrailTest, emails: TrailEmail[]): TrailItem[] {
  const items: TrailItem[] = [];
  for (const { email: e, role } of classifyEmails(test, emails)) {
    const who = `${ROLE_LABEL[role]} to ${e.toEmail}`;
    if (e.status === "skipped") {
      items.push({ at: e.sentAt, label: `${who} was not sent: email isn't switched on for this site`, tone: "problem" });
      continue;
    }
    if (e.status === "failed") {
      items.push({ at: e.sentAt, label: `${who} could not be sent${e.error ? `: ${e.error}` : ""}`, tone: "problem" });
      continue;
    }
    items.push({ at: e.sentAt, label: `${who} sent`, tone: "neutral" });
    if (e.delayedAt && !e.deliveredAt) items.push({ at: e.delayedAt, label: `${who} delayed. The receiving mail server hasn't accepted it yet`, tone: "problem" });
    if (e.deliveredAt) items.push({ at: e.deliveredAt, label: `${who} delivered to the mailbox`, tone: "ok" });
    if (e.bouncedAt) items.push({ at: e.bouncedAt, label: `${who} bounced. The address is wrong or the mailbox is full or blocked${e.error ? ` (${e.error})` : ""}`, tone: "problem" });
    if (e.complainedAt) items.push({ at: e.complainedAt, label: `${who} was marked as spam by the recipient`, tone: "problem" });
    if (e.openedAt) items.push({ at: e.openedAt, label: `${who} opened${e.openCount > 1 ? ` (${e.openCount} times)` : ""}`, tone: "ok" });
    if (e.firstClickedAt) items.push({ at: e.firstClickedAt, label: `Link in the ${ROLE_LABEL[role].toLowerCase()} clicked${e.clickCount > 1 ? ` (${e.clickCount} times)` : ""}`, tone: "ok" });
  }
  if (test.firstOpenedAt) items.push({ at: test.firstOpenedAt, label: "Candidate opened the assessment link", tone: "ok" });
  if (test.startedAt) items.push({ at: test.startedAt, label: "Candidate started the test", tone: "ok" });
  if (test.completedAt) items.push({ at: test.completedAt, label: "Candidate finished the test", tone: "ok" });
  return items.sort((a, b) => a.at.getTime() - b.at.getTime());
}

export type TrailSummary = { text: string; tone: "ok" | "problem" | "neutral" };

/** One line saying where the invitation has got to: what the firm needs to know at a glance. */
export function inviteSummary(test: TrailTest, emails: TrailEmail[]): TrailSummary | null {
  const invite = classifyEmails(test, emails).find((x) => x.role === "invitation")?.email;
  if (test.startedAt) return { text: "Started", tone: "ok" };
  if (test.firstOpenedAt) return { text: "Link opened, not started yet", tone: "ok" };
  if (!invite) return test.candidateEmail ? { text: "No invitation email recorded", tone: "problem" } : null;
  const status: DeliveryStatus = deliveryStatus(invite);
  const text: Record<DeliveryStatus, string> = {
    skipped: "Not emailed (email is off)",
    failed: "Email failed to send",
    sent: "Emailed, awaiting delivery",
    delayed: "Email delayed",
    delivered: "Delivered, link not opened",
    opened: "Email opened, link not yet opened",
    clicked: "Link clicked",
    bounced: "Email bounced",
    complained: "Marked as spam",
  };
  const tone = ["skipped", "failed", "delayed", "bounced", "complained"].includes(status) ? "problem" : status === "sent" || status === "delivered" ? "neutral" : "ok";
  return { text: text[status], tone };
}
