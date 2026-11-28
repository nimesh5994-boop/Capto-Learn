import { beforeAll, describe, expect, it, vi } from "vitest";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import * as schema from "@/lib/db/schema";

// A throwaway in-memory database, so this never touches the developer's local data.
const holder: { db?: ReturnType<typeof drizzle<typeof schema>> } = {};
vi.mock("@/lib/db/client", () => ({ getDb: async () => holder.db }));
vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-forwarded-for": "203.0.113.9, 10.0.0.1" }) }));

import { blockedFor, clearLimit, clientIp, recordFailure } from "./rateLimit";

beforeAll(async () => {
  holder.db = drizzle(new PGlite(), { schema });
  await migrate(holder.db, { migrationsFolder: path.join(process.cwd(), "drizzle") });
}, 60_000);

const limit = { max: 3, windowSec: 600 };

describe("rate limit", () => {
  it("lets attempts through until the maximum is reached, then blocks with a wait time", async () => {
    const key = "t:block";
    expect(await blockedFor(key, limit)).toBe(0);
    await recordFailure(key, limit.windowSec);
    await recordFailure(key, limit.windowSec);
    expect(await blockedFor(key, limit)).toBe(0);
    await recordFailure(key, limit.windowSec);
    const wait = await blockedFor(key, limit);
    expect(wait).toBeGreaterThan(0);
    expect(wait).toBeLessThanOrEqual(600);
  });

  it("keeps keys separate", async () => {
    for (let i = 0; i < 3; i++) await recordFailure("t:a", limit.windowSec);
    expect(await blockedFor("t:a", limit)).toBeGreaterThan(0);
    expect(await blockedFor("t:b", limit)).toBe(0);
  });

  it("clearing a key lifts the block", async () => {
    for (let i = 0; i < 3; i++) await recordFailure("t:clear", limit.windowSec);
    expect(await blockedFor("t:clear", limit)).toBeGreaterThan(0);
    await clearLimit("t:clear");
    expect(await blockedFor("t:clear", limit)).toBe(0);
  });

  it("starts a fresh window once the old one has run out", async () => {
    for (let i = 0; i < 3; i++) await recordFailure("t:expire", 1);
    expect(await blockedFor("t:expire", { max: 3, windowSec: 1 })).toBeGreaterThan(0);
    await new Promise((r) => setTimeout(r, 1300));
    expect(await blockedFor("t:expire", { max: 3, windowSec: 1 })).toBe(0);
    await recordFailure("t:expire", 1);
    expect(await blockedFor("t:expire", { max: 3, windowSec: 1 })).toBe(0); // count restarted at 1, not 4
  });

  it("reads the visitor's IP from the first forwarded address", async () => {
    expect(await clientIp()).toBe("203.0.113.9");
  });
});
