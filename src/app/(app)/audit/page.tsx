import Link from "next/link";
import { ArrowRight, BookOpenCheck, CalendarClock, ClipboardList, FileSearch, FileText, Info, MessageSquareQuote } from "lucide-react";
import { requirePermission } from "@/lib/auth/dal";
import { getTrack, trackLessons } from "@/content";
import { LEVELS } from "@/content/types";
import { myProgress } from "@/lib/learning/progress";
import { effectiveReview, reviewRows } from "@/lib/learning/review";
import { AUDIT_DATES_CHECKED, AUDIT_KEY_DATES } from "@/lib/audit/keyDates";
import { ProgressBar } from "@/components/learn/bits";

export const metadata = { title: "Audit" };

const PLANNED = [
  { icon: ClipboardList, title: "Audit programmes and checklists", text: "Planning, risk assessment, completion and file-review checklists you can adapt to your own methodology." },
  { icon: FileText, title: "Letter and report templates", text: "Engagement letters, representation letters and report wording, tied to the lessons." },
];

/** The Audit section: the ISA (UK) course, the dates that matter, and a place for audit help to grow into. */
export default async function AuditPage() {
  const ctx = await requirePermission("learning.view");
  const track = getTrack("audit");
  const refs = track ? trackLessons("audit") : [];
  const [progress, reviews] = await Promise.all([myProgress(ctx.user.id), reviewRows()]);
  const done = refs.filter((r) => progress.get(r.id)?.status === "completed").length;
  const reviewed = refs.filter((r) => effectiveReview(r.lesson, reviews.get(r.id)) === "reviewed").length;
  const next = refs.find((r) => progress.get(r.id)?.status !== "completed") ?? refs[0];
  const minutes = refs.reduce((n, r) => n + r.lesson.minutes, 0);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Audit</h1>
          <p className="muted" style={{ maxWidth: 760 }}>
            Learning, key dates and (as it grows) practical help for audit work under ISAs (UK), for audits of private companies.
          </p>
        </div>
      </div>

      {reviewed < refs.length && (
        <div className="alert alert-info" style={{ marginBottom: 18, display: "flex", gap: 10, alignItems: "flex-start" }}>
          <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            <strong>Awaiting review.</strong> The audit course is an AI draft built from the FRC&apos;s and gov.uk&apos;s published material. {reviewed} of {refs.length} lessons have been signed off by a qualified auditor so far. Use it for
            learning and as a starting point, not as your firm&apos;s audit methodology, and check the current standards on the FRC site for anything you rely on.
          </span>
        </div>
      )}

      <section className="card card-pad stack" style={{ marginBottom: 18, gap: 12 }}>
        <div className="row between" style={{ flexWrap: "wrap", gap: 8 }}>
          <h2 style={{ margin: 0, display: "flex", gap: 8, alignItems: "center" }}>
            <BookOpenCheck size={18} /> Audit and ISA (UK) course
          </h2>
          {next && (
            <Link href={`/learn/${next.id}`} className="btn btn-primary">
              {done === 0 ? "Start the course" : done === refs.length ? "Review the course" : "Continue"} <ArrowRight size={15} />
            </Link>
          )}
        </div>
        {track ? (
          <>
            <p className="muted" style={{ margin: 0 }}>
              {track.summary} {refs.length} lessons, about {Math.round(minutes / 60)} hours.
            </p>
            <ProgressBar pct={refs.length ? (done / refs.length) * 100 : 0} label="Audit course progress" />
            <p className="small muted" style={{ margin: 0 }}>
              {done} of {refs.length} lessons completed
            </p>
            {track.modules.map((m) => (
              <div key={m.slug}>
                <div className="small faint" style={{ fontWeight: 600, margin: "6px 0 4px" }}>
                  {m.title === LEVELS[m.level].label ? m.title : `${LEVELS[m.level].label}: ${m.title}`}
                </div>
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {m.lessons.map((l) => {
                    const id = `audit/${l.slug}`;
                    const st = progress.get(id)?.status;
                    return (
                      <li key={l.slug} className="row between" style={{ padding: "6px 0", borderTop: "1px solid var(--border)", gap: 8 }}>
                        <Link href={`/learn/${id}`}>{l.title}</Link>
                        <span className="row small" style={{ gap: 8, flexShrink: 0 }}>
                          <span className="faint">{l.minutes} min</span>
                          <span className={`pill ${st === "completed" ? "pill-accepted" : st ? "pill-sent" : ""}`}>{st === "completed" ? "Done" : st ? "Started" : "To do"}</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </>
        ) : (
          <p className="muted" style={{ margin: 0 }}>
            The audit course is being prepared and will appear here.
          </p>
        )}
      </section>

      <section className="card card-pad stack" style={{ marginBottom: 18, gap: 10 }}>
        <h2 style={{ margin: 0, display: "flex", gap: 8, alignItems: "center" }}>
          <CalendarClock size={18} /> Key dates
        </h2>
        <p className="small muted" style={{ margin: 0 }}>
          Taken from the FRC and gov.uk pages, last checked {AUDIT_DATES_CHECKED}. The standards change, so confirm against the source before relying on a date.
        </p>
        <div style={{ overflowX: "auto" }}>
          <table className="table">
            <thead>
              <tr>
                <th>When</th>
                <th>What</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              {AUDIT_KEY_DATES.map((d) => (
                <tr key={d.title}>
                  <td className="small" style={{ whiteSpace: "nowrap" }}>
                    <strong>{d.when}</strong>
                    <div>
                      <span className={`pill ${d.status === "coming" ? "pill-viewed" : "pill-accepted"}`}>{d.status === "coming" ? "Coming" : "In force"}</span>
                    </div>
                  </td>
                  <td className="small">
                    <strong>{d.title}</strong>
                    <div className="muted">{d.detail}</div>
                  </td>
                  <td className="small">
                    <a href={d.source.url} target="_blank" rel="noopener noreferrer">
                      {d.source.label}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="stack" style={{ gap: 10 }}>
        <h2 style={{ margin: 0, display: "flex", gap: 8, alignItems: "center" }}>
          <FileSearch size={18} /> Audit help
        </h2>
        <div className="card card-pad row between" style={{ gap: 12, flexWrap: "wrap" }}>
          <div className="stack" style={{ gap: 4, maxWidth: 640 }}>
            <strong style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <MessageSquareQuote size={18} /> Ask Capto for audit questions
            </strong>
            <span className="small muted">
              Cited answers on ISAs (UK), the Ethical Standard and the Companies Act audit provisions, from the audit lessons, the key dates above and the FRC&apos;s own pages. Every quote is checked against its source. It explains what the standards say and never gives an audit judgement for a client.
            </span>
          </div>
          <Link href="/ask?mode=audit" className="btn btn-primary">
            Ask an audit question <ArrowRight size={15} />
          </Link>
        </div>
        <h3 style={{ margin: "6px 0 0", display: "flex", gap: 8, alignItems: "center" }}>
          More audit help <span className="pill">Planned</span>
        </h3>
        <p className="small muted" style={{ margin: 0 }}>
          Nothing below is available yet.
        </p>
        <div className="grid-3">
          {PLANNED.map((p) => (
            <div key={p.title} className="card card-pad stack" style={{ gap: 6, opacity: 0.85 }}>
              <p.icon size={18} />
              <strong>{p.title}</strong>
              <span className="small muted">{p.text}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
