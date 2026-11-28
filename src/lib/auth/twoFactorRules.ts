/*
 * Emailed sign-in code: the rules, as pure functions (no database, no cookies) so they can be unit-tested.
 * Flow: password correct -> a 6-digit code is emailed -> the person types it -> signed in.
 */
import { createHash, randomInt, timingSafeEqual } from "node:crypto";

export const CODE_MINUTES = 10;
/** Wrong guesses allowed against one challenge before it is cancelled and the person must sign in again. */
export const MAX_ATTEMPTS = 5;
/** Codes emailed per sign-in attempt, counting the first. */
export const MAX_SENDS = 3;
export const RESEND_GAP_SECONDS = 30;

/** Roles that are always asked for a code. Everyone else can opt in from My account. */
const PRIVILEGED_ROLES = ["owner", "admin"];

export function isTwoFactorRequired(u: { role: string; platformRole: string | null; isPlatformAdminEmail: boolean }): boolean {
  return PRIVILEGED_ROLES.includes(u.role) || u.platformRole !== null || u.isPlatformAdminEmail;
}

/**
 * Whether this sign-in needs a code. `active` is whether codes can be sent at all on this deployment (see twoFactor.ts);
 * a break-glass bypass (set by a super admin) suspends the requirement until it runs out.
 */
export function needsSecondFactor(p: { active: boolean; required: boolean; enabled: boolean; bypassUntil: Date | null; now: Date }): boolean {
  if (!p.active) return false;
  if (p.bypassUntil && p.bypassUntil.getTime() > p.now.getTime()) return false;
  return p.required || p.enabled;
}

export const newCode = (): string => String(randomInt(0, 1_000_000)).padStart(6, "0");

/** Salted with the challenge id so the same code hashes differently for every sign-in. */
export const hashCode = (challengeId: string, code: string): string => createHash("sha256").update(`${challengeId}:${code}`).digest("hex");

export function codeMatches(challengeId: string, code: string, storedHash: string): boolean {
  const a = Buffer.from(hashCode(challengeId, code.trim()), "hex");
  const b = Buffer.from(storedHash, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

export type ChallengeState = "open" | "used" | "expired" | "locked";

export function challengeState(c: { usedAt: Date | null; expiresAt: Date; attempts: number }, now: Date): ChallengeState {
  if (c.usedAt) return "used";
  if (c.attempts >= MAX_ATTEMPTS) return "locked";
  if (c.expiresAt.getTime() <= now.getTime()) return "expired";
  return "open";
}

/** Seconds before another code may be emailed (0 = now), or -1 when the sign-in has used all its sends. */
export function resendWait(c: { sendCount: number; lastSentAt: Date }, now: Date): number {
  if (c.sendCount >= MAX_SENDS) return -1;
  return Math.max(0, Math.ceil((c.lastSentAt.getTime() + RESEND_GAP_SECONDS * 1000 - now.getTime()) / 1000));
}

/** "n***@firm.co.uk": enough to recognise the mailbox without printing it in full. */
export function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!domain) return email;
  return `${local.slice(0, 1)}***@${domain}`;
}

export const CODE_PATTERN = /^\d{6}$/;
