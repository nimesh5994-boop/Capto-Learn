"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { sendReportCode, verifyReportCode } from "@/app/actions/reportShares";

type Message = { kind: "error" | "success"; text: string } | null;

/** The reviewer's check: ask for a code, which is emailed to the address the report was shared with, then enter it. */
export function ReportGate({ token, maskedEmail }: { token: string; maskedEmail: string }) {
  const router = useRouter();
  const [sent, setSent] = useState(false);
  const [message, setMessage] = useState<Message>(null);
  const [pending, start] = useTransition();

  const ask = () =>
    start(async () => {
      const r = await sendReportCode(token);
      if (r.ok) {
        setSent(true);
        setMessage({ kind: "success", text: r.data.notice });
      } else setMessage({ kind: "error", text: r.error });
    });

  return (
    <div className="stack">
      {message && (
        <div className={`alert ${message.kind === "error" ? "alert-error" : "alert-success"}`} role={message.kind === "error" ? "alert" : "status"}>
          {message.text}
        </div>
      )}
      {!sent ? (
        <button type="button" className="btn btn-primary" disabled={pending} onClick={ask}>
          {pending ? "Sending…" : `Email a code to ${maskedEmail}`}
        </button>
      ) : (
        <>
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              const code = new FormData(e.currentTarget).get("code");
              start(async () => {
                const r = await verifyReportCode(token, String(code ?? ""));
                if (r.ok) router.refresh();
                else setMessage({ kind: "error", text: r.error });
              });
            }}
          >
            <div>
              <label htmlFor="code">Access code</label>
              <input id="code" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={7} required autoFocus placeholder="123456" style={{ letterSpacing: "0.3em", fontSize: 20, textAlign: "center" }} />
            </div>
            <button className="btn btn-primary" disabled={pending}>
              {pending ? "Checking…" : "Open the report"}
            </button>
          </form>
          <button type="button" className="btn btn-sm" disabled={pending} onClick={ask}>
            Send a new code
          </button>
        </>
      )}
    </div>
  );
}
