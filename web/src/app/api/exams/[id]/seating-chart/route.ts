import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { requireApiAdmin } from "@/server/auth/guards";
import {
  getExamAllocationSummary,
  getRoomWiseChartData,
} from "@/server/services/allocation.service";
import { getExamById } from "@/server/services/exam.service";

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

    const [exam, summary, rooms] = await Promise.all([
      getExamById(id),
      getExamAllocationSummary(id),
      getRoomWiseChartData(id, { roomId, classId }),
    ]);

    return NextResponse.json({ exam, summary, rooms });
  } catch (err) {
    return jsonError(err);
  }
}
