import "server-only";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { organizations, type InterviewTest } from "@/lib/db/schema";
import { getTrack } from "@/content";
import { LEVELS } from "@/content/types";
import { CATEGORIES, DIFFICULTIES, isCategory, judgeIntegrity, markInterview, nextAction, PROGRESSION_LABEL } from "@/lib/interviews/rules";
import { outcomeOf } from "@/lib/interviews/outcome";
import { practicalResultOf, quizOf } from "@/lib/interviews/store";
import { EVENT_LABEL } from "@/lib/interviews/eventLabels";
import type { InterviewReportData } from "@/lib/interviews/reportBlocks";
import { dateTime } from "@/lib/format";
import type { ReportBrand } from "@/lib/research/reportDocx";

/** Gathers everything the report shows for a finished test. `settled` is the row after settle(); only completed tests have a report. */
export async function loadInterviewReport(settled: InterviewTest, opts: { includeAnswers: boolean; sharedBy?: string | null }): Promise<{ data: InterviewReportData; brand: ReportBrand } | null> {
  if (settled.status !== "completed") return null;
  const db = await getDb();
  const [org] = await db.select({ name: organizations.name, brandColor: organizations.brandColor, logo: organizations.logoDataUrl }).from(organizations).where(eq(organizations.id, settled.organizationId));
  if (!org) return null;

  const marked = markInterview(settled.questions, settled.answers, (q) => quizOf(q.lessonId, q.questionId)?.answer);
  const integrity = judgeIntegrity(settled.events);
  const outcome = outcomeOf(settled);
  const practical = practicalResultOf(settled);
  const tookMin = settled.startedAt && settled.completedAt ? Math.max(1, Math.round((settled.completedAt.getTime() - settled.startedAt.getTime()) / 60000)) : null;

  const data: InterviewReportData = {
    id: settled.id,
    firm: org.name,
    candidate: settled.declaration?.name ?? settled.candidateName,
    role: settled.role,
    category: settled.category && isCategory(settled.category) ? CATEGORIES[settled.category].label : null,
    level: DIFFICULTIES[settled.difficulty].label,
    setUpBy: settled.createdByName,
    started: dateTime(settled.startedAt),
    finished: dateTime(settled.completedAt),
    minutesTaken: tookMin,
    minutesAllowed: settled.minutes,
    score: marked.score,
    right: marked.right,
    total: marked.total,
    mcqPassMark: settled.passMark,
    combined: outcome?.combined ?? null,
    outcome: outcome ? PROGRESSION_LABEL[outcome.progression] : null,
    nextAction: outcome ? nextAction(outcome.progression, integrity.flag) : "Review the result and decide the next step.",
    practical: practical
      ? {
          title: practical.taskTitle,
          percent: practical.result.percent,
          marks: practical.result.marks,
          max: practical.result.max,
          passMark: outcome?.practicalPassMark ?? null,
          items: [...practical.result.journals, ...practical.result.figures].map((it) => ({ label: it.label, given: it.given ?? null, expected: it.expected ?? "", marks: it.marks, max: it.max, how: it.how })),
        }
      : null,
    integrity: { label: integrity.flag === "clear" ? "No integrity concerns" : integrity.flag === "review" ? "Worth asking about" : "Integrity concern: consider a supervised re-test", reasons: integrity.reasons },
    topics: Object.entries(marked.bySubject).map(([slug, s]) => ({ label: getTrack(slug)?.title ?? slug, right: s.right, total: s.total })),
    levels: (["foundation", "practitioner", "advanced"] as const).filter((l) => marked.byLevel[l].total).map((l) => ({ label: `${LEVELS[l].label} level`, right: marked.byLevel[l].right, total: marked.byLevel[l].total })),
    declaration: settled.declaration ? { name: settled.declaration.name, at: dateTime(settled.declaration.at), statements: settled.declaration.statements } : null,
    activity: settled.events.map((e) => ({ time: new Date(e.t).toLocaleTimeString("en-GB", { timeZone: "Europe/London" }), label: `${EVENT_LABEL[e.type] ?? e.type}${e.type === "returned" && e.ms ? ` after ${Math.round(e.ms / 1000)}s` : ""}` })),
    answers: opts.includeAnswers
      ? settled.questions.flatMap((q, i) => {
          const quiz = quizOf(q.lessonId, q.questionId);
          if (!quiz) return [];
          const given = settled.answers[`${q.lessonId}#${q.questionId}`]?.choice;
          return [{ n: i + 1, subject: getTrack(q.track)?.title ?? q.track, level: LEVELS[q.level].label, prompt: quiz.prompt, options: quiz.options, correct: quiz.answer, given: given === undefined ? null : given }];
        })
      : null,
    sharedBy: opts.sharedBy ?? null,
  };
  const brand: ReportBrand = { firm: org.name, color: org.brandColor ?? "#a01f62", logoDataUrl: org.logo, docRef: `IV-${settled.id.replace(/-/g, "").slice(0, 8).toUpperCase()}`, kicker: "CANDIDATE ASSESSMENT REPORT" };
  return { data, brand };
}
