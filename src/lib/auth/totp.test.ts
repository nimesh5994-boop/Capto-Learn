import { describe, expect, it } from "vitest";
import { base32Decode, base32Encode, codeForStep, generateSecret, groupSecret, hashBackupCode, looksLikeBackupCode, newBackupCode, newBackupCodes, normalizeBackupCode, otpauthUri, stepAt, verifyTotp } from "./totp";

// RFC 6238 Appendix B (SHA-1), secret "12345678901234567890", shown here as the 6 low digits of the 8-digit vectors.
const RFC_SECRET = base32Encode(Buffer.from("12345678901234567890"));

describe("TOTP against the RFC 6238 test vectors", () => {
  const vectors: [number, string][] = [
    [59, "287082"],
    [1111111109, "081804"],
    [1111111111, "050471"],
    [1234567890, "005924"],
    [2000000000, "279037"],
    [20000000000, "353130"],
  ];
  for (const [seconds, expected] of vectors) {
    it(`gives ${expected} at ${seconds}s`, () => {
      expect(codeForStep(RFC_SECRET, stepAt(new Date(seconds * 1000)))).toBe(expected);
    });
  }
});

describe("base32", () => {
  it("round-trips", () => {
    for (let n = 1; n < 40; n++) {
      const b = Buffer.from(Array.from({ length: n }, (_, i) => (i * 37 + n) & 255));
      expect(base32Decode(base32Encode(b)).equals(b)).toBe(true);
    }
  });
  it("accepts lower case, spaces and dashes", () => {
    expect(base32Decode("gezd gnbv-gy3t qojq").toString()).toBe("1234567890");
  });
  it("rejects characters outside the alphabet", () => {
    expect(() => base32Decode("1234!")).toThrow();
  });
  it("generates 32-character secrets", () => {
    expect(generateSecret()).toMatch(/^[A-Z2-7]{32}$/);
  });
});

describe("verifyTotp", () => {
  const now = new Date(1234567890 * 1000);
  const code = (offsetSteps: number) => codeForStep(RFC_SECRET, stepAt(now) + offsetSteps);
  it("accepts the current code and one step either side", () => {
    expect(verifyTotp(RFC_SECRET, code(0), now, null)).toBe(stepAt(now));
    expect(verifyTotp(RFC_SECRET, code(-1), now, null)).toBe(stepAt(now) - 1);
    expect(verifyTotp(RFC_SECRET, code(1), now, null)).toBe(stepAt(now) + 1);
  });
  it("refuses codes further away", () => {
    expect(verifyTotp(RFC_SECRET, code(-2), now, null)).toBeNull();
    expect(verifyTotp(RFC_SECRET, code(3), now, null)).toBeNull();
  });
  it("refuses a wrong or badly formed code", () => {
    expect(verifyTotp(RFC_SECRET, "000000", now, null)).toBeNull();
    expect(verifyTotp(RFC_SECRET, "12345", now, null)).toBeNull();
    expect(verifyTotp(RFC_SECRET, "abcdef", now, null)).toBeNull();
  });
  it("ignores spaces in what was typed", () => {
    const c = code(0);
    expect(verifyTotp(RFC_SECRET, `${c.slice(0, 3)} ${c.slice(3)}`, now, null)).toBe(stepAt(now));
  });
  it("refuses a code that has already been used, or an older one", () => {
    const s = stepAt(now);
    expect(verifyTotp(RFC_SECRET, code(0), now, s)).toBeNull();
    expect(verifyTotp(RFC_SECRET, code(-1), now, s)).toBeNull();
    expect(verifyTotp(RFC_SECRET, code(1), now, s)).toBe(s + 1);
  });
});

describe("otpauth link", () => {
  it("carries the secret, issuer and account for the QR code", () => {
    const uri = otpauthUri({ secret: "ABCDEFGH", account: "jo@firm.co.uk", issuer: "Capto Learn" });
    expect(uri).toBe("otpauth://totp/Capto%20Learn:jo%40firm.co.uk?secret=ABCDEFGH&issuer=Capto%20Learn&algorithm=SHA1&digits=6&period=30");
  });
  it("groups a secret in fours", () => {
    expect(groupSecret("ABCDEFGHIJKL")).toBe("ABCD EFGH IJKL");
  });
});

describe("backup codes", () => {
  it("look like ABCD-EFGH with no look-alike characters", () => {
    for (let i = 0; i < 100; i++) expect(newBackupCode()).toMatch(/^[A-HJKMNP-Z2-9]{4}-[A-HJKMNP-Z2-9]{4}$/);
  });
  it("come in a set of eight that are all different", () => {
    const codes = newBackupCodes();
    expect(codes).toHaveLength(8);
    expect(new Set(codes).size).toBe(8);
  });
  it("hash the same however they're typed", () => {
    expect(hashBackupCode("abcd-efgh")).toBe(hashBackupCode("ABCD EFGH"));
    expect(hashBackupCode("ABCD-EFGH")).not.toBe(hashBackupCode("ABCD-EFGJ"));
  });
  it("are told apart from 6-digit app codes", () => {
    expect(looksLikeBackupCode("abcd-efgh")).toBe(true);
    expect(looksLikeBackupCode("123456")).toBe(false);
    expect(looksLikeBackupCode("12345678")).toBe(true);
    expect(normalizeBackupCode(" ab cd-ef gh ")).toBe("ABCDEFGH");
  });
});
