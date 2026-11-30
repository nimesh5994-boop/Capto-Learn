import { eq } from "drizzle-orm";
import { Download, ShieldAlert, ShieldCheck } from "lucide-react";
import { getDb } from "@/lib/db/client";
import { organizations } from "@/lib/db/schema";
import { sharedAccess } from "@/lib/interviews/shares";
import { settle } from "@/lib/interviews/store";
import { loadInterviewReport } from "@/lib/interviews/reportData";
import { interviewReportBlocks } from "@/lib/interviews/reportBlocks";
import { maskEmail } from "@/lib/auth/twoFactorRules";
import { ACCESS_MINUTES } from "@/lib/interviews/shareRules";
import { dateTime } from "@/lib/format";
import { ReportGate } from "./ReportGate";
import { ReportView } from "./ReportView";
import { CloseReport } from "./CloseReport";
import styles from "../../interview/interview.module.css";

export const metadata = { title: "Assessment report", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

/** A finished test's report, opened from the link in the share email. The link alone shows nothing: it needs the emailed code. */
export default async function SharedReportPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const access = await sharedAccess(token);
  const db = await getDb();
  const [org] = access ? await db.select({ name: organizations.name, logo: organizations.logoDataUrl }).from(organizations).where(eq(organizations.id, access.share.organizationId)) : [];

  const frame = (body: React.ReactNode, wide = false) => (
    <div className={styles.page}>
      <header className={styles.top}>
        {org?.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={org.logo} alt={org.name} className={styles.logo} />
        ) : (
          <strong className={styles.firm}>{org?.name ?? "Capto Learn"}</strong>
        )}
        <span className={styles.powered}>Confidential assessment report</span>
      </header>
      <main className={`${styles.main} ${wide ? styles.wide : ""}`}>{body}</main>
    </div>
  );

  if (!access || access.state !== "open") {
    const expired = access?.state === "expired";
    return frame(
      <div className={`card ${styles.panel} ${styles.center}`}>
        <ShieldAlert size={30} className={styles.iconMuted} />
        <h1>{access ? (expired ? "This link has expired" : "This link has been withdrawn") : "This link isn't valid"}</h1>
        <p className="muted">{access ? "Ask the person who shared the report with you for a new link." : "Check you've opened the whole link from the email, or ask the person who shared it for a new one."}</p>
      </div>
    );
  }

  if (!access.verified) {
    return frame(
      <div className={`card ${styles.panel}`}>
        <div className={styles.center} style={{ display: "grid", gap: 8, justifyItems: "center" }}>
          <ShieldCheck size={30} className={styles.iconMuted} />
          <h1>Confirm it&apos;s you</h1>
        </div>
        <p className="muted">
          {access.share.sharedByName ?? "A colleague"} at {org?.name ?? "the firm"} has shared a candidate assessment report with {maskEmail(access.share.email)}. For security it can only be opened with a code emailed to that
          address.
        </p>
        <ReportGate token={token} maskedEmail={maskEmail(access.share.email)} />
        <p className="small faint" style={{ margin: 0 }}>
          This link works until {dateTime(access.share.expiresAt)}.
        </p>
      </div>
    );
  }

  const loaded = await loadInterviewReport(await settle(access.test), { includeAnswers: access.share.includeAnswers, sharedBy: access.share.sharedByName });
  if (!loaded) {
    return frame(
      <div className={`card ${styles.panel} ${styles.center}`}>
        <ShieldAlert size={30} className={styles.iconMuted} />
        <h1>Report not available</h1>
        <p className="muted">This report isn&apos;t available any more.</p>
      </div>
    );
  }
  return frame(
    <div className="stack">
      <div className="card card-pad row between" style={{ flexWrap: "wrap", gap: 10 }}>
        <span className="small muted">
          Opened as {maskEmail(access.share.email)}. You&apos;re signed in to this report for {ACCESS_MINUTES} minutes; the link works until {dateTime(access.share.expiresAt)}.
        </span>
        <span className="row" style={{ gap: 8 }}>
          <a className="btn btn-primary btn-sm" href={`/shared/${token}/download`}>
            <Download size={14} /> Download PDF
          </a>
          <CloseReport />
        </span>
      </div>
      <section className="card card-pad">
        <ReportView blocks={interviewReportBlocks(loaded.data)} />
      </section>
    </div>,
    true
  );
}
