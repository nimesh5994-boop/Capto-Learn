"use server";

import { revalidatePath } from "next/cache";
import { and, eq, isNull } from "drizzle-orm";
import QRCode from "qrcode";
import { getDb } from "@/lib/db/client";
import { totpBackupCodes, users } from "@/lib/db/schema";
import { AccessError, authorize, type AuthContext } from "@/lib/auth/dal";
import { verifyPassword } from "@/lib/auth/password";
import { openSecret, sealSecret } from "@/lib/auth/secretBox";
import { generateSecret, groupSecret, hashBackupCode, looksLikeBackupCode, newBackupCodes, otpauthUri, verifyTotp } from "@/lib/auth/totp";
import { actorOf, audit } from "@/lib/audit";
import { blockedFor, clearLimit, LIMITS, recordFailure, waitText } from "@/lib/security/rateLimit";

export type MfaResult<T = object> = ({ ok: true } & T) | { ok: false; error: string };

const ISSUER = "Capto Learn";

async function guard<T>(fn: (ctx: AuthContext) => Promise<MfaResult<T>>): Promise<MfaResult<T>> {
  try {
    const ctx = await authorize(null);
    const r = await fn(ctx);
    revalidatePath("/account");
    return r;
  } catch (err) {
    if (err instanceof AccessError) return { ok: false, error: err.message };
    throw err;
  }
}

/** The current password, checked with the same failure limit as sign-in so these forms can't be used to guess it. */
async function passwordOk(ctx: AuthContext, password: string): Promise<string | null> {
  const key = `mfa:u:${ctx.user.id}`;
  const wait = await blockedFor(key, LIMITS.mfaPassword);
  if (wait) return `Too many wrong passwords. ${waitText(wait)}`;
  if (!password || !(await verifyPassword(password, ctx.user.passwordHash))) {
    await recordFailure(key, LIMITS.mfaPassword.windowSec);
    return "Your current password is incorrect.";
  }
  await clearLimit(key);
  return null;
}

async function replaceBackupCodes(userId: string): Promise<string[]> {
  const db = await getDb();
  const codes = newBackupCodes();
  await db.delete(totpBackupCodes).where(eq(totpBackupCodes.userId, userId));
  await db.insert(totpBackupCodes).values(codes.map((c) => ({ userId, codeHash: hashBackupCode(c) })));
  return codes;
}

/** Step 1: after the password, make a new secret (not yet active) and return what the app needs: a QR code and the typed-in key. */
export async function startAuthenticatorSetup(password: string): Promise<MfaResult<{ qrSvg: string; secret: string }>> {
  return guard<{ qrSvg: string; secret: string }>(async (ctx) => {
    if (ctx.user.totpEnabledAt) return { ok: false, error: "An authenticator app is already set up. Remove it first to set up a new one." };
    const bad = await passwordOk(ctx, password);
    if (bad) return { ok: false, error: bad };
    const secret = generateSecret();
    const db = await getDb();
    await db.update(users).set({ totpSecret: sealSecret(secret), totpEnabledAt: null, totpLastStep: null }).where(eq(users.id, ctx.user.id));
    const qrSvg = await QRCode.toString(otpauthUri({ secret, account: ctx.user.email, issuer: ISSUER }), { type: "svg", margin: 1, width: 192, errorCorrectionLevel: "M" });
    return { ok: true, qrSvg, secret: groupSecret(secret) };
  });
}

/** Step 2: the person types the first code their app shows, proving it is set up. Only then does it switch on. */
export async function confirmAuthenticatorSetup(code: string): Promise<MfaResult<{ backupCodes: string[] }>> {
  return guard<{ backupCodes: string[] }>(async (ctx) => {
    const db = await getDb();
    const [row] = await db.select({ secret: users.totpSecret, enabledAt: users.totpEnabledAt }).from(users).where(eq(users.id, ctx.user.id));
    if (!row?.secret || row.enabledAt) return { ok: false, error: "Start the set-up again." };
    const secret = openSecret(row.secret);
    if (!secret) return { ok: false, error: "Start the set-up again." };
    const step = verifyTotp(secret, code, new Date(), null);
    if (step === null) return { ok: false, error: "That code isn't right. Check the app shows the Capto Learn entry, and that your phone's clock is automatic." };
    await db.update(users).set({ totpEnabledAt: new Date(), totpLastStep: step }).where(eq(users.id, ctx.user.id));
    const backupCodes = await replaceBackupCodes(ctx.user.id);
    await audit(actorOf(ctx), "user.authenticator_on", `${ctx.user.name} set up an authenticator app`);
    return { ok: true, backupCodes };
  });
}

/** Removing the app needs the password and a current code (or a backup code), so a stolen open session can't strip the protection. */
export async function disableAuthenticator(password: string, code: string): Promise<MfaResult> {
  return guard<object>(async (ctx) => {
    if (!ctx.user.totpEnabledAt || !ctx.user.totpSecret) return { ok: false, error: "No authenticator app is set up." };
    const bad = await passwordOk(ctx, password);
    if (bad) return { ok: false, error: bad };
    const db = await getDb();
    // While a super admin's break-glass pause is on (the person lost their phone and backup codes), the password alone is enough to remove the app.
    let proven = !!ctx.user.twoFactorBypassUntil && ctx.user.twoFactorBypassUntil.getTime() > Date.now();
    if (!proven && looksLikeBackupCode(code) && !/^\d{6}$/.test(code.replace(/\s/g, ""))) {
      const [spent] = await db
        .update(totpBackupCodes)
        .set({ usedAt: new Date() })
        .where(and(eq(totpBackupCodes.userId, ctx.user.id), eq(totpBackupCodes.codeHash, hashBackupCode(code)), isNull(totpBackupCodes.usedAt)))
        .returning({ id: totpBackupCodes.id });
      proven = !!spent;
    } else if (!proven) {
      const secret = openSecret(ctx.user.totpSecret);
      proven = !!secret && verifyTotp(secret, code, new Date(), ctx.user.totpLastStep) !== null;
    }
    if (!proven) return { ok: false, error: "That code isn't right." };
    await db.update(users).set({ totpSecret: null, totpEnabledAt: null, totpLastStep: null, totpAppOnly: false }).where(eq(users.id, ctx.user.id));
    await db.delete(totpBackupCodes).where(eq(totpBackupCodes.userId, ctx.user.id));
    await audit(actorOf(ctx), "user.authenticator_off", `${ctx.user.name} removed their authenticator app`);
    return { ok: true };
  });
}

/**
 * "App only": turn off the emailed-code fallback (and require an app or backup code on a password reset). Needs the password,
 * and at least one unused backup code so the person can't lock themselves out the moment it's switched on.
 */
export async function setAuthenticatorAppOnly(password: string, on: boolean): Promise<MfaResult> {
  return guard<object>(async (ctx) => {
    if (!ctx.user.totpEnabledAt) return { ok: false, error: "Set up an authenticator app first." };
    const bad = await passwordOk(ctx, password);
    if (bad) return { ok: false, error: bad };
    const db = await getDb();
    if (on) {
      const unused = await db.select({ id: totpBackupCodes.id }).from(totpBackupCodes).where(and(eq(totpBackupCodes.userId, ctx.user.id), isNull(totpBackupCodes.usedAt))).limit(1);
      if (!unused.length) return { ok: false, error: "Make new backup codes first. Without the email fallback you'd have no way in if you lost your phone." };
    }
    await db.update(users).set({ totpAppOnly: on }).where(eq(users.id, ctx.user.id));
    await audit(actorOf(ctx), on ? "user.app_only_on" : "user.app_only_off", `${ctx.user.name} turned "authenticator app only" ${on ? "on" : "off"}`);
    return { ok: true };
  });
}

/** A fresh set of backup codes; the old ones stop working. */
export async function regenerateBackupCodes(password: string): Promise<MfaResult<{ backupCodes: string[] }>> {
  return guard<{ backupCodes: string[] }>(async (ctx) => {
    if (!ctx.user.totpEnabledAt) return { ok: false, error: "Set up an authenticator app first." };
    const bad = await passwordOk(ctx, password);
    if (bad) return { ok: false, error: bad };
    const backupCodes = await replaceBackupCodes(ctx.user.id);
    await audit(actorOf(ctx), "user.backup_codes_renewed", `${ctx.user.name} made new backup codes`);
    return { ok: true, backupCodes };
  });
}
