import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { ValidationError } from "@/lib/errors";
import { bulkBenchSchema, extractFieldErrors } from "@/lib/validation/schemas";
import { requireApiAdmin } from "@/server/auth/guards";
import { bulkCreateBenches } from "@/server/services/bench.service";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    await requireApiAdmin();
    const body = await req.json();
    const parsed = bulkBenchSchema.safeParse(body);
    if (!parsed.success) {
      throw new ValidationError(
        "Please fix the highlighted errors.",
        extractFieldErrors(parsed.error)
      );
    }
    const result = await bulkCreateBenches(parsed.data);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    return jsonError(err);
  }
}
