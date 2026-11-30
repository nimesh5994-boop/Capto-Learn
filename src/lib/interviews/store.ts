import "server-only";
import { randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { and, eq, gte, sql } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { interviewTests, organizations, users, type InterviewTest } from "@/lib/db/schema";
import { sendBuiltEmail } from "@/lib/email";
import { interviewHrReportEmail, interviewReceiptEmail } from "@/lib/emailContent";
import { firmBrandOf } from "@/lib/notify";
import { appUrl } from "@/lib/url";
import { getLesson, getTrack, tracks, trackLessons } from "@/content";
import { CATEGORIES, DECLARATION, hashSecret, isCategory, judgeIntegrity, markInterview, nextAction, optionOrder, pickInterviewQuestions, PROGRESSION_LABEL, type IntegrityEvent, type PoolTrack } from "./rules";
import { cleanAnswers, emptyAnswers, markPractical, pickTask, type PracticalKind, type PracticalResult } from "./practical";
import { PRACTICAL_TASKS, taskById } from "./practicalTasks";
import { outcomeOf } from "./outcome";
import { dateTime } from "@/lib/format";

/* Interview tests: storage and the candidate's session. The candidate has no account — the link (or code)
 * identifies the test, and a cookie set on start ties it to that one device. */

const COOKIE = "capto_iv";
const GRACE_MS = 15_000; // network slack after the deadline
/** How long a candidate has between the multiple-choice test and the practical before the practical is forfeited. */
export const BREAK_MS = 10 * 60_000;
const MAX_EVENTS = 400;

export const pool = (): PoolTrack[] =>
  tracks().map((t) => ({ slug: t.slug, lessons: trackLessons(t.slug).map((r) => ({ id: r.id, level: r.lesson.level, questionIds: r.lesson.quiz.map((q) => q.id) })) }));

const quizOf = (lessonId: string, questionId: string) => getLesson(lessonId)?.lesson.quiz.find((q) => q.id === questionId);

/** A test by its link token or its short code (XXXX-XXXX). */
export async function findByKey(key: string): Promise<InterviewTest | null> {
  const db = await getDb();
  const code = key.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const where = /^[A-Z0-9]{8}$/.test(code) && key.length <= 9 ? eq(interviewTests.code, `${code.slice(0, 4)}-${code.slice(4)}`) : eq(interviewTests.tokenHash, hashSecret(key));
  const [row] = await db.select().from(interviewTests).where(where);
  return row ? settle(row) : null;
}

/** Remembers the first time the candidate opened their link, so the firm can tell "seen" from "never opened". Only the first open is kept. */
export async function markOpened(row: InterviewTest): Promise<void> {
  if (row.firstOpenedAt) return;
  try {
    const db = await getDb();
    await db.update(interviewTests).set({ firstOpenedAt: new Date() }).where(and(eq(interviewTests.id, row.id), sql`${interviewTests.firstOpenedAt} is null`));
  } catch (err) {
    console.error("[interview opened]", err instanceof Error ? err.message : err);
  }
}

/** Closes a started test whose time is up (marking what was answered), so every reader sees the final state. */
export async function settle(row: InterviewTest): Promise<InterviewTest> {
  if (row.status !== "started") return row;
  if (row.phase === "mcq" && row.deadlineAt && Date.now() > row.deadlineAt.getTime() + GRACE_MS) return finish(row, [{ t: new Date().toISOString(), type: "time-up" }]);
  // Left the short break without starting the practical: it is forfeited (scored as nothing) and the test closes.
  if (row.phase === "between" && row.mcqCompletedAt && Date.now() > row.mcqCompletedAt.getTime() + BREAK_MS + GRACE_MS) return finishPractical(row, undefined, [{ t: new Date().toISOString(), type: "practical-forfeited" }]);
  if (row.phase === "practical" && row.practicalDeadlineAt && Date.now() > row.practicalDeadlineAt.getTime() + GRACE_MS) return finishPractical(row, undefined, [{ t: new Date().toISOString(), type: "time-up" }]);
  return row;
}

export type CandidateView = "invalid" | "expired" | "revoked" | "other-device" | "intro" | "test" | "done";

/** What the candidate should see for this test on this device. */
export async function candidateView(row: InterviewTest | null): Promise<CandidateView> {
  if (!row) return "invalid";
  if (row.status === "revoked") return "revoked";
  if (row.status === "completed") return (await ownsSession(row)) ? "done" : "invalid";
  if (row.status === "started") return (await ownsSession(row)) ? "test" : "other-device";
  return row.expiresAt.getTime() < Date.now() ? "expired" : "intro";
}

export async function ownsSession(row: InterviewTest): Promise<boolean> {
  const c = (await cookies()).get(COOKIE)?.value ?? "";
  const [id, secret] = c.split(".");
  return id === row.id && !!secret && !!row.sessionHash && hashSecret(secret) === row.sessionHash;
}

export async function start(row: InterviewTest, name: string): Promise<void> {
  const secret = randomBytes(24).toString("base64url");
  const h = await headers();
  const now = new Date();
  const questions = pickInterviewQuestions(pool(), row.tracks, row.questionCount, row.difficulty, row.id);
  const db = await getDb();
  const [updated] = await db
    .update(interviewTests)
    .set({
      status: "started",
      sessionHash: hashSecret(secret),
      startedAt: now,
      deadlineAt: new Date(now.getTime() + row.minutes * 60_000),
      questions,
      declaration: { name, at: now.toISOString(), ip: h.get("x-forwarded-for")?.split(",")[0]?.trim() || null, userAgent: h.get("user-agent"), statements: DECLARATION },
      events: [{ t: now.toISOString(), type: "started" }],
    })
    .where(and(eq(interviewTests.id, row.id), eq(interviewTests.status, "ready")))
    .returning({ id: interviewTests.id });
  if (!updated) throw new Error("already started");
  (await cookies()).set(COOKIE, `${row.id}.${secret}`, { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/interview", maxAge: (row.minutes + 60) * 60 });
}

/** The question the candidate is on (first unanswered), without the answer key. */
export function nextQuestion(row: InterviewTest): { index: number; key: string; prompt: string; options: string[]; track: string } | null {
  const index = row.questions.findIndex((q) => !row.answers[`${q.lessonId}#${q.questionId}`]);
  if (index < 0) return null;
  const q = row.questions[index];
  const quiz = quizOf(q.lessonId, q.questionId);
  if (!quiz) return null;
  const key = `${q.lessonId}#${q.questionId}`;
  // This candidate's own order of the options (when the test shuffles them); the saved answer is turned back into the original index.
  const options = row.optionsShuffled ? optionOrder(row.id, key, quiz.options).map((i) => quiz.options[i]) : quiz.options;
  return { index, key, prompt: quiz.prompt, options, track: q.track };
}

const clean = (events: IntegrityEvent[]) =>
  events
    .filter((e) => typeof e?.type === "string" && /^[a-z-]{2,30}$/.test(e.type))
    .slice(0, 50)
    .map((e) => ({ t: new Date().toISOString(), type: e.type, ...(typeof e.ms === "number" && e.ms >= 0 && e.ms < 86_400_000 ? { ms: Math.round(e.ms) } : {}) }));

/** Saves one answer (and any events since the last save). Only the device that started, and only in time. */
export async function answer(row: InterviewTest, key: string, choice: number, events: IntegrityEvent[]): Promise<"ok" | "time-up" | "denied"> {
  if (row.status !== "started" || row.phase !== "mcq" || !(await ownsSession(row))) return "denied";
  if (row.deadlineAt && Date.now() > row.deadlineAt.getTime() + GRACE_MS) {
    await finish(row, [...clean(events), { t: new Date().toISOString(), type: "time-up" }]);
    return "time-up";
  }
  const asked = row.questions.find((q) => `${q.lessonId}#${q.questionId}` === key);
  if (!asked || row.answers[key]) return "denied";
  // The candidate chose by what was shown on screen; store the original option number so marking and reports are unchanged.
  let stored = choice;
  if (row.optionsShuffled && choice >= 0) {
    const quiz = quizOf(asked.lessonId, asked.questionId);
    if (!quiz || choice >= quiz.options.length) return "denied";
    stored = optionOrder(row.id, key, quiz.options)[choice];
  }
  const db = await getDb();
  // Append in the database (not read-modify-write), so quick successive saves can't overwrite each other.
  await db
    .update(interviewTests)
    .set({
      answers: sql`${interviewTests.answers} || ${JSON.stringify({ [key]: { choice: stored, at: new Date().toISOString() } })}::jsonb`,
      events: sql`${interviewTests.events} || ${JSON.stringify(clean(events))}::jsonb`,
    })
    .where(and(eq(interviewTests.id, row.id), eq(interviewTests.status, "started"), sql`not (${interviewTests.answers} ? ${key})`));
  return "ok";
}

export async function logEvents(row: InterviewTest, events: IntegrityEvent[]): Promise<void> {
  if (row.status !== "started" || !(await ownsSession(row)) || row.events.length >= MAX_EVENTS) return;
  const db = await getDb();
  await db
    .update(interviewTests)
    .set({ events: sql`${interviewTests.events} || ${JSON.stringify(clean(events))}::jsonb` })
    .where(and(eq(interviewTests.id, row.id), eq(interviewTests.status, "started")));
}

/**
 * Marks the multiple-choice test. With no practical part the test closes here; with one, the candidate moves to a short
 * break and the practical starts from their own click.
 */
export async function finish(row: InterviewTest, events: IntegrityEvent[]): Promise<InterviewTest> {
  const marked = markInterview(row.questions, row.answers, (q) => quizOf(q.lessonId, q.questionId)?.answer);
  const db = await getDb();
  const now = new Date();
  const log = [...row.events, ...events, { t: now.toISOString(), type: row.practicalKind ? "mcq-finished" : "finished" }].slice(-MAX_EVENTS);
  if (row.practicalKind) {
    const [next] = await db
      .update(interviewTests)
      .set({ phase: "between", score: marked.score, mcqCompletedAt: now, events: log })
      .where(and(eq(interviewTests.id, row.id), eq(interviewTests.status, "started"), eq(interviewTests.phase, "mcq")))
      .returning();
    return next ?? row;
  }
  const [done] = await db
    .update(interviewTests)
    .set({ status: "completed", phase: "done", completedAt: now, score: marked.score, events: log })
    .where(and(eq(interviewTests.id, row.id), eq(interviewTests.status, "started"), eq(interviewTests.phase, "mcq")))
    .returning();
  // Only the call that actually closed the test sends the receipt, so it goes once (no score — that's the firm's).
  if (done) await announce(done);
  return done ?? row;
}

async function announce(done: InterviewTest) {
  if (done.candidateEmail) await sendReceipt(done);
  await sendHrReport(done);
}

/** Starts the practical (the candidate's own click, within the break). Picks the task for this test and starts its clock. */
export async function startPractical(row: InterviewTest): Promise<InterviewTest | "denied" | "forfeited"> {
  if (row.status !== "started" || row.phase !== "between" || !row.practicalKind || !(await ownsSession(row))) return "denied";
  if (!row.mcqCompletedAt || Date.now() > row.mcqCompletedAt.getTime() + BREAK_MS + GRACE_MS) {
    await finishPractical(row, undefined, [{ t: new Date().toISOString(), type: "practical-forfeited" }]);
    return "forfeited";
  }
  const task = pickTask(PRACTICAL_TASKS, row.practicalKind as PracticalKind, row.id);
  if (!task) return "denied";
  const now = new Date();
  const db = await getDb();
  const [next] = await db
    .update(interviewTests)
    .set({
      phase: "practical",
      practicalTaskId: task.id,
      practicalStartedAt: now,
      practicalDeadlineAt: new Date(now.getTime() + (row.practicalMinutes ?? 30) * 60_000),
      practicalAnswers: emptyAnswers(),
      events: [...row.events, { t: now.toISOString(), type: "practical-started" }].slice(-MAX_EVENTS),
    })
    .where(and(eq(interviewTests.id, row.id), eq(interviewTests.status, "started"), eq(interviewTests.phase, "between")))
    .returning();
  return next ?? "denied";
}

/** Saves the candidate's work in progress, so a refresh or dropped connection doesn't lose it. */
export async function savePractical(row: InterviewTest, raw: unknown, events: IntegrityEvent[]): Promise<"ok" | "time-up" | "denied"> {
  if (row.status !== "started" || row.phase !== "practical" || !row.practicalTaskId || !(await ownsSession(row))) return "denied";
  const task = taskById(row.practicalTaskId);
  if (!task) return "denied";
  if (row.practicalDeadlineAt && Date.now() > row.practicalDeadlineAt.getTime() + GRACE_MS) {
    await finishPractical(row, raw, [...clean(events), { t: new Date().toISOString(), type: "time-up" }]);
    return "time-up";
  }
  const db = await getDb();
  await db
    .update(interviewTests)
    .set({ practicalAnswers: cleanAnswers(task, raw), events: sql`${interviewTests.events} || ${JSON.stringify(clean(events))}::jsonb` })
    .where(and(eq(interviewTests.id, row.id), eq(interviewTests.status, "started"), eq(interviewTests.phase, "practical")));
  return "ok";
}

/** Marks the practical (from what was sent, else what was last saved) and closes the whole test. */
export async function finishPractical(row: InterviewTest, raw: unknown, events: IntegrityEvent[]): Promise<InterviewTest> {
  const task = row.practicalTaskId ? taskById(row.practicalTaskId) : undefined;
  const answers = task ? (raw !== undefined ? cleanAnswers(task, raw) : (row.practicalAnswers ?? emptyAnswers())) : emptyAnswers();
  const percent = task ? markPractical(task, answers).percent : 0;
  const db = await getDb();
  const now = new Date();
  const [done] = await db
    .update(interviewTests)
    .set({
      status: "completed",
      phase: "done",
      completedAt: now,
      practicalScore: percent,
      practicalAnswers: answers,
      events: [...row.events, ...clean(events), { t: now.toISOString(), type: "finished" }].slice(-MAX_EVENTS),
    })
    .where(and(eq(interviewTests.id, row.id), eq(interviewTests.status, "started"), sql`${interviewTests.phase} in ('between', 'practical')`))
    .returning();
  if (done) await announce(done);
  return done ?? row;
}

/** The marked practical for a finished test, for the firm's report. Null when there was none or no task was set. */
export function practicalResultOf(row: InterviewTest): { taskTitle: string; result: PracticalResult } | null {
  if (!row.practicalKind || !row.practicalTaskId) return null;
  const task = taskById(row.practicalTaskId);
  if (!task) return null;
  return { taskTitle: task.title, result: markPractical(task, row.practicalAnswers ?? emptyAnswers()) };
}

/** Emails the HR report to the named recipient, or to whoever set the test up. Failures are logged, never thrown at the candidate. */
async function sendHrReport(t: InterviewTest) {
  try {
    const db = await getDb();
    const [org] = await db.select({ name: organizations.name, brandColor: organizations.brandColor }).from(organizations).where(eq(organizations.id, t.organizationId));
    let to = t.reportEmail;
    if (!to && t.createdById) {
      const [creator] = await db.select({ email: users.email }).from(users).where(eq(users.id, t.createdById));
      to = creator?.email ?? null;
    }
    if (!org || !to) return;
    const marked = markInterview(t.questions, t.answers, (q) => quizOf(q.lessonId, q.questionId)?.answer);
    const integrity = judgeIntegrity(t.events);
    const o = outcomeOf(t);
    const outcome = o?.progression ?? null;
    const tookMin = t.startedAt && t.completedAt ? Math.max(1, Math.round((t.completedAt.getTime() - t.startedAt.getTime()) / 60000)) : null;
    await sendBuiltEmail({
      to,
      email: interviewHrReportEmail({
        firm: firmBrandOf(org),
        candidateName: t.declaration?.name ?? t.candidateName,
        role: t.role,
        category: t.category && isCategory(t.category) ? CATEGORIES[t.category].label : null,
        started: t.startedAt ? dateTime(t.startedAt) : "",
        finished: t.completedAt ? dateTime(t.completedAt) : "",
        minutesTaken: tookMin,
        minutesAllowed: t.minutes,
        score: marked.score,
        right: marked.right,
        total: marked.total,
        passMark: t.passMark,
        outcome: outcome ? PROGRESSION_LABEL[outcome] : null,
        practical: o?.practicalLabel ? { label: o.practicalLabel, score: t.practicalScore ?? 0, passMark: o.practicalPassMark ?? 0 } : null,
        combined: o?.combined ?? null,
        topics: Object.entries(marked.bySubject).map(([slug, s]) => ({ label: getTrack(slug)?.title ?? slug, ...s })),
        integrity: integrity.flag === "clear" ? "No concerns" : integrity.flag === "review" ? "Worth asking about" : "Concern: consider a supervised re-test",
        integrityReasons: integrity.reasons,
        nextAction: outcome ? nextAction(outcome, integrity.flag) : "Review the result and decide the next step.",
        link: `${appUrl()}/team/interviews/${t.id}`,
      }),
      fromName: org.name,
      log: { kind: "interview", organizationId: t.organizationId, relatedId: t.id },
    });
  } catch (err) {
    console.error("[interview hr report]", err instanceof Error ? err.message : err);
  }
}

async function sendReceipt(t: InterviewTest) {
  try {
    const db = await getDb();
    const [org] = await db.select({ name: organizations.name, brandColor: organizations.brandColor }).from(organizations).where(eq(organizations.id, t.organizationId));
    if (!org || !t.candidateEmail) return;
    await sendBuiltEmail({
      to: t.candidateEmail,
      email: interviewReceiptEmail({ firm: firmBrandOf(org), candidateName: t.declaration?.name ?? t.candidateName }),
      fromName: org.name,
      log: { kind: "interview", organizationId: t.organizationId, relatedId: t.id },
    });
  } catch (err) {
    console.error("[interview receipt]", err instanceof Error ? err.message : err);
  }
}

/** Tests a firm has created this calendar month (for the plan allowance). */
export async function interviewsThisMonth(organizationId: string): Promise<number> {
  const db = await getDb();
  const now = new Date();
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const [r] = await db.select({ n: sql<number>`count(*)::int` }).from(interviewTests).where(and(eq(interviewTests.organizationId, organizationId), gte(interviewTests.createdAt, monthStart)));
  return r?.n ?? 0;
}

export { quizOf };
