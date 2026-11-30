import "server-only";
import { headers } from "next/headers";
import { and, eq, lt, sql } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { rateLimits } from "@/lib/db/schema";

/*
 * Database-backed attempt limits, so they hold across serverless instances. A limit is a key plus a window:
 *   if (await blockedFor(key, max, window)) -> refuse;  on a failed attempt -> recordFailure(key, window);  on success -> clearLimit(key).
 * Fixed window: the count restarts once the window since its first hit has passed. If the database itself fails we let the
 * request through (and log), because a broken limiter must never lock every user out.
 */

export type Limit = { max: number; windowSec: number };

/** The window length goes into the SQL text as an integer literal, so it can never carry anything else. */
const interval = (windowSec: number) => sql.raw(`interval '${Math.max(1, Math.floor(windowSec))} seconds'`);

/** The caller's IP as seen by the platform proxy (first x-forwarded-for entry). */
export async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

/** Seconds until the key may try again, or 0 when it isn't blocked. */
export async function blockedFor(key: string, limit: Limit): Promise<number> {
  try {
    const db = await getDb();
    const [row] = await db
      .select({ count: rateLimits.count, retry: sql<number>`greatest(1, ceil(extract(epoch from (${rateLimits.windowStart} + ${interval(limit.windowSec)} - now()))))` })
      .from(rateLimits)
      .where(and(eq(rateLimits.key, key), sql`${rateLimits.windowStart} > now() - ${interval(limit.windowSec)}`));
    return row && row.count >= limit.max ? Number(row.retry) : 0;
  } catch (err) {
    console.error("rate limit check failed", err);
    return 0;
  }
}

/** Counts one failed (or simply one) attempt against the key, starting a fresh window if the last one has run out. */
export async function recordFailure(key: string, windowSec: number): Promise<void> {
  try {
    const db = await getDb();
    const expired = sql`${rateLimits.windowStart} <= now() - ${interval(windowSec)}`;
    await db
      .insert(rateLimits)
      .values({ key, count: 1 })
      .onConflictDoUpdate({
        target: rateLimits.key,
        set: { count: sql`case when ${expired} then 1 else ${rateLimits.count} + 1 end`, windowStart: sql`case when ${expired} then now() else ${rateLimits.windowStart} end` },
      });
    // Housekeeping: now and then, drop counters untouched for a day so the table stays small.
    if (Math.random() < 0.02) await db.delete(rateLimits).where(lt(rateLimits.windowStart, sql`now() - interval '1 day'`));
  } catch (err) {
    console.error("rate limit record failed", err);
  }
}

/** Forgets a key (after a successful sign-in the failures against that account no longer matter). */
export async function clearLimit(key: string): Promise<void> {
  try {
    const db = await getDb();
    await db.delete(rateLimits).where(eq(rateLimits.key, key));
  } catch (err) {
    console.error("rate limit clear failed", err);
  }
}

/** "Try again in 3 minutes." */
export function waitText(seconds: number): string {
  if (seconds < 90) return "Try again in a minute.";
  return `Try again in ${Math.ceil(seconds / 60)} minutes.`;
}

/** The limits in one place, so they can be tuned without hunting through the actions. */
export const LIMITS = {
  loginAccount: { max: 8, windowSec: 15 * 60 },
  loginIp: { max: 40, windowSec: 15 * 60 },
  resetAccount: { max: 3, windowSec: 60 * 60 },
  resetIp: { max: 12, windowSec: 60 * 60 },
  joinIp: { max: 10, windowSec: 60 * 60 },
  interviewCodeIp: { max: 20, windowSec: 15 * 60 },
  twoFactorIp: { max: 30, windowSec: 15 * 60 },
  mfaPassword: { max: 6, windowSec: 15 * 60 },
  reportShare: { max: 15, windowSec: 60 * 60 },
  reportCodeIp: { max: 25, windowSec: 15 * 60 },
} as const satisfies Record<string, Limit>;
