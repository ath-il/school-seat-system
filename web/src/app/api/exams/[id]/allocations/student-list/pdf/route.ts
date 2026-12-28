import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { slugifyFilename } from "@/lib/serialize";
import { requireApiAdmin } from "@/server/auth/guards";
import { getStudentAllocationListRows } from "@/server/services/allocation.service";
import { getExamById } from "@/server/services/exam.service";
import { buildStudentAllocationListPdf } from "@/server/services/pdf.service";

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

    const [exam, listData] = await Promise.all([
      getExamById(id),
      getStudentAllocationListRows(id, { roomId, classId }),
    ]);

    const pdfBuffer = await buildStudentAllocationListPdf(
      exam,
      listData.rows,
      listData.roomName
    );
    const suffix = listData.roomName
      ? slugifyFilename(listData.roomName)
      : "all-rooms";
    const filename = `student-list-${slugifyFilename(`${exam.subject}-${exam.examDate}-${suffix}`)}.pdf`;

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
