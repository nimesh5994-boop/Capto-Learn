/*
 * Audit mode for Ask Capto. Same pipeline and the same quote-checking as every other answer, with three differences:
 * the sources are the audit lessons, Capto's checked audit key dates and the standard-setters' own pages; the answer
 * explains what the standards say and never gives an audit judgement for a particular client; and every answer
 * carries a plain caveat that the audit material is an AI draft. Pure (no I/O), so it is unit-tested.
 */
import { AUDIT_DATES_CHECKED, AUDIT_KEY_DATES } from "@/lib/audit/keyDates";

export const AUDIT_TRACK = "audit";

/** Source id for the checked key dates. */
export const AUDIT_DATES_SOURCE_ID = "K1";

/** Appended to the question for the answering model in audit mode. */
export const AUDIT_INSTRUCTION = `This is an audit question, answered in Capto's audit mode.
- Explain what the standards and legislation in the passages say (ISAs (UK), ISQM (UK), the FRC Ethical Standard, the Companies Act audit provisions) and how they fit together, for a trainee or reviewer in an audit team.
- Do not give an audit judgement or opinion for a particular client or engagement. Where the facts in the question would call for professional judgement (materiality, risk assessment, going concern, whether to modify an opinion), set out the factors the standards say to consider and say that the engagement partner makes the decision.
- Passages with id K1 are Capto's checked audit key dates. Passages with ids starting L are Capto's audit lessons, which are an AI draft not yet reviewed by a qualified auditor: prefer a P or S passage for what a standard requires, and use a lesson for explanation only.
- Never give a materiality percentage, a retention period, a fee limit or an ISA paragraph number unless a passage states it. If the passages do not cover a point, say so and put it in caveats.`;

export const AUDIT_CAVEAT =
  "Audit mode: this answer explains what the standards say and is not an audit judgement for your client. Capto's audit lessons are an AI draft not yet reviewed by a qualified auditor, so confirm anything you rely on against the current ISA (UK) on the FRC website.";

export function withAuditCaveat(caveats: string[]): string[] {
  return caveats.includes(AUDIT_CAVEAT) ? caveats : [AUDIT_CAVEAT, ...caveats];
}

/** The checked key dates as one source text; quotes from it are checked like any other. */
export function auditKeyDatesText(): string {
  return AUDIT_KEY_DATES.map((d) => `${d.when}: ${d.title}. ${d.detail} (Source: ${d.source.label}, ${d.source.url})`).join("\n\n");
}

export const AUDIT_DATES_TITLE = `Capto audit key dates (checked ${AUDIT_DATES_CHECKED} against FRC and gov.uk pages)`;

/** Wording for the standard-setters' search: pins it to audit and the FRC. */
export function auditSearchQuestion(restated: string): string {
  return `UK audit under ISAs (UK), ISQM (UK) and the FRC Ethical Standard, and the Companies Act audit provisions: ${restated}`;
}
