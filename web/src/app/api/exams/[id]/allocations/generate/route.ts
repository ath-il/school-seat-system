import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { ValidationError } from "@/lib/errors";
import {
  allocationRequestSchema,
  extractFieldErrors,
} from "@/lib/validation/schemas";
import { requireApiAdmin } from "@/server/auth/guards";
import { generateAllocationsForExam } from "@/server/services/allocation.service";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const body = await req.json().catch(() => ({}));
    const parsed = allocationRequestSchema.safeParse(body);
    if (!parsed.success) {
      throw new ValidationError(
        "Invalid room selection.",
        extractFieldErrors(parsed.error)
      );
    }
    const result = await generateAllocationsForExam(id, {
      replaceExisting: false,
      roomIds: parsed.data.roomIds,
    });
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}
