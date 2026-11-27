"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Expand, Plus, Timer } from "lucide-react";
import { savePracticalWork, submitPractical } from "@/app/actions/interviews";
import { useIntegrity } from "./useIntegrity";
import styles from "../interview.module.css";

type Line = { account: string; dr: string; cr: string };
type Work = { journals: Record<string, Line[]>; figures: Record<string, string> };

export interface PracticalView {
  title: string;
  narrativeHtml: string;
  accounts: string[];
  journals: { id: string; title: string; instructionHtml: string; marks: number }[];
  figures: { id: string; label: string; marks: number }[];
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const toNumber = (v: string) => (v.trim() === "" ? null : Number(v.replace(/,/g, "")));

/** Turns the typed work into the shape the server expects. */
const payload = (w: Work) => ({
  journals: Object.fromEntries(Object.entries(w.journals).map(([id, lines]) => [id, { lines: lines.map((l) => ({ account: l.account, dr: toNumber(l.dr), cr: toNumber(l.cr) })) }])),
  figures: Object.fromEntries(Object.entries(w.figures).map(([id, v]) => [id, toNumber(v)])),
});

/** The timed practical test: journals and figures, saved as the candidate works and handed in on submit or when time is up. */
export function PracticalRunner({
  testKey,
  task,
  deadline,
  watermark,
  initial,
}: {
  testKey: string;
  task: PracticalView;
  deadline: string;
  watermark: string;
  initial: { journals: Record<string, { account: string; dr: number | null; cr: number | null }[]>; figures: Record<string, number | null> };
}) {
  const router = useRouter();
  const [work, setWork] = useState<Work>(() => ({
    journals: Object.fromEntries(
      task.journals.map((j) => {
        const lines = (initial.journals[j.id] ?? []).map((l) => ({ account: l.account, dr: l.dr === null ? "" : String(l.dr), cr: l.cr === null ? "" : String(l.cr) }));
        while (lines.length < 3) lines.push({ account: "", dr: "", cr: "" });
        return [j.id, lines];
      })
    ),
    figures: Object.fromEntries(task.figures.map((f) => [f.id, initial.figures[f.id] === null || initial.figures[f.id] === undefined ? "" : String(initial.figures[f.id])])),
  }));
  const [left, setLeft] = useState(() => Math.max(0, Math.round((new Date(deadline).getTime() - Date.now()) / 1000)));
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const workRef = useRef(work);
  const finished = useRef(false);
  const dirty = useRef(false);

  useEffect(() => {
    workRef.current = work;
  }, [work]);

  const { fullscreen, warning, clearWarning, take } = useIntegrity((events) => void savePracticalWork(testKey, payload(workRef.current), events));

  const submit = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    start(async () => {
      const r = await submitPractical(testKey, payload(workRef.current), take());
      if (!r.ok) {
        finished.current = false;
        setError(r.error);
        return;
      }
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
      } catch {}
      router.refresh();
    });
  }, [testKey, router, take]);

  // Countdown from the server's deadline; time up hands in what has been done.
  useEffect(() => {
    const t = setInterval(() => {
      const s = Math.max(0, Math.round((new Date(deadline).getTime() - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) submit();
    }, 500);
    return () => clearInterval(t);
  }, [deadline, submit]);

  // Save every 10 seconds when something has changed.
  useEffect(() => {
    const t = setInterval(() => {
      if (!dirty.current || finished.current) return;
      dirty.current = false;
      void savePracticalWork(testKey, payload(workRef.current), take()).then((r) => setSaved(r.ok ? new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : null));
    }, 10_000);
    return () => clearInterval(t);
  }, [testKey, take]);

  const setLine = (jid: string, i: number, patch: Partial<Line>) => {
    dirty.current = true;
    setWork((w) => ({ ...w, journals: { ...w.journals, [jid]: w.journals[jid].map((l, k) => (k === i ? { ...l, ...patch } : l)) } }));
  };
  const addLine = (jid: string) => setWork((w) => (w.journals[jid].length >= 8 ? w : { ...w, journals: { ...w.journals, [jid]: [...w.journals[jid], { account: "", dr: "", cr: "" }] } }));
  const setFigure = (id: string, v: string) => {
    dirty.current = true;
    setWork((w) => ({ ...w, figures: { ...w.figures, [id]: v.replace(/[^0-9.,-]/g, "") } }));
  };
  const amount = (v: string) => v.replace(/[^0-9.,]/g, "");

  const low = left <= 120;
  return (
    <div className={styles.runner} data-watermark={watermark}>
      <div className={styles.runBar}>
        <span>Part 2: {task.title}</span>
        <span className={`${styles.timer} ${low ? styles.timerLow : ""}`} aria-live={low ? "polite" : "off"}>
          <Timer size={16} /> {clock(left)}
        </span>
      </div>

      {!fullscreen && (
        <div className={styles.fsGate}>
          <p>The assessment runs in full screen.</p>
          <button type="button" className="btn btn-primary" onClick={() => void document.documentElement.requestFullscreen?.().catch(() => {})}>
            <Expand size={15} /> Return to full screen
          </button>
        </div>
      )}
      {warning && (
        <div className="alert alert-warning" onClick={clearWarning}>
          {warning}
        </div>
      )}
      {left <= 300 && left > 0 && (
        <div className="alert alert-warning">
          {Math.ceil(left / 60)} minute{Math.ceil(left / 60) === 1 ? "" : "s"} left. Your work is handed in automatically when time is up.
        </div>
      )}
      {error && <div className="alert alert-error">{error}</div>}

      <div className={`card ${styles.qCard}`}>
        <div className={`prose ${styles.noSelect}`} dangerouslySetInnerHTML={{ __html: task.narrativeHtml }} />
      </div>

      {task.journals.length > 0 && <h2 style={{ margin: "18px 0 6px" }}>Journals</h2>}
      {task.journals.map((j, n) => {
        const lines = work.journals[j.id];
        const totalDr = lines.reduce((s, l) => s + (toNumber(l.dr) ?? 0), 0);
        const totalCr = lines.reduce((s, l) => s + (toNumber(l.cr) ?? 0), 0);
        return (
          <div key={j.id} className={`card ${styles.qCard}`} style={{ marginTop: 10 }}>
            <div className={styles.kicker}>
              Journal {n + 1}: {j.title} · {j.marks} marks
            </div>
            <div className={`prose ${styles.noSelect}`} dangerouslySetInnerHTML={{ __html: j.instructionHtml }} />
            <table className="table" style={{ marginTop: 8 }}>
              <thead>
                <tr>
                  <th>Account</th>
                  <th className="right">Debit £</th>
                  <th className="right">Credit £</th>
                </tr>
              </thead>
              <tbody>
                {lines.map((l, i) => (
                  <tr key={i}>
                    <td>
                      <select value={l.account} onChange={(e) => setLine(j.id, i, { account: e.target.value })} aria-label={`Journal ${n + 1} line ${i + 1} account`}>
                        <option value="">Choose an account</option>
                        {task.accounts.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <input inputMode="decimal" value={l.dr} onChange={(e) => setLine(j.id, i, { dr: amount(e.target.value), cr: e.target.value ? "" : l.cr })} aria-label={`Journal ${n + 1} line ${i + 1} debit`} style={{ textAlign: "right" }} />
                    </td>
                    <td>
                      <input inputMode="decimal" value={l.cr} onChange={(e) => setLine(j.id, i, { cr: amount(e.target.value), dr: e.target.value ? "" : l.dr })} aria-label={`Journal ${n + 1} line ${i + 1} credit`} style={{ textAlign: "right" }} />
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td className="small faint">Totals {totalDr !== totalCr ? "(debits and credits differ)" : ""}</td>
                  <td className="right num">{totalDr ? totalDr.toLocaleString("en-GB") : ""}</td>
                  <td className="right num">{totalCr ? totalCr.toLocaleString("en-GB") : ""}</td>
                </tr>
              </tfoot>
            </table>
            <button type="button" className="btn btn-sm" onClick={() => addLine(j.id)} disabled={lines.length >= 8}>
              <Plus size={13} /> Add a line
            </button>
          </div>
        );
      })}

      {task.figures.length > 0 && <h2 style={{ margin: "18px 0 6px" }}>Figures from the finished accounts</h2>}
      {task.figures.length > 0 && (
        <div className={`card ${styles.qCard}`}>
          <p className="small muted" style={{ marginTop: 0 }}>
            Enter whole pounds. Use a minus sign for a negative figure. If an earlier figure of yours is wrong, carry it through consistently: you can still earn the marks for the later ones.
          </p>
          <table className="table">
            <tbody>
              {task.figures.map((f) => (
                <tr key={f.id}>
                  <td>
                    {f.label} <span className="small faint">· {f.marks} marks</span>
                  </td>
                  <td style={{ width: 160 }}>
                    <input inputMode="decimal" value={work.figures[f.id]} onChange={(e) => setFigure(f.id, e.target.value)} aria-label={f.label} style={{ textAlign: "right" }} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className={`card ${styles.qCard}`} style={{ marginTop: 14 }}>
        <div className={styles.qFoot}>
          <span className="small faint">{saved ? `Saved at ${saved}.` : "Your work is saved as you go."} Hand in when you have finished.</span>
          {confirming ? (
            <span className="row" style={{ gap: 8 }}>
              <span className="small">Hand in now? You can&apos;t change anything afterwards.</span>
              <button type="button" className="btn btn-sm" onClick={() => setConfirming(false)} disabled={pending}>
                Keep working
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={submit} disabled={pending}>
                {pending ? "Handing in…" : "Yes, hand in"}
              </button>
            </span>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => setConfirming(true)} disabled={pending}>
              Hand in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
