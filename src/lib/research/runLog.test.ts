import { describe, expect, it } from "vitest";
import { pence, runQuality, summariseRuns, type RunRow } from "./runLog";
import type { ResearchAnswer } from "./types";

const pt = (verified: boolean, untracedFigures?: string[]) => ({ heading: "h", text: "t", citations: [], verified, untracedFigures });
const answer = (points: ReturnType<typeof pt>[], confidence: ResearchAnswer["confidence"] = "high"): ResearchAnswer => ({
  shortAnswer: "a", points, caveats: [], followUps: [], confidence, taxYear: null, sources: [], relatedLessons: [], model: "m", generatedAt: "",
});

describe("runQuality", () => {
  it("marks a fully verified, high-confidence answer strong", () => {
    expect(runQuality("answered", "sonnet", answer([pt(true), pt(true)])).mark).toBe("strong");
  });
  it("downgrades to good for an untraced figure or lower confidence", () => {
    expect(runQuality("answered", "sonnet", answer([pt(true, ["£5"])])).mark).toBe("good");
    expect(runQuality("answered", "sonnet", answer([pt(true)], "medium")).mark).toBe("good");
  });
  it("marks check up to a third unverified and weak beyond", () => {
    expect(runQuality("answered", "sonnet", answer([pt(true), pt(true), pt(false)])).mark).toBe("check");
    expect(runQuality("answered", "sonnet", answer([pt(true), pt(false)])).mark).toBe("weak");
  });
  it("marks reused routes and failures", () => {
    expect(runQuality("answered", "library", answer([pt(true)])).mark).toBe("reused");
    expect(runQuality("failed", null, null).mark).toBe("none");
    expect(runQuality("no_sources", null, null).mark).toBe("none");
  });
});

describe("summariseRuns", () => {
  const row = (over: Partial<RunRow>): RunRow => ({ status: "answered", route: "sonnet", costMicros: 0, durationMs: 1, level: 2, mark: "strong", ...over });
  it("separates free reuse from fresh cost", () => {
    const s = summariseRuns([row({ route: "instant", level: 1, mark: "reused" }), row({ costMicros: 62_500 }), row({ costMicros: 125_000, level: 3 })]);
    expect(s.runs).toBe(3);
    expect(s.freePct).toBe(33);
    expect(s.freshRuns).toBe(2);
    expect(s.freshAvgPence).toBeCloseTo(pence(93_750), 5);
    expect(s.byLevel.map((l) => l.level)).toEqual([1, 2, 3]);
    expect(s.byMark.reused).toBe(1);
  });
  it("handles no runs", () => {
    expect(summariseRuns([]).avgPence).toBe(0);
  });
});

describe("pence", () => {
  it("converts stored micros to pence at the budget's rate", () => {
    expect(pence(62_500)).toBeCloseTo(5, 5);
  });
});
