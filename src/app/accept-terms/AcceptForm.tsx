"use client";

import { useActionState } from "react";
import Link from "next/link";
import { acceptTerms } from "@/app/actions/legal";
import { logout } from "@/app/actions/auth";

export function AcceptForm() {
  const [state, action, pending] = useActionState(acceptTerms, undefined);
  return (
    <form action={action} className="stack">
      {state?.error && (
        <div className="alert alert-error" role="alert">
          {state.error}
        </div>
      )}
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
      <button className="btn btn-primary" disabled={pending}>
        {pending ? "Please wait…" : "Accept and continue"}
      </button>
      <button className="btn" formAction={logout} formNoValidate>
        Sign out instead
      </button>
    </form>
  );
}
