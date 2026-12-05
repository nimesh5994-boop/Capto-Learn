import "server-only";
import type { ResearchAnswer } from "@/lib/research/types";
import { composeAnswer } from "./compose";
import { readFacts } from "./facts";
import { storedGuidance } from "./guidance";
import { pickPlaybook, type Q } from "./playbooks";

/**
 * The no-AI answer: a rule-based bot recognises the question, reads its figures, runs the calculators and builds the
 * answer from the stored guidance. Null when no playbook fits, so the question moves up to the AI levels.
 */
export async function playbookAnswer(question: string, now: Date = new Date()): Promise<{ answer: ResearchAnswer; playbook: string } | null> {
  const q: Q = { raw: question, lower: question.toLowerCase(), facts: readFacts(question), now };
  const built = pickPlaybook(q);
  if (!built) return null;
  const docs = await storedGuidance(question, built.guidanceQuery, built.taxYear);
  const answer = composeAnswer(built, docs, q);
  return answer ? { answer, playbook: built.id } : null;
}
