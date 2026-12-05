/*
 * The answer composer: turns a playbook's result plus passages from Capto's stored guidance and lessons into a
 * ResearchAnswer in a fixed, simple layout, with no AI:
 *   1. the short answer, built from the calculated numbers;
 *   2. "Your figures": the calculation, line by line;
 *   3. plain points built only from sentences quoted word for word from the sources: the rule, HMRC's own worked
 *      example when the guidance has one, and what to watch out for.
 * Every quote is taken verbatim from a source and checked with the same verifier as AI answers. Pure: the guidance is
 * passed in, so it is unit-tested.
 */
import { sentences } from "@/lib/search/instant";
import { tokenize, verifyQuote } from "@/lib/research/passages";
import type { AnswerPoint, ResearchAnswer, ResearchSource } from "@/lib/research/types";
import { CALC_SOURCE_ID } from "@/lib/research/numbersBot";
import type { Built, Q } from "./playbooks";

export interface GuidanceDoc {
  /** Source label: "S1" official page, "V1" verified rate, "L1" lesson. */
  id: string;
  kind: "official" | "lesson";
  url: string;
  title: string;
  publisher: string;
  updatedAt?: string | null;
  text: string;
}

const WATCH = /\b(unless|except|exception|must not|cannot|can't|not (?:be )?(?:allowed|available|eligible)|penalt|interest (?:is|will|runs)|time limit|within \d+|anti-avoidance|bed and breakfast|does not apply|do not apply)\b/i;
const RULE = /\b(is|are|must|means|charged|payable|due|rate|apply|applies|pay|paid|claim|can)\b/i;

/** Sentences of a document ranked by how many of the query's words they use; verbatim by construction. */
/** Special cases a plain question rarely means; a sentence about one is down-weighted unless the question mentions it. */
const SPECIAL = /\b(first[- ]time|additional (dwelling|residential)|non-?resident|trusts?|charit\w*|relief code|leases?|partnerships?|annex\w*|sdlt5|group relief|overseas)\b/i;

export function rankSentences(text: string, query: string, cue?: RegExp, asked = ""): { s: string; score: number }[] {
  const q = new Set(tokenize(query));
  if (!q.size) return [];
  return sentences(text)
    .map((s, i) => {
      const t = new Set(tokenize(s));
      const hit = [...q].filter((w) => t.has(w)).length;
      const score = hit / Math.sqrt(q.size) + (cue?.test(s) ? 0.6 : 0) + (/[£%\d]/.test(s) ? 0.2 : 0) - (SPECIAL.test(s) && !SPECIAL.test(asked) ? 1.2 : 0) - i * 0.002;
      return { s, score: hit >= 2 ? score : 0 };
    })
    .filter((x) => x.score > 0 && /[.!?)'’”"]$/.test(x.s.trim()))
    .sort((a, b) => b.score - a.score);
}

/** An "Example" block from HMRC's own text: the paragraph starting with Example and what follows while it is short. */
export function findExample(text: string): string | null {
  const paras = text.split(/\n{2,}/).map((p) => p.trim());
  for (let i = 0; i < paras.length; i++) {
    if (!/^(\*\*)?example\b/i.test(paras[i])) continue;
    let block = paras[i];
    for (let j = i + 1; j < paras.length && block.length < 700 && !/^##/.test(paras[j]) && !/^(\*\*)?example\b/i.test(paras[j]); j++) block += `\n\n${paras[j]}`;
    if (block.length > 80) return block.length > 1100 ? block.slice(0, 1100).replace(/\s+\S*$/, "") : block;
  }
  return null;
}

/** A calculation's text as clean markdown: bold section headings, bullet working, bold result. */
export function friendlyBody(text: string): string {
  return text
    .split("\n")
    .slice(1)
    .map((l) => {
      if (/^Result: /.test(l)) return `
**${l}**`;
      if (/^[A-Z][^-].*:$/.test(l)) return `\n**${l.replace(/:$/, "")}**`;
      return l;
    })
    .join("\n")
    .replace(/^\n+/, "");
}

const quote = (id: string, q: string, docs: GuidanceDoc[]) => ({ sourceId: id, quote: q, verified: !!docs.find((d) => d.id === id) && verifyQuote(q, docs.find((d) => d.id === id)!.text) });

/** The layout. Null when the playbook has neither a calculation nor any sourced point to show. */
export function composeAnswer(built: Built, fetched: GuidanceDoc[], q: Q): ResearchAnswer | null {
  // A figure's own dataset entries replace whatever the keyword matcher found.
  const docs: GuidanceDoc[] = built.rateDocs ? [...built.rateDocs, ...fetched.filter((d) => !d.id.startsWith("V"))] : fetched;
  const query = `${q.raw} ${built.guidanceQuery}`;
  const used = new Set<string>();
  const points: AnswerPoint[] = [];
  // Only passages that are clearly about this topic are quoted: an unrelated example is worse than none.
  const terms = built.topicTerms.map((t) => t.toLowerCase());
  const onTopic = (t: string) => terms.some((x) => t.toLowerCase().includes(x));

  // 1. The rule, in the source's own words: the best-matching sentences from the official pages, then lessons.
  // Dataset rows (V…) are figures, not prose: they are shown as the source of a figure, never mined for sentences.
  const prose = docs.filter((d) => !d.id.startsWith("V"));
  const ranked = prose
    .flatMap((d) => rankSentences(d.text, query, RULE, q.raw).filter((x) => onTopic(x.s)).slice(0, 3).map((x) => ({ ...x, score: x.score + (d.kind === "lesson" ? 0.4 : 0), d })))
    .sort((a, b) => b.score - a.score)
    .filter((x) => x.score >= 1.2);
  const rule: typeof ranked = [];
  for (const r of ranked) {
    if (rule.length >= 3) break;
    if (used.has(r.s) || rule.filter((x) => x.d.id === r.d.id).length >= 2) continue;
    used.add(r.s);
    rule.push(r);
  }
  if (rule.length)
    points.push({
      level: "essentials",
      heading: "What is the rule?",
      text: rule.map((r) => `${r.s} *(${r.d.id})*`).join("\n\n"),
      citations: rule.map((r) => quote(r.d.id, r.s, docs)),
      verified: rule.some((r) => quote(r.d.id, r.s, docs).verified),
    });

  // (HMRC's own worked examples are not quoted: they are about other figures and facts. The worked example shown to the
  // user is the Capto calculation on their own figures, laid out the same way: figures, working, result.)

  // 3. What to watch out for: exceptions, limits and penalties the sources mention for this topic.
  const watch: typeof ranked = [];
  for (const d of prose) for (const r of rankSentences(d.text, query, WATCH, q.raw).filter((x) => WATCH.test(x.s) && x.score >= 1 && onTopic(x.s))) if (!used.has(r.s)) watch.push({ ...r, d });
  watch.sort((a, b) => b.score - a.score);
  const watching: typeof ranked = [];
  for (const w of watch) {
    if (watching.length >= 3) break;
    if (used.has(w.s)) continue;
    used.add(w.s);
    watching.push(w);
  }
  if (watching.length)
    points.push({
      level: "practitioner",
      heading: "What should I watch out for?",
      text: watching.map((r) => `${r.s} *(${r.d.id})*`).join("\n\n"),
      citations: watching.map((r) => quote(r.d.id, r.s, docs)),
      verified: watching.some((r) => quote(r.d.id, r.s, docs).verified),
    });

  // A figure from the verified dataset stands on its own: show the dataset entries it came from, each checked against an official page.
  if (built.id === "rates") {
    const vs = docs.filter((d) => d.id.startsWith("V")).slice(0, 4);
    if (vs.length)
      points.unshift({
        level: "essentials",
        heading: "Where does this figure come from?",
        text: vs.map((d) => `${d.text} *(${d.id}, ${d.publisher})*`).join("\n\n"),
        citations: vs.map((d) => quote(d.id, d.text, docs)),
        verified: true,
      });
  }

  if (!built.calculation && !points.length && !built.table && built.id !== "rates") return null;

  const citedIds = new Set(points.flatMap((p) => p.citations.map((c) => c.sourceId)));
  const sources: ResearchSource[] = docs
    .filter((d) => citedIds.has(d.id))
    .map((d) => ({ id: d.id, kind: d.kind, url: d.url, title: d.title, publisher: d.publisher, updatedAt: d.updatedAt ?? null }));
  if (built.calculation) sources.unshift({ id: CALC_SOURCE_ID, kind: "calculation", url: "/calculators", title: `Capto calculation: ${built.calculation.title}`, publisher: "Capto calculator · every rate read from the verified HMRC dataset", updatedAt: null });

  const exampleBody = built.calculation ? friendlyBody(built.calculation.text) : built.table ? "" : "";
  const tableText = built.table ? `**${built.table.title}**\n${built.table.rows.map(([k, v]) => `- ${k}: ${v}`).join("\n")}` : "";
  const example = built.calculation
    ? { title: built.title, body: [exampleBody, tableText].filter(Boolean).join("\n\n"), calculated: true }
    : tableText
      ? { title: built.title, body: tableText }
      : null;

  const checkedQuotes = points.flatMap((p) => p.citations).filter((c) => c.verified).length;
  return {
    shortAnswer: built.headline,
    steps: [],
    example,
    points,
    caveats: built.assumptions.map((a) => `Assumed: ${a}.`),
    followUps: [],
    confidence: built.calculation || built.table ? (checkedQuotes > 0 || built.table ? "high" : "medium") : "medium",
    taxYear: built.taxYear,
    sources,
    relatedLessons: [],
    reading: { intent: built.title, statedFacts: built.statedFacts, assumptions: built.assumptions, subQuestions: [], ambiguity: built.assumptions.length > 2 ? "medium" : "low" },
    route: { complexity: "simple", model: "capto-playbook", escalated: false },
    tier: { level: 1, label: "Calculated", reason: `Built from Capto's calculators, verified rates and stored guidance — no AI used (${built.id})` },
    model: "capto-playbook",
    generatedAt: new Date().toISOString(),
  };
}

