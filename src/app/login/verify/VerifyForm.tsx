"use client";

import { useState, useTransition } from "react";
import { cancelSignIn, resendLoginCode, verifyLoginCode } from "@/app/actions/auth";
import styles from "../../auth.module.css";

type Message = { kind: "error" | "success"; text: string } | null;

/** The code box, plus "send a new code" and "use a different account", for the second step of sign-in. */
export function VerifyForm() {
  const [message, setMessage] = useState<Message>(null);
  const [pending, start] = useTransition();
  const show = (r: { error?: string; success?: string } | undefined) => setMessage(r?.error ? { kind: "error", text: r.error } : r?.success ? { kind: "success", text: r.success } : null);

  return (
    <>
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          start(async () => show(await verifyLoginCode(undefined, data)));
        }}
      >
        {message && (
          <div className={`alert ${message.kind === "error" ? "alert-error" : "alert-success"}`} role={message.kind === "error" ? "alert" : "status"}>
            {message.text}
          </div>
        )}
        <div>
          <label htmlFor="code">Sign-in code</label>
          <input id="code" name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]*" maxLength={7} required autoFocus placeholder="123456" style={{ letterSpacing: "0.3em", fontSize: 20, textAlign: "center" }} />
        </div>
        <button className="btn btn-primary" disabled={pending}>
          {pending ? "Checking…" : "Sign in"}
        </button>
      </form>
      <div className={styles.foot} style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <button type="button" className="btn btn-sm" disabled={pending} onClick={() => start(async () => show(await resendLoginCode()))}>
          Send a new code
        </button>
        <form action={cancelSignIn}>
          <button className="btn btn-sm">Use a different account</button>
        </form>
      </div>
    </>
  );
}
