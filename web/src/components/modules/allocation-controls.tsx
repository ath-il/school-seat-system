"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeftRight,
  Check,
  Eye,
  FileText,
  Loader2,
  Map,
  RefreshCw,
  Settings2,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import type {
  AllocationPreviewAssignmentDTO,
  AllocationPreviewDTO,
  GenerateAllocationResultDTO,
  RoomDTO,
} from "@/types/dto";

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
    "generate" | "regenerate" | "clear" | "preview" | "confirm" | null
  >(null);
  const [confirmMode, setConfirmMode] = React.useState<
    "regenerate" | "clear" | null
  >(null);
  const [preview, setPreview] = React.useState<AllocationPreviewDTO | null>(null);
  const [draftAssignments, setDraftAssignments] = React.useState<
    AllocationPreviewAssignmentDTO[]
  >([]);
  const [swapSourceStudentId, setSwapSourceStudentId] = React.useState<
    string | null
  >(null);

  function toggleRoom(id: string, checked: boolean) {
    setSelectedRoomIds((prev) =>
      checked ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((x) => x !== id)
    );
  }

  async function handlePreview() {
    setLoadingAction("preview");
    setSwapSourceStudentId(null);
    try {
      const res = await fetch(`/api/exams/${examId}/allocations/preview`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomIds: selectedRoomIds.length > 0 ? selectedRoomIds : undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || "Failed to generate allocation preview.");
        return;
      }
      const p = data as AllocationPreviewDTO;
      setPreview(p);
      setDraftAssignments(p.assignments);
      toast.success(
        `Preview ready for ${p.assignments.length} student(s). Review or swap seats before saving.`
      );
    } catch {
      toast.error("Network error while previewing allocations.");
    } finally {
      setLoadingAction(null);
    }
  }

  function handleSwapClick(studentId: string) {
    if (!swapSourceStudentId) {
      setSwapSourceStudentId(studentId);
      return;
    }
    if (swapSourceStudentId === studentId) {
      setSwapSourceStudentId(null);
      return;
    }
    setDraftAssignments((prev) => {
      const next = prev.map((item) => ({ ...item }));
      const a = next.find((x) => x.studentId === swapSourceStudentId);
      const b = next.find((x) => x.studentId === studentId);
      if (!a || !b) return prev;
      const tmp = {
        benchId: a.benchId,
        roomId: a.roomId,
        roomName: a.roomName,
        benchNumber: a.benchNumber,
        benchCapacity: a.benchCapacity,
        seatNumber: a.seatNumber,
      };
      a.benchId = b.benchId;
      a.roomId = b.roomId;
      a.roomName = b.roomName;
      a.benchNumber = b.benchNumber;
      a.benchCapacity = b.benchCapacity;
      a.seatNumber = b.seatNumber;

      b.benchId = tmp.benchId;
      b.roomId = tmp.roomId;
      b.roomName = tmp.roomName;
      b.benchNumber = tmp.benchNumber;
      b.benchCapacity = tmp.benchCapacity;
      b.seatNumber = tmp.seatNumber;
      return next;
    });
    setSwapSourceStudentId(null);
    toast.info("Seats swapped in preview. Click Confirm & Save to commit.");
  }

  async function handleConfirmPreview() {
    if (!preview || draftAssignments.length === 0) return;
    setLoadingAction("confirm");
    try {
      const res = await fetch(`/api/exams/${examId}/allocations/confirm`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          replaceExisting: totalAllocated > 0,
          roomIds: selectedRoomIds.length > 0 ? selectedRoomIds : undefined,
          assignments: draftAssignments.map((a) => ({
            studentId: a.studentId,
            benchId: a.benchId,
            seatNumber: a.seatNumber,
          })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.error || "Failed to save allocations.");
        return;
      }
      const result = data as GenerateAllocationResultDTO;
      toast.success(
        `Saved ${result.createdCount} seat allocation(s) atomically across ${result.roomsUsed} room(s).`
      );
      setPreview(null);
      setDraftAssignments([]);
      setSwapSourceStudentId(null);
      router.refresh();
    } catch {
      toast.error("Network error while confirming allocations.");
    } finally {
      setLoadingAction(null);
    }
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
          <Button
            type="button"
            variant="outline"
            disabled={loadingAction !== null}
            onClick={handlePreview}
          >
            {loadingAction === "preview" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
            Preview Plan &amp; Adjust
          </Button>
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

        {preview ? (
          <div className="space-y-3 rounded-xl border border-blue-200 bg-blue-50/40 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-foreground">
                  Allocation Preview ({draftAssignments.length} students ·{" "}
                  {preview.roomsUsed} room(s))
                </h4>
                <p className="text-xs text-muted-foreground">
                  {preview.mixingNote} Click two students to swap their seats
                  before saving atomically.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  disabled={loadingAction !== null}
                  onClick={handleConfirmPreview}
                >
                  {loadingAction === "confirm" ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Check className="h-3.5 w-3.5" />
                  )}
                  Confirm &amp; Save Atomically
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={loadingAction !== null}
                  onClick={() => {
                    setPreview(null);
                    setDraftAssignments([]);
                    setSwapSourceStudentId(null);
                  }}
                >
                  <X className="h-3.5 w-3.5" />
                  Discard
                </Button>
              </div>
            </div>

            <div className="max-h-72 overflow-y-auto rounded-lg border border-border bg-card">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-secondary text-left text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2">Room / Bench</th>
                    <th className="px-3 py-2">Seat</th>
                    <th className="px-3 py-2">Student</th>
                    <th className="px-3 py-2">Class</th>
                    <th className="px-3 py-2 text-right">Manual Swap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[...draftAssignments]
                    .sort((a, b) => {
                      const r = a.roomName.localeCompare(b.roomName);
                      if (r !== 0) return r;
                      if (a.benchNumber !== b.benchNumber)
                        return a.benchNumber - b.benchNumber;
                      return a.seatNumber - b.seatNumber;
                    })
                    .map((item) => {
                      const isSelected = swapSourceStudentId === item.studentId;
                      return (
                        <tr
                          key={item.studentId}
                          className={isSelected ? "bg-blue-50" : undefined}
                        >
                          <td className="px-3 py-1.5 font-medium">
                            {item.roomName} · Bench {item.benchNumber}
                          </td>
                          <td className="px-3 py-1.5">
                            Seat {item.seatNumber} / {item.benchCapacity}
                          </td>
                          <td className="px-3 py-1.5">
                            <span className="font-mono text-xs font-semibold mr-1.5">
                              {item.rollNumber}
                            </span>
                            {item.studentName}
                          </td>
                          <td className="px-3 py-1.5">
                            <Badge variant="outline">{item.classLabel}</Badge>
                          </td>
                          <td className="px-3 py-1.5 text-right">
                            <Button
                              type="button"
                              size="sm"
                              variant={isSelected ? "default" : "outline"}
                              onClick={() => handleSwapClick(item.studentId)}
                            >
                              <ArrowLeftRight className="h-3 w-3" />
                              {isSelected
                                ? "Selected"
                                : swapSourceStudentId
                                  ? "Swap Here"
                                  : "Select"}
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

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

        {preview ? (
          <div className="space-y-3 rounded-xl border border-blue-200 bg-blue-50/40 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-foreground">
                  Allocation Preview ({draftAssignments.length} students ·{" "}
                  {preview.roomsUsed} room(s))
                </h4>
                <p className="text-xs text-muted-foreground">
                  {preview.mixingNote} Click two students to swap their seats
                  before saving atomically.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  disabled={loadingAction !== null}
                  onClick={handleConfirmPreview}
                >
                  {loadingAction === "confirm" ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Check className="h-3.5 w-3.5" />
                  )}
                  Confirm &amp; Save Atomically
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={loadingAction !== null}
                  onClick={() => {
                    setPreview(null);
                    setDraftAssignments([]);
                    setSwapSourceStudentId(null);
                  }}
                >
                  <X className="h-3.5 w-3.5" />
                  Discard
                </Button>
              </div>
            </div>

            <div className="max-h-72 overflow-y-auto rounded-lg border border-border bg-card">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-secondary text-left text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2">Room / Bench</th>
                    <th className="px-3 py-2">Seat</th>
                    <th className="px-3 py-2">Student</th>
                    <th className="px-3 py-2">Class</th>
                    <th className="px-3 py-2 text-right">Manual Swap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[...draftAssignments]
                    .sort((a, b) => {
                      const r = a.roomName.localeCompare(b.roomName);
                      if (r !== 0) return r;
                      if (a.benchNumber !== b.benchNumber)
                        return a.benchNumber - b.benchNumber;
                      return a.seatNumber - b.seatNumber;
                    })
                    .map((item) => {
                      const isSelected = swapSourceStudentId === item.studentId;
                      return (
                        <tr
                          key={item.studentId}
                          className={isSelected ? "bg-blue-50" : undefined}
                        >
                          <td className="px-3 py-1.5 font-medium">
                            {item.roomName} · Bench {item.benchNumber}
                          </td>
                          <td className="px-3 py-1.5">
                            Seat {item.seatNumber} / {item.benchCapacity}
                          </td>
                          <td className="px-3 py-1.5">
                            <span className="font-mono text-xs font-semibold mr-1.5">
                              {item.rollNumber}
                            </span>
                            {item.studentName}
                          </td>
                          <td className="px-3 py-1.5">
                            <Badge variant="outline">{item.classLabel}</Badge>
                          </td>
                          <td className="px-3 py-1.5 text-right">
                            <Button
                              type="button"
                              size="sm"
                              variant={isSelected ? "default" : "outline"}
                              onClick={() => handleSwapClick(item.studentId)}
                            >
                              <ArrowLeftRight className="h-3 w-3" />
                              {isSelected
                                ? "Selected"
                                : swapSourceStudentId
                                  ? "Swap Here"
                                  : "Select"}
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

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
