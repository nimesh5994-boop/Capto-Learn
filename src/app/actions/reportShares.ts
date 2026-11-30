"use server";

import { revalidatePath } from "next/cache";
import { and, eq, sql } from "drizzle-orm";
import * as z from "zod";
import { getDb } from "@/lib/db/client";
import { interviewTests, reportShares } from "@/lib/db/schema";
import { shareByToken } from "@/lib/interviews/shares";
import { AccessError, authorize } from "@/lib/auth/dal";
import { actorOf, audit } from "@/lib/audit";
import { emailConfigured, sendBuiltEmail, type EmailResult } from "@/lib/email";
import { interviewReportShareEmail, reportAccessCodeEmail, type BuiltEmail } from "@/lib/emailContent";
import { firmBrandOf } from "@/lib/notify";
import { appUrl } from "@/lib/url";
import { newToken } from "@/lib/tokens";
import { clearShareAccess, setShareAccess } from "@/lib/auth/session";
import { codeMatches, hashCode, newCode } from "@/lib/auth/twoFactorRules";
import { blockedFor, clientIp, LIMITS, recordFailure, waitText } from "@/lib/security/rateLimit";
import { hashSecret } from "@/lib/interviews/rules";
import { dateTime } from "@/lib/format";
import {
  ACCESS_MINUTES,
  parseRecipients,
  SHARE_CODE_MAX_ATTEMPTS,
  SHARE_CODE_MINUTES,
  SHARE_DEFAULT_DAYS,
  SHARE_MAX_DAYS,
  shareCodeState,
  shareCodeWait,
  shareState,
} from "@/lib/interviews/shareRules";

type Result<T> = { ok: true; data: T } | { ok: false; error: string };
async function guard<T>(fn: () => Promise<T>): Promise<Result<T>> {
  try {
    return { ok: true, data: await fn() };
  } catch (err) {
    if (err instanceof AccessError) return { ok: false, error: err.message };
    throw err;
  }
}

/**
 * Sends one email. Where email isn't set up (development only), the link or code is printed to the server console instead so the
 * flow can be tried; on a live site without email the caller is told nothing was sent.
 */
async function deliverEmail(to: string, email: BuiltEmail, fromName: string, log: { organizationId: string; relatedId: string; kind: "interview_share" | "report_code" }, devNote: string, replyTo?: string | null): Promise<EmailResult> {
  if (!emailConfigured() && process.env.NODE_ENV !== "production") {
    console.info(`[share dev] ${devNote} (to ${to})`);
    return { sent: true };
  }
  return sendBuiltEmail({ to, email, fromName, replyTo, log });
}

/* ───────────── Firm side ───────────── */

const ShareSchema = z.object({
  id: z.string().regex(/^[0-9a-f-]{36}$/i),
  to: z.string().trim().min(3, { error: "Enter an email address." }).max(600),
  note: z.string().trim().max(1000).optional(),
  includeAnswers: z.boolean().optional(),
  validDays: z.coerce.number().int().min(1).max(SHARE_MAX_DAYS).optional(),
});

/**
 * Shares a finished test's report with reviewers by link. Nothing is attached: each person gets a link, and opening it needs a
 * code emailed to their own address. Up to five addresses at a time; each gets their own link, which can be revoked on its own.
 */
export async function shareInterviewReport(input: z.input<typeof ShareSchema>): Promise<Result<{ sentTo: string[] }>> {
  return guard(async () => {
    const ctx = await authorize("interviews.manage", { write: true });
    const parsed = ShareSchema.safeParse(input);
    if (!parsed.success) throw new AccessError(parsed.error.issues[0]?.message ?? "Check the details.");
    const recipients = parseRecipients(parsed.data.to);
    if (!recipients.ok) throw new AccessError(recipients.error);
    if (!emailConfigured() && process.env.NODE_ENV === "production") throw new AccessError("Email isn't switched on for this site, so the link can't be sent. Download the PDF and send it yourself.");

    const key = `share:u:${ctx.user.id}`;
    const wait = await blockedFor(key, LIMITS.reportShare);
    if (wait) throw new AccessError(`You've shared a lot of reports just now. ${waitText(wait)}`);

    const db = await getDb();
    const [test] = await db.select().from(interviewTests).where(and(eq(interviewTests.id, parsed.data.id), eq(interviewTests.organizationId, ctx.org.id)));
    if (!test) throw new AccessError("That test wasn't found.");
    if (test.status !== "completed") throw new AccessError("The report can be shared once the candidate has finished.");

    const days = parsed.data.validDays ?? SHARE_DEFAULT_DAYS;
    const includeAnswers = parsed.data.includeAnswers !== false;
    const expiresAt = new Date(Date.now() + days * 86_400_000);
    const candidate = test.declaration?.name ?? test.candidateName;
    const sentTo: string[] = [];
    let failure: string | null = null;

    for (const to of recipients.addresses) {
      const { token } = newToken();
      const [share] = await db
        .insert(reportShares)
        .values({ organizationId: ctx.org.id, testId: test.id, email: to, tokenHash: hashSecret(token), includeAnswers, note: parsed.data.note || null, sharedById: ctx.user.id, sharedByName: ctx.user.name, expiresAt })
        .returning({ id: reportShares.id });
      const link = `${appUrl()}/shared/${token}`;
      const email = interviewReportShareEmail({
        firm: firmBrandOf({ name: ctx.org.name, brandColor: ctx.org.brandColor }),
        sharedBy: ctx.user.name,
        candidateName: candidate,
        role: test.role,
        link,
        expiresText: dateTime(expiresAt),
        includesAnswers: includeAnswers,
        note: parsed.data.note || null,
      });
      const res = await deliverEmail(to, email, ctx.org.name, { kind: "interview_share", organizationId: ctx.org.id, relatedId: test.id }, `report link ${link}`, ctx.user.email);
      if (res.sent) {
        sentTo.push(to);
        await recordFailure(key, LIMITS.reportShare.windowSec);
      } else {
        // The link never reached anyone, so it shouldn't linger as an open share.
        await db.delete(reportShares).where(eq(reportShares.id, share.id));
        failure = res.error ?? "The email could not be sent.";
      }
    }
    if (!sentTo.length) throw new AccessError(failure ?? "The email could not be sent.");
    await audit(actorOf(ctx), "interview.report_shared", `${ctx.user.name} shared the report for ${candidate} with ${sentTo.join(", ")}, link valid ${days} days${includeAnswers ? "" : ", without answers"}`, { type: "interview", id: test.id });
    revalidatePath(`/team/interviews/${test.id}`);
    return { sentTo };
  });
}

/** Switches a share off at once: the link, and any reviewer already signed in to it, stop working. */
export async function revokeReportShare(shareId: string): Promise<Result<null>> {
  return guard(async () => {
    const ctx = await authorize("interviews.manage", { write: true });
    if (!/^[0-9a-f-]{36}$/i.test(shareId)) throw new AccessError("That share wasn't found.");
    const db = await getDb();
    const [row] = await db
      .update(reportShares)
      .set({ revokedAt: new Date() })
      .where(and(eq(reportShares.id, shareId), eq(reportShares.organizationId, ctx.org.id), sql`${reportShares.revokedAt} is null`))
      .returning({ testId: reportShares.testId, email: reportShares.email });
    if (!row) throw new AccessError("That share was already revoked, or wasn't found.");
    await audit(actorOf(ctx), "interview.report_share_revoked", `${ctx.user.name} revoked the shared report link for ${row.email}`, { type: "interview", id: row.testId });
    revalidatePath(`/team/interviews/${row.testId}`);
    return null;
  });
}

/* ───────────── Reviewer side (no account: the link plus an emailed code is the key) ───────────── */

const GONE = "This link has expired or been withdrawn. Ask the person who shared it for a new one.";

/** Emails the reviewer a fresh access code. The code only ever goes to the address the report was shared with. */
export async function sendReportCode(token: string): Promise<Result<{ notice: string }>> {
  return guard(async () => {
    const ipKey = `rcode:ip:${await clientIp()}`;
    const wait = await blockedFor(ipKey, LIMITS.reportCodeIp);
    if (wait) throw new AccessError(`Too many attempts. ${waitText(wait)}`);
    const found = await shareByToken(token);
    if (!found || shareState(found.share, new Date()) !== "open") throw new AccessError(GONE);
    const { share, test } = found;
    const gap = shareCodeWait(share, new Date());
    if (gap === -1) throw new AccessError("No more codes can be sent for this link. Ask the person who shared it for a new one.");
    if (gap > 0) throw new AccessError(`Please wait ${gap} seconds before asking for another code.`);
    await recordFailure(ipKey, LIMITS.reportCodeIp.windowSec);

    const db = await getDb();
    const code = newCode();
    await db
      .update(reportShares)
      .set({ codeHash: hashCode(share.id, code), codeExpiresAt: new Date(Date.now() + SHARE_CODE_MINUTES * 60_000), codeAttempts: 0, codeSendCount: sql`${reportShares.codeSendCount} + 1`, codeLastSentAt: new Date() })
      .where(eq(reportShares.id, share.id));
    const firm = await firmOf(test.organizationId);
    const res = await deliverEmail(share.email, reportAccessCodeEmail({ firm, code, candidateName: test.declaration?.name ?? test.candidateName, minutes: SHARE_CODE_MINUTES }), firm.name, { kind: "report_code", organizationId: test.organizationId, relatedId: test.id }, `report access code for ${share.email}: ${code}`);
    if (!res.sent) throw new AccessError("We couldn't email the code just now. Please try again in a minute.");
    return { notice: "We've emailed a code to the address this report was shared with. It works for 10 minutes." };
  });
}

async function firmOf(orgId: string) {
  const { organizations } = await import("@/lib/db/schema");
  const db = await getDb();
  const [org] = await db.select({ name: organizations.name, brandColor: organizations.brandColor }).from(organizations).where(eq(organizations.id, orgId));
  return firmBrandOf(org ?? { name: "Capto Learn", brandColor: null });
}

/** Checks the code. On success the reviewer is let in to this one report for an hour, and the view is counted. */
export async function verifyReportCode(token: string, rawCode: string): Promise<Result<null>> {
  return guard(async () => {
    const ipKey = `rcode:ip:${await clientIp()}`;
    const wait = await blockedFor(ipKey, LIMITS.reportCodeIp);
    if (wait) throw new AccessError(`Too many attempts. ${waitText(wait)}`);
    const found = await shareByToken(token);
    if (!found || shareState(found.share, new Date()) !== "open") throw new AccessError(GONE);
    const { share } = found;
    const state = shareCodeState(share, new Date());
    if (state === "none") throw new AccessError("Ask for a code first.");
    if (state === "locked") throw new AccessError("Too many wrong codes. Ask for a new code.");
    if (state === "expired") throw new AccessError("That code has expired. Ask for a new one.");
    const code = rawCode.replace(/\s/g, "");
    if (!/^\d{6}$/.test(code)) throw new AccessError("Enter the 6-digit code from the email.");

    const db = await getDb();
    if (!share.codeHash || !codeMatches(share.id, code, share.codeHash)) {
      const [after] = await db.update(reportShares).set({ codeAttempts: sql`${reportShares.codeAttempts} + 1` }).where(eq(reportShares.id, share.id)).returning({ attempts: reportShares.codeAttempts });
      await recordFailure(ipKey, LIMITS.reportCodeIp.windowSec);
      const left = SHARE_CODE_MAX_ATTEMPTS - (after?.attempts ?? SHARE_CODE_MAX_ATTEMPTS);
      throw new AccessError(left > 0 ? `That code isn't right. ${left} ${left === 1 ? "try" : "tries"} left.` : "Too many wrong codes. Ask for a new code.");
    }
    // Spend the code atomically, so one code can't open two sessions, and count the view.
    const now = new Date();
    const [spent] = await db
      .update(reportShares)
      .set({ codeHash: null, codeExpiresAt: null, codeAttempts: 0, viewCount: sql`${reportShares.viewCount} + 1`, firstViewedAt: share.firstViewedAt ?? now, lastViewedAt: now })
      .where(and(eq(reportShares.id, share.id), eq(reportShares.codeHash, share.codeHash)))
      .returning({ id: reportShares.id });
    if (!spent) throw new AccessError("That code was already used. Ask for a new one.");
    await setShareAccess(share.id, ACCESS_MINUTES);
    await audit({ organizationId: share.organizationId, userId: null, name: share.email }, "interview.report_opened", `${share.email} opened the shared report for ${found.test.declaration?.name ?? found.test.candidateName}`, { type: "interview", id: share.testId });
    return null;
  });
}

/** "Close report": signs the reviewer out of this report now. */
export async function closeSharedReport(): Promise<void> {
  await clearShareAccess();
}
