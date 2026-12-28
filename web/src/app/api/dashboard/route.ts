import { NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { requireApiAdmin } from "@/server/auth/guards";
import { getDashboardSummary } from "@/server/services/dashboard.service";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireApiAdmin();
    const summary = await getDashboardSummary();
    return NextResponse.json(summary);
  } catch (err) {
    return jsonError(err);
  }
}
