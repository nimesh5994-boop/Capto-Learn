import { and, eq } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import { interviewTests } from "@/lib/db/schema";
import { AccessError, authorize } from "@/lib/auth/dal";
import { actorOf, audit } from "@/lib/audit";
import { settle } from "@/lib/interviews/store";
import { loadInterviewReport } from "@/lib/interviews/reportData";
import { interviewReportBlocks } from "@/lib/interviews/reportBlocks";
import { reportFilename } from "@/lib/research/report";
import { renderPdf } from "@/lib/research/reportPdf";

export const runtime = "nodejs";

/**
 * Downloads a finished interview test's report as a PDF, in the firm's branding. PDF only, by design: a test result isn't
 * something to be edited. Only people who can manage interview tests in the same firm can download it. `answers=0` leaves out
 * the question-by-question answers.
 */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  let ctx;
  try {
    ctx = await authorize("interviews.manage");
  } catch (err) {
    if (err instanceof AccessError) return Response.json({ error: err.message }, { status: 403 });
    throw err;
  }
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return Response.json({ error: "Not found." }, { status: 404 });

  const db = await getDb();
  const [found] = await db.select().from(interviewTests).where(and(eq(interviewTests.id, id), eq(interviewTests.organizationId, ctx.org.id)));
  if (!found) return Response.json({ error: "Not found." }, { status: 404 });
  const loaded = await loadInterviewReport(await settle(found), { includeAnswers: new URL(req.url).searchParams.get("answers") !== "0" });
  if (!loaded) return Response.json({ error: "The report is available once the candidate has finished." }, { status: 409 });

  const body = await renderPdf(interviewReportBlocks(loaded.data), loaded.brand);
  await audit(actorOf(ctx), "interview.report_downloaded", `${ctx.user.name} downloaded the PDF report for ${loaded.data.candidate}`, { type: "interview", id });
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${reportFilename(`Assessment report ${loaded.data.candidate}`, "pdf")}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
