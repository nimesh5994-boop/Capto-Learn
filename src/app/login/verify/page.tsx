import { redirect } from "next/navigation";
import { AuthShell } from "@/components/AuthShell";
import { CaptoLogo } from "@/components/CaptoLogo";
import { currentChallenge, isAppOnly } from "@/lib/auth/twoFactor";
import { challengeState, CODE_MINUTES, maskEmail } from "@/lib/auth/twoFactorRules";
import styles from "../../auth.module.css";
import { VerifyForm } from "./VerifyForm";

export const metadata = { title: "Check your email", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function VerifyPage() {
  const cur = await currentChallenge();
  if (!cur || challengeState(cur.c, new Date()) === "used") redirect("/login");
  const dev = process.env.NODE_ENV !== "production" && !(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
  return (
    <AuthShell>
      <div className={`card card-pad ${styles.card}`}>
        <div className={styles.head}>
          <CaptoLogo size="lg" />
          {cur.c.method === "totp" ? (
            <>
              <h1>Enter your code</h1>
              <p className="muted">Open your authenticator app and enter the 6-digit code for Capto Learn to finish signing in.</p>
            </>
          ) : (
            <>
              <h1>Check your email</h1>
              <p className="muted">
                We&apos;ve sent a 6-digit code to {maskEmail(cur.u.email)}. Enter it below to finish signing in. It works once and expires in {CODE_MINUTES} minutes.
              </p>
            </>
          )}
        </div>
        {dev && cur.c.method === "email" && <p className="small muted">Development: email isn&apos;t configured, so the code is printed in the server console.</p>}
        <VerifyForm key={cur.c.method} method={cur.c.method} emailFallback={!isAppOnly(cur.u)} />
      </div>
    </AuthShell>
  );
}
