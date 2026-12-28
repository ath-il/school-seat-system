import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { ValidationError } from "@/lib/errors";
import { examSchema, extractFieldErrors } from "@/lib/validation/schemas";
import { requireApiAdmin } from "@/server/auth/guards";
import {
  deleteExam,
  getExamById,
  updateExam,
} from "@/server/services/exam.service";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const item = await getExamById(id);
    return NextResponse.json(item);
  } catch (err) {
    return jsonError(err);
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = examSchema.safeParse(body);
    if (!parsed.success) {
      throw new ValidationError(
        "Please fix the highlighted errors.",
        extractFieldErrors(parsed.error)
      );
    }
    const updated = await updateExam(id, parsed.data);
    return NextResponse.json(updated);
  } catch (err) {
    return jsonError(err);
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const result = await deleteExam(id);
    return NextResponse.json({
      message: `Exam '${result.subject}' deleted.`,
    });
  } catch (err) {
    return jsonError(err);
  }
}
