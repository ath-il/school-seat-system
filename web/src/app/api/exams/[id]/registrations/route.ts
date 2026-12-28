import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { ValidationError } from "@/lib/errors";
import {
  bulkRegistrationSchema,
  extractFieldErrors,
} from "@/lib/validation/schemas";
import { requireApiAdmin } from "@/server/auth/guards";
import {
  getExamRegistrationData,
  registerStudentsForExam,
} from "@/server/services/registration.service";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const data = await getExamRegistrationData(id);
    return NextResponse.json(data);
  } catch (err) {
    return jsonError(err);
  }
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = bulkRegistrationSchema.safeParse(body);
    if (!parsed.success) {
      throw new ValidationError(
        "Please select at least one student to register.",
        extractFieldErrors(parsed.error)
      );
    }
    const result = await registerStudentsForExam(id, parsed.data.studentIds);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}
