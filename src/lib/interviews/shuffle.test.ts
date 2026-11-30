import { describe, expect, it } from "vitest";
import { tracks, trackLessons } from "@/content";
import { canShuffleOptions, optionOrder } from "./rules";

const opts = ["Net VAT to pay", "Total sales", "Total purchases", "EU acquisitions"];

describe("canShuffleOptions", () => {
  it("allows ordinary options, including ones that merely say both or neither", () => {
    expect(canShuffleOptions(opts)).toBe(true);
    expect(canShuffleOptions(["Both zero-rated", "Both standard-rated", "Neither", "Only above £10,000"])).toBe(true);
  });
  it("refuses options that point at each other", () => {
    expect(canShuffleOptions(["Box 1", "Box 4", "Box 5", "All of the above"])).toBe(false);
    expect(canShuffleOptions(["Yes", "No", "None of the above", "Not sure"])).toBe(false);
    expect(canShuffleOptions(["A", "B", "Both A and B", "Neither"])).toBe(false);
    expect(canShuffleOptions(["Salary", "Dividends", "Interest", "All of them"])).toBe(false);
    expect(canShuffleOptions(["(a) First", "(b) Second", "(c) Third", "(d) Fourth"])).toBe(false);
  });
});

describe("optionOrder", () => {
  it("is a permutation of the options", () => {
    const order = optionOrder("test-1", "lesson#q1", opts);
    expect([...order].sort()).toEqual([0, 1, 2, 3]);
  });
  it("is the same every time for the same test and question", () => {
    expect(optionOrder("test-1", "lesson#q1", opts)).toEqual(optionOrder("test-1", "lesson#q1", opts));
  });
  it("differs between tests, so an answer key from one candidate doesn't fit another", () => {
    const orders = new Set(Array.from({ length: 40 }, (_, i) => optionOrder(`test-${i}`, "lesson#q1", opts).join("")));
    expect(orders.size).toBeGreaterThan(10); // 24 possible orders; 40 candidates should use many of them
  });
  it("puts the correct option where the candidate sees it, and maps a click back to the original number", () => {
    const correct = 2;
    for (let t = 0; t < 30; t++) {
      const order = optionOrder(`test-${t}`, "lesson#q1", opts);
      const shown = order.map((i) => opts[i]);
      const clickedPosition = shown.indexOf(opts[correct]);
      // What the server stores for that click is the original index of the correct answer.
      expect(order[clickedPosition]).toBe(correct);
    }
  });
  it("leaves position-dependent questions as written", () => {
    expect(optionOrder("test-1", "lesson#q2", ["Box 1", "Box 4", "Box 5", "All of the above"])).toEqual([0, 1, 2, 3]);
  });
});

describe("across the real question bank", () => {
  const all = tracks().flatMap((t) => trackLessons(t.slug).flatMap((r) => r.lesson.quiz.map((q) => ({ key: `${r.id}#${q.id}`, options: q.options }))));
  it("always gives a valid permutation, and only a handful of questions are left unshuffled", () => {
    let fixed = 0;
    for (const q of all) {
      const order = optionOrder("a-test", q.key, q.options);
      expect([...order].sort((a, b) => a - b)).toEqual(q.options.map((_, i) => i));
      if (!canShuffleOptions(q.options)) fixed++;
    }
    expect(all.length).toBeGreaterThan(900);
    expect(fixed).toBeLessThan(10);
  });
  it("moves the options on almost every shufflable question for a given candidate", () => {
    const moved = all.filter((q) => canShuffleOptions(q.options) && optionOrder("a-test", q.key, q.options).some((v, i) => v !== i)).length;
    const shufflable = all.filter((q) => canShuffleOptions(q.options)).length;
    expect(moved / shufflable).toBeGreaterThan(0.9); // 1 in 24 chance a 4-option question stays in order
  });
});
