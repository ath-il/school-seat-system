import { PageHeader } from "@/components/shared/page-header";
import { RoomForm } from "@/components/modules/room-form";

export default function NewRoomPage() {
  return (
    <div>
      <PageHeader
        title="Add Room"
        description="Create a unique examination hall or classroom."
      />
      <RoomForm mode="create" />
    </div>
  );
}
