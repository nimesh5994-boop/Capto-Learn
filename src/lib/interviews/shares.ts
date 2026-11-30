import "server-only";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { interviewTests, reportShares, type InterviewTest, type ReportShare } from "@/lib/db/schema";
import { readShareAccess } from "@/lib/auth/session";
import { hashSecret } from "@/lib/interviews/rules";
import { shareState, type ShareState } from "@/lib/interviews/shareRules";

/** The share a link points at, with its test. The link carries a secret token; only its hash is stored. */
export async function shareByToken(token: string): Promise<{ share: ReportShare; test: InterviewTest } | null> {
  if (typeof token !== "string" || token.length < 20 || token.length > 100) return null;
  const db = await getDb();
  const [row] = await db
    .select({ share: reportShares, test: interviewTests })
    .from(reportShares)
    .innerJoin(interviewTests, eq(interviewTests.id, reportShares.testId))
    .where(eq(reportShares.tokenHash, hashSecret(token)));
  return row ?? null;
}

export type SharedAccess = { share: ReportShare; test: InterviewTest; state: ShareState; verified: boolean };

/** The link's share plus whether this browser has entered the emailed code for it, and the link is still usable. Re-checked on every request. */
export async function sharedAccess(token: string): Promise<SharedAccess | null> {
  const found = await shareByToken(token);
  if (!found) return null;
  const state = shareState(found.share, new Date());
  const verified = state === "open" && (await readShareAccess()) === found.share.id;
  return { ...found, state, verified };
}
