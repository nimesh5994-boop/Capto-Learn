import Link from "next/link";
import { desc, eq, gte } from "drizzle-orm";
import { requirePlatform } from "@/lib/auth/dal";
import { getDb } from "@/lib/db/client";
import { organizations, researchQueries } from "@/lib/db/schema";
import { MARK_HELP, MARK_LABEL, pence, runQuality, summariseRuns, type RunMark, type RunRow } from "@/lib/research/runLog";
import { dateTime } from "@/lib/format";

export const metadata = { title: "Ask Capto run log" };

const LIMIT = 300;
const WINDOWS = [
  { key: "7", label: "7 days", days: 7 },
  { key: "30", label: "30 days", days: 30 },
  { key: "all", label: "All time", days: null },
] as const;
const MARK_PILL: Record<RunMark, string> = { reused: "pill", strong: "pill pill-accepted", good: "pill pill-accepted", check: "pill pill-viewed", weak: "pill pill-declined", none: "pill" };

const p2 = (n: number) => `${n.toFixed(2)}p`;

/** Platform-only record of every Ask Capto run: which level answered, what it cost and how well it checked out. */
export default async function AskRunLogPage({ searchParams }: { searchParams: Promise<{ w?: string; mark?: string }> }) {
  await requirePlatform("platform.content.review");
  const sp = await searchParams;
  const win = WINDOWS.find((w) => w.key === sp.w) ?? WINDOWS[1];
  const markFilter = (Object.keys(MARK_LABEL) as RunMark[]).find((m) => m === sp.mark) ?? null;
  // eslint-disable-next-line react-hooks/purity -- a server component: the window is computed once per request
  const since = win.days ? new Date(Date.now() - win.days * 86_400_000) : null;

  const db = await getDb();
  const q = db
    .select({
      id: researchQueries.id,
      question: researchQueries.question,
      status: researchQueries.status,
      route: researchQueries.route,
      answer: researchQueries.answer,
      error: researchQueries.error,
      costMicros: researchQueries.costMicros,
      inputTokens: researchQueries.inputTokens,
      outputTokens: researchQueries.outputTokens,
      durationMs: researchQueries.durationMs,
      helpful: researchQueries.helpful,
      createdAt: researchQueries.createdAt,
      firm: organizations.name,
    })
    .from(researchQueries)
    .leftJoin(organizations, eq(organizations.id, researchQueries.organizationId));
  const rows = await (since ? q.where(gte(researchQueries.createdAt, since)) : q).orderBy(desc(researchQueries.createdAt)).limit(LIMIT);

  const runs = rows.map((r) => {
    const quality = runQuality(r.status, r.route, r.answer);
    const level = (r.answer?.tier?.level ?? null) as 1 | 2 | 3 | null;
    return { ...r, quality, level, label: r.answer?.tier?.label ?? (r.status === "answered" ? "Standard" : "—") };
  });
  const summaryRows: RunRow[] = runs.map((r) => ({ status: r.status, route: r.route, costMicros: r.costMicros, durationMs: r.durationMs, level: r.level, mark: r.quality.mark }));
  const s = summariseRuns(summaryRows);
  const shown = markFilter ? runs.filter((r) => r.quality.mark === markFilter) : runs;
  const href = (w: string, mark?: string | null) => `/platform/ask-log?w=${w}${mark ? `&mark=${mark}` : ""}`;

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Ask Capto run log</h1>
          <p className="muted" style={{ maxWidth: 820 }}>
            Every question put to Ask Capto, across all firms: which level answered it, what it cost, and how well it checked out. Reused answers cost nothing; fresh answers are held to the per-question ceiling.
            The mark comes from the server&apos;s own checks (quotes found in the source, figures traced), not from the model.
          </p>
        </div>
      </div>

      <div className="row" style={{ gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
        {WINDOWS.map((w) => (
          <Link key={w.key} href={href(w.key, markFilter)} className={`btn ${w.key === win.key ? "btn-primary" : ""}`}>
            {w.label}
          </Link>
        ))}
        {markFilter && (
          <Link href={href(win.key)} className="btn">
            Clear filter: {MARK_LABEL[markFilter]}
          </Link>
        )}
      </div>

      <section className="grid-3" style={{ marginBottom: 14 }}>
        <div className="card card-pad stack" style={{ gap: 4 }}>
          <span className="small muted">Runs{rows.length === LIMIT ? ` (latest ${LIMIT})` : ""}</span>
          <strong style={{ fontSize: 24 }}>{s.runs}</strong>
          <span className="small muted">
            {s.answered} answered · {s.freePct}% cost nothing
          </span>
        </div>
        <div className="card card-pad stack" style={{ gap: 4 }}>
          <span className="small muted">Total cost</span>
          <strong style={{ fontSize: 24 }}>{p2(s.totalPence)}</strong>
          <span className="small muted">{p2(s.avgPence)} per run on average</span>
        </div>
        <div className="card card-pad stack" style={{ gap: 4 }}>
          <span className="small muted">Fresh answers</span>
          <strong style={{ fontSize: 24 }}>{s.freshRuns}</strong>
          <span className="small muted">{p2(s.freshAvgPence)} each on average</span>
        </div>
      </section>

      <section className="card card-pad stack" style={{ gap: 10, marginBottom: 14 }}>
        <h2 style={{ margin: 0 }}>By level and by mark</h2>
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          {s.byLevel.map((l) => (
            <span key={String(l.level)} className="pill">
              {l.level ? `Level ${l.level}` : "No level"}: {l.runs} · {p2(l.pence)}
            </span>
          ))}
        </div>
        <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
          {(Object.keys(MARK_LABEL) as RunMark[]).map((m) => (
            <Link key={m} href={href(win.key, m)} className={MARK_PILL[m]} title={MARK_HELP[m]}>
              {MARK_LABEL[m]}: {s.byMark[m]}
            </Link>
          ))}
        </div>
        <p className="small muted" style={{ margin: 0 }}>
          Level 1 = instant or learned answer (no AI). Level 2 = cited answer for an everyday question. Level 3 = thorough answer for a judgement-heavy question. Hover a mark to see what it means.
        </p>
      </section>

      <div style={{ overflowX: "auto" }}>
        <table className="table">
          <thead>
            <tr>
              <th>When</th>
              <th>Firm</th>
              <th>Question</th>
              <th>Level</th>
              <th>Mark</th>
              <th>Checked</th>
              <th>Cost</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id}>
                <td className="small" style={{ whiteSpace: "nowrap" }}>{dateTime(r.createdAt)}</td>
                <td className="small">{r.firm ?? "—"}</td>
                <td className="small" style={{ maxWidth: 360 }}>
                  <div>
                    {r.answer?.mode === "audit" && <span className="pill" style={{ marginRight: 6 }}>Audit</span>}
                    {r.question.length > 140 ? `${r.question.slice(0, 140)}…` : r.question}</div>
                  {r.error && <div className="faint">{r.error}</div>}
                </td>
                <td className="small">
                  {r.level ? `${r.level} · ${r.label}` : r.label}
                  <div className="faint">{r.route ?? r.status}{r.answer?.model && r.route !== "instant" && r.route !== "library" ? ` · ${r.answer.model}` : ""}</div>
                </td>
                <td>
                  <span className={MARK_PILL[r.quality.mark]} title={MARK_HELP[r.quality.mark]}>{MARK_LABEL[r.quality.mark]}</span>
                  {r.helpful === true && <div className="small faint">Rated helpful</div>}
                  {r.helpful === false && <div className="small faint">Rated not helpful</div>}
                </td>
                <td className="small">
                  {r.quality.points ? `${r.quality.verifiedPoints}/${r.quality.points} verified` : "—"}
                  {r.answer?.gapFill && (
                    <div className="faint">
                      Follow-up search: {r.answer.gapFill.before} uncovered → {r.answer.gapFill.after}
                    </div>
                  )}
                  {r.answer?.repair && (
                    <div className="faint">
                      Rewritten once: {r.answer.repair.before} flagged → {r.answer.repair.after}
                    </div>
                  )}
                  {r.quality.untraced > 0 &&<div className="faint">{r.quality.untraced} figure{r.quality.untraced === 1 ? "" : "s"} not traced</div>}
                </td>
                <td className="small" style={{ whiteSpace: "nowrap" }}>
                  {r.costMicros === 0 ? "Free" : p2(pence(r.costMicros))}
                  <div className="faint">{(r.inputTokens + r.outputTokens).toLocaleString("en-GB")} tokens</div>
                </td>
                <td className="small" style={{ whiteSpace: "nowrap" }}>{r.durationMs == null ? "—" : `${(r.durationMs / 1000).toFixed(1)}s`}</td>
              </tr>
            ))}
            {!shown.length && (
              <tr>
                <td colSpan={8} className="muted">No runs in this window.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
