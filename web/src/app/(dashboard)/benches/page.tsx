import Link from "next/link";
import { Armchair, Pencil, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { PaginationBar } from "@/components/shared/pagination-bar";
import { DeleteActionButton } from "@/components/shared/delete-action-button";
import { RoomBenchManager } from "@/components/modules/room-bench-manager";
import { listBenches } from "@/server/services/bench.service";
import { listAllRoomOptions } from "@/server/services/room.service";
import { parsePositiveIntParam } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function BenchesPage({
  searchParams,
}: {
  searchParams: Promise<{ roomId?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const roomId = sp.roomId?.trim() ?? "";
  const page = parsePositiveIntParam(sp.page, 1);

  const [data, rooms] = await Promise.all([
    listBenches({ roomId: roomId || undefined, page, pageSize: 25 }),
    listAllRoomOptions(),
  ]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Benches"
        description={
          <span>
            Configure benches per room (capacity 1–3). Total matching capacity:{" "}
            <strong className="text-foreground">
              {data.totalDisplayedCapacity} seat
              {data.totalDisplayedCapacity === 1 ? "" : "s"}
            </strong>
            .
          </span>
        }
        actions={
          <Button asChild>
            <Link href="/benches/new">
              <Plus className="h-4 w-4" />
              Add Bench
            </Link>
          </Button>
        }
      />

      <Card>
        <CardContent className="pt-5">
          <form
            method="GET"
            action="/benches"
            className="flex flex-wrap items-center gap-2"
          >
            <div className="w-56">
              <Select name="roomId" defaultValue={roomId}>
                <option value="">All Rooms</option>
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.roomName} ({r.totalCapacity} seats)
                  </option>
                ))}
              </Select>
            </div>
            <Button type="submit" size="sm">
              Select Room
            </Button>
            {roomId ? (
              <Button variant="outline" size="sm" asChild>
                <Link href="/benches">Show All Rooms</Link>
              </Button>
            ) : null}
          </form>
        </CardContent>
      </Card>

      {roomId ? (
        <RoomBenchManager
          rooms={rooms}
          selectedRoomId={roomId}
          benches={data.items}
        />
      ) : (
        <Card>
        <CardContent className="p-0">
          {data.items.length === 0 ? (
            <EmptyState
              icon={<Armchair className="h-6 w-6" />}
              title="No benches found"
              description={
                roomId
                  ? "No benches are configured in the selected room."
                  : "Add benches to define your examination seating capacity."
              }
              action={
                <Button size="sm" asChild>
                  <Link href="/benches/new">Add Bench</Link>
                </Button>
              }
            />
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Room</TableHead>
                    <TableHead>Bench Number</TableHead>
                    <TableHead>Capacity</TableHead>
                    <TableHead>Seat Positions Used</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.items.map((bench) => (
                    <TableRow key={bench.id}>
                      <TableCell className="font-medium">{bench.roomName}</TableCell>
                      <TableCell>Bench {bench.benchNumber}</TableCell>
                      <TableCell>
                        <Badge variant="info">
                          {bench.capacity}{" "}
                          {bench.capacity === 1 ? "Student" : "Students"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {bench.seatPositionsLabel}
                      </TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/benches/${bench.id}/edit`}>
                              <Pencil className="h-3.5 w-3.5" />
                              Edit
                            </Link>
                          </Button>
                          <DeleteActionButton
                            endpoint={`/api/benches/${bench.id}`}
                            title={`Delete ${bench.roomName} - Bench ${bench.benchNumber}?`}
                            description="Benches with existing seat allocations cannot be deleted until those allocations are cleared."
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <PaginationBar
                page={data.page}
                totalPages={data.totalPages}
                total={data.total}
                pageSize={data.pageSize}
                basePath="/benches"
                query={{ roomId: roomId || undefined }}
              />
            </>
          )}
        </CardContent>
      </Card>
      )}
    </div>
  );
}
