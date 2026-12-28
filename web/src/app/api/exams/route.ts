import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { ValidationError } from "@/lib/errors";
import { parsePositiveIntParam } from "@/lib/utils";
import { examSchema, extractFieldErrors } from "@/lib/validation/schemas";
import { requireApiAdmin } from "@/server/auth/guards";
import { createExam, listExams } from "@/server/services/exam.service";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await requireApiAdmin();
    const sp = req.nextUrl.searchParams;
    const result = await listExams({
      q: sp.get("q") ?? undefined,
      date: sp.get("date") ?? undefined,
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
    const parsed = examSchema.safeParse(body);
    if (!parsed.success) {
      throw new ValidationError(
        "Please fix the highlighted errors.",
        extractFieldErrors(parsed.error)
      );
    }
    const created = await createExam(parsed.data);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}
