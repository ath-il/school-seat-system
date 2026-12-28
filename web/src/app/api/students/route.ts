import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { ValidationError } from "@/lib/errors";
import { parsePositiveIntParam } from "@/lib/utils";
import { extractFieldErrors, studentSchema } from "@/lib/validation/schemas";
import { requireApiAdmin } from "@/server/auth/guards";
import { createStudent, listStudents } from "@/server/services/student.service";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await requireApiAdmin();
    const sp = req.nextUrl.searchParams;
    const result = await listStudents({
      q: sp.get("q") ?? undefined,
      classId: sp.get("classId") ?? undefined,
      page: parsePositiveIntParam(sp.get("page"), 1),
      pageSize: parsePositiveIntParam(sp.get("pageSize"), 20, { max: 100 }),
    });
    return NextResponse.json(result);
  } catch (err) {
    return jsonError(err);
  }
}

export async function POST(req: NextRequest) {
  try {
    await requireApiAdmin();
    const body = await req.json();
    const parsed = studentSchema.safeParse(body);
    if (!parsed.success) {
      throw new ValidationError(
        "Please fix the highlighted errors.",
        extractFieldErrors(parsed.error)
      );
    }
    const created = await createStudent(parsed.data);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}
