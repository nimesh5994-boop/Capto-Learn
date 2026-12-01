/*
 * Figure check for Ask Capto. A real quote can sit under a sentence that says something different, so beyond
 * "is the quote on the page" we also check that every figure the answer states (money, percentages, dates,
 * day/month/year periods) appears somewhere in the evidence: the cited quotes, the cited source's full text, or
 * the user's own question. A figure that appears in none of them was not taken from the sources.
 * Pure (no I/O), so it is unit-tested.
 */

const MONTHS = "january|february|march|april|may|june|july|august|september|october|november|december";
const NUMBER_WORDS = "one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve";

/** Figures worth checking in a piece of text, normalised so "£12,570" and "12570" match. */
export function extractFigures(text: string): string[] {
  const found = new Set<string>();
  const t = text.replace(/ /g, " ");
  // Money: £12,570  £1.5m  £50k
  for (const m of t.matchAll(/£\s?(\d[\d,]*(?:\.\d+)?)\s?(m|bn|k)?/gi)) found.add(`£${m[1].replace(/,/g, "")}${(m[2] ?? "").toLowerCase()}`);
  // Percentages: 20%  7.5 per cent
  for (const m of t.matchAll(/(\d+(?:\.\d+)?)\s?(?:%|per ?cent)/gi)) found.add(`${m[1]}%`);
  // Dates: 31 January 2027, 6 April, 5 April 2026
  for (const m of t.matchAll(new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(${MONTHS})(?:\\s+(\\d{4}))?`, "gi"))) found.add(`${Number(m[1])} ${m[2].toLowerCase()}${m[3] ? ` ${m[3]}` : ""}`);
  // Periods: 30 days, 9 months and 1 day, 6 years, 4 weeks (digits or words)
  for (const m of t.matchAll(new RegExp(`\\b(\\d+|${NUMBER_WORDS})[- ](day|week|month|year)s?\\b`, "gi"))) found.add(`${m[1].toLowerCase()} ${m[2].toLowerCase()}`);
  return [...found];
}

function normalise(s: string): string {
  return s
    .toLowerCase()
    .replace(/ /g, " ")
    .replace(/[‐‑‒–—―]/g, "-")
    .replace(/(\d),(\d{3})/g, "$1$2")
    .replace(/\s+/g, " ");
}

/** Does `figure` (as produced by extractFigures) occur in `evidence`? Tolerant of commas, "per cent", ordinals and word numbers. */
export function figureInEvidence(figure: string, evidence: string): boolean {
  const ev = normalise(evidence);
  if (figure.startsWith("£")) {
    const m = figure.match(/^£([\d.]+)(m|bn|k)?$/);
    if (!m) return false;
    const [, n, unit] = m;
    const forms = [new RegExp(`£\\s?${n.replace(".", "\\.")}\\s?${unit ?? "(?![\\d])"}`, "i")];
    if (unit === "m") forms.push(new RegExp(`£\\s?${n}\\s?million`, "i"));
    if (unit === "bn") forms.push(new RegExp(`£\\s?${n}\\s?billion`, "i"));
    if (unit === "k") forms.push(new RegExp(`£\\s?${n}\\s?thousand`, "i"));
    return forms.some((r) => r.test(ev));
  }
  if (figure.endsWith("%")) {
    const n = figure.slice(0, -1).replace(".", "\\.");
    return new RegExp(`(?<![\\d.])${n}\\s?(?:%|per ?cent)`, "i").test(ev);
  }
  const date = figure.match(new RegExp(`^(\\d+) (${MONTHS})(?: (\\d{4}))?$`));
  if (date) {
    const [, d, mon, y] = date;
    return new RegExp(`(?<!\\d)${d}(?:st|nd|rd|th)?\\s+${mon}${y ? `\\s+${y}` : ""}`, "i").test(ev);
  }
  const period = figure.match(/^(\S+) (day|week|month|year)$/);
  if (period) {
    const [, q, unit] = period;
    const digit = /^\d+$/.test(q);
    const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
    const alt = digit ? (words[Number(q)] ?? null) : String(words.indexOf(q));
    const forms = [q, ...(alt && alt !== "-1" ? [alt] : [])];
    return forms.some((f) => new RegExp(`(?<![\\d.])${f}[- ]${unit}s?\\b`, "i").test(ev));
  }
  return ev.includes(normalise(figure));
}

/**
 * Figures in `text` that appear in none of the evidence strings. Empty means every figure the text states can be
 * traced to a quote, a source or the question.
 */
export function unsupportedFigures(text: string, evidence: string[]): string[] {
  const joined = evidence.join("\n");
  return extractFigures(text).filter((f) => !figureInEvidence(f, joined));
}
