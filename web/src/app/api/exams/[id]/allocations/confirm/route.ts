import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { ValidationError } from "@/lib/errors";
import {
  allocationConfirmSchema,
  extractFieldErrors,
} from "@/lib/validation/schemas";
import { requireApiAdmin } from "@/server/auth/guards";
import { confirmAllocationsForExam } from "@/server/services/allocation.service";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = allocationConfirmSchema.safeParse(body);
    if (!parsed.success) {
      throw new ValidationError(
        "Please fix the highlighted errors.",
        extractFieldErrors(parsed.error)
      );
    }
    const result = await confirmAllocationsForExam(id, parsed.data);
    return NextResponse.json(result);
  } catch (err) {
    return jsonError(err);
  }
}
