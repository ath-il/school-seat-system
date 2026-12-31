import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { ValidationError } from "@/lib/errors";
import {
  benchOverrideSchema,
  extractFieldErrors,
} from "@/lib/validation/schemas";
import { requireApiAdmin } from "@/server/auth/guards";
import {
  listExamBenchOverrides,
  upsertExamBenchOverride,
} from "@/server/services/override.service";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const roomId = req.nextUrl.searchParams.get("roomId") ?? undefined;
    const items = await listExamBenchOverrides(id, roomId);
    return NextResponse.json({ items });
  } catch (err) {
    return jsonError(err);
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireApiAdmin();
    const { id } = await context.params;
    const body = await req.json();
    const parsed = benchOverrideSchema.safeParse(body);
    if (!parsed.success) {
      throw new ValidationError(
        "Please fix the highlighted errors.",
        extractFieldErrors(parsed.error)
      );
    }
    const updated = await upsertExamBenchOverride(
      id,
      parsed.data.benchId,
      parsed.data.overrideCapacity
    );
    return NextResponse.json(updated);
  } catch (err) {
    return jsonError(err);
  }
}
