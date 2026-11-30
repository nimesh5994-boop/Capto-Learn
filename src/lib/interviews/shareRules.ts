/*
 * Rules for sharing a finished interview report with a reviewer by link + emailed code. Pure functions, so they can be
 * unit-tested. The access code itself reuses the sign-in code helpers (lib/auth/twoFactorRules).
 */

export const SHARE_DEFAULT_DAYS = 7;
export const SHARE_MAX_DAYS = 30;
export const SHARE_MAX_RECIPIENTS = 5;
/** How long a reviewer stays signed in to one report after entering the code. */
export const ACCESS_MINUTES = 60;
export const SHARE_CODE_MINUTES = 10;
export const SHARE_CODE_MAX_ATTEMPTS = 5;
/** Codes that can be sent for one share before it needs a fresh link. */
export const SHARE_CODE_MAX_SENDS = 6;
export const SHARE_CODE_GAP_SECONDS = 30;

export type ShareState = "open" | "expired" | "revoked";

export function shareState(s: { expiresAt: Date; revokedAt: Date | null }, now: Date): ShareState {
  if (s.revokedAt) return "revoked";
  if (s.expiresAt.getTime() <= now.getTime()) return "expired";
  return "open";
}

const EMAIL = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/;

/** "a@x.com, b@y.com" -> the distinct, lower-cased addresses; or the problem in words. */
export function parseRecipients(text: string): { ok: true; addresses: string[] } | { ok: false; error: string } {
  const addresses = [...new Set(text.split(/[,;\s]+/).map((a) => a.trim().toLowerCase()).filter(Boolean))];
  if (!addresses.length) return { ok: false, error: "Enter an email address." };
  if (addresses.length > SHARE_MAX_RECIPIENTS) return { ok: false, error: `Share with at most ${SHARE_MAX_RECIPIENTS} people at a time.` };
  const bad = addresses.find((a) => !EMAIL.test(a));
  if (bad) return { ok: false, error: `"${bad}" doesn't look like an email address.` };
  return { ok: true, addresses };
}

/** Seconds before another access code may be emailed (0 = now), or -1 when this share has used all its sends. */
export function shareCodeWait(s: { codeSendCount: number; codeLastSentAt: Date | null }, now: Date): number {
  if (s.codeSendCount >= SHARE_CODE_MAX_SENDS) return -1;
  if (!s.codeLastSentAt) return 0;
  return Math.max(0, Math.ceil((s.codeLastSentAt.getTime() + SHARE_CODE_GAP_SECONDS * 1000 - now.getTime()) / 1000));
}

/** Whether the code in flight can still be tried. */
export function shareCodeState(s: { codeHash: string | null; codeExpiresAt: Date | null; codeAttempts: number }, now: Date): "none" | "open" | "expired" | "locked" {
  if (!s.codeHash || !s.codeExpiresAt) return "none";
  if (s.codeAttempts >= SHARE_CODE_MAX_ATTEMPTS) return "locked";
  if (s.codeExpiresAt.getTime() <= now.getTime()) return "expired";
  return "open";
}

/** "Open", "Opened 3 times" and so on, for the firm's list of shares. */
export function shareStatusText(s: { state: ShareState; viewCount: number }): string {
  if (s.state === "revoked") return "Revoked";
  if (s.state === "expired") return s.viewCount ? `Expired (opened ${s.viewCount} ${s.viewCount === 1 ? "time" : "times"})` : "Expired, never opened";
  return s.viewCount ? `Opened ${s.viewCount} ${s.viewCount === 1 ? "time" : "times"}` : "Not opened yet";
}
