import Link from "next/link";
import { LEGAL_DOCS } from "@/content/legal/documents";
import { LEGAL_EFFECTIVE, LEGAL_VERSION } from "@/content/legal/config";

/** The shared frame for the public legal pages: back link, a row of the other documents, and the version line. */
export function LegalFrame({ current, children }: { current?: string; children: React.ReactNode }) {
  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "32px 16px 64px" }} className="stack">
      <p className="small" style={{ margin: 0 }}>
        <Link href="/">Capto Learn</Link> · <Link href="/legal">Legal</Link>
      </p>
      <nav className="row small" style={{ gap: 6, flexWrap: "wrap" }} aria-label="Legal documents">
        {LEGAL_DOCS.map((d) => (
          <Link key={d.slug} href={`/legal/${d.slug}`} className={`pill${current === d.slug ? " pill-sent" : ""}`}>
            {d.title}
          </Link>
        ))}
      </nav>
      {children}
      <p className="small muted" style={{ margin: 0 }}>
        Version {LEGAL_VERSION} · in effect from {LEGAL_EFFECTIVE}.
      </p>
    </main>
  );
}
