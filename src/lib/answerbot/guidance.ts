import "server-only";
/*
 * Fetches the stored guidance an answer is built from: HMRC and GOV.UK pages from the knowledge base, the verified
 * rates dataset, and Capto lessons. All local reads: no network, no AI.
 */
import { allLessons, getLesson } from "@/content";
import { lessonPlainText } from "@/lib/learning/flashcards";
import { loadDocuments, rankDocuments } from "@/lib/kb/search";
import { rankPassages, splitPassages } from "@/lib/research/passages";
import { verifiedRateSources } from "@/lib/research/verifiedRates";
import type { GuidanceDoc } from "./compose";

export async function storedGuidance(question: string, guidanceQuery: string, taxYear: string | null): Promise<GuidanceDoc[]> {
  const out: GuidanceDoc[] = [];
  const urls = await rankDocuments([{ text: guidanceQuery }, { text: question }], 4).catch(() => [] as string[]);
  const pages = await loadDocuments(urls).catch(() => []);
  pages.forEach((p, i) => out.push({ id: `S${i + 1}`, kind: "official", url: p.url, title: p.title, publisher: p.publisher, updatedAt: p.updatedAt, text: p.text }));
  verifiedRateSources(`${question} ${guidanceQuery}`, taxYear ?? "").forEach((v, i) => out.push({ id: `V${i + 1}`, kind: "official", url: v.url, title: v.title, publisher: v.publisher, text: v.text }));
  const docs = allLessons().flatMap((r) => splitPassages(lessonPlainText(r.lesson), 1200).map((text) => ({ sourceId: r.id, text: `${r.lesson.title}. ${text}` })));
  const ids: string[] = [];
  for (const p of rankPassages(docs, `${question} ${guidanceQuery}`)) if (p.score > 4 && !ids.includes(p.sourceId) && ids.length < 2) ids.push(p.sourceId);
  ids.forEach((id, i) => {
    const ref = getLesson(id)!;
    out.push({ id: `L${i + 1}`, kind: "lesson", url: `/learn/${id}`, title: `${ref.lesson.title} (${ref.track.title})`, publisher: "Capto Learn lesson", text: lessonPlainText(ref.lesson) });
  });
  return out;
}
