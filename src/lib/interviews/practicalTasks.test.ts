import { describe, expect, it } from "vitest";
import { _checks, PRACTICAL_TASKS } from "./practicalTasks";
import { cleanAnswers, emptyAnswers, markPractical, overall, pickTask, taskMarks, type PracticalAnswers, type PracticalTask } from "./practical";

const sum = (lines: [string, number, number][], i: 1 | 2) => lines.reduce((s, l) => s + l[i], 0);

describe("task data ties up", () => {
  it("trial balances balance", () => {
    expect(sum(_checks.TB1, 1)).toBe(sum(_checks.TB1, 2));
    expect(sum(_checks.TB2, 1)).toBe(sum(_checks.TB2, 2));
  });

  it("the balancing retained earnings figure is a sensible credit", () => {
    expect(_checks.RE_BF2).toBeGreaterThan(0);
  });

  it("net assets equal share capital plus closing retained earnings (simple)", () => {
    expect(_checks.tb1.na).toBe(10000 + _checks.tb1.re);
  });

  it("net assets equal share capital plus closing retained earnings (complex)", () => {
    expect(_checks.tb2.na).toBe(50000 + _checks.tb2.re);
  });

  it("the profit after tax is the profit before tax less both tax charges", () => {
    expect(_checks.tb2.pat).toBe(_checks.tb2.pbt - _checks.tb2.ct - _checks.tb2.dtCharge);
  });

  it("every journal solution balances", () => {
    for (const t of PRACTICAL_TASKS)
      for (const j of t.journals)
        for (const s of j.solutions) {
          const d = s.filter((l) => l.side === "dr").reduce((n, l) => n + l.amount, 0);
          const c = s.filter((l) => l.side === "cr").reduce((n, l) => n + l.amount, 0);
          expect(d, `${t.id}/${j.id}`).toBe(c);
        }
  });

  it("every expected account is in the task's chart", () => {
    for (const t of PRACTICAL_TASKS)
      for (const j of t.journals)
        for (const s of j.solutions)
          for (const l of s) for (const a of l.accounts) expect(t.accounts, `${t.id}/${j.id}: ${a}`).toContain(a);
  });

  it("ids are unique within a task and tasks cover every kind", () => {
    for (const t of PRACTICAL_TASKS) {
      expect(new Set(t.journals.map((j) => j.id)).size).toBe(t.journals.length);
      expect(new Set(t.figures.map((f) => f.id)).size).toBe(t.figures.length);
    }
    expect(new Set(PRACTICAL_TASKS.map((t) => t.kind))).toEqual(new Set(["journals", "tb", "tb-complex"]));
  });
});

/** A candidate who answers everything exactly as the model answer. */
function perfect(task: PracticalTask): PracticalAnswers {
  const a = emptyAnswers();
  for (const j of task.journals) a.journals[j.id] = { lines: j.solutions[0].map((l) => ({ account: l.accounts[0], dr: l.side === "dr" ? l.amount : null, cr: l.side === "cr" ? l.amount : null })) };
  for (const f of task.figures) a.figures[f.id] = f.expected;
  return a;
}

describe("marking", () => {
  it("a model answer scores 100% on every task", () => {
    for (const t of PRACTICAL_TASKS) {
      const r = markPractical(t, perfect(t));
      expect(r.percent, t.id).toBe(100);
      expect(r.max).toBe(taskMarks(t));
    }
  });

  it("a blank paper scores nothing", () => {
    for (const t of PRACTICAL_TASKS) expect(markPractical(t, emptyAnswers()).marks).toBe(0);
  });

  it("gives partial marks for a journal with one wrong amount", () => {
    const t = PRACTICAL_TASKS.find((x) => x.id === "journals-kestrel")!;
    const a = perfect(t);
    a.journals.j4 = { lines: [{ account: "Irrecoverable debts expense", dr: 1200, cr: null }, { account: "Trade receivables", dr: null, cr: 1200 }] };
    const j4 = markPractical(t, a).journals.find((x) => x.id === "j4")!;
    expect(j4.how).toBe("partial");
    expect(j4.marks).toBeGreaterThan(0);
    expect(j4.marks).toBeLessThan(j4.max);
  });

  it("accepts an alternative account where one is allowed", () => {
    const t = PRACTICAL_TASKS.find((x) => x.id === "journals-kestrel")!;
    const a = perfect(t);
    a.journals.j6 = { lines: [{ account: "Inventory (balance sheet)", dr: 9400, cr: null }, { account: "Purchases", dr: null, cr: 9400 }] };
    expect(markPractical(t, a).journals.find((x) => x.id === "j6")!.how).toBe("correct");
  });

  it("an unbalanced debit-only answer cannot earn full marks", () => {
    const t = PRACTICAL_TASKS.find((x) => x.id === "journals-kestrel")!;
    const a = perfect(t);
    a.journals.j1 = { lines: [{ account: "Depreciation expense", dr: 3600, cr: null }] };
    const j1 = markPractical(t, a).journals.find((x) => x.id === "j1")!;
    expect(j1.marks).toBeLessThan(j1.max);
  });

  it("penalises a wrong extra line", () => {
    const t = PRACTICAL_TASKS.find((x) => x.id === "journals-kestrel")!;
    const a = perfect(t);
    a.journals.j1.lines.push({ account: "Bank", dr: 100, cr: null });
    const j1 = markPractical(t, a).journals.find((x) => x.id === "j1")!;
    expect(j1.marks).toBeLessThan(j1.max);
  });

  it("applies the own figure rule: a figure that follows from the candidate's earlier mistake still scores", () => {
    const t = PRACTICAL_TASKS.find((x) => x.id === "tb-harbour")!;
    const a = perfect(t);
    // Wrong cost of sales (forgot the opening inventory), but gross profit is right for that figure.
    const wrongCos = _checks.tb1.cos + 18200;
    a.figures.cos = wrongCos;
    a.figures.gp = 412000 - wrongCos;
    const r = markPractical(t, a);
    expect(r.figures.find((x) => x.id === "cos")!.how).toBe("wrong");
    expect(r.figures.find((x) => x.id === "gp")!.how).toBe("follow-through");
    expect(r.figures.find((x) => x.id === "gp")!.marks).toBe(r.figures.find((x) => x.id === "gp")!.max);
  });

  it("does not give a figure marks just for being something else", () => {
    const t = PRACTICAL_TASKS.find((x) => x.id === "tb-harbour")!;
    const a = perfect(t);
    a.figures.np = 1;
    expect(markPractical(t, a).figures.find((x) => x.id === "np")!.how).toBe("wrong");
  });
});

describe("cleaning answers", () => {
  const t = PRACTICAL_TASKS[0];
  it("keeps only known accounts and journals and turns amounts into numbers", () => {
    const a = cleanAnswers(t, { journals: { j1: { lines: [{ account: "Bank", dr: "1,200", cr: "" }, { account: "Not an account", dr: 5, cr: null }] }, zzz: { lines: [] } }, figures: { x: 1 } });
    expect(Object.keys(a.journals)).toEqual(t.journals.map((j) => j.id));
    expect(a.journals.j1.lines[0]).toEqual({ account: "Bank", dr: 1200, cr: null });
    expect(a.journals.j1.lines[1].account).toBe("");
  });
  it("copes with rubbish", () => {
    expect(() => cleanAnswers(t, "nonsense")).not.toThrow();
    expect(() => cleanAnswers(t, null)).not.toThrow();
  });
});

describe("choosing a task", () => {
  it("is stable for a seed and always of the right kind", () => {
    const a = pickTask(PRACTICAL_TASKS, "journals", "seed-1");
    expect(pickTask(PRACTICAL_TASKS, "journals", "seed-1")?.id).toBe(a?.id);
    expect(a?.kind).toBe("journals");
  });
  it("uses both journal tasks across seeds", () => {
    const ids = new Set(Array.from({ length: 40 }, (_, i) => pickTask(PRACTICAL_TASKS, "journals", `s${i}`)?.id));
    expect(ids.size).toBe(2);
  });
});

describe("overall result", () => {
  const marks = { mcq: 80, practical: 85 };
  it("passes only when both tests meet their marks", () => {
    expect(overall(84, 88, marks, 0.4).progression).toBe("pass");
  });
  it("is the review's example: 84% on an 80% test and 88% on an 85% test passes", () => {
    expect(overall(84, 88, marks, 0.4).progression).toBe("pass");
  });
  it("is borderline when one test is up to 5 points under and the other passes", () => {
    expect(overall(76, 90, marks, 0.4).progression).toBe("borderline");
    expect(overall(90, 81, marks, 0.4).progression).toBe("borderline");
  });
  it("is below standard when more than 5 under, or when both are under", () => {
    expect(overall(70, 90, marks, 0.4).progression).toBe("below");
    expect(overall(78, 83, marks, 0.4).progression).toBe("below");
  });
  it("a high combined score never offsets a failed test", () => {
    const r = overall(99, 70, marks, 0.4);
    expect(r.progression).toBe("below");
    expect(r.combined).toBe(Math.round(99 * 0.4 + 70 * 0.6));
  });
});
