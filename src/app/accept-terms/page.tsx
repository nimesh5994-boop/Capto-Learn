import Link from "next/link";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/dal";
import { needsConsent } from "@/lib/legal/consent";
import { LEGAL_DOCS } from "@/content/legal/documents";
import { LEGAL_EFFECTIVE } from "@/content/legal/config";
import { AuthShell } from "@/components/AuthShell";
import { CaptoLogo } from "@/components/CaptoLogo";
import styles from "../auth.module.css";
import { AcceptForm } from "./AcceptForm";

export const metadata = { title: "Terms and privacy", robots: { index: false } };
export const dynamic = "force-dynamic";

/** Shown once after sign-in to anyone who has not yet accepted the current Terms and Privacy Notice. */
export default async function AcceptTermsPage() {
  const { user } = await requireUser();
  if (!needsConsent(user.termsVersion)) redirect("/");
  return (
    <AuthShell>
      <div className={`card card-pad ${styles.card}`}>
        <div className={styles.head}>
          <CaptoLogo size="lg" />
          <h1>Terms of Use and Privacy Notice</h1>
          <p className="muted">
            {user.termsVersion ? "We have updated our terms and privacy notice." : "Before you continue, please read and accept our terms."} In effect from {LEGAL_EFFECTIVE}.
          </p>
        </div>
        <ul className="small" style={{ margin: "0 0 12px", paddingLeft: 18 }}>
          {LEGAL_DOCS.map((d) => (
            <li key={d.slug}>
              <Link href={`/legal/${d.slug}`} target="_blank">
                {d.title}
              </Link>{" "}
              — {d.summary}
            </li>
          ))}
        </ul>
        <AcceptForm />
      </div>
    </AuthShell>
  );
}
