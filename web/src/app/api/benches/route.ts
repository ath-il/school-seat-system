import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { ValidationError } from "@/lib/errors";
import { parsePositiveIntParam } from "@/lib/utils";
import { benchSchema, extractFieldErrors } from "@/lib/validation/schemas";
import { requireApiAdmin } from "@/server/auth/guards";
import { createBench, listBenches } from "@/server/services/bench.service";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await requireApiAdmin();
    const sp = req.nextUrl.searchParams;
    const result = await listBenches({
      roomId: sp.get("roomId") ?? undefined,
      page: parsePositiveIntParam(sp.get("page"), 1),
      pageSize: parsePositiveIntParam(sp.get("pageSize"), 25, { max: 100 }),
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
    const parsed = benchSchema.safeParse(body);
    if (!parsed.success) {
      throw new ValidationError(
        "Please fix the highlighted errors.",
        extractFieldErrors(parsed.error)
      );
    }
    const created = await createBench(parsed.data);
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}
