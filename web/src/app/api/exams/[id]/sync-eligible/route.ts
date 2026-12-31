import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { requireApiAdmin } from "@/server/auth/guards";
import { syncEligibleClassStudentsToExam } from "@/server/services/timetable.service";

export const dynamic = "force-dynamic";

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const result = await syncEligibleClassStudentsToExam(id);
    return NextResponse.json(result);
  } catch (err) {
    return jsonError(err);
  }
}
