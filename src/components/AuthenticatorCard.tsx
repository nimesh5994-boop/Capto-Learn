"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, ShieldCheck } from "lucide-react";
import { confirmAuthenticatorSetup, disableAuthenticator, regenerateBackupCodes, startAuthenticatorSetup } from "@/app/actions/mfa";

type Step = "idle" | "password" | "scan" | "codes" | "renew" | "remove";

/** My account: set up, renew backup codes for, or remove an authenticator app. Email codes stay as the fallback. */
export function AuthenticatorCard({ enabled, backupLeft }: { enabled: boolean; backupLeft: number }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("idle");
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [qr, setQr] = useState<{ svg: string; secret: string } | null>(null);
  const [backup, setBackup] = useState<string[] | null>(null);
  const [copied, setCopied] = useState(false);

  const reset = () => {
    setStep("idle");
    setPassword("");
    setCode("");
    setQr(null);
    setBackup(null);
    setError(null);
  };
  const fail = (e: string) => setError(e);

  const begin = () =>
    start(async () => {
      setError(null);
      const r = await startAuthenticatorSetup(password);
      if (!r.ok) return fail(r.error);
      setQr({ svg: r.qrSvg, secret: r.secret });
      setPassword("");
      setStep("scan");
    });
  const confirm = () =>
    start(async () => {
      setError(null);
      const r = await confirmAuthenticatorSetup(code);
      if (!r.ok) return fail(r.error);
      setBackup(r.backupCodes);
      setQr(null);
      setCode("");
      setStep("codes");
    });
  const renew = () =>
    start(async () => {
      setError(null);
      const r = await regenerateBackupCodes(password);
      if (!r.ok) return fail(r.error);
      setBackup(r.backupCodes);
      setPassword("");
      setStep("codes");
    });
  const remove = () =>
    start(async () => {
      setError(null);
      const r = await disableAuthenticator(password, code);
      if (!r.ok) return fail(r.error);
      reset();
      router.refresh();
    });
  const done = () => {
    reset();
    router.refresh();
  };
  const copyCodes = () => {
    if (!backup) return;
    void navigator.clipboard.writeText(backup.join("\n")).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <section className="card card-pad stack">
      <div>
        <h2 className="row" style={{ gap: 8 }}>
          <ShieldCheck size={18} /> Authenticator app {enabled && <span className="pill pill-accepted">On</span>}
        </h2>
        <p className="small muted" style={{ marginTop: 4 }}>
          Use an app such as Microsoft Authenticator or Google Authenticator for your sign-in codes. It is stronger than an emailed code because it doesn&apos;t depend on your mailbox. The emailed code stays
          available as a fallback if you don&apos;t have your phone.
        </p>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {step === "idle" && !enabled && (
        <div>
          <button type="button" className="btn btn-primary" onClick={() => setStep("password")}>
            Set up an authenticator app
          </button>
        </div>
      )}
      {step === "idle" && enabled && (
        <>
          <p className="small" style={{ margin: 0 }}>
            Backup codes left: <strong>{backupLeft}</strong> of 8.{backupLeft <= 2 && " Make a new set soon."}
          </p>
          <div className="row" style={{ gap: 8, flexWrap: "wrap" }}>
            <button type="button" className="btn btn-sm" onClick={() => setStep("renew")}>
              Make new backup codes
            </button>
            <button type="button" className="btn btn-sm" onClick={() => setStep("remove")}>
              Remove authenticator app
            </button>
          </div>
        </>
      )}

      {(step === "password" || step === "renew" || step === "remove") && (
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            if (step === "password") begin();
            else if (step === "renew") renew();
            else remove();
          }}
        >
          <div>
            <label htmlFor="mfa-password">Your current password</label>
            <input id="mfa-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          {step === "remove" && (
            <div>
              <label htmlFor="mfa-remove-code">A code from your app, or a backup code</label>
              <input id="mfa-remove-code" value={code} onChange={(e) => setCode(e.target.value)} autoComplete="one-time-code" maxLength={12} required />
            </div>
          )}
          <div className="row" style={{ gap: 8 }}>
            <button className="btn btn-primary" disabled={pending}>
              {pending ? "Checking…" : step === "password" ? "Continue" : step === "renew" ? "Make new codes" : "Remove app"}
            </button>
            <button type="button" className="btn" onClick={reset}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {step === "scan" && qr && (
        <div className="stack">
          <ol className="small" style={{ margin: 0, paddingLeft: 18 }}>
            <li>Open your authenticator app and choose to add an account.</li>
            <li>Scan this picture, or type the key underneath.</li>
            <li>Enter the 6-digit code the app shows for Capto Learn.</li>
          </ol>
          <div style={{ background: "#fff", padding: 8, width: "fit-content", borderRadius: 8 }} dangerouslySetInnerHTML={{ __html: qr.svg }} />
          <p className="small" style={{ margin: 0 }}>
            Can&apos;t scan? Type this key: <code style={{ userSelect: "all" }}>{qr.secret}</code>
          </p>
          <form
            className="row"
            style={{ gap: 8, alignItems: "flex-end", flexWrap: "wrap" }}
            onSubmit={(e) => {
              e.preventDefault();
              confirm();
            }}
          >
            <div>
              <label htmlFor="mfa-code">6-digit code</label>
              <input id="mfa-code" inputMode="numeric" autoComplete="one-time-code" maxLength={7} value={code} onChange={(e) => setCode(e.target.value)} required style={{ letterSpacing: "0.2em", width: 140 }} />
            </div>
            <button className="btn btn-primary" disabled={pending}>
              {pending ? "Checking…" : "Turn on"}
            </button>
            <button type="button" className="btn" onClick={reset}>
              Cancel
            </button>
          </form>
        </div>
      )}

      {step === "codes" && backup && (
        <div className="stack">
          <div className="alert alert-success" role="status">
            Your authenticator app is on. Save these backup codes now. They are shown only once.
          </div>
          <p className="small" style={{ margin: 0 }}>
            Each code works one time, if you lose your phone. Keep them somewhere safe, such as a password manager. Don&apos;t keep them in your email.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, max-content)", gap: "6px 28px", fontFamily: "var(--font-mono, monospace)", fontSize: 15 }}>
            {backup.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <div className="row" style={{ gap: 8 }}>
            <button type="button" className="btn btn-sm" onClick={copyCodes}>
              {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copied" : "Copy codes"}
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={done}>
              I&apos;ve saved them
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
