import { describe, expect, it } from "vitest";
import { parseRecipients, shareCodeState, shareCodeWait, shareState, shareStatusText, SHARE_CODE_MAX_ATTEMPTS, SHARE_CODE_MAX_SENDS } from "./shareRules";

const now = new Date("2026-11-30T10:00:00Z");
const at = (s: number) => new Date(now.getTime() + s * 1000);

describe("shareState", () => {
  it("is open, expired or revoked, with revoked winning", () => {
    expect(shareState({ expiresAt: at(60), revokedAt: null }, now)).toBe("open");
    expect(shareState({ expiresAt: at(-1), revokedAt: null }, now)).toBe("expired");
    expect(shareState({ expiresAt: at(60), revokedAt: at(-5) }, now)).toBe("revoked");
    expect(shareState({ expiresAt: at(-60), revokedAt: at(-5) }, now)).toBe("revoked");
  });
});

describe("parseRecipients", () => {
  it("accepts commas, semicolons and spaces, lower-cases and removes duplicates", () => {
    const r = parseRecipients("A@x.com; b@y.co.uk  a@x.com,c@z.org");
    expect(r).toEqual({ ok: true, addresses: ["a@x.com", "b@y.co.uk", "c@z.org"] });
  });
  it("refuses an empty list, a bad address, or more than five", () => {
    expect(parseRecipients("  ").ok).toBe(false);
    expect(parseRecipients("not-an-email")).toEqual({ ok: false, error: '"not-an-email" doesn\'t look like an email address.' });
    expect(parseRecipients("a@x.com b@x.com c@x.com d@x.com e@x.com f@x.com").ok).toBe(false);
  });
});

describe("access code limits", () => {
  it("makes people wait between sends and stops after the maximum", () => {
    expect(shareCodeWait({ codeSendCount: 0, codeLastSentAt: null }, now)).toBe(0);
    expect(shareCodeWait({ codeSendCount: 1, codeLastSentAt: at(-10) }, now)).toBe(20);
    expect(shareCodeWait({ codeSendCount: 1, codeLastSentAt: at(-40) }, now)).toBe(0);
    expect(shareCodeWait({ codeSendCount: SHARE_CODE_MAX_SENDS, codeLastSentAt: at(-999) }, now)).toBe(-1);
  });
  it("reports whether the code in flight can be tried", () => {
    expect(shareCodeState({ codeHash: null, codeExpiresAt: null, codeAttempts: 0 }, now)).toBe("none");
    expect(shareCodeState({ codeHash: "h", codeExpiresAt: at(60), codeAttempts: 0 }, now)).toBe("open");
    expect(shareCodeState({ codeHash: "h", codeExpiresAt: at(-1), codeAttempts: 0 }, now)).toBe("expired");
    expect(shareCodeState({ codeHash: "h", codeExpiresAt: at(60), codeAttempts: SHARE_CODE_MAX_ATTEMPTS }, now)).toBe("locked");
  });
});

describe("shareStatusText", () => {
  it("describes each situation plainly", () => {
    expect(shareStatusText({ state: "open", viewCount: 0 })).toBe("Not opened yet");
    expect(shareStatusText({ state: "open", viewCount: 1 })).toBe("Opened 1 time");
    expect(shareStatusText({ state: "open", viewCount: 3 })).toBe("Opened 3 times");
    expect(shareStatusText({ state: "expired", viewCount: 0 })).toBe("Expired, never opened");
    expect(shareStatusText({ state: "revoked", viewCount: 2 })).toBe("Revoked");
  });
});
