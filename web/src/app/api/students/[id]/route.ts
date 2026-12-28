import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { ValidationError } from "@/lib/errors";
import { extractFieldErrors, studentSchema } from "@/lib/validation/schemas";
import { requireApiAdmin } from "@/server/auth/guards";
import {
  deleteStudent,
  getStudentById,
  updateStudent,
} from "@/server/services/student.service";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const item = await getStudentById(id);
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
    const parsed = studentSchema.safeParse(body);
    if (!parsed.success) {
      throw new ValidationError(
        "Please fix the highlighted errors.",
        extractFieldErrors(parsed.error)
      );
    }
    const updated = await updateStudent(id, parsed.data);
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
    const result = await deleteStudent(id);
    return NextResponse.json({
      message: `Student '${result.name}' deleted.`,
    });
  } catch (err) {
    return jsonError(err);
  }
}
