import { describe, expect, it } from "vitest";
import { SOURCE_DOMAINS } from "@/content/types";
import { SEPARATE_SECTIONS } from "@/lib/learning/catalogue";
import { AREAS } from "@/lib/learning/placement";
import { subjectsFor } from "@/lib/learning/skillCheck";
import { AUDIT_KEY_DATES } from "./keyDates";

describe("audit key dates", () => {
  it("each cite an official source domain over https, and a distinct title", () => {
    const titles = new Set<string>();
    for (const d of AUDIT_KEY_DATES) {
      const u = new URL(d.source.url);
      expect(u.protocol).toBe("https:");
      expect((SOURCE_DOMAINS as readonly string[]).some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`))).toBe(true);
      expect(titles.has(d.title)).toBe(false);
      titles.add(d.title);
    }
  });
});

describe("audit as a separate section", () => {
  it("has its own skills-check area", () => {
    const area = AREAS.find((a) => a.key === "audit");
    expect(area?.tracks).toEqual(["audit"]);
  });
  it("is left out of the everything-else check, so people who don't do audit work aren't asked about it", () => {
    expect(SEPARATE_SECTIONS).toContain("audit");
    expect(subjectsFor("all")).not.toContain("audit");
  });
});
