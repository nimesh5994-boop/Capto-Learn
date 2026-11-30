import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const SESSION_COOKIE = "cp_session";
const SESSION_DAYS = 7;

function key() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET environment variable is not set");
  return new TextEncoder().encode(secret);
}

export interface SessionPayload {
  userId: string;
  organizationId: string;
  /** The user's sessionVersion when this session began; a session is only valid while it still matches. */
  version: number;
}

export async function decrypt(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    // Sessions issued before versions existed have no "v" and count as version 0.
    return { userId: String(payload.userId), organizationId: String(payload.organizationId), version: Number.isInteger(payload.v) ? (payload.v as number) : 0 };
  } catch {
    return null;
  }
}

export async function createSession(payload: SessionPayload): Promise<void> {
  const token = await new SignJWT({ userId: payload.userId, organizationId: payload.organizationId, v: payload.version })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(key());
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(Date.now() + SESSION_DAYS * 86_400_000),
  });
}

export async function readSession(): Promise<SessionPayload | null> {
  return decrypt((await cookies()).get(SESSION_COOKIE)?.value);
}

/*
 * The "code step" cookie: set after the password is correct and before the emailed code is entered. It only says which
 * challenge this browser is answering; it doesn't sign anyone in, and it expires with the code.
 */
const PENDING_COOKIE = "cp_2fa";
const PENDING_MINUTES = 10;

export async function setPendingChallenge(challengeId: string): Promise<void> {
  const token = await new SignJWT({ c: challengeId, purpose: "2fa" }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime(`${PENDING_MINUTES}m`).sign(key());
  (await cookies()).set(PENDING_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", expires: new Date(Date.now() + PENDING_MINUTES * 60_000) });
}

export async function readPendingChallenge(): Promise<string | null> {
  const token = (await cookies()).get(PENDING_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    return payload.purpose === "2fa" && typeof payload.c === "string" ? payload.c : null;
  } catch {
    return null;
  }
}

export async function clearPendingChallenge(): Promise<void> {
  (await cookies()).delete(PENDING_COOKIE);
}

/*
 * Access to ONE shared interview report, after the reviewer has entered the emailed code. Signed, short-lived, and only
 * names the share: it is checked against the share (not revoked, not expired) on every request.
 */
const SHARE_COOKIE = "cp_rpt";

export async function setShareAccess(shareId: string, minutes: number): Promise<void> {
  const token = await new SignJWT({ s: shareId, purpose: "report" }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime(`${minutes}m`).sign(key());
  (await cookies()).set(SHARE_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", expires: new Date(Date.now() + minutes * 60_000) });
}

export async function readShareAccess(): Promise<string | null> {
  const token = (await cookies()).get(SHARE_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    return payload.purpose === "report" && typeof payload.s === "string" ? payload.s : null;
  } catch {
    return null;
  }
}

export async function clearShareAccess(): Promise<void> {
  (await cookies()).delete(SHARE_COOKIE);
}

export async function deleteSession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

export const SESSION_COOKIE_NAME = SESSION_COOKIE;
