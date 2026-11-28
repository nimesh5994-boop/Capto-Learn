import { beforeEach, describe, expect, it } from "vitest";
import { openSecret, sealSecret } from "./secretBox";

beforeEach(() => {
  process.env.SESSION_SECRET = "test-secret-test-secret-test-secret-123";
  delete process.env.TOTP_SECRET_KEY;
});

describe("secretBox", () => {
  it("round-trips, and never stores the plain text", () => {
    const sealed = sealSecret("JBSWY3DPEHPK3PXP");
    expect(sealed).not.toContain("JBSWY3DPEHPK3PXP");
    expect(openSecret(sealed)).toBe("JBSWY3DPEHPK3PXP");
  });
  it("seals the same text differently each time", () => {
    expect(sealSecret("same")).not.toBe(sealSecret("same"));
  });
  it("returns null for tampered values", () => {
    const sealed = sealSecret("secret");
    const parts = sealed.split(".");
    parts[2] = Buffer.from("x".repeat(6)).toString("base64url");
    expect(openSecret(parts.join("."))).toBeNull();
    expect(openSecret("garbage")).toBeNull();
  });
  it("can't be opened with a different key", () => {
    const sealed = sealSecret("secret");
    process.env.TOTP_SECRET_KEY = "a-different-key-a-different-key-12345";
    expect(openSecret(sealed)).toBeNull();
  });
});
