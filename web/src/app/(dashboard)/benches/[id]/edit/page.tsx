import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { BenchForm } from "@/components/modules/bench-form";
import { NotFoundError } from "@/lib/errors";
import { getBenchById } from "@/server/services/bench.service";
import { listAllRoomOptions } from "@/server/services/room.service";

export const dynamic = "force-dynamic";

export default async function EditBenchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let bench;
  try {
    bench = await getBenchById(id);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }
  const rooms = await listAllRoomOptions();

  return (
    <div>
      <PageHeader
        title={`Edit ${bench.roomName} — Bench ${bench.benchNumber}`}
        description="Update bench room, number, or seating capacity (1–3)."
      />
      <BenchForm mode="edit" rooms={rooms} initialData={bench} />
    </div>
  );
}
