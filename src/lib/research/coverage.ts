/*
 * Coverage check for Ask Capto, run in code (no AI, no cost) after the sources are gathered and before the expensive
 * answer is written. For each issue the question was split into, it asks how many of that issue's distinctive words
 * appear anywhere in the passages about to be sent. When no issue is covered at all, paying for a long drafted answer
 * would buy a page of "not covered", so the caller stops early. Issues that look uncovered are also passed to the
 * writer so it says so plainly instead of padding. Pure, so it is unit-tested.
 */

const STOP = new Set(
  "about above after again against also another because been before being between both brings cannot could does doing done during each from have having here into just made make many more most much must only other over same shall should some such than that their them then there these they this those through under until upon very want were what when where which while will with without would your client clients tax uk"
    .split(" ")
);

/** Lowercase, drop a trailing plural/ing/ed so "dividends" matches "dividend" and "loaned" matches "loan". */
function stem(w: string): string {
  return w.replace(/(ings|ing|ied|ies|ed|es|s)$/, (m) => (m === "ies" || m === "ied" ? "y" : "")).replace(/(.)\1$/, "$1");
}

/** The distinctive words of a piece of text: 4+ letters, not a common word, stemmed, de-duplicated. */
export function keyTerms(text: string): string[] {
  const out = new Set<string>();
  for (const w of text.toLowerCase().match(/[a-z][a-z0-9'’-]{3,}/g) ?? []) {
    if (STOP.has(w)) continue;
    const s = stem(w.replace(/['’]s$/, ""));
    if (s.length >= 3) out.add(s);
  }
  return [...out];
}

export interface IssueCoverage {
  issue: string;
  /** 0–1: share of the issue's distinctive words found in the passages. */
  share: number;
}

export interface Coverage {
  issues: IssueCoverage[];
  /** Issues whose share is below COVERED. */
  uncovered: string[];
  /** True when there were issues to check and none reached HARDLY. */
  none: boolean;
}

/** An issue counts as covered at or above this share of its words. */
export const COVERED = 0.4;
/** Below this share an issue is treated as not touched by the passages at all. */
export const HARDLY = 0.2;

/** Word-by-word coverage of each issue by the passages that will be sent to the writer. */
export function checkCoverage(issues: string[], passageText: string): Coverage {
  const haystack = new Set(keyTerms(passageText));
  // Stems also match as prefixes of longer passage words ("dividend" in "dividends"), cheaply, via a joined string.
  const flat = passageText.toLowerCase();
  const scored: IssueCoverage[] = [];
  for (const issue of issues.map((i) => i.trim()).filter(Boolean)) {
    const terms = keyTerms(issue);
    if (!terms.length) continue;
    const hit = terms.filter((t) => haystack.has(t) || flat.includes(t)).length;
    scored.push({ issue, share: hit / terms.length });
  }
  return {
    issues: scored,
    uncovered: scored.filter((s) => s.share < COVERED).map((s) => s.issue),
    none: scored.length > 0 && scored.every((s) => s.share < HARDLY),
  };
}

/**
 * Stop before drafting only when every issue is untouched AND no calculation was run (a calculation is itself an
 * answer to a figures question). Deliberately conservative: a false stop costs the user an answer.
 */
export function shouldStopBeforeDrafting(c: Coverage, hasCalculation: boolean): boolean {
  return c.none && !hasCalculation;
}

/** Added to the writer's prompt when some issues look uncovered, so the answer says so instead of padding. */
export function coverageNote(c: Coverage): string {
  if (!c.uncovered.length) return "";
  return `A word check found little in the passages about: ${c.uncovered.map((u) => `"${u}"`).join("; ")}. Answer from the passages only; where they genuinely do not cover one of these, say so in one sentence, list it in not_covered, and do not pad or fill it from memory.`;
}
