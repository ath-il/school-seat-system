import { PageHeader } from "@/components/shared/page-header";
import { BenchForm } from "@/components/modules/bench-form";
import { listAllRoomOptions } from "@/server/services/room.service";

export const dynamic = "force-dynamic";

export default async function NewBenchPage() {
  const rooms = await listAllRoomOptions();

  return (
    <div>
      <PageHeader
        title="Add Bench"
        description="Add a bench with capacity between 1 and 3 students."
      />
      <BenchForm mode="create" rooms={rooms} />
    </div>
  );
}
