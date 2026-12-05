/*
 * The fact reader: pulls the user's own facts out of a question with plain rules (no AI): amounts, dates, year ends,
 * tax years, miles and what each amount is "about" (profit, salary, dividend, loan, price…). Pure and unit-tested.
 */

export interface Amount {
  value: number;
  /** Character offsets of the match in the question. */
  start: number;
  end: number;
}

export interface Facts {
  amounts: Amount[];
  /** Full dates found, ISO. */
  dates: { iso: string; start: number; end: number }[];
  /** "March 2026" style month ends, ISO last day of the month. */
  monthEnds: { iso: string; start: number; end: number }[];
  /** Explicit tax year ("2025/26") or null. */
  taxYear: string | null;
  miles: number | null;
  /** Year end stated as a full date ("year end 31 March 2026", "year ended 30 Nov 2025", "YE 31/03/2026"). */
  yearEnd: string | null;
}

const MONTHS: Record<string, number> = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
const MONTH_RE = "jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?";

const pad = (n: number) => String(n).padStart(2, "0");
const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const monthNo = (s: string) => MONTHS[s.slice(0, 3).toLowerCase()];

function validIso(y: number, m: number, d: number): string | null {
  if (!m || m < 1 || m > 12 || d < 1 || d > daysIn(y, m) || y < 1990 || y > 2100) return null;
  return `${y}-${pad(m)}-${pad(d)}`;
}

/** Money amounts: £120,000 · £120k · £1.5m · 120000 · 120,000 (bare numbers of 4+ digits that are not years, miles or %). */
export function parseAmounts(text: string): Amount[] {
  const out: Amount[] = [];
  const taken: [number, number][] = [];
  const overlaps = (s: number, e: number) => taken.some(([a, b]) => s < b && e > a);
  const mult = (u: string | undefined) => {
    const x = (u ?? "").toLowerCase();
    return x === "k" || x === "thousand" ? 1e3 : x === "m" || x === "million" ? 1e6 : x === "bn" || x === "billion" ? 1e9 : 1;
  };
  for (const m of text.matchAll(/£\s?(\d[\d,]*(?:\.\d+)?)\s*(k|m|bn|thousand|million|billion)?\b/gi)) {
    const v = parseFloat(m[1].replace(/,/g, "")) * mult(m[2]);
    if (Number.isFinite(v)) {
      out.push({ value: Math.round(v * 100) / 100, start: m.index!, end: m.index! + m[0].length });
      taken.push([m.index!, m.index! + m[0].length]);
    }
  }
  // "120k", "1.5m" with no pound sign.
  for (const m of text.matchAll(/(?<![\w£.])(\d+(?:\.\d+)?)\s?(k|m)\b(?!\w)/gi)) {
    const s = m.index!;
    const e = s + m[0].length;
    if (overlaps(s, e)) continue;
    out.push({ value: parseFloat(m[1]) * mult(m[2]), start: s, end: e });
    taken.push([s, e]);
  }
  for (const m of text.matchAll(/(?<![\d.£/-])(\d{1,3}(?:,\d{3})+|\d{4,})(?![\d/-])(?!\s*(?:miles?|%|months?|years?|days?|employees?|companies|weeks?|hours?|per cent))/gi)) {
    const s = m.index!;
    const e = s + m[0].length;
    if (overlaps(s, e)) continue;
    const v = parseFloat(m[1].replace(/,/g, ""));
    // A bare 4-digit number between 1990 and 2100 is a year, not money, unless it has a comma.
    if (!m[1].includes(",") && m[1].length === 4 && v >= 1990 && v <= 2100) continue;
    out.push({ value: v, start: s, end: e });
    taken.push([s, e]);
  }
  return out.sort((a, b) => a.start - b.start);
}

export function parseDates(text: string): { iso: string; start: number; end: number }[] {
  const out: { iso: string; start: number; end: number }[] = [];
  const taken: [number, number][] = [];
  const add = (iso: string | null, s: number, e: number) => {
    if (!iso || taken.some(([a, b]) => s < b && e > a)) return;
    out.push({ iso, start: s, end: e });
    taken.push([s, e]);
  };
  for (const m of text.matchAll(new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?(${MONTH_RE})\\.?,?\\s+(\\d{4})\\b`, "gi"))) add(validIso(+m[3], monthNo(m[2]), +m[1]), m.index!, m.index! + m[0].length);
  for (const m of text.matchAll(/\b(\d{1,2})[/.](\d{1,2})[/.](\d{4})\b/g)) add(validIso(+m[3], +m[2], +m[1]), m.index!, m.index! + m[0].length);
  for (const m of text.matchAll(/\b(\d{4})-(\d{2})-(\d{2})\b/g)) add(validIso(+m[1], +m[2], +m[3]), m.index!, m.index! + m[0].length);
  return out.sort((a, b) => a.start - b.start);
}

export function parseMonthEnds(text: string, skip: { start: number; end: number }[] = []): { iso: string; start: number; end: number }[] {
  const out: { iso: string; start: number; end: number }[] = [];
  for (const m of text.matchAll(new RegExp(`\\b(${MONTH_RE})\\.?,?\\s+(\\d{4})\\b`, "gi"))) {
    const s = m.index!;
    const e = s + m[0].length;
    if (skip.some((k) => s < k.end && e > k.start)) continue;
    const mo = monthNo(m[1]);
    const iso = validIso(+m[2], mo, mo ? daysIn(+m[2], mo) : 0);
    if (iso) out.push({ iso, start: s, end: e });
  }
  return out;
}

/** "2025/26", "2025-26", "2025/2026" → "2025/26". */
export function parseTaxYear(text: string): string | null {
  const m = text.match(/\b(20\d{2})\s*[/-]\s*(20)?(\d{2})\b/);
  if (!m) return null;
  const a = +m[1];
  const b = +m[3];
  return (a + 1) % 100 === b ? `${a}/${pad(b)}` : null;
}

export function parseMiles(text: string): number | null {
  const m = text.match(/(\d[\d,]*(?:\.\d+)?)\s*(k\s+)?(?:business\s+)?miles?\b/i);
  if (!m) return null;
  const v = parseFloat(m[1].replace(/,/g, "")) * (m[2] ? 1000 : 1);
  return Number.isFinite(v) ? v : null;
}

export function readFacts(question: string): Facts {
  const dates = parseDates(question);
  const monthEnds = parseMonthEnds(question, dates);
  // Year end: a full date or month-year following "year end/ended/ending", "YE", "period end", "accounting date".
  let yearEnd: string | null = null;
  const lower = question.toLowerCase();
  const cue = /(year[\s-]*end(?:ed|ing)?|\bye\b|period[\s-]*end(?:ed|ing)?|accounting (?:date|period)[^.?]{0,20}end(?:s|ed|ing)?|made up to|ending|ended)/g;
  for (const m of lower.matchAll(cue)) {
    const after = m.index! + m[0].length;
    const hit = [...dates, ...monthEnds].filter((d) => d.start >= after && d.start - after <= 20).sort((a, b) => a.start - b.start)[0];
    if (hit) {
      yearEnd = hit.iso;
      break;
    }
  }
  return { amounts: parseAmounts(question), dates, monthEnds, taxYear: parseTaxYear(question), miles: parseMiles(question), yearEnd };
}

/**
 * The amount most closely tied to a label ("profit", "dividend"…): the nearest amount within 40 characters after the
 * label, else within 30 characters before it. Null when none is close enough.
 */
const OWNER = /^\s*(?:(?:of|in|from|worth of)\s+)?(?:(?:a|an|the|my|his|her)\s+)?(salary|wages?|dividends?|interest|profits?|loans?|gains?|income|pension|rent)/i;

export function amountNear(question: string, facts: Facts, label: RegExp, used: Set<Amount> = new Set()): Amount | null {
  const re = new RegExp(label.source, label.flags.includes("g") ? label.flags : `${label.flags}g`);
  let best: { a: Amount; d: number } | null = null;
  for (const m of question.matchAll(re)) {
    const ls = m.index!;
    const le = ls + m[0].length;
    // An amount after the label ("loan of £18,000") beats one before it ("£18,000 loan"), however close.
    const free = facts.amounts.filter((a) => !used.has(a));
    // An amount that is clearly another thing's ("£30,000 salary", "£10,000 of dividends") is not this label's amount after it.
    const ownedElsewhere = (a: Amount) => {
      const f = question.slice(a.end).match(OWNER)?.[1];
      return !!f && !new RegExp(label.source, label.flags.replace("g", "")).test(f);
    };
    const after = free.filter((a) => a.start - le >= 0 && a.start - le <= 40 && !ownedElsewhere(a)).sort((x, y) => x.start - y.start)[0];
    const before = free.filter((a) => ls - a.end >= 0 && ls - a.end <= 30).sort((x, y) => y.end - x.end)[0];
    const hit = after ? { a: after, d: after.start - le } : before ? { a: before, d: 100 + (ls - before.end) } : null;
    if (hit && hit.d < (best?.d ?? Infinity)) best = hit;
  }
  return best?.a ?? null;
}

/** The first date near a cue word ("loan on 1 October 2025", "taken 1 Sept 2025"), else null. */
export function dateNear(question: string, facts: Facts, label: RegExp): string | null {
  const re = new RegExp(label.source, label.flags.includes("g") ? label.flags : `${label.flags}g`);
  let best: { iso: string; d: number } | null = null;
  for (const m of question.matchAll(re)) {
    const le = m.index! + m[0].length;
    for (const d of facts.dates) {
      const gap = d.start - le;
      const dist = gap >= 0 && gap <= 40 ? gap : m.index! - d.end >= 0 && m.index! - d.end <= 25 ? m.index! - d.end + 5 : Infinity;
      if (dist < (best?.d ?? Infinity)) best = { iso: d.iso, d: dist };
    }
  }
  return best?.iso ?? null;
}
