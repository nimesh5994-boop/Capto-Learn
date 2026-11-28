/*
 * Authenticator-app codes (TOTP, RFC 6238) and one-time backup codes, as pure functions: no database, no cookies, no
 * environment, so every rule can be unit-tested against the RFC's own test vectors.
 */
import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";

const BASE32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
export const TOTP_PERIOD = 30;
export const TOTP_DIGITS = 6;
/** A code from one step either side of now is accepted, to allow for clock drift between the phone and the server. */
export const TOTP_WINDOW = 1;

export function base32Encode(buf: Buffer): string {
  let bits = 0;
  let value = 0;
  let out = "";
  for (const byte of buf) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += BASE32[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += BASE32[(value << (5 - bits)) & 31];
  return out;
}

export function base32Decode(text: string): Buffer {
  const clean = text.toUpperCase().replace(/[\s=-]/g, "");
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const ch of clean) {
    const i = BASE32.indexOf(ch);
    if (i < 0) throw new Error("Not a base32 string");
    value = (value << 5) | i;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(out);
}

/** A new random secret (160 bits, the size authenticator apps expect), as base32 text. */
export const generateSecret = (): string => base32Encode(randomBytes(20));

/** The 6-digit code for one 30-second step. */
export function codeForStep(secret: string, step: number, digits = TOTP_DIGITS): string {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(step));
  const mac = createHmac("sha1", base32Decode(secret)).update(counter).digest();
  const offset = mac[mac.length - 1] & 15;
  const binary = ((mac[offset] & 0x7f) << 24) | (mac[offset + 1] << 16) | (mac[offset + 2] << 8) | mac[offset + 3];
  return String(binary % 10 ** digits).padStart(digits, "0");
}

export const stepAt = (now: Date): number => Math.floor(now.getTime() / 1000 / TOTP_PERIOD);

const safeEqual = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/**
 * Checks a typed code. Returns the step it matched, or null. A step at or before `lastUsedStep` is refused, so a code that
 * has already signed someone in (or one older than it) can't be replayed.
 */
export function verifyTotp(secret: string, code: string, now: Date, lastUsedStep: number | null): number | null {
  const typed = code.replace(/\s/g, "");
  if (!/^\d{6}$/.test(typed)) return null;
  const current = stepAt(now);
  let matched: number | null = null;
  // Every step is compared (no early exit) so timing doesn't reveal which one was close.
  for (let s = current - TOTP_WINDOW; s <= current + TOTP_WINDOW; s++) {
    if (safeEqual(codeForStep(secret, s), typed) && matched === null) matched = s;
  }
  if (matched === null) return null;
  if (lastUsedStep !== null && matched <= lastUsedStep) return null;
  return matched;
}

/** The text a QR code carries so the app can add the account in one scan. */
export function otpauthUri(p: { secret: string; account: string; issuer: string }): string {
  const label = `${encodeURIComponent(p.issuer)}:${encodeURIComponent(p.account)}`;
  return `otpauth://totp/${label}?secret=${p.secret}&issuer=${encodeURIComponent(p.issuer)}&algorithm=SHA1&digits=${TOTP_DIGITS}&period=${TOTP_PERIOD}`;
}

/** The secret in groups of four, easier to type by hand when a QR code can't be scanned. */
export const groupSecret = (secret: string): string => secret.replace(/(.{4})/g, "$1 ").trim();

/* ───────────── Backup codes ───────────── */

export const BACKUP_CODE_COUNT = 8;
/** No look-alike characters (0/O, 1/I/L). */
const BACKUP_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

/** "ABCD-EFGH": 8 characters from a 31-letter alphabet, about 40 bits each. */
export function newBackupCode(): string {
  const chars = Array.from({ length: 8 }, () => BACKUP_ALPHABET[randomInt(0, BACKUP_ALPHABET.length)]).join("");
  return `${chars.slice(0, 4)}-${chars.slice(4)}`;
}

export const newBackupCodes = (n = BACKUP_CODE_COUNT): string[] => Array.from({ length: n }, newBackupCode);

/** What a person typed, reduced to the form that is hashed ("abcd efgh" and "ABCD-EFGH" are the same code). */
export const normalizeBackupCode = (text: string): string => text.toUpperCase().replace(/[^A-Z0-9]/g, "");

/** Whether the text looks like a backup code (8 letters or digits, not a 6-digit app code). */
export const looksLikeBackupCode = (text: string): boolean => /^[A-Z0-9]{8}$/.test(normalizeBackupCode(text));

export const hashBackupCode = (text: string): string => createHash("sha256").update(`backup:${normalizeBackupCode(text)}`).digest("hex");
