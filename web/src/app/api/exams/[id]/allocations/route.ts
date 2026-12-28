import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { requireApiAdmin } from "@/server/auth/guards";
import { getExamAllocationSummary } from "@/server/services/allocation.service";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const summary = await getExamAllocationSummary(id);
    return NextResponse.json(summary);
  } catch (err) {
    return jsonError(err);
  }
}
