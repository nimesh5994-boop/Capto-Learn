import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword, verifyPasswordOrDummy } from "./password";

describe("verifyPasswordOrDummy", () => {
  it("accepts the right password and rejects a wrong one for a real account", async () => {
    const hash = await hashPassword("correct horse battery");
    expect(await verifyPasswordOrDummy("correct horse battery", hash)).toBe(true);
    expect(await verifyPasswordOrDummy("wrong", hash)).toBe(false);
    expect(await verifyPassword("correct horse battery", hash)).toBe(true);
  });

  it("answers false when there is no account, and still does the full-cost hashing work", async () => {
    const hash = await hashPassword("anything at all");
    const t0 = Date.now();
    await verifyPasswordOrDummy("x", hash);
    const real = Date.now() - t0;
    await verifyPasswordOrDummy("warm the dummy hash", undefined); // the first call also creates the throwaway hash
    const t1 = Date.now();
    expect(await verifyPasswordOrDummy("x", undefined)).toBe(false);
    const missing = Date.now() - t1;
    // Same order of magnitude as a real check (not an instant return); generous bounds so a slow machine doesn't flake.
    expect(missing).toBeGreaterThan(real * 0.4);
  }, 30_000);
});
