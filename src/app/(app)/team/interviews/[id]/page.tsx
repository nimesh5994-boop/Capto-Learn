import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { and, desc, eq } from "drizzle-orm";
import { ArrowLeft, CheckCircle2, Clock, FileSignature, ShieldAlert, ShieldCheck, XCircle } from "lucide-react";
import { requireUser } from "@/lib/auth/dal";
import { getDb } from "@/lib/db/client";
import { emailLog, interviewTests, reportShares } from "@/lib/db/schema";
import { DELIVERY_LABELS, DELIVERY_PILL, deliveryStatus } from "@/lib/emailTracking";
import { shareState, shareStatusText } from "@/lib/interviews/shareRules";
import { daysAgo } from "@/lib/time";
import { ShareReport, type ShareRow } from "./ShareReport";
import { buildTrail, inviteSummary } from "@/lib/interviews/trail";
import { getLesson, getTrack } from "@/content";
import { LEVELS } from "@/content/types";
import { DIFFICULTIES, judgeIntegrity, markInterview, nextAction, PROGRESSION_LABEL } from "@/lib/interviews/rules";
import { outcomeOf } from "@/lib/interviews/outcome";
import { practicalResultOf, quizOf, settle } from "@/lib/interviews/store";
import { renderInline, renderMarkdown } from "@/lib/markdown";
import { dateTime } from "@/lib/format";
import { EVENT_LABEL } from "@/lib/interviews/eventLabels";
import { ProgressBar } from "@/components/learn/bits";
import styles from "../interviews.module.css";

export const metadata = { title: "Interview test report" };

export default async function InterviewReport({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ctx = await requireUser();
  if (!ctx.can("interviews.manage")) redirect("/?denied=1");
  const db = await getDb();
  const [found] = await db.select().from(interviewTests).where(and(eq(interviewTests.id, id), eq(interviewTests.organizationId, ctx.org.id)));
  if (!found) notFound();
  const r = await settle(found);
  const emails = await db
    .select()
    .from(emailLog)
    .where(and(eq(emailLog.kind, "interview"), eq(emailLog.relatedId, r.id), eq(emailLog.organizationId, ctx.org.id)));
  const trailTest = { candidateEmail: r.candidateEmail, firstOpenedAt: r.firstOpenedAt, startedAt: r.startedAt, completedAt: r.completedAt };
  const trail = buildTrail(trailTest, emails);
  const trailSummary = inviteSummary(trailTest, emails);
  // Reviewer shares of the finished report, with whether each link's email arrived (delivery tracking) and how often it was opened.
  const shareRows = r.status === "completed" ? await db.select().from(reportShares).where(and(eq(reportShares.testId, r.id), eq(reportShares.organizationId, ctx.org.id))).orderBy(desc(reportShares.createdAt)) : [];
  const shareMails = shareRows.length ? await db.select().from(emailLog).where(and(eq(emailLog.kind, "interview_share"), eq(emailLog.relatedId, r.id), eq(emailLog.organizationId, ctx.org.id))) : [];
  const nowShare = daysAgo(0);
  const shares: ShareRow[] = shareRows.map((s) => {
    const state = shareState(s, nowShare);
    const mail = shareMails.filter((m) => m.toEmail.toLowerCase() === s.email).sort((a, b) => b.sentAt.getTime() - a.sentAt.getTime())[0];
    const delivery = mail ? deliveryStatus(mail) : null;
    return {
      id: s.id,
      email: s.email,
      sharedAt: dateTime(s.createdAt),
      expires: dateTime(s.expiresAt),
      active: state === "open",
      status: shareStatusText({ state, viewCount: s.viewCount }),
      lastViewed: s.lastViewedAt ? dateTime(s.lastViewedAt) : null,
      delivery: delivery ? { label: DELIVERY_LABELS[delivery], pill: DELIVERY_PILL[delivery] } : null,
    };
  });
  const marked = markInterview(r.questions, r.answers, (q) => quizOf(q.lessonId, q.questionId)?.answer);
  const integrity = judgeIntegrity(r.events);
  const outcome = outcomeOf(r);
  const practical = practicalResultOf(r);
  const tookMin = r.startedAt && r.completedAt ? Math.max(1, Math.round((r.completedAt.getTime() - r.startedAt.getTime()) / 60000)) : null;
  const flag = { clear: { icon: ShieldCheck, label: "No integrity concerns", cls: styles.flagClear }, review: { icon: ShieldAlert, label: "Worth asking about", cls: styles.flagReview }, concern: { icon: ShieldAlert, label: "Integrity concern — consider a supervised re-test", cls: styles.flagConcern } }[integrity.flag];

  return (
    <>
      <Link href="/team/interviews" className={styles.back}>
        <ArrowLeft size={14} /> Interview tests
      </Link>
      <div className="page-head">
        <div>
          <h1>{r.candidateName}</h1>
          <p className="muted">
            {r.role ? `${r.role} · ` : ""}
            {DIFFICULTIES[r.difficulty].label} · {r.questionCount} questions · {r.minutes} minutes · set up by {r.createdByName ?? "a colleague"}
          </p>
        </div>
      </div>

      <section className="card card-pad" style={{ marginBottom: 16 }}>
        <div className="row between" style={{ marginBottom: 8, flexWrap: "wrap", gap: 8 }}>
          <h2 style={{ margin: 0 }}>Email and activity trail</h2>
          {trailSummary && <span className={`pill ${trailSummary.tone === "problem" ? "pill-declined" : trailSummary.tone === "ok" ? "pill-accepted" : "pill-sent"}`}>{trailSummary.text}</span>}
        </div>
        {trail.length === 0 ? (
          <p className="small muted" style={{ margin: 0 }}>
            {r.candidateEmail ? "Nothing recorded yet." : "No candidate email address was entered, so nothing was emailed. Send them the link or code yourself; the trail will still show when they open it."}
          </p>
        ) : (
          <ol className={styles.timeline}>
            {trail.map((t, i) => (
              <li key={i} className={t.tone === "problem" ? styles.timelineWarn : undefined}>
                <span>{dateTime(t.at)}</span>
                {t.label}
              </li>
            ))}
          </ol>
        )}
        <p className="small faint" style={{ margin: "8px 0 0" }}>
          &ldquo;Candidate opened the assessment link&rdquo; is recorded by this site and is the dependable sign they have seen it. &ldquo;Email opened&rdquo; relies on a tracking image that many mail apps block or
          load automatically, so treat it as a hint only. Delivery and bounce notices come from the email provider.
        </p>
      </section>

      {r.status === "completed" && <ShareReport testId={r.id} shares={shares} />}

      {r.status !== "completed" ? (
        <div className="card card-pad muted">
          {r.status === "started" ? `In progress — started ${dateTime(r.startedAt)}, due to finish by ${dateTime(r.deadlineAt)}.` : r.status === "revoked" ? "This test was withdrawn." : `Waiting for the candidate. Code ${r.code}.`}
        </div>
      ) : (
        <>
          <div className={styles.summary}>
            <div className={styles.scoreCard}>
              <span className={styles.scoreBig}>{marked.score}%</span>
              <span className="small muted">
                {marked.right} of {marked.total} right
              </span>
              <span className="small faint">
                <Clock size={12} /> {tookMin} min of {r.minutes} · {dateTime(r.completedAt)}
              </span>
            </div>
            {practical && (
              <div className={styles.scoreCard}>
                <span className={styles.scoreBig}>{practical.result.percent}%</span>
                <span className="small muted">
                  Practical: {practical.result.marks} of {practical.result.max} marks
                </span>
                {outcome && outcome.practicalPassMark !== null && <span className="small faint">Pass mark {outcome.practicalPassMark}%</span>}
              </div>
            )}
            {outcome && (
              <div className={styles.scoreCard}>
                <span className="small muted">
                  Multiple choice pass mark {outcome.mcqPassMark}%{outcome.combined !== null ? ` · combined ${outcome.combined}% (comparison only)` : ""}
                </span>
                <strong>{PROGRESSION_LABEL[outcome.progression]}</strong>
                <span className="small faint">{nextAction(outcome.progression, integrity.flag)}</span>
              </div>
            )}
            <div className={`${styles.flag} ${flag.cls}`}>
              <flag.icon size={22} />
              <div>
                <strong>{flag.label}</strong>
                {integrity.reasons.length ? (
                  <ul>
                    {integrity.reasons.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="small" style={{ margin: "2px 0 0" }}>
                    Stayed on the test, in full screen, with no copy or paste attempts.
                  </p>
                )}
              </div>
            </div>
          </div>

          {practical && (
            <section className="card card-pad stack" style={{ gap: 10, marginBottom: 16 }}>
              <h2 style={{ margin: 0 }}>Practical test: {practical.taskTitle}</h2>
              <p className="small muted" style={{ margin: 0 }}>
                Marked line by line. &ldquo;Follow-through&rdquo; means the figure was wrong only because of an earlier mistake of the candidate&apos;s, so it still earned the marks. The model answers
                are shown for authorised staff only; they are drafts and should be approved by a qualified accountant.
              </p>
              <table className="table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Candidate</th>
                    <th>Model answer</th>
                    <th className="right">Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {[...practical.result.journals, ...practical.result.figures].map((it) => (
                    <tr key={it.id}>
                      <td className="small">
                        {it.label}
                        {it.how === "follow-through" && <span className="pill pill-viewed" style={{ marginLeft: 6 }}>follow-through</span>}
                        {it.how === "blank" && <span className="pill" style={{ marginLeft: 6 }}>not answered</span>}
                      </td>
                      <td className="small">{it.given ?? <span className="faint">—</span>}</td>
                      <td className="small faint">{it.expected}</td>
                      <td className="right num">
                        {it.marks} / {it.max}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          <div className="grid-2" style={{ alignItems: "start", marginBottom: 16 }}>
            <section className="card card-pad stack" style={{ gap: 10 }}>
              <h2 style={{ margin: 0 }}>By subject</h2>
              {Object.entries(marked.bySubject).map(([slug, s]) => (
                <div key={slug}>
                  <div className="row between small">
                    <span>{getTrack(slug)?.title ?? slug}</span>
                    <span className="muted">
                      {s.right}/{s.total}
                    </span>
                  </div>
                  <ProgressBar pct={(s.right / s.total) * 100} label={`${slug} score`} />
                </div>
              ))}
            </section>
            <section className="card card-pad stack" style={{ gap: 10 }}>
              <h2 style={{ margin: 0 }}>By level</h2>
              {(["foundation", "practitioner", "advanced"] as const)
                .filter((l) => marked.byLevel[l].total)
                .map((l) => (
                  <div key={l}>
                    <div className="row between small">
                      <span>{LEVELS[l].label}</span>
                      <span className="muted">
                        {marked.byLevel[l].right}/{marked.byLevel[l].total}
                      </span>
                    </div>
                    <ProgressBar pct={(marked.byLevel[l].right / marked.byLevel[l].total) * 100} label={`${l} score`} />
                  </div>
                ))}
            </section>
          </div>
        </>
      )}

      {r.declaration && (
        <section className="card card-pad" style={{ marginBottom: 16 }}>
          <h2 className="row" style={{ gap: 8, margin: "0 0 8px" }}>
            <FileSignature size={18} /> Declaration
          </h2>
          <p className="small" style={{ margin: "0 0 8px" }}>
            Signed <em style={{ fontFamily: "var(--font-heading)", fontSize: 16 }}>{r.declaration.name}</em> on {dateTime(r.declaration.at)}
            {r.declaration.ip ? ` from ${r.declaration.ip}` : ""}.
          </p>
          <ul className="small muted" style={{ margin: 0, paddingLeft: 20 }}>
            {r.declaration.statements.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
      )}

      {r.events.length > 0 && (
        <section className="card card-pad" style={{ marginBottom: 16 }}>
          <h2 style={{ margin: "0 0 8px" }}>Activity log</h2>
          <ol className={styles.timeline}>
            {r.events.map((e, i) => (
              <li key={i} className={["left", "fullscreen-exit", "paste", "copy"].includes(e.type) ? styles.timelineWarn : undefined}>
                <span>{new Date(e.t).toLocaleTimeString("en-GB", { timeZone: "Europe/London" })}</span>
                {EVENT_LABEL[e.type] ?? e.type}
                {e.type === "returned" && e.ms ? ` after ${Math.round(e.ms / 1000)}s` : ""}
              </li>
            ))}
          </ol>
        </section>
      )}

      {r.status === "completed" && (
        <section className="card">
          <div className="card-pad" style={{ paddingBottom: 4 }}>
            <h2 style={{ margin: 0 }}>Answers</h2>
            <p className="small muted" style={{ margin: "4px 0 0" }}>
              Useful for the interview conversation — ask about the ones they missed.
            </p>
          </div>
          {r.questions.map((q, i) => {
            const quiz = quizOf(q.lessonId, q.questionId);
            const given = r.answers[`${q.lessonId}#${q.questionId}`]?.choice;
            const ok = quiz && given === quiz.answer;
            return (
              <details key={i} className={styles.answer}>
                <summary>
                  {ok ? <CheckCircle2 size={16} className={styles.ok} /> : <XCircle size={16} className={styles.bad} />}
                  <span>
                    Q{i + 1} · {getTrack(q.track)?.title} · {LEVELS[q.level].label}
                    {given === undefined ? " · not answered" : given === -1 ? " · skipped" : ""}
                  </span>
                </summary>
                {quiz && (
                  <div className={styles.answerBody}>
                    <div className="prose small" dangerouslySetInnerHTML={{ __html: renderMarkdown(quiz.prompt) }} />
                    <ul>
                      {quiz.options.map((o, k) => (
                        <li key={k} className={k === quiz.answer ? styles.optRight : k === given ? styles.optWrong : undefined}>
                          <span dangerouslySetInnerHTML={{ __html: renderInline(o) }} />
                          {k === quiz.answer ? " ✓" : k === given ? " (their answer)" : ""}
                        </li>
                      ))}
                    </ul>
                    <div className="small faint">From the lesson “{getLesson(q.lessonId)?.lesson.title}”</div>
                  </div>
                )}
              </details>
            );
          })}
        </section>
      )}
    </>
  );
}
