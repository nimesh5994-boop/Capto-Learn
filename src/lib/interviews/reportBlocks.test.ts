import { describe, expect, it } from "vitest";
import { interviewReportBlocks, plainText, reportDocRef, type InterviewReportData } from "./reportBlocks";

const base: InterviewReportData = {
  id: "f8807a77-4e75-4e6b-85ce-e9afed266cbf",
  firm: "Test Firm",
  candidate: "Priya Shah",
  role: "Accounts semi-senior",
  category: "Semi-experienced",
  level: "Experienced",
  setUpBy: "QA Owner",
  started: "30 Nov 2026, 09:00",
  finished: "30 Nov 2026, 09:28",
  minutesTaken: 28,
  minutesAllowed: 30,
  score: 80,
  right: 16,
  total: 20,
  mcqPassMark: 70,
  combined: 62,
  outcome: "Below the standard",
  nextAction: "Review the result and decide the next step.",
  practical: { title: "Journals", percent: 34, marks: 7, max: 20, passMark: 60, items: [{ label: "Journal 1", given: "Dr Rent 500", expected: "Dr Rent 500", marks: 2, max: 2, how: "exact" }] },
  integrity: { label: "Worth asking about", reasons: ["Left the page twice"] },
  topics: [{ label: "VAT", right: 4, total: 5 }],
  levels: [{ label: "Foundation level", right: 5, total: 5 }],
  declaration: { name: "Priya Shah", at: "30 Nov 2026, 08:59", statements: ["I will not use AI tools"] },
  activity: [{ time: "09:00:00", label: "Started the test" }],
  answers: [{ n: 1, subject: "VAT", level: "Foundation", prompt: "What is **box 5**?", options: ["Net VAT", "Total sales"], correct: 0, given: 1 }],
};

const text = (blocks: ReturnType<typeof interviewReportBlocks>) => JSON.stringify(blocks);

describe("interviewReportBlocks", () => {
  it("starts with the candidate's name and the key facts", () => {
    const blocks = interviewReportBlocks(base);
    expect(blocks[0]).toEqual({ kind: "title", text: "Assessment report: Priya Shah" });
    const meta = blocks.filter((b) => b.kind === "meta").map((b) => (b.kind === "meta" ? `${b.label}=${b.value}` : ""));
    expect(meta).toContain("Candidate=Priya Shah");
    expect(meta).toContain("Reference=IV-F8807A77");
    expect(meta.some((m) => m.startsWith("Submitted=") && m.includes("28 of 30 minutes"))).toBe(true);
  });

  it("includes the results, practical marking, integrity and the confidentiality note", () => {
    const t = text(interviewReportBlocks(base));
    for (const s of ["80% (16 of 20 right)", "Practical: Journals", "34%", "Dr Rent 500", "Worth asking about", "Left the page twice", "Confidential", "Below the standard"]) expect(t).toContain(s);
  });

  it("marks each answer and flags the correct option and the candidate's choice", () => {
    const t = text(interviewReportBlocks(base));
    expect(t).toContain('"tag":"Incorrect"');
    expect(t).toContain("A. Net VAT  [correct answer]");
    expect(t).toContain("B. Total sales  [their answer]");
    expect(t).toContain("What is box 5?"); // markdown stripped
  });

  it("leaves the answers out when asked", () => {
    const t = text(interviewReportBlocks({ ...base, answers: null }));
    expect(t).not.toContain("Answers");
    expect(t).not.toContain("[correct answer]");
  });

  it("omits the practical and pass-mark details when there are none", () => {
    const t = text(interviewReportBlocks({ ...base, practical: null, mcqPassMark: null, combined: null, outcome: null }));
    expect(t).not.toContain("Practical:");
    expect(t).toContain("None set");
    expect(t).not.toContain("Combined score");
  });

  it("names who shared it, when it is being shared", () => {
    const meta = interviewReportBlocks({ ...base, sharedBy: "QA Owner" }).filter((b) => b.kind === "meta" && b.label === "Shared by");
    expect(meta).toHaveLength(1);
  });

  it("describes unanswered and skipped questions", () => {
    const t = text(interviewReportBlocks({ ...base, answers: [{ ...base.answers![0], given: null }, { ...base.answers![0], n: 2, given: -1 }] }));
    expect(t).toContain('"tag":"Not answered"');
    expect(t).toContain('"tag":"Skipped"');
  });
});

describe("plainText", () => {
  it("strips markdown, links and tables down to words", () => {
    expect(plainText("Is **VAT** [here](https://x.y) due?\n\n- one\n- two")).toBe("Is VAT here due? one two");
    expect(plainText("| a | b |")).toBe("a b");
  });
});

describe("reportDocRef", () => {
  it("is a short upper-case reference", () => {
    expect(reportDocRef("f8807a77-4e75-4e6b-85ce-e9afed266cbf")).toBe("IV-F8807A77");
  });
});
