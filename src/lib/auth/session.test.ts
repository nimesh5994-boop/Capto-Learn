import { beforeAll, describe, expect, it, vi } from "vitest";
import { SignJWT } from "jose";

const jar = new Map<string, string>();
vi.mock("next/headers", () => ({
  cookies: async () => ({ set: (name: string, value: string) => jar.set(name, value), get: (name: string) => (jar.has(name) ? { value: jar.get(name) } : undefined), delete: (name: string) => jar.delete(name) }),
}));

import { createSession, decrypt, readSession, SESSION_COOKIE_NAME } from "./session";

beforeAll(() => {
  process.env.SESSION_SECRET = "test-secret-test-secret-test-secret-123";
});

describe("session version", () => {
  it("carries the version it was created with", async () => {
    await createSession({ userId: "u1", organizationId: "o1", version: 3 });
    expect(await readSession()).toEqual({ userId: "u1", organizationId: "o1", version: 3 });
  });

  it("treats a token from before versions existed as version 0, so nobody is signed out by the rollout", async () => {
    const old = await new SignJWT({ userId: "u1", organizationId: "o1" }).setProtectedHeader({ alg: "HS256" }).setExpirationTime("1h").sign(new TextEncoder().encode(process.env.SESSION_SECRET));
    expect(await decrypt(old)).toEqual({ userId: "u1", organizationId: "o1", version: 0 });
  });

  it("rejects a token signed with a different secret or tampered with", async () => {
    await createSession({ userId: "u1", organizationId: "o1", version: 1 });
    const token = jar.get(SESSION_COOKIE_NAME)!;
    expect(await decrypt(token + "x")).toBeNull();
    const forged = await new SignJWT({ userId: "u1", organizationId: "o1", v: 99 }).setProtectedHeader({ alg: "HS256" }).setExpirationTime("1h").sign(new TextEncoder().encode("another-secret-another-secret-12345"));
    expect(await decrypt(forged)).toBeNull();
  });
});
