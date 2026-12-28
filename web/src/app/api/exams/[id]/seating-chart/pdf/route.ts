import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { slugifyFilename } from "@/lib/serialize";
import { requireApiAdmin } from "@/server/auth/guards";
import {
  getExamAllocationSummary,
  getRoomWiseChartData,
} from "@/server/services/allocation.service";
import { getExamById } from "@/server/services/exam.service";
import { buildSeatingChartPdf } from "@/server/services/pdf.service";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const sp = req.nextUrl.searchParams;
    const roomId = sp.get("roomId") ?? undefined;
    const classId = sp.get("classId") ?? undefined;

    const [exam, summary, roomsData] = await Promise.all([
      getExamById(id),
      getExamAllocationSummary(id),
      getRoomWiseChartData(id, { roomId, classId }),
    ]);

    const pdfBuffer = await buildSeatingChartPdf(exam, roomsData, summary);
    const filename = `seating-chart-${slugifyFilename(`${exam.subject}-${exam.examDate}`)}.pdf`;

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    return jsonError(err);
  }
}
