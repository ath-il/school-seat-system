import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { requireApiAdmin } from "@/server/auth/guards";
import {
  getTimetableSessionOverview,
  listTimetableOptions,
} from "@/server/services/timetable.service";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await requireApiAdmin();
    const sp = req.nextUrl.searchParams;
    const date = sp.get("date") ?? undefined;
    const session = sp.get("session") ?? undefined;

    const [options, overview] = await Promise.all([
      listTimetableOptions(),
      getTimetableSessionOverview({ date, session }),
    ]);

    return NextResponse.json({ options, overview });
  } catch (err) {
    return jsonError(err);
  }
}
