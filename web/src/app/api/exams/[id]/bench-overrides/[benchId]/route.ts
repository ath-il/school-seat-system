import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { requireApiAdmin } from "@/server/auth/guards";
import { deleteExamBenchOverride } from "@/server/services/override.service";

export const dynamic = "force-dynamic";

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string; benchId: string }> }
) {
  try {
    await requireApiAdmin();
    const { id, benchId } = await context.params;
    const result = await deleteExamBenchOverride(id, benchId);
    return NextResponse.json({
      message: "Bench capacity override removed.",
      ...result,
    });
  } catch (err) {
    return jsonError(err);
  }
}
