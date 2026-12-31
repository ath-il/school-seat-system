import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { ValidationError } from "@/lib/errors";
import {
  examClassesSchema,
  extractFieldErrors,
} from "@/lib/validation/schemas";
import { requireApiAdmin } from "@/server/auth/guards";
import { updateExamEligibleClasses } from "@/server/services/timetable.service";

export const dynamic = "force-dynamic";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = examClassesSchema.safeParse(body);
    if (!parsed.success) {
      throw new ValidationError(
        "Please fix the highlighted errors.",
        extractFieldErrors(parsed.error)
      );
    }
    const result = await updateExamEligibleClasses(id, parsed.data.classIds);
    return NextResponse.json(result);
  } catch (err) {
    return jsonError(err);
  }
}
