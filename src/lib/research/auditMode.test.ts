import { describe, expect, it } from "vitest";
import { AUDIT_CAVEAT, AUDIT_INSTRUCTION, auditKeyDatesText, auditSearchQuestion, withAuditCaveat } from "./auditMode";
import { AUDIT_KEY_DATES } from "@/lib/audit/keyDates";
import { verifyQuote } from "./passages";

describe("audit mode", () => {
  it("puts the guardrail caveat first, once", () => {
    expect(withAuditCaveat(["x"])[0]).toBe(AUDIT_CAVEAT);
    expect(withAuditCaveat(withAuditCaveat(["x"]))).toHaveLength(2);
  });
  it("gives the key dates as a source that quotes can be checked against", () => {
    const text = auditKeyDatesText();
    for (const d of AUDIT_KEY_DATES) expect(text).toContain(d.title);
    expect(verifyQuote("Higher audit exemption thresholds for small companies", text)).toBe(true);
    expect(verifyQuote("Audit exemption thresholds of £99m for small companies", text)).toBe(false);
  });
  it("forbids judgement and unstated numbers", () => {
    expect(AUDIT_INSTRUCTION).toMatch(/Do not give an audit judgement/);
    expect(AUDIT_INSTRUCTION).toMatch(/Never give a materiality percentage/);
  });
  it("pins the standards search to audit", () => {
    expect(auditSearchQuestion("what is ISA 570?")).toMatch(/ISAs \(UK\).*what is ISA 570\?/);
  });
});
