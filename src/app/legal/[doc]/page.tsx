import { notFound } from "next/navigation";
import { LEGAL_DOCS, legalDoc } from "@/content/legal/documents";
import { LegalFrame } from "../LegalFrame";

export function generateStaticParams() {
  return LEGAL_DOCS.map((d) => ({ doc: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }) {
  const d = legalDoc((await params).doc);
  return { title: d?.title ?? "Legal", description: d?.summary };
}

export default async function LegalDocPage({ params }: { params: Promise<{ doc: string }> }) {
  const d = legalDoc((await params).doc);
  if (!d) notFound();
  return (
    <LegalFrame current={d.slug}>
      <h1 style={{ margin: "4px 0 0" }}>{d.title}</h1>
      <p className="muted" style={{ marginTop: 0 }}>
        {d.audience}
      </p>
      {d.sections.map((s) => (
        <section key={s.heading} className="stack" style={{ gap: 6 }}>
          <h2 style={{ fontSize: 18, margin: "10px 0 0" }}>{s.heading}</h2>
          {s.paras?.map((p) => (
            <p key={p} style={{ margin: 0 }}>
              {p}
            </p>
          ))}
          {s.bullets && (
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              {s.bullets.map((b) => (
                <li key={b} style={{ marginBottom: 4 }}>
                  {b}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </LegalFrame>
  );
}
