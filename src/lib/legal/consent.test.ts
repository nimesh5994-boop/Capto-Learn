import { describe, expect, it } from "vitest";
import { LEGAL_VERSION } from "@/content/legal/config";
import { acceptedTerms, needsConsent } from "./consent";

describe("consent", () => {
  it("asks anyone who has not accepted the current version", () => {
    expect(needsConsent(null)).toBe(true);
    expect(needsConsent(undefined)).toBe(true);
    expect(needsConsent("2020-01-01")).toBe(true);
    expect(needsConsent(LEGAL_VERSION)).toBe(false);
  });

  it("reads the sign-up checkbox", () => {
    const on = new FormData();
    on.set("acceptTerms", "on");
    expect(acceptedTerms(on)).toBe(true);
    expect(acceptedTerms(new FormData())).toBe(false);
  });
});
