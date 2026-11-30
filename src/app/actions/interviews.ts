"use server";

import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import * as z from "zod";
import { getDb } from "@/lib/db/client";
import { interviewTests } from "@/lib/db/schema";
import { AccessError, authorize } from "@/lib/auth/dal";
import { actorOf, audit } from "@/lib/audit";
import { interviewLimit } from "@/lib/plans";
import { tracks } from "@/content";
import { PRACTICAL_KINDS } from "@/lib/interviews/practical";
import { CATEGORIES, DECLARATION, hashSecret, newCredentials, type IntegrityEvent } from "@/lib/interviews/rules";
import { answer, findByKey, finish, finishPractical, interviewsThisMonth, logEvents, ownsSession, savePractical, start, startPractical } from "@/lib/interviews/store";
import { sendBuiltEmail } from "@/lib/email";
import { interviewInviteEmail } from "@/lib/emailContent";
import { firmBrandOf } from "@/lib/notify";
import { appUrl } from "@/lib/url";

type Result<T> = { ok: true; data: T } | { ok: false; error: string };
async function guard<T>(fn: () => Promise<T>): Promise<Result<T>> {
  try {
    return { ok: true, data: await fn() };
  } catch (err) {
    if (err instanceof AccessError) return { ok: false, error: err.message };
    throw err;
  }
}

/* ───────────── Firm side ───────────── */

const CreateSchema = z.object({
  candidateName: z.string().trim().min(2, { error: "Enter the candidate's name." }).max(120),
  candidateEmail: z.union([z.email({ error: "That email doesn't look right." }), z.literal("")]).optional(),
  role: z.string().trim().max(120).optional(),
  tracks: z.array(z.string()).min(1, { error: "Choose at least one subject." }).max(15),
  difficulty: z.enum(["trainee", "experienced", "senior"]),
  questionCount: z.coerce.number().int().min(5, { error: "At least 5 questions." }).max(60, { error: "At most 60 questions." }),
  minutes: z.coerce.number().int().min(5, { error: "At least 5 minutes." }).max(180, { error: "At most 3 hours." }),
  validDays: z.coerce.number().int().min(1).max(30),
  category: z.enum(["fresher", "semi", "experienced"]).optional(),
  passMark: z.coerce.number().int().min(1, { error: "The pass mark must be between 1 and 100." }).max(100, { error: "The pass mark must be between 1 and 100." }).optional(),
  reportEmail: z.union([z.email({ error: "The report email doesn't look right." }), z.literal("")]).optional(),
  /** Add the category's practical test (journals or trial balance) after the multiple-choice test. On by default. */
  withPractical: z.boolean().optional(),
});

export async function createInterview(input: z.input<typeof CreateSchema>): Promise<Result<{ id: string; token: string; code: string; emailed: boolean }>> {
  return guard(async () => {
    const ctx = await authorize("interviews.manage", { write: true });
    const parsed = CreateSchema.safeParse(input);
    if (!parsed.success) throw new AccessError(parsed.error.issues[0]?.message ?? "Check the details.");
    const known = new Set(tracks().map((t) => t.slug));
    const chosen = parsed.data.tracks.filter((t) => known.has(t));
    if (!chosen.length) throw new AccessError("Choose at least one subject.");
    const limit = interviewLimit(ctx.org);
    if (limit === 0) throw new AccessError("Interview tests aren't included in your plan — see Plan & billing.");
    if (limit !== null && (await interviewsThisMonth(ctx.org.id)) >= limit) throw new AccessError(`Your plan includes ${limit} interview tests a month, and they've all been used. See Plan & billing to add more.`);
    const { token, code } = newCredentials();
    const db = await getDb();
    const [row] = await db
      .insert(interviewTests)
      .values({
        organizationId: ctx.org.id,
        createdById: ctx.user.id,
        createdByName: ctx.user.name,
        candidateName: parsed.data.candidateName,
        candidateEmail: parsed.data.candidateEmail || null,
        role: parsed.data.role || null,
        tracks: chosen,
        difficulty: parsed.data.difficulty,
        category: parsed.data.category ?? null,
        // A standard category carries its own pass mark unless the firm set one; a custom test has none unless given.
        passMark: parsed.data.passMark ?? (parsed.data.category ? CATEGORIES[parsed.data.category].passMark : null),
        reportEmail: parsed.data.reportEmail || null,
        practicalKind: parsed.data.category && parsed.data.withPractical !== false ? CATEGORIES[parsed.data.category].practical : null,
        practicalMinutes: parsed.data.category && parsed.data.withPractical !== false ? PRACTICAL_KINDS[CATEGORIES[parsed.data.category].practical].minutes : null,
        questionCount: parsed.data.questionCount,
        minutes: parsed.data.minutes,
        // New tests show each candidate the answer options in an order of their own, so a shared answer key ("7 is C") is useless.
        optionsShuffled: true,
        tokenHash: hashSecret(token),
        code,
        expiresAt: new Date(Date.now() + parsed.data.validDays * 86_400_000),
      })
      .returning({ id: interviewTests.id });
    await audit(actorOf(ctx), "interview.created", `Created an interview test for ${parsed.data.candidateName}`, { type: "interview", id: row.id });
    let emailed = false;
    if (parsed.data.candidateEmail) {
      const mail = await sendBuiltEmail({
        to: parsed.data.candidateEmail,
        email: interviewInviteEmail({
          firm: firmBrandOf(ctx.org),
          candidateName: parsed.data.candidateName,
          role: parsed.data.role || null,
          minutes: parsed.data.minutes,
          questions: parsed.data.questionCount,
          expiresAt: new Date(Date.now() + parsed.data.validDays * 86_400_000),
          link: `${appUrl()}/interview/${token}`,
        }),
        fromName: ctx.org.name,
        replyTo: ctx.user.email,
        log: { kind: "interview", organizationId: ctx.org.id, relatedId: row.id },
      });
      emailed = mail.sent;
    }
    revalidatePath("/team/interviews");
    return { id: row.id, token, code, emailed };
  });
}

/** A fresh link for a test that hasn't started (the old link stops working; the code stays the same). */
export async function newInterviewLink(id: string): Promise<Result<{ token: string }>> {
  return guard(async () => {
    const ctx = await authorize("interviews.manage", { write: true });
    const { token } = newCredentials();
    const db = await getDb();
    const [row] = await db
      .update(interviewTests)
      .set({ tokenHash: hashSecret(token) })
      .where(and(eq(interviewTests.id, id), eq(interviewTests.organizationId, ctx.org.id), eq(interviewTests.status, "ready")))
      .returning({ id: interviewTests.id });
    if (!row) throw new AccessError("Only a test that hasn't started can get a new link.");
    return { token };
  });
}

export async function revokeInterview(id: string): Promise<Result<null>> {
  return guard(async () => {
    const ctx = await authorize("interviews.manage", { write: true });
    const db = await getDb();
    const [row] = await db
      .update(interviewTests)
      .set({ status: "revoked" })
      .where(and(eq(interviewTests.id, id), eq(interviewTests.organizationId, ctx.org.id), eq(interviewTests.status, "ready")))
      .returning({ name: interviewTests.candidateName });
    if (!row) throw new AccessError("Only a test that hasn't started can be withdrawn.");
    await audit(actorOf(ctx), "interview.revoked", `Withdrew the interview test for ${row.name}`, { type: "interview", id });
    revalidatePath("/team/interviews");
    return null;
  });
}

/* ───────────── Candidate side (no account: the link or code is the key) ───────────── */

const Events = z.array(z.object({ type: z.string().max(30), ms: z.number().optional(), t: z.string().optional() })).max(50);

export async function startInterview(key: string, name: string, agreed: boolean[]): Promise<Result<null>> {
  return guard(async () => {
    const row = await findByKey(key);
    if (!row || row.status !== "ready" || row.expiresAt.getTime() < Date.now()) throw new AccessError("This test link isn't available any more. Contact the firm that sent it.");
    const n = name.trim();
    if (n.length < 3 || n.length > 120) throw new AccessError("Type your full name to sign the declaration.");
    if (agreed.length !== DECLARATION.length || !agreed.every(Boolean)) throw new AccessError("Please confirm every statement to start.");
    try {
      await start(row, n);
    } catch {
      throw new AccessError("This test has already been started.");
    }
    return null;
  });
}

export async function answerInterview(key: string, questionKey: string, choice: number, events: IntegrityEvent[]): Promise<Result<"ok" | "time-up">> {
  return guard(async () => {
    const row = await findByKey(key);
    const ev = Events.safeParse(events);
    if (!row || !Number.isInteger(choice) || choice < -1 || choice > 10 || !ev.success) throw new AccessError("Couldn't save that answer.");
    const r = await answer(row, questionKey, choice, ev.data as IntegrityEvent[]);
    if (r === "denied") throw new AccessError("This test can't be continued here.");
    return r;
  });
}

export async function logInterviewEvents(key: string, events: IntegrityEvent[]): Promise<void> {
  const row = await findByKey(key);
  const ev = Events.safeParse(events);
  if (row && ev.success) await logEvents(row, ev.data as IntegrityEvent[]);
}

export async function finishInterview(key: string, events: IntegrityEvent[]): Promise<Result<null>> {
  return guard(async () => {
    const row = await findByKey(key);
    const ev = Events.safeParse(events);
    if (!row || row.status !== "started" || !ev.success || !(await ownsSession(row))) throw new AccessError("This test can't be finished here.");
    await logEvents(row, ev.data as IntegrityEvent[]);
    const fresh = await findByKey(key);
    if (fresh?.status === "started") await finish(fresh, []);
    return null;
  });
}

/* ───────────── The practical test (candidate side) ───────────── */

/** Starts the practical after the multiple-choice test. The candidate's own click, within the break. */
export async function beginPractical(key: string): Promise<Result<null>> {
  return guard(async () => {
    const row = await findByKey(key);
    if (!row) throw new AccessError("This test can't be continued here.");
    const r = await startPractical(row);
    if (r === "forfeited") throw new AccessError("The break has ended, so the practical test can no longer be started. Your result has been sent to the firm.");
    if (r === "denied") throw new AccessError("The practical test can't be started here.");
    return null;
  });
}

/** Saves work in progress (the browser calls this every few seconds). */
export async function savePracticalWork(key: string, work: unknown, events: IntegrityEvent[]): Promise<Result<"ok" | "time-up">> {
  return guard(async () => {
    const row = await findByKey(key);
    const ev = Events.safeParse(events);
    if (!row || !ev.success) throw new AccessError("Couldn't save your work.");
    const r = await savePractical(row, work, ev.data as IntegrityEvent[]);
    if (r === "denied") throw new AccessError("This test can't be continued here.");
    return r;
  });
}

/** Hands in the practical: marks it and closes the whole test. */
export async function submitPractical(key: string, work: unknown, events: IntegrityEvent[]): Promise<Result<null>> {
  return guard(async () => {
    const row = await findByKey(key);
    const ev = Events.safeParse(events);
    if (!row || row.status !== "started" || row.phase !== "practical" || !ev.success || !(await ownsSession(row))) throw new AccessError("This test can't be finished here.");
    await finishPractical(row, work, ev.data as IntegrityEvent[]);
    return null;
  });
}
