import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { requireApiAdmin } from "@/server/auth/guards";
import { clearAllocationsForExam } from "@/server/services/allocation.service";

export const dynamic = "force-dynamic";

export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const result = await clearAllocationsForExam(id);
    return NextResponse.json({
      deletedCount: result.deletedCount,
      message:
        result.deletedCount > 0
          ? `Cleared ${result.deletedCount} seat allocation(s) for ${result.examSubject}.`
          : "No allocations existed for this exam.",
    });
  } catch (err) {
    return jsonError(err);
  }
}
