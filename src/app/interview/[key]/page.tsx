import { eq } from "drizzle-orm";
import { CheckCircle2, Clock, ListChecks, LockKeyhole, ShieldAlert } from "lucide-react";
import { getDb } from "@/lib/db/client";
import { organizations } from "@/lib/db/schema";
import { getTrack } from "@/content";
import { CANDIDATE_MESSAGE, DECLARATION, DIFFICULTIES, judgeIntegrity } from "@/lib/interviews/rules";
import { outcomeOf } from "@/lib/interviews/outcome";
import { emptyAnswers, pickTask, PRACTICAL_KINDS, type PracticalKind } from "@/lib/interviews/practical";
import { PRACTICAL_TASKS, taskById } from "@/lib/interviews/practicalTasks";
import { BREAK_MS, candidateView, findByKey, markOpened, nextQuestion } from "@/lib/interviews/store";
import { blockedFor, clientIp, LIMITS, recordFailure, waitText } from "@/lib/security/rateLimit";
import { PracticalIntro } from "./PracticalIntro";
import { PracticalRunner } from "./PracticalRunner";
import { renderInline, renderMarkdown } from "@/lib/markdown";
import { Declaration } from "./Declaration";
import { InterviewRunner } from "./InterviewRunner";
import styles from "../interview.module.css";

export const metadata = { title: "Assessment", robots: { index: false } };
export const dynamic = "force-dynamic";

const MESSAGES = {
  invalid: { title: "This link or code isn't valid", text: "Check you've typed the code exactly as it was sent to you, or ask the firm for a new link." },
  expired: { title: "This assessment has expired", text: "The time to take it has passed. Ask the firm that sent it if you'd still like to sit it." },
  revoked: { title: "This assessment has been withdrawn", text: "The firm that sent it has withdrawn it. Contact them if you think this is a mistake." },
  "other-device": { title: "This assessment is in progress on another device", text: "It can only be taken on the device where it was started. Contact the firm that sent it if you need help." },
} as const;

export default async function InterviewPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const plainKey = decodeURIComponent(key);
  // The typed-in code is short enough to guess, so wrong ones are counted per visitor; the long link token isn't guessable.
  const isCode = /^[A-Za-z0-9]{4}-?[A-Za-z0-9]{4}$/.test(plainKey);
  const codeKey = isCode ? `iv:ip:${await clientIp()}` : null;
  const wait = codeKey ? await blockedFor(codeKey, LIMITS.interviewCodeIp) : 0;
  const row = wait ? null : await findByKey(plainKey);
  if (codeKey && !wait && !row) await recordFailure(codeKey, LIMITS.interviewCodeIp.windowSec);
  const view = await candidateView(row);
  // A real, usable link was opened (not an expired or withdrawn one): note when, once.
  if (row && (view === "intro" || view === "test")) await markOpened(row);
  const db = await getDb();
  const org = row ? (await db.select({ name: organizations.name, logo: organizations.logoDataUrl, colour: organizations.brandColor }).from(organizations).where(eq(organizations.id, row.organizationId)))[0] : null;

  const frame = (body: React.ReactNode, wide = false) => (
    <div className={styles.page}>
      <header className={styles.top}>
        {org?.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={org.logo} alt={org.name} className={styles.logo} />
        ) : (
          <strong className={styles.firm}>{org?.name ?? "Capto Learn"}</strong>
        )}
        <span className={styles.powered}>Assessment by Capto Learn</span>
      </header>
      <main className={`${styles.main} ${wide ? styles.wide : ""}`}>{body}</main>
    </div>
  );

  if (!row || view === "invalid" || view === "expired" || view === "revoked" || view === "other-device") {
    const m = wait ? { title: "Too many attempts", text: `Several codes in a row weren't recognised. ${waitText(wait)}` } : MESSAGES[view === "intro" || view === "test" || view === "done" ? "invalid" : view];
    return frame(
      <div className={`card ${styles.panel} ${styles.center}`}>
        <ShieldAlert size={30} className={styles.iconMuted} />
        <h1>{m.title}</h1>
        <p className="muted">{m.text}</p>
      </div>
    );
  }

  if (view === "done") {
    // With a pass mark set, the candidate sees where they stand (never the score or the answers); otherwise the plain thank-you.
    const base = outcomeOf(row)?.progression ?? null;
    // An integrity concern means a person looks at the result before anything is promised, even on a pass.
    const outcome = base === "pass" && judgeIntegrity(row.events).flag === "concern" ? "borderline" : base;
    const msg = outcome ? CANDIDATE_MESSAGE[outcome] : null;
    return frame(
      <div className={`card ${styles.panel} ${styles.center}`}>
        <CheckCircle2 size={34} className={styles.iconOk} />
        <h1>{msg ? msg.title : `Thank you, ${row.declaration?.name.split(" ")[0] ?? row.candidateName.split(" ")[0]}`}</h1>
        <p className="muted">
          {msg ? msg.text : `Your answers have been submitted to ${org?.name ?? "the firm"}. They'll be in touch about the next steps.`} You can close this window now.
        </p>
        <p className="small faint" style={{ margin: 0 }}>
          {row.declaration?.name ?? row.candidateName} · completed {row.completedAt ? row.completedAt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" }) : ""} · reference {row.id.slice(0, 8).toUpperCase()}
        </p>
      </div>
    );
  }

  const subjects = row.tracks.map((t) => getTrack(t)?.title ?? t);

  if (view === "intro")
    return frame(
      <div className={`card ${styles.panel}`}>
        <div className={styles.kicker}>Knowledge assessment{row.role ? ` · ${row.role}` : ""}</div>
        <h1>Hello {row.candidateName.split(" ")[0]}</h1>
        <p className="muted">
          {org?.name ?? "The firm"}{" "}has asked you to complete a short technical assessment. Please read the rules, confirm the declaration and start when you&apos;re ready — once started, the timer
          can&apos;t be paused.
        </p>
        <div className={styles.facts}>
          <span>
            <ListChecks size={16} /> {row.questionCount} multiple-choice questions
          </span>
          <span>
            <Clock size={16} /> {row.minutes} minutes
          </span>
          <span>
            <LockKeyhole size={16} /> One attempt, on this device
          </span>
        </div>
        {row.practicalKind && (
          <p className="small muted" style={{ margin: 0 }}>
            Then a second, practical part ({PRACTICAL_KINDS[row.practicalKind as PracticalKind]?.label.toLowerCase()}, {row.practicalMinutes} minutes) follows straight after a short break.
          </p>
        )}
        <p className="small muted" style={{ margin: 0 }}>
          Subjects: {subjects.join(", ")} · Level: {DIFFICULTIES[row.difficulty].label}
        </p>
        <Declaration code={key} statements={DECLARATION} candidateName={row.candidateName} />
      </div>
    );

  // view === "test": the multiple-choice test, the break before the practical, or the practical itself.
  const watermark = `${row.declaration?.name ?? row.candidateName} · ${org?.name ?? ""}`;
  if (row.phase === "between" && row.practicalKind && row.mcqCompletedAt) {
    const preview = pickTask(PRACTICAL_TASKS, row.practicalKind as PracticalKind, row.id);
    return frame(
      <PracticalIntro
        testKey={key}
        label={PRACTICAL_KINDS[row.practicalKind as PracticalKind]?.label ?? "Practical"}
        minutes={row.practicalMinutes ?? 30}
        breakEndsAt={new Date(row.mcqCompletedAt.getTime() + BREAK_MS).toISOString()}
        journals={(preview?.journals.length ?? 0) > 0}
        figures={(preview?.figures.length ?? 0) > 0}
      />
    );
  }
  if (row.phase === "practical" && row.practicalTaskId && row.practicalDeadlineAt) {
    const task = taskById(row.practicalTaskId);
    if (task) {
      const saved = row.practicalAnswers ?? emptyAnswers();
      return frame(
        <PracticalRunner
          testKey={key}
          deadline={row.practicalDeadlineAt.toISOString()}
          watermark={watermark}
          task={{
            title: task.title,
            narrativeHtml: renderMarkdown(task.narrative),
            accounts: task.accounts,
            journals: task.journals.map((j) => ({ id: j.id, title: j.title, instructionHtml: renderMarkdown(j.instruction), marks: j.marks })),
            figures: task.figures.map((f) => ({ id: f.id, label: f.label, marks: f.marks })),
          }}
          initial={{ journals: Object.fromEntries(Object.entries(saved.journals).map(([id, v]) => [id, v.lines])), figures: saved.figures }}
        />,
        true
      );
    }
  }
  const q = nextQuestion(row);
  return frame(
    <InterviewRunner
      testKey={key}
      total={row.questions.length}
      answered={Object.keys(row.answers).length}
      deadline={row.deadlineAt!.toISOString()}
      watermark={`${row.declaration?.name ?? row.candidateName} · ${org?.name ?? ""}`}
      question={q ? { key: q.key, subject: getTrack(q.track)?.title ?? q.track, promptHtml: renderMarkdown(q.prompt), optionsHtml: q.options.map((o) => renderInline(o)) } : null}
    />,
    true
  );
}
