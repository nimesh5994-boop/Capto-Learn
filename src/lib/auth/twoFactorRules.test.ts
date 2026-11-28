import { describe, expect, it } from "vitest";
import { challengeState, codeMatches, hashCode, isTwoFactorRequired, maskEmail, MAX_ATTEMPTS, MAX_SENDS, needsSecondFactor, newCode, resendWait } from "./twoFactorRules";

const now = new Date("2026-11-28T10:00:00Z");
const later = (s: number) => new Date(now.getTime() + s * 1000);

describe("who is required to use a code", () => {
  it("requires owners, admins, platform roles and bootstrap super admins", () => {
    expect(isTwoFactorRequired({ role: "owner", platformRole: null, isPlatformAdminEmail: false })).toBe(true);
    expect(isTwoFactorRequired({ role: "admin", platformRole: null, isPlatformAdminEmail: false })).toBe(true);
    expect(isTwoFactorRequired({ role: "staff", platformRole: "content_reviewer", isPlatformAdminEmail: false })).toBe(true);
    expect(isTwoFactorRequired({ role: "staff", platformRole: null, isPlatformAdminEmail: true })).toBe(true);
  });
  it("leaves other people to opt in", () => {
    for (const role of ["manager", "staff", "viewer"]) expect(isTwoFactorRequired({ role, platformRole: null, isPlatformAdminEmail: false })).toBe(false);
  });
});

describe("whether this sign-in needs a code", () => {
  const base = { active: true, required: false, enabled: false, bypassUntil: null, now };
  it("asks required and opted-in people, and nobody else", () => {
    expect(needsSecondFactor({ ...base, required: true })).toBe(true);
    expect(needsSecondFactor({ ...base, enabled: true })).toBe(true);
    expect(needsSecondFactor(base)).toBe(false);
  });
  it("never asks when codes can't be delivered, so a site without email doesn't lock people out", () => {
    expect(needsSecondFactor({ ...base, active: false, required: true })).toBe(false);
  });
  it("lets a super admin's break-glass pause suspend the requirement until it runs out", () => {
    expect(needsSecondFactor({ ...base, required: true, bypassUntil: later(3600) })).toBe(false);
    expect(needsSecondFactor({ ...base, required: true, bypassUntil: later(-1) })).toBe(true);
  });
});

describe("codes", () => {
  it("are always 6 digits, including leading zeros", () => {
    for (let i = 0; i < 200; i++) expect(newCode()).toMatch(/^\d{6}$/);
  });
  it("match only the right code for the right challenge", () => {
    const hash = hashCode("challenge-1", "123456");
    expect(codeMatches("challenge-1", "123456", hash)).toBe(true);
    expect(codeMatches("challenge-1", " 123456 ", hash)).toBe(true);
    expect(codeMatches("challenge-1", "123457", hash)).toBe(false);
    expect(codeMatches("challenge-2", "123456", hash)).toBe(false);
    expect(codeMatches("challenge-1", "123456", "not-hex")).toBe(false);
  });
  it("hash differently for different challenges", () => {
    expect(hashCode("a", "123456")).not.toBe(hashCode("b", "123456"));
  });
});

describe("challenge state", () => {
  const open = { usedAt: null, expiresAt: later(600), attempts: 0 };
  it("is open, used, expired or locked", () => {
    expect(challengeState(open, now)).toBe("open");
    expect(challengeState({ ...open, usedAt: now }, now)).toBe("used");
    expect(challengeState({ ...open, expiresAt: later(-1) }, now)).toBe("expired");
    expect(challengeState({ ...open, attempts: MAX_ATTEMPTS }, now)).toBe("locked");
    expect(challengeState({ ...open, attempts: MAX_ATTEMPTS - 1 }, now)).toBe("open");
  });
});

describe("resending", () => {
  it("makes people wait between sends and stops after the maximum", () => {
    expect(resendWait({ sendCount: 1, lastSentAt: now }, later(5))).toBe(25);
    expect(resendWait({ sendCount: 1, lastSentAt: now }, later(31))).toBe(0);
    expect(resendWait({ sendCount: MAX_SENDS, lastSentAt: now }, later(600))).toBe(-1);
  });
});

describe("maskEmail", () => {
  it("keeps the first letter and the domain", () => {
    expect(maskEmail("nimesh.patel@affinityoutsourcing.net")).toBe("n***@affinityoutsourcing.net");
  });
});
