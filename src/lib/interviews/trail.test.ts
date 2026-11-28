import { describe, expect, it } from "vitest";
import { buildTrail, classifyEmails, inviteSummary, type TrailEmail, type TrailTest } from "./trail";

const at = (m: number) => new Date(Date.UTC(2026, 10, 28, 9, m));
const email = (o: Partial<TrailEmail>): TrailEmail => ({
  status: "sent",
  toEmail: "cand@example.com",
  subject: "s",
  sentAt: at(0),
  deliveredAt: null,
  openedAt: null,
  firstClickedAt: null,
  bouncedAt: null,
  complainedAt: null,
  delayedAt: null,
  openCount: 0,
  clickCount: 0,
  error: null,
  ...o,
});
const test = (o: Partial<TrailTest> = {}): TrailTest => ({ candidateEmail: "cand@example.com", firstOpenedAt: null, startedAt: null, completedAt: null, ...o });

describe("classifyEmails", () => {
  it("calls the first email to the candidate the invitation, a later one the receipt, and others the HR report", () => {
    const r = classifyEmails(test(), [email({ toEmail: "hr@firm.com", sentAt: at(30) }), email({ sentAt: at(40) }), email({ sentAt: at(0) })]);
    expect(r.map((x) => x.role)).toEqual(["invitation", "report", "receipt"]);
  });
  it("matches the candidate's address regardless of case", () => {
    expect(classifyEmails(test({ candidateEmail: "Cand@Example.com" }), [email({})])[0].role).toBe("invitation");
  });
});

describe("buildTrail", () => {
  it("lists the whole journey in time order", () => {
    const t = test({ firstOpenedAt: at(10), startedAt: at(12), completedAt: at(50) });
    const items = buildTrail(t, [
      email({ deliveredAt: at(1), openedAt: at(5), openCount: 2, firstClickedAt: at(9), clickCount: 1 }),
      email({ sentAt: at(51), deliveredAt: at(52) }),
      email({ toEmail: "hr@firm.com", sentAt: at(51), deliveredAt: at(53), openedAt: at(60) }),
    ]);
    expect(items.map((i) => i.label)).toEqual([
      "Invitation email to cand@example.com sent",
      "Invitation email to cand@example.com delivered to the mailbox",
      "Invitation email to cand@example.com opened (2 times)",
      "Link in the invitation email clicked",
      "Candidate opened the assessment link",
      "Candidate started the test",
      "Candidate finished the test",
      "Receipt email to cand@example.com sent",
      "HR report email to hr@firm.com sent",
      "Receipt email to cand@example.com delivered to the mailbox",
      "HR report email to hr@firm.com delivered to the mailbox",
      "HR report email to hr@firm.com opened",
    ]);
    expect(items.map((i) => i.at.getTime())).toEqual([...items.map((i) => i.at.getTime())].sort((a, b) => a - b));
  });

  it("flags failed, skipped and bounced mail as problems", () => {
    const items = buildTrail(test(), [email({ status: "failed", error: "domain not verified" }), email({ status: "skipped", sentAt: at(1) }), email({ sentAt: at(2), bouncedAt: at(3) })]);
    expect(items.filter((i) => i.tone === "problem")).toHaveLength(3);
    expect(items[0].label).toContain("domain not verified");
  });
});

describe("inviteSummary", () => {
  it("says where the invitation has got to", () => {
    expect(inviteSummary(test(), [email({})])?.text).toBe("Emailed, awaiting delivery");
    expect(inviteSummary(test(), [email({ deliveredAt: at(1) })])?.text).toBe("Delivered, link not opened");
    expect(inviteSummary(test(), [email({ deliveredAt: at(1), openedAt: at(2) })])?.text).toBe("Email opened, link not yet opened");
    expect(inviteSummary(test({ firstOpenedAt: at(3) }), [email({ deliveredAt: at(1) })])?.text).toBe("Link opened, not started yet");
    expect(inviteSummary(test({ firstOpenedAt: at(3), startedAt: at(4) }), [])?.text).toBe("Started");
    expect(inviteSummary(test(), [email({ bouncedAt: at(1) })])).toEqual({ text: "Email bounced", tone: "problem" });
  });
  it("has nothing to say when no candidate email was given", () => {
    expect(inviteSummary(test({ candidateEmail: null }), [])).toBeNull();
  });
  it("flags a candidate email address with no invitation recorded", () => {
    expect(inviteSummary(test(), [])).toEqual({ text: "No invitation email recorded", tone: "problem" });
  });
});
