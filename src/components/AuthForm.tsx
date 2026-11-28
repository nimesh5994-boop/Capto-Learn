"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { FormState } from "@/app/actions/auth";

type Field = { name: string; label: string; type?: string; autoComplete?: string; defaultValue?: string; readOnly?: boolean; optional?: boolean; hint?: string };

export function AuthForm({ action, fields, submitLabel, hidden = {}, consent = false }: { action: (s: FormState, f: FormData) => Promise<FormState>; fields: Field[]; submitLabel: string; hidden?: Record<string, string>; consent?: boolean }) {
  const [state, formAction, pending] = useActionState(action, undefined);
  return (
    <form action={formAction} className="stack">
      {Object.entries(hidden).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      {state?.success && (
        <div className="alert alert-success" role="status">
          {state.success}
        </div>
      )}
      {state?.error && (
        <div className="alert alert-error" role="alert">
          {state.error}
        </div>
      )}
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name}>{f.label}</label>
          <input id={f.name} name={f.name} type={f.type ?? "text"} autoComplete={f.autoComplete} defaultValue={f.defaultValue} readOnly={f.readOnly} required={!f.optional} />
          {f.hint && (
            <p className="small muted" style={{ margin: "6px 0 0" }}>
              {f.hint}
            </p>
          )}
        </div>
      ))}
      {consent && (
        <label className="row small" style={{ gap: 8, alignItems: "flex-start", fontWeight: 400 }}>
          <input type="checkbox" name="acceptTerms" required style={{ width: "auto", marginTop: 3 }} />
          <span>
            I agree to the{" "}
            <Link href="/legal/terms" target="_blank">
              Terms of Use
            </Link>{" "}
            and have read the{" "}
            <Link href="/legal/privacy" target="_blank">
              Privacy Notice
            </Link>
            .
          </span>
        </label>
      )}
      <button className="btn btn-primary" disabled={pending}>
        {pending ? "Please wait…" : submitLabel}
      </button>
    </form>
  );
}
