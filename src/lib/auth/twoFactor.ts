import "server-only";
import { randomUUID } from "node:crypto";
import { and, eq, isNull, or, lt, sql } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { loginChallenges, totpBackupCodes, users, type User } from "@/lib/db/schema";
import { emailConfigured, sendBuiltEmail } from "@/lib/email";
import { signInCodeEmail } from "@/lib/emailContent";
import { isPlatformAdminEmail } from "@/lib/auth/dal";
import { blockedFor, clientIp, LIMITS, recordFailure, waitText } from "@/lib/security/rateLimit";
import { clearPendingChallenge, readPendingChallenge, setPendingChallenge } from "@/lib/auth/session";
import { openSecret } from "@/lib/auth/secretBox";
import { hashBackupCode, looksLikeBackupCode, verifyTotp } from "@/lib/auth/totp";
import { challengeState, CODE_MINUTES, CODE_PATTERN, codeMatches, hashCode, isTwoFactorRequired, MAX_ATTEMPTS, needsSecondFactor, newCode, resendWait } from "@/lib/auth/twoFactorRules";

/**
 * Emailed codes are only demanded where they can actually be delivered: when email is configured, or in development (where the
 * code is printed to the server console so the flow can be tried without a mail account). A live site with email switched
 * off therefore doesn't lock its admins out. An authenticator app needs no email, so it is always honoured once set up.
 */
export const twoFactorActive = () => emailConfigured() || process.env.NODE_ENV !== "production";

export type Method = "totp" | "email";

const bypassed = (user: User) => !!user.twoFactorBypassUntil && user.twoFactorBypassUntil.getTime() > Date.now();

/** Which second step this person's sign-in needs: their authenticator app if set up, else an emailed code if required or opted in, else none. */
export function secondFactorFor(user: User): Method | null {
  if (bypassed(user)) return null;
  if (user.totpEnabledAt && user.totpSecret) return "totp";
  return needsSecondFactor({
    active: twoFactorActive(),
    required: isTwoFactorRequired({ role: user.role, platformRole: user.platformRole, isPlatformAdminEmail: isPlatformAdminEmail(user.email) }),
    enabled: user.twoFactorEnabled,
    bypassUntil: user.twoFactorBypassUntil,
    now: new Date(),
  })
    ? "email"
    : null;
}

/** Whether this account is locked to its authenticator app: no emailed codes, and a password reset also needs an app or backup code. A break-glass pause lifts it. */
export const isAppOnly = (user: User): boolean => !!user.totpEnabledAt && !!user.totpSecret && user.totpAppOnly && !bypassed(user);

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

/** Called after the password is right: creates the challenge (emailing a code if that is the method) and sets the code-step cookie. */
export async function beginChallenge(user: User, method: Method): Promise<StepResult> {
  const db = await getDb();
  const id = randomUUID();
  const code = method === "email" ? newCode() : null;
  // An app sign-in has had no email sent, so the fallback email isn't made to wait and its sends start from zero.
  await db.insert(loginChallenges).values({
    id,
    userId: user.id,
    method,
    codeHash: code ? hashCode(id, code) : "",
    expiresAt: new Date(Date.now() + CODE_MINUTES * 60_000),
    ...(method === "totp" ? { sendCount: 0, lastSentAt: new Date(0) } : {}),
  });
  if (code && !(await emailCode(user, code))) {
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

/** Whether an authenticator-app code is right for this person, and not a replay. Records the step on success. */
async function appCodeAccepted(u: User, code: string): Promise<boolean> {
  const secret = u.totpSecret ? openSecret(u.totpSecret) : null;
  if (!secret) return false;
  const step = verifyTotp(secret, code, new Date(), u.totpLastStep);
  if (step === null) return false;
  const db = await getDb();
  // Claim the step atomically: of two requests with the same code, only one gets to use it.
  const [claimed] = await db
    .update(users)
    .set({ totpLastStep: step })
    .where(and(eq(users.id, u.id), or(isNull(users.totpLastStep), lt(users.totpLastStep, step))))
    .returning({ id: users.id });
  return !!claimed;
}

/** Spends one backup code if it is unused and belongs to this person. */
async function backupCodeAccepted(userId: string, typed: string): Promise<boolean> {
  const db = await getDb();
  const [claimed] = await db
    .update(totpBackupCodes)
    .set({ usedAt: new Date() })
    .where(and(eq(totpBackupCodes.userId, userId), eq(totpBackupCodes.codeHash, hashBackupCode(typed)), isNull(totpBackupCodes.usedAt)))
    .returning({ id: totpBackupCodes.id });
  return !!claimed;
}

/**
 * Proves someone holds the authenticator app (an app code, or an unused backup code) outside the sign-in screen: used by a
 * password reset on an app-only account. The code is spent. Wrong tries are limited per person.
 */
export async function proveAppOrBackup(u: User, raw: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const key = `proof:u:${u.id}`;
  const wait = await blockedFor(key, LIMITS.mfaPassword);
  if (wait) return { ok: false, error: `Too many wrong codes. ${waitText(wait)}` };
  const typed = raw.trim();
  const code = typed.replace(/\s/g, "");
  const ok = CODE_PATTERN.test(code) ? await appCodeAccepted(u, code) : looksLikeBackupCode(typed) ? await backupCodeAccepted(u.id, typed) : false;
  if (!ok) {
    await recordFailure(key, LIMITS.mfaPassword.windowSec);
    return { ok: false, error: "That code isn't right. Enter a 6-digit code from your authenticator app, or a backup code." };
  }
  return { ok: true };
}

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
  const typed = rawCode.trim();
  const code = typed.replace(/\s/g, "");
  const isBackup = !CODE_PATTERN.test(code) && looksLikeBackupCode(typed);
  if (!CODE_PATTERN.test(code) && !isBackup) return { ok: false, error: "Enter the 6-digit code, or one of your backup codes." };

  const db = await getDb();
  let right: boolean;
  if (isBackup) right = await backupCodeAccepted(u.id, typed);
  else if (c.method === "totp") right = await appCodeAccepted(u, code);
  else right = codeMatches(c.id, code, c.codeHash);

  if (!right) {
    const [after] = await db.update(loginChallenges).set({ attempts: sql`${loginChallenges.attempts} + 1` }).where(eq(loginChallenges.id, c.id)).returning({ attempts: loginChallenges.attempts });
    await recordFailure(ipKey, LIMITS.twoFactorIp.windowSec);
    const left = MAX_ATTEMPTS - (after?.attempts ?? MAX_ATTEMPTS);
    return left > 0 ? { ok: false, error: `That code isn't right. ${left} ${left === 1 ? "try" : "tries"} left.` } : { ok: false, error: "Too many wrong codes. Please sign in again.", restart: true };
  }
  // Claim the challenge atomically, so two requests with the same correct code can't both sign in.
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

/** Emails a fresh code for the same sign-in (new code, new 10 minutes), within the resend limits. Only for email-method sign-ins. */
export async function resendCode(): Promise<StepResult & { notice?: string }> {
  const cur = await currentChallenge();
  if (!cur) return { ok: false, error: START_AGAIN };
  const { c, u } = cur;
  if (c.method !== "email") return { ok: false, error: "This sign-in uses your authenticator app." };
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

/**
 * The fallback: someone whose sign-in is waiting for their authenticator app asks for an emailed code instead (lost or
 * flat phone). The same sign-in then waits for the emailed code. The attempt counter carries over, so it can't be used to
 * get more guesses.
 */
export async function switchToEmail(): Promise<StepResult & { notice?: string }> {
  const cur = await currentChallenge();
  if (!cur) return { ok: false, error: START_AGAIN };
  const { c, u } = cur;
  if (c.method !== "totp") return { ok: false, error: "This sign-in already uses an emailed code." };
  if (isAppOnly(u)) return { ok: false, error: "Your account is set to authenticator app only. Use a code from the app, or a backup code." };
  if (!twoFactorActive()) return { ok: false, error: "Emailed codes aren't available on this site. Use one of your backup codes." };
  if (challengeState(c, new Date()) !== "open") return { ok: false, error: START_AGAIN };
  const wait = resendWait(c, new Date());
  if (wait === -1) return { ok: false, error: "No more codes can be sent for this sign-in. Please sign in again." };
  if (wait > 0) return { ok: false, error: `Please wait ${wait} seconds before asking for an emailed code.` };
  const db = await getDb();
  const code = newCode();
  await db
    .update(loginChallenges)
    .set({ method: "email", codeHash: hashCode(c.id, code), expiresAt: new Date(Date.now() + CODE_MINUTES * 60_000), sendCount: sql`${loginChallenges.sendCount} + 1`, lastSentAt: new Date() })
    .where(eq(loginChallenges.id, c.id));
  if (!(await emailCode(u, code))) return { ok: false, error: "We couldn't email a code just now. Please try again in a minute." };
  return { ok: true, notice: "We've emailed you a code. Enter it below." };
}
