import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { ValidationError } from "@/lib/errors";
import { extractFieldErrors, quickStudentSchema } from "@/lib/validation/schemas";
import { requireApiAdmin } from "@/server/auth/guards";
import { createQuickStudent } from "@/server/services/student.service";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    await requireApiAdmin();
    const body = await req.json();
    const parsed = quickStudentSchema.safeParse(body);
    if (!parsed.success) {
      throw new ValidationError(
        "Please fix the highlighted errors.",
        extractFieldErrors(parsed.error)
      );
    }
    const created = await createQuickStudent(parsed.data);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}
