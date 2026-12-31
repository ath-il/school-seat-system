import Link from "next/link";
import { Building2, Pencil, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
import { listRooms } from "@/server/services/room.service";
import { parsePositiveIntParam } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function RoomsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const q = sp.q?.trim() ?? "";
  const page = parsePositiveIntParam(sp.page, 1);

  const data = await listRooms({ q, page, pageSize: 20 });

  return (
    <div className="space-y-5">
      <PageHeader
        title="Rooms"
        description="Manage examination rooms. Rooms containing benches cannot be deleted until emptied."
        actions={
          <Button asChild>
            <Link href="/rooms/new">
              <Plus className="h-4 w-4" />
              Add Room
            </Link>
          </Button>
        }
      />

      <Card>
        <CardContent className="pt-5">
          <form method="GET" action="/rooms" className="flex flex-wrap items-center gap-2">
            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                name="q"
                defaultValue={q}
                placeholder="Search room name..."
                className="pl-9"
              />
            </div>
            <Button type="submit" size="sm">
              Filter
            </Button>
            {q ? (
              <Button variant="outline" size="sm" asChild>
                <Link href="/rooms">Reset</Link>
              </Button>
            ) : null}
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          {data.items.length === 0 ? (
            <EmptyState
              icon={<Building2 className="h-6 w-6" />}
              title="No rooms found"
              description={
                q
                  ? "No rooms matched your search."
                  : "Add your first examination room before configuring benches."
              }
              action={
                <Button size="sm" asChild>
                  <Link href="/rooms/new">Add Room</Link>
                </Button>
              }
            />
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Room Name</TableHead>
                    <TableHead>Benches</TableHead>
                    <TableHead>Total Capacity</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.items.map((room) => (
                    <TableRow key={room.id}>
                      <TableCell className="font-medium">{room.roomName}</TableCell>
                      <TableCell>{room.benchCount}</TableCell>
                      <TableCell>
                        <Badge variant="info">{room.totalCapacity} seats</Badge>
                      </TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/benches?roomId=${room.id}`}>
                              Configure Benches
                            </Link>
                          </Button>
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/rooms/${room.id}/edit`}>
                              <Pencil className="h-3.5 w-3.5" />
                              Edit
                            </Link>
                          </Button>
                          <DeleteActionButton
                            endpoint={`/api/rooms/${room.id}`}
                            title={`Delete Room "${room.roomName}"?`}
                            description={
                              room.benchCount > 0
                                ? `This room still contains ${room.benchCount} bench(es). Remove or move those benches first.`
                                : `This will permanently delete Room "${room.roomName}".`
                            }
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
                basePath="/rooms"
                query={{ q: q || undefined }}
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
