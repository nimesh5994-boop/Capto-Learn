import Link from "next/link";
import { LEGAL_DOCS } from "@/content/legal/documents";
import { LegalFrame } from "./LegalFrame";

export const metadata = { title: "Legal", description: "Terms of Use, Privacy Notice and related notices for Capto Learn." };

export default function LegalIndex() {
  return (
    <LegalFrame>
      <h1 style={{ margin: "4px 0 0" }}>Terms, privacy and policies</h1>
      <p className="muted" style={{ marginTop: 0 }}>
        How Capto Learn is run, what we do with data, and how to use the research tools responsibly.
      </p>
      <div style={{ display: "grid", gap: 10 }}>
        {LEGAL_DOCS.map((d) => (
          <Link key={d.slug} href={`/legal/${d.slug}`} className="card card-pad" style={{ display: "block", textDecoration: "none", color: "inherit" }}>
            <strong>{d.title}</strong>
            <p className="small muted" style={{ margin: "4px 0 0" }}>
              {d.summary}
            </p>
          </Link>
        ))}
      </div>
    </LegalFrame>
  );
}
