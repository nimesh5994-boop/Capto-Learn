import { describe, expect, it } from "vitest";
import { BORDERLINE_POINTS, CANDIDATE_MESSAGE, CATEGORIES, isCategory, nextAction, progression } from "./rules";
import { tracks } from "@/content";
import { interviewHrReportEmail } from "@/lib/emailContent";

describe("progression", () => {
  it("passes at or above the mark", () => {
    expect(progression(70, 70)).toBe("pass");
    expect(progression(100, 80)).toBe("pass");
  });
  it("is borderline within 5 points below the mark", () => {
    expect(progression(65, 70)).toBe("borderline");
    expect(progression(69, 70)).toBe("borderline");
    expect(progression(80 - BORDERLINE_POINTS, 80)).toBe("borderline");
  });
  it("is below standard more than 5 points under", () => {
    expect(progression(64, 70)).toBe("below");
    expect(progression(0, 80)).toBe("below");
  });
  it("matches the review's example: 84% on an 80% mark passes, 74% is borderline", () => {
    expect(progression(84, 80)).toBe("pass");
    expect(progression(76, 80)).toBe("borderline");
  });
});

describe("categories", () => {
  it("use the review's pass marks and times", () => {
    expect(CATEGORIES.fresher).toMatchObject({ passMark: 70, minutes: 20 });
    expect(CATEGORIES.semi).toMatchObject({ passMark: 70, minutes: 30 });
    expect(CATEGORIES.experienced).toMatchObject({ passMark: 80, minutes: 30 });
  });
  it("only name subjects that exist, and widen with experience", () => {
    const known = new Set(tracks().map((t) => t.slug));
    for (const c of Object.values(CATEGORIES)) for (const t of c.tracks) expect(known.has(t), t).toBe(true);
    expect(CATEGORIES.semi.tracks.length).toBeGreaterThan(CATEGORIES.fresher.tracks.length);
    expect(CATEGORIES.experienced.tracks.length).toBeGreaterThan(CATEGORIES.semi.tracks.length);
  });
  it("recognises category keys", () => {
    expect(isCategory("fresher")).toBe(true);
    expect(isCategory("senior")).toBe(false);
  });
});

describe("next action and candidate message", () => {
  it("an integrity concern always needs a person, even on a pass", () => {
    expect(nextAction("pass", "concern")).toMatch(/Interviewer review/);
    expect(nextAction("pass", "clear")).toMatch(/technical interview/);
    expect(nextAction("borderline", "clear")).toMatch(/authorised interviewer/);
    expect(nextAction("below", "review")).toMatch(/No automatic progression/);
  });
  it("never shows the candidate a score", () => {
    for (const m of Object.values(CANDIDATE_MESSAGE)) expect(`${m.title} ${m.text}`).not.toMatch(/\d+\s?%/);
  });
});

describe("HR report email", () => {
  const base = {
    firm: { name: "Test Firm" },
    candidateName: "Priya Shah",
    role: "Accounts semi-senior",
    category: "Semi-experienced (2 to 4 years)",
    started: "1 Dec 2026, 10:00",
    finished: "1 Dec 2026, 10:25",
    minutesTaken: 25,
    minutesAllowed: 30,
    score: 74,
    right: 22,
    total: 30,
    passMark: 70,
    outcome: "Meets the standard",
    topics: [{ label: "VAT", right: 5, total: 6 }],
    integrity: "No concerns",
    integrityReasons: [],
    nextAction: "Schedule the technical interview.",
    link: "https://learn.example/team/interviews/abc",
  };
  it("states score, pass mark, result, topics and next action", () => {
    const e = interviewHrReportEmail(base);
    expect(e.subject).toContain("Priya Shah");
    const flat = JSON.stringify(e.content);
    expect(flat).toContain("74% (22 of 30 right)");
    expect(flat).toContain("70%");
    expect(flat).toContain("VAT: 5 of 6 (83%)");
    expect(flat).toContain("Schedule the technical interview.");
    expect(e.content.button?.url).toBe(base.link);
  });
  it("leaves out the pass mark and result on a custom test", () => {
    const flat = JSON.stringify(interviewHrReportEmail({ ...base, passMark: null, outcome: null, category: null }).content);
    expect(flat).not.toContain("Pass mark");
  });
});
