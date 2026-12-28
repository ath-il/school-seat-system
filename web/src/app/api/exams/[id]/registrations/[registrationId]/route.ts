import { NextRequest, NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { requireApiAdmin } from "@/server/auth/guards";
import { removeRegistrationForExam } from "@/server/services/registration.service";

export const dynamic = "force-dynamic";

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string; registrationId: string }> }
) {
  try {
    await requireApiAdmin();
    const { id, registrationId } = await context.params;
    const result = await removeRegistrationForExam(id, registrationId);
    return NextResponse.json({
      message: `Removed '${result.studentName}' from ${result.examSubject}.`,
    });
  } catch (err) {
    return jsonError(err);
  }
}
