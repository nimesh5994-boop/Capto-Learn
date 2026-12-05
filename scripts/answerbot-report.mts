/*
 * Runs the 100-question set through the no-AI answer bots against the local knowledge base and prints how each is
 * answered. Free: no AI call. Usage: npx tsx --conditions=react-server scripts/answerbot-report.mts [--full]
 */
import { config } from "dotenv";
config({ path: ".env.local" });
if (/^postgres(ql)?:\/\//.test(process.env.DATABASE_URL ?? "")) {
  console.error("Refusing: run against the local database only.");
  process.exit(1);
}
const { playbookAnswer } = await import("../src/lib/answerbot/index.ts");
const { QUESTIONS_100 } = await import("../src/lib/answerbot/questions100.ts");
const full = process.argv.includes("--full");
const stats: Record<string, { n: number; ok: number }> = {};
let answered = 0;
let ms = 0;
for (const [i, x] of QUESTIONS_100.entries()) {
  const t = Date.now();
  const r = await playbookAnswer(x.q, new Date("2026-12-05T10:00:00Z")).catch((e) => { console.error("ERR", x.q, e); return null; });
  ms += Date.now() - t;
  const got = r?.playbook ?? "ai";
  const s = (stats[x.expect] ??= { n: 0, ok: 0 });
  s.n++;
  if (got === x.expect) s.ok++;
  if (r) answered++;
  const a = r?.answer;
  console.log(`\n${String(i + 1).padStart(3)}. [${x.expect}→${got}] ${x.q}`);
  if (a) {
    console.log(`     ${a.shortAnswer}`);
    console.log(`     points: ${a.points.map((p) => `${p.heading} (${p.citations.filter((c) => c.verified).length}/${p.citations.length})`).join(" | ") || "none"} · sources ${a.sources.map((s) => s.id).join(",")} · ${a.confidence}`);
    if (full) for (const p of a.points) console.log(`       ▸ ${p.heading}: ${p.text.replace(/\n+/g, " ").slice(0, 300)}`);
  }
}
console.log("\n=== SUMMARY ===");
for (const [k, v] of Object.entries(stats)) console.log(`${k.padEnd(16)} ${v.ok}/${v.n}`);
console.log(`answered without AI: ${answered}/${QUESTIONS_100.length} · avg ${Math.round(ms / QUESTIONS_100.length)}ms · cost £0`);
process.exit(0);
