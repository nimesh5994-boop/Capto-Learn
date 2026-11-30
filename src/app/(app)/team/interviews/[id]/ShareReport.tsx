"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Download, Send } from "lucide-react";
import { revokeReportShare, shareInterviewReport } from "@/app/actions/reportShares";

export type ShareRow = {
  id: string;
  email: string;
  sharedAt: string;
  expires: string;
  active: boolean;
  status: string;
  lastViewed: string | null;
  delivery: { label: string; pill: string } | null;
};

/** Download the finished report as a PDF, or share it with reviewers by link (each opens it with an emailed code). */
export function ShareReport({ testId, shares }: { testId: string; shares: ShareRow[] }) {
  const router = useRouter();
  const [to, setTo] = useState("");
  const [note, setNote] = useState("");
  const [answers, setAnswers] = useState(true);
  const [days, setDays] = useState(7);
  const [message, setMessage] = useState<{ kind: "error" | "success"; text: string } | null>(null);
  const [pending, start] = useTransition();

  const submit = () =>
    start(async () => {
      setMessage(null);
      const r = await shareInterviewReport({ id: testId, to, note, includeAnswers: answers, validDays: days });
      if (!r.ok) return setMessage({ kind: "error", text: r.error });
      setMessage({ kind: "success", text: `Sent to ${r.data.sentTo.join(", ")}. They'll be asked for an emailed code when they open it.` });
      setTo("");
      setNote("");
      router.refresh();
    });

  return (
    <section className="card card-pad stack" style={{ marginBottom: 16, gap: 12 }}>
      <div className="row between" style={{ flexWrap: "wrap", gap: 8 }}>
        <h2 style={{ margin: 0 }}>Download or share this report</h2>
        <a className="btn btn-sm" href={`/api/interviews/${testId}/report${answers ? "" : "?answers=0"}`}>
          <Download size={14} /> Download PDF
        </a>
      </div>
      <label className="row small" style={{ gap: 8, fontWeight: 500, color: "var(--text)" }}>
        <input type="checkbox" checked={answers} onChange={(e) => setAnswers(e.target.checked)} style={{ width: "auto" }} /> Include the answers, and the model answers for the practical test
      </label>

      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div>
          <label htmlFor="share-to">Share with a reviewer by email</label>
          <input id="share-to" value={to} onChange={(e) => setTo(e.target.value)} placeholder="reviewer@example.com (up to five, separated by commas)" required maxLength={600} />
        </div>
        <div>
          <label htmlFor="share-note">
            Message <span className="faint">(optional)</span>
          </label>
          <input id="share-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={1000} placeholder="e.g. Please review the practical test and let me know what you think" />
        </div>
        <div className="row" style={{ gap: 12, flexWrap: "wrap", alignItems: "flex-end" }}>
          <div>
            <label htmlFor="share-days">Link valid for</label>
            <select id="share-days" value={days} onChange={(e) => setDays(Number(e.target.value))}>
              {[1, 3, 7, 14, 30].map((d) => (
                <option key={d} value={d}>
                  {d} {d === 1 ? "day" : "days"}
                </option>
              ))}
            </select>
          </div>
          <button className="btn btn-primary" disabled={pending || !to.trim()}>
            <Send size={14} /> {pending ? "Sending…" : "Send link"}
          </button>
        </div>
        <p className="small muted" style={{ margin: 0 }}>
          Nothing is attached. Each person gets a link, and to open it they enter a code emailed to their own address, so forwarding the email gives no one else access. You can revoke a link at any time below.
        </p>
      </form>
      {message && (
        <div className={`alert ${message.kind === "error" ? "alert-error" : "alert-success"}`} role={message.kind === "error" ? "alert" : "status"}>
          {message.text}
        </div>
      )}

      {shares.length > 0 && (
        <div style={{ overflowX: "auto" }}>
          <table className="table">
            <thead>
              <tr>
                <th>Shared with</th>
                <th>Email</th>
                <th>Access</th>
                <th>Link until</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {shares.map((s) => (
                <tr key={s.id}>
                  <td className="small">
                    {s.email}
                    <div className="faint">sent {s.sharedAt}</div>
                  </td>
                  <td className="small">{s.delivery ? <span className={`pill ${s.delivery.pill}`}>{s.delivery.label}</span> : <span className="faint">—</span>}</td>
                  <td className="small">
                    {s.status}
                    {s.lastViewed && <div className="faint">last {s.lastViewed}</div>}
                  </td>
                  <td className="small">{s.expires}</td>
                  <td className="right">
                    {s.active && (
                      <button
                        type="button"
                        className="btn btn-sm"
                        disabled={pending}
                        onClick={() =>
                          start(async () => {
                            const r = await revokeReportShare(s.id);
                            if (!r.ok) setMessage({ kind: "error", text: r.error });
                            router.refresh();
                          })
                        }
                      >
                        Revoke
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
