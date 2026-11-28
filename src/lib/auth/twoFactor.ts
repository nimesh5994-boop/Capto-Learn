import "server-only";
import { randomUUID } from "node:crypto";
import { and, eq, isNull, sql } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { loginChallenges, users, type User } from "@/lib/db/schema";
import { emailConfigured, sendBuiltEmail } from "@/lib/email";
import { signInCodeEmail } from "@/lib/emailContent";
import { isPlatformAdminEmail } from "@/lib/auth/dal";
import { blockedFor, clientIp, LIMITS, recordFailure, waitText } from "@/lib/security/rateLimit";
import { clearPendingChallenge, readPendingChallenge, setPendingChallenge } from "@/lib/auth/session";
import { challengeState, CODE_MINUTES, CODE_PATTERN, codeMatches, hashCode, isTwoFactorRequired, MAX_ATTEMPTS, needsSecondFactor, newCode, resendWait } from "@/lib/auth/twoFactorRules";

/**
 * Codes are only demanded where they can actually be delivered: when email is configured, or in development (where the
 * code is printed to the server console so the flow can be tried without a mail account). A live site with email switched
 * off therefore doesn't lock its admins out.
 */
export const twoFactorActive = () => emailConfigured() || process.env.NODE_ENV !== "production";

export function userNeedsCode(user: User): boolean {
  return needsSecondFactor({
    active: twoFactorActive(),
    required: isTwoFactorRequired({ role: user.role, platformRole: user.platformRole, isPlatformAdminEmail: isPlatformAdminEmail(user.email) }),
    enabled: user.twoFactorEnabled,
    bypassUntil: user.twoFactorBypassUntil,
    now: new Date(),
  });
}

async function emailCode(user: User, code: string): Promise<boolean> {
  if (!emailConfigured()) {
    // Development only (twoFactorActive is false in production without email).
    console.info(`[2fa dev] sign-in code for ${user.email}: ${code}`);
    return true;
  }
  const res = await sendBuiltEmail({
    to: user.email,
    email: signInCodeEmail({ name: user.name, code, minutes: CODE_MINUTES }),
    fromName: "Capto Learn",
    log: { kind: "sign_in_code", organizationId: user.organizationId, relatedId: user.id },
  });
  if (res.error) console.error("sign-in code email failed", res.error);
  return res.sent;
}

export type StepResult = { ok: true } | { ok: false; error: string };

/** Called after the password is right: creates the challenge, emails the code and sets the code-step cookie. */
export async function beginChallenge(user: User): Promise<StepResult> {
  const db = await getDb();
  const id = randomUUID();
  const code = newCode();
  await db.insert(loginChallenges).values({ id, userId: user.id, codeHash: hashCode(id, code), expiresAt: new Date(Date.now() + CODE_MINUTES * 60_000) });
  if (!(await emailCode(user, code))) {
    await db.delete(loginChallenges).where(eq(loginChallenges.id, id));
    return { ok: false, error: "We couldn't email your sign-in code just now. Please try again in a minute." };
  }
  await setPendingChallenge(id);
  return { ok: true };
}

/** The challenge this browser is answering, with the person it belongs to, or null if there isn't a usable one. */
export async function currentChallenge() {
  const id = await readPendingChallenge();
  if (!id) return null;
  const db = await getDb();
  const [row] = await db.select({ c: loginChallenges, u: users }).from(loginChallenges).innerJoin(users, eq(users.id, loginChallenges.userId)).where(eq(loginChallenges.id, id));
  return row ?? null;
}

export type VerifyResult = { ok: true; user: User } | { ok: false; error: string; restart?: boolean };

const START_AGAIN = "That sign-in has expired. Please sign in again.";

export async function checkCode(rawCode: string): Promise<VerifyResult> {
  const cur = await currentChallenge();
  if (!cur) return { ok: false, error: START_AGAIN, restart: true };
  const { c, u } = cur;
  const ipKey = `twofa:ip:${await clientIp()}`;
  const wait = await blockedFor(ipKey, LIMITS.twoFactorIp);
  if (wait) return { ok: false, error: `Too many attempts. ${waitText(wait)}` };

  const state = challengeState(c, new Date());
  if (state === "locked") return { ok: false, error: "Too many wrong codes. Please sign in again.", restart: true };
  if (state !== "open") return { ok: false, error: START_AGAIN, restart: true };
  const code = rawCode.replace(/\s/g, "");
  if (!CODE_PATTERN.test(code)) return { ok: false, error: "Enter the 6-digit code from the email." };

  const db = await getDb();
  if (!codeMatches(c.id, code, c.codeHash)) {
    const [after] = await db.update(loginChallenges).set({ attempts: sql`${loginChallenges.attempts} + 1` }).where(eq(loginChallenges.id, c.id)).returning({ attempts: loginChallenges.attempts });
    await recordFailure(ipKey, LIMITS.twoFactorIp.windowSec);
    const left = MAX_ATTEMPTS - (after?.attempts ?? MAX_ATTEMPTS);
    return left > 0 ? { ok: false, error: `That code isn't right. ${left} ${left === 1 ? "try" : "tries"} left.` } : { ok: false, error: "Too many wrong codes. Please sign in again.", restart: true };
  }
  // Claim it atomically, so two requests with the same correct code can't both sign in.
  const [claimed] = await db
    .update(loginChallenges)
    .set({ usedAt: new Date() })
    .where(and(eq(loginChallenges.id, c.id), isNull(loginChallenges.usedAt)))
    .returning({ id: loginChallenges.id });
  if (!claimed) return { ok: false, error: START_AGAIN, restart: true };
  if (u.status !== "active") return { ok: false, error: "This account has been deactivated. Ask an admin in your firm to restore access.", restart: true };
  await clearPendingChallenge();
  return { ok: true, user: u };
}

/** Emails a fresh code for the same sign-in (new code, new 10 minutes), within the resend limits. */
export async function resendCode(): Promise<StepResult & { notice?: string }> {
  const cur = await currentChallenge();
  if (!cur) return { ok: false, error: START_AGAIN };
  const { c, u } = cur;
  if (challengeState(c, new Date()) === "used" || c.attempts >= MAX_ATTEMPTS) return { ok: false, error: START_AGAIN };
  const wait = resendWait(c, new Date());
  if (wait === -1) return { ok: false, error: "No more codes can be sent for this sign-in. Please sign in again." };
  if (wait > 0) return { ok: false, error: `Please wait ${wait} seconds before asking for another code.` };
  const db = await getDb();
  const code = newCode();
  await db
    .update(loginChallenges)
    .set({ codeHash: hashCode(c.id, code), expiresAt: new Date(Date.now() + CODE_MINUTES * 60_000), attempts: 0, sendCount: sql`${loginChallenges.sendCount} + 1`, lastSentAt: new Date() })
    .where(eq(loginChallenges.id, c.id));
  if (!(await emailCode(u, code))) return { ok: false, error: "We couldn't email a new code just now. Please try again in a minute." };
  return { ok: true, notice: "A new code is on its way. The previous one no longer works." };
}
