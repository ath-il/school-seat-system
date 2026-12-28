"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  Loader2,
  Map,
  RefreshCw,
  Settings2,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import type { GenerateAllocationResultDTO, RoomDTO } from "@/types/dto";

export function AllocationControls({
  examId,
  examSubject,
  totalAllocated,
  rooms,
}: {
  examId: string;
  examSubject: string;
  totalAllocated: number;
  rooms: RoomDTO[];
}) {
  const router = useRouter();
  const [selectedRoomIds, setSelectedRoomIds] = React.useState<string[]>([]);
  const [loadingAction, setLoadingAction] = React.useState<
    "generate" | "regenerate" | "clear" | null
  >(null);
  const [confirmMode, setConfirmMode] = React.useState<
    "regenerate" | "clear" | null
  >(null);

  function toggleRoom(id: string, checked: boolean) {
    setSelectedRoomIds((prev) =>
      checked ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((x) => x !== id)
    );
  }

  async function callAction(mode: "generate" | "regenerate" | "clear") {
    setLoadingAction(mode);
    try {
      const endpoint = `/api/exams/${examId}/allocations/${mode}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body:
          mode === "clear"
            ? undefined
            : JSON.stringify({
                roomIds:
                  selectedRoomIds.length > 0 ? selectedRoomIds : undefined,
              }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || `Failed to ${mode} allocations.`);
        return;
      }

      if (mode === "clear") {
        toast.success(data.message || "Allocations cleared.");
      } else {
        const result = data as GenerateAllocationResultDTO;
        toast.success(
          `${mode === "generate" ? "Allocated" : "Regenerated allocations for"} ${result.createdCount} student(s) across ${result.roomsUsed} room(s) and ${result.benchesUsed} bench(es). ${result.mixingNote}`
        );
      }

      setConfirmMode(null);
      router.refresh();
    } catch {
      toast.error("Network error while updating allocations. Please try again.");
    } finally {
      setLoadingAction(null);
    }
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Generate / Regenerate Seating Allocation</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Seat assignment rules: <strong>Seat 1 = Left</strong>,{" "}
          <strong>Seat 2 = Middle</strong>, <strong>Seat 3 = Right</strong>. Capacity 1 uses Left; Capacity 2 uses Left &amp; Middle; Capacity 3 uses all three positions. Runs inside a PostgreSQL transaction and prioritizes mixing different classes on each bench.
        </p>

        {rooms.length > 0 ? (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-foreground">
              Optional: Restrict allocation to specific rooms{" "}
              <span className="font-normal text-muted-foreground">
                (leave all unchecked to use every room)
              </span>
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {rooms.map((room) => {
                const checked = selectedRoomIds.includes(room.id);
                const id = `alloc-room-${room.id}`;
                return (
                  <label
                    key={room.id}
                    htmlFor={id}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-border bg-secondary/30 p-2.5 text-sm hover:border-blue-300"
                  >
                    <Checkbox
                      id={id}
                      checked={checked}
                      onCheckedChange={(v) => toggleRoom(room.id, v === true)}
                    />
                    <div className="min-w-0 leading-tight">
                      <span className="block truncate font-medium">
                        {room.roomName}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {room.benchCount} bench · {room.totalCapacity} seats
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {totalAllocated === 0 ? (
            <Button
              type="button"
              disabled={loadingAction !== null}
              onClick={() => callAction("generate")}
            >
              {loadingAction === "generate" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Settings2 className="h-4 w-4" />
              )}
              Generate Seating Allocation
            </Button>
          ) : (
            <>
              <Button
                type="button"
                variant="warning"
                disabled={loadingAction !== null}
                onClick={() => setConfirmMode("regenerate")}
              >
                <RefreshCw className="h-4 w-4" />
                Regenerate Allocation
              </Button>
              <Button variant="success" asChild>
                <Link href={`/exams/${examId}/seating-chart`}>
                  <Map className="h-4 w-4" />
                  View Seating Chart
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <a
                  href={`/api/exams/${examId}/seating-chart/pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="h-4 w-4" />
                  Seating Chart PDF
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a
                  href={`/api/exams/${examId}/allocations/student-list/pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="h-4 w-4" />
                  Student List PDF
                </a>
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={loadingAction !== null}
                onClick={() => setConfirmMode("clear")}
                className="border-red-200 text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
                Clear Allocations
              </Button>
            </>
          )}
        </div>

        <ConfirmDialog
          open={confirmMode === "regenerate"}
          onOpenChange={(open) => !open && setConfirmMode(null)}
          title="Regenerate Seating Allocation?"
          description={`Regenerating will replace all ${totalAllocated} existing seat allocation(s) for ${examSubject} only after validation succeeds. Continue?`}
          confirmLabel="Regenerate"
          variant="warning"
          loading={loadingAction === "regenerate"}
          onConfirm={() => callAction("regenerate")}
        />

        <ConfirmDialog
          open={confirmMode === "clear"}
          onOpenChange={(open) => !open && setConfirmMode(null)}
          title="Clear All Allocations?"
          description={`Clear all ${totalAllocated} seat allocation(s) for ${examSubject}? Student registrations will remain intact.`}
          confirmLabel="Clear Allocations"
          variant="destructive"
          loading={loadingAction === "clear"}
          onConfirm={() => callAction("clear")}
        />
      </CardContent>
    </Card>
  );
}
