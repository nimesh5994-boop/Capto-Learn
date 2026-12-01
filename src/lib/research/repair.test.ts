import { describe, expect, it } from "vitest";
import { countProblems, repairNote, type Drafted } from "./engine";

type D = NonNullable<Drafted>;
const point = (verified: boolean, untracedFigures?: string[]) => ({ heading: "Rate", text: "t", citations: [], verified, untracedFigures });
const draft = (points: ReturnType<typeof point>[]): D => ({ out: {} as D["out"], points, steps: [], unverifiedShare: 0, model: "m" });

describe("countProblems", () => {
  it("counts unverified points and points with untraced figures, once each", () => {
    expect(countProblems(draft([point(true), point(false), point(true, ["£5"]), point(false, ["20%"])]))).toBe(3);
  });
  it("is zero for a clean draft", () => {
    expect(countProblems(draft([point(true), point(true)]))).toBe(0);
  });
});

describe("repairNote", () => {
  it("names each flagged point and the figures that could not be traced", () => {
    const note = repairNote(draft([point(true), point(false, ["£50000"])]));
    expect(note).toContain('Point 2 ("Rate")');
    expect(note).toContain("£50000");
    expect(note).not.toContain("Point 1");
  });
});
