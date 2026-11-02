import { describe, expect, it } from "vitest";
import { COMPANY, LEGAL_VERSION, RETENTION, SUBPROCESSORS } from "./config";
import { LEGAL_DOCS, legalDoc } from "./documents";

const text = (slug: string) => {
  const d = legalDoc(slug)!;
  return d.sections.flatMap((s) => [s.heading, ...(s.paras ?? []), ...(s.bullets ?? [])]).join("\n");
};

describe("legal documents", () => {
  it("has a version in date form", () => {
    expect(LEGAL_VERSION).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("has unique slugs and complete documents", () => {
    expect(new Set(LEGAL_DOCS.map((d) => d.slug)).size).toBe(LEGAL_DOCS.length);
    for (const d of LEGAL_DOCS) {
      expect(d.title.length, d.slug).toBeGreaterThan(3);
      expect(d.sections.length, d.slug).toBeGreaterThan(0);
      for (const s of d.sections) expect((s.paras?.length ?? 0) + (s.bullets?.length ?? 0), `${d.slug}: ${s.heading}`).toBeGreaterThan(0);
    }
  });

  it("covers the core documents", () => {
    for (const slug of ["terms", "privacy", "cookies", "ai", "candidates", "subprocessors"]) expect(legalDoc(slug), slug).toBeTruthy();
  });

  it("names the company and quotes the configured retention periods", () => {
    expect(text("privacy")).toContain(COMPANY.name);
    expect(text("privacy")).toContain(`${RETENTION.closedAccountDays} days`);
    expect(text("privacy")).toContain(`${RETENTION.emailLogMonths} months`);
    expect(text("candidates")).toContain(`${RETENTION.candidateMonths} months`);
  });

  it("lists every sub-processor on its page and mentions the AI provider in the AI notice", () => {
    for (const s of SUBPROCESSORS) expect(text("subprocessors")).toContain(s.name);
    expect(text("ai")).toContain("Anthropic");
  });

  it("states the cookies the app actually sets", () => {
    expect(text("cookies")).toContain("cp_session");
    expect(text("cookies")).toContain("capto_iv");
  });

  it("never prints empty contact placeholders", () => {
    for (const d of LEGAL_DOCS) expect(text(d.slug)).not.toMatch(/\[[^\]]*\]|undefined|TODO/);
  });
});
