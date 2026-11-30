import { sharedAccess } from "@/lib/interviews/shares";
import { settle } from "@/lib/interviews/store";
import { loadInterviewReport } from "@/lib/interviews/reportData";
import { interviewReportBlocks } from "@/lib/interviews/reportBlocks";
import { reportFilename } from "@/lib/research/report";
import { renderPdf } from "@/lib/research/reportPdf";
import { audit } from "@/lib/audit";

export const runtime = "nodejs";

/**
 * The PDF of a shared report, for a reviewer who has entered the emailed code. Checked on every request (not revoked, not
 * expired, code entered in this browser). The reviewer's address is printed in the page footer, so a copy that gets passed
 * on can be traced back.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const access = await sharedAccess(token);
  if (!access || !access.verified) return Response.json({ error: "Open the report from your link and enter the emailed code first." }, { status: 403 });

  const loaded = await loadInterviewReport(await settle(access.test), { includeAnswers: access.share.includeAnswers, sharedBy: access.share.sharedByName });
  if (!loaded) return Response.json({ error: "The report isn't available." }, { status: 409 });
  const brand = { ...loaded.brand, docRef: `${loaded.brand.docRef} · shared with ${access.share.email}` };
  const body = await renderPdf(interviewReportBlocks(loaded.data), brand);
  await audit({ organizationId: access.share.organizationId, userId: null, name: access.share.email }, "interview.report_downloaded", `${access.share.email} downloaded the shared report for ${loaded.data.candidate}`, { type: "interview", id: access.share.testId });
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${reportFilename(`Assessment report ${loaded.data.candidate}`, "pdf")}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
