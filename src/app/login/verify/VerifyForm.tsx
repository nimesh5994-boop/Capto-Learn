"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { cancelSignIn, emailCodeInstead, resendLoginCode, verifyLoginCode } from "@/app/actions/auth";
import styles from "../../auth.module.css";

type Message = { kind: "error" | "success"; text: string } | null;

/**
 * The code box for the second step of sign-in. `method` is what this sign-in is waiting for: the authenticator app
 * (with a way to ask for an emailed code instead), or an emailed code (with a way to send a new one).
 */
export function VerifyForm({ method, emailFallback = true }: { method: "totp" | "email"; emailFallback?: boolean }) {
  const router = useRouter();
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
          <label htmlFor="code">{method === "totp" ? "Code from your authenticator app" : "Sign-in code"}</label>
          <input id="code" name="code" inputMode="text" autoComplete="one-time-code" maxLength={12} required autoFocus placeholder="123456" style={{ letterSpacing: "0.25em", fontSize: 20, textAlign: "center" }} />
          <p className="small muted" style={{ margin: "6px 0 0" }}>
            Lost your phone? You can also enter one of your backup codes (like ABCD-EFGH).
          </p>
        </div>
        <button className="btn btn-primary" disabled={pending}>
          {pending ? "Checking…" : "Sign in"}
        </button>
      </form>
      <div className={styles.foot} style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        {method === "totp" && !emailFallback ? (
          <span className="small muted">Your account uses the authenticator app only.</span>
        ) : method === "totp" ? (
          <button
            type="button"
            className="btn btn-sm"
            disabled={pending}
            onClick={() =>
              start(async () => {
                const r = await emailCodeInstead();
                show(r);
                if (r?.success) router.refresh();
              })
            }
          >
            Email me a code instead
          </button>
        ) : (
          <button type="button" className="btn btn-sm" disabled={pending} onClick={() => start(async () => show(await resendLoginCode()))}>
            Send a new code
          </button>
        )}
        <form action={cancelSignIn}>
          <button className="btn btn-sm">Use a different account</button>
        </form>
      </div>
    </>
  );
}
