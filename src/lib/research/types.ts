/* Shapes stored in research_queries.answer and rendered by the Ask Capto page. Pure types. */

/** "calculation" = a result computed by Capto's tax calculators from the verified HMRC rates dataset. */
export type SourceKind = "official" | "lesson" | "professional" | "calculation";

export interface ResearchSource {
  /** "S1", "S2"… — the label the model cites. */
  id: string;
  kind: SourceKind;
  url: string;
  title: string;
  /** e.g. "HMRC internal manual", "GOV.UK guidance", "Capto Learn lesson". */
  publisher: string;
  /** ISO date the publisher last changed the page, when known. */
  updatedAt?: string | null;
}

export interface Citation {
  sourceId: string;
  quote: string;
  /** True only when the quote was found word-for-word in the fetched source text. */
  verified: boolean;
}

export type AnswerLevel = "essentials" | "practitioner" | "expert";

export interface AnswerStep {
  /** Markdown. */
  text: string;
  citations: Citation[];
  verified: boolean;
  /** Figures (money, %, dates, periods) in the text that appear in no quote, cited source or the question. */
  untracedFigures?: string[];
}

export interface AnswerPoint {
  /** How deep this point goes; answers written before levels existed have none (shown at practitioner level). */
  level?: AnswerLevel;
  heading: string;
  /** Markdown. */
  text: string;
  citations: Citation[];
  /** At least one verified citation backs this point. */
  verified: boolean;
  /** Figures (money, %, dates, periods) in the text that appear in no quote, cited source or the question. */
  untracedFigures?: string[];
}

export interface ProfessionalNote {
  summary: string;
  links: { url: string; title: string; citedText: string }[];
}

/** How the question was read before researching it: shown to the user so a misreading is visible. */
export interface QuestionReading {
  intent: string;
  /** Facts the user stated, treated as true. */
  statedFacts: string[];
  /** What the planner assumed where the question was silent. */
  assumptions: string[];
  /** The separate issues the answer was told to cover. */
  subQuestions: string[];
  ambiguity: "low" | "medium" | "high";
  /** A question worth asking the user when the reading is uncertain. */
  clarifying?: string;
}

export interface ResearchAnswer {
  shortAnswer: string;
  /** Numbered practical steps, for "how do I…" questions. */
  steps?: AnswerStep[];
  /** A worked illustration (e.g. a journal as Dr/Cr). Not quote-checked: it applies the cited points. */
  example?: { title: string; body: string; /** Built on a Capto calculation (code + verified rates). */ calculated?: boolean; /** Figures in a calculated example that trace to neither the calculation nor the question. */ untracedFigures?: string[] } | null;
  points: AnswerPoint[];
  caveats: string[];
  followUps: string[];
  confidence: "high" | "medium" | "low";
  taxYear: string | null;
  sources: ResearchSource[];
  /** Capto Learn lessons worth studying for this topic: `${track}/${lesson}`. */
  relatedLessons: { id: string; title: string; track: string }[];
  professional?: ProfessionalNote | null;
  /** Set when this answer was reused from the firm's answer library rather than researched fresh. */
  reuse?: { libraryId: string; originalDate: string; sourcesChecked: number; approvedBy?: string; approvedAt?: string } | null;
  /** Set when this answer is a Capto topic brief (written overnight, shared across firms). */
  brief?: { id: string; area: string; writtenAt: string; sourcesChecked: number } | null;
  /** Set when the question bot served this from what it has learned (Level 1, no AI). */
  learned?: { id: string; learnedAt: string } | null;
  /** Which bot level answered: 1 Instant (local, no AI), 2 Standard (cited AI answer), 3 Expert research. */
  tier?: { level: 1 | 2 | 3; label: string; reason: string } | null;
  /** Which model wrote the answer and why (cost routing). */
  route?: { complexity: "simple" | "complex"; model: string; escalated: boolean } | null;
  /** Issues from the question the sources found could not answer, as listed by the answer itself. */
  notCovered?: string[];
  /** Set when part of the question was uncovered and a follow-up search + rewrite was tried: issues searched for, and how many stayed uncovered. */
  gapFill?: { issues: string[]; before: number; after: number } | null;
  /** How the question was read (intent, stated facts, assumptions, issues to cover). */
  reading?: QuestionReading | null;
  /** Set when the answer came from Ask Capto's audit mode (audit lessons, checked key dates, FRC pages; never reused or learned). */
  mode?: "audit" | null;
  /** Set when the checker flagged problems and the answer was rewritten once: how many flagged points before and after. */
  repair?: { before: number; after: number } | null;
  /** Set when the reviewer bot found problems of fit (stated facts, issues covered, example consistency, relevance). */
  review?: { issues: number; resolved: boolean; notes: string[] } | null;
  model: string;
  generatedAt: string;
}
