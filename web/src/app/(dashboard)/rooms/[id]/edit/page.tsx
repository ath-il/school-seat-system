import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shared/page-header";
import { RoomForm } from "@/components/modules/room-form";
import { NotFoundError } from "@/lib/errors";
import { getRoomById } from "@/server/services/room.service";

export const dynamic = "force-dynamic";

export default async function EditRoomPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let room;
  try {
    room = await getRoomById(id);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }

  return (
    <div>
      <PageHeader
        title={`Edit Room — ${room.roomName}`}
        description="Update the room name."
      />
      <RoomForm mode="edit" initialData={room} />
    </div>
  );
}
