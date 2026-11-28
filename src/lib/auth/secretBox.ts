import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

/*
 * Encrypts small secrets (authenticator-app keys) before they go in the database, so a copy of the database alone isn't
 * enough to generate anyone's codes. AES-256-GCM, a fresh random IV per value. The key comes from TOTP_SECRET_KEY if set,
 * otherwise from SESSION_SECRET. Changing that value makes existing secrets unreadable: those people then use their
 * backup codes or the emailed code and set the app up again.
 */
function key(): Buffer {
  const material = process.env.TOTP_SECRET_KEY || process.env.SESSION_SECRET;
  if (!material) throw new Error("TOTP_SECRET_KEY or SESSION_SECRET must be set");
  return createHash("sha256").update(`capto-learn:secret-box:${material}`).digest();
}

/** "iv.tag.ciphertext", each base64url. */
export function sealSecret(plain: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const data = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  return [iv, cipher.getAuthTag(), data].map((b) => b.toString("base64url")).join(".");
}

/** The original text, or null if the value was tampered with or sealed with a different key. */
export function openSecret(sealed: string): string | null {
  try {
    const [iv, tag, data] = sealed.split(".").map((p) => Buffer.from(p, "base64url"));
    const decipher = createDecipheriv("aes-256-gcm", key(), iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(data), decipher.final()]).toString("utf8");
  } catch {
    return null;
  }
}
