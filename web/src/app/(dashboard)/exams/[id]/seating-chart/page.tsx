import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileText, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { PrintChartButton } from "@/components/modules/print-chart-button";
import { NotFoundError } from "@/lib/errors";
import {
  getExamAllocationSummary,
  getRoomWiseChartData,
} from "@/server/services/allocation.service";
import { listAllClassOptions } from "@/server/services/class.service";
import { getExamById } from "@/server/services/exam.service";
import { listAllRoomOptions } from "@/server/services/room.service";
import { formatShortDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function SeatingChartPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ roomId?: string; classId?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const roomId = sp.roomId?.trim() ?? "";
  const classId = sp.classId?.trim() ?? "";

  let exam;
  let summary;
  let roomsData;
  let rooms;
  let classes;
  try {
    [exam, summary, roomsData, rooms, classes] = await Promise.all([
      getExamById(id),
      getExamAllocationSummary(id),
      getRoomWiseChartData(id, {
        roomId: roomId || undefined,
        classId: classId || undefined,
      }),
      listAllRoomOptions(),
      listAllClassOptions(),
    ]);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }

  const filterQs = new URLSearchParams();
  if (roomId) filterQs.set("roomId", roomId);
  if (classId) filterQs.set("classId", classId);
  const qs = filterQs.toString() ? `?${filterQs.toString()}` : "";

  return (
    <div className="space-y-5">
      <PageHeader
        title="Room-wise Seating Chart"
        description={
          <span>
            Subject: <strong className="text-foreground">{exam.subject}</strong> · Date:{" "}
            <strong className="text-foreground">{formatShortDate(exam.examDate)}</strong> · Time:{" "}
            <strong className="text-foreground">
              {exam.startTime} – {exam.endTime}
            </strong>{" "}
            · Allocated:{" "}
            <strong className="text-foreground">
              {summary.totalAllocated} / {summary.totalRegistered}
            </strong>
          </span>
        }
        actions={
          <>
            <Button variant="outline" size="sm" asChild>
              <Link href={`/exams/${exam.id}/allocation`}>
                <ArrowLeft className="h-4 w-4" />
                Allocation Page
              </Link>
            </Button>
            <PrintChartButton />
            <Button size="sm" asChild>
              <a
                href={`/api/exams/${exam.id}/seating-chart/pdf${qs}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText className="h-4 w-4" />
                Export Chart PDF
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a
                href={`/api/exams/${exam.id}/allocations/student-list/pdf${qs}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText className="h-4 w-4" />
                Student List PDF
              </a>
            </Button>
          </>
        }
      />

      <Card className="no-print">
        <CardContent className="pt-5">
          <form
            method="GET"
            action={`/exams/${exam.id}/seating-chart`}
            className="flex flex-wrap items-end gap-3"
          >
            <div className="w-52 space-y-1">
              <label className="text-xs font-semibold text-muted-foreground">
                Filter by Room
              </label>
              <Select name="roomId" defaultValue={roomId}>
                <option value="">All Rooms</option>
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.roomName}
                  </option>
                ))}
              </Select>
            </div>
            <div className="w-52 space-y-1">
              <label className="text-xs font-semibold text-muted-foreground">
                Filter by Class
              </label>
              <Select name="classId" defaultValue={classId}>
                <option value="">All Classes</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </Select>
            </div>
            <Button type="submit" size="sm">
              Filter
            </Button>
            {roomId || classId ? (
              <Button variant="outline" size="sm" asChild>
                <Link href={`/exams/${exam.id}/seating-chart`}>Reset</Link>
              </Button>
            ) : null}
          </form>
        </CardContent>
      </Card>

      <div className="no-print flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded border border-blue-300 bg-blue-50" />
          Occupied Seat
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded border border-dashed border-slate-300 bg-slate-50" />
          Empty Seat
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded border border-slate-200 bg-slate-100" />
          Not Available (Bench capacity &lt; 3)
        </span>
      </div>

      {summary.totalAllocated === 0 ? (
        <div className="flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900">
          <Info className="h-4 w-4 shrink-0" />
          <span>
            No seats have been allocated for this exam yet.{" "}
            <Link
              href={`/exams/${exam.id}/allocation`}
              className="font-semibold underline"
            >
              Go to Allocation Management
            </Link>{" "}
            to generate seating.
          </span>
        </div>
      ) : null}

      {roomsData.length === 0 ? (
        <Card>
          <CardContent className="p-0">
            <EmptyState
              title="No rooms match the current filter"
              description="Try resetting the room or class filter."
            />
          </CardContent>
        </Card>
      ) : (
        roomsData.map((roomData) => (
          <Card key={roomData.room.id} className="print-card page-break-room">
            <CardHeader className="flex flex-col gap-2 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-lg">
                  Room: {roomData.room.roomName}
                </CardTitle>
                <p className="mt-1 text-xs text-muted-foreground">
                  Occupied:{" "}
                  <strong className="text-foreground">{roomData.occupiedCount}</strong>{" "}
                  / Capacity:{" "}
                  <strong className="text-foreground">{roomData.totalCapacity}</strong>{" "}
                  · Empty Seats:{" "}
                  <strong className="text-foreground">{roomData.emptyCount}</strong>
                </p>
              </div>
              <div className="no-print flex flex-wrap items-center gap-2">
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={`/api/exams/${exam.id}/seating-chart/pdf?roomId=${roomData.room.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Room Chart PDF
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={`/api/exams/${exam.id}/allocations/student-list/pdf?roomId=${roomData.room.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Room Student List PDF
                  </a>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 pt-5">
              {roomData.benches.map((benchData) => (
                <div
                  key={benchData.bench.id}
                  className="rounded-xl border border-border bg-card p-3.5"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-foreground">
                        Bench {benchData.bench.benchNumber}
                      </span>
                      <Badge variant="secondary">
                        Effective Capacity: {benchData.bench.capacity}
                      </Badge>
                      {benchData.bench.hasOverride ? (
                        <Badge variant="warning">
                          Override (Normal: {benchData.bench.normalCapacity})
                        </Badge>
                      ) : null}
                    </div>
                    {benchData.hasSameClass ? (
                      <Badge variant="warning">Same-class pair</Badge>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
                    {benchData.seats.map((seat) => {
                      if (seat.state === "occupied" && seat.allocation) {
                        return (
                          <div
                            key={seat.seatNumber}
                            className="min-h-[84px] rounded-lg border border-blue-300 bg-blue-50/70 p-3"
                          >
                            <div className="mb-1.5 flex items-center justify-between gap-1.5">
                              <Badge className="bg-blue-700 text-white border-transparent">
                                Seat {seat.seatNumber} — {seat.label}
                              </Badge>
                              <Badge variant="outline">
                                {seat.allocation.classLabel}
                              </Badge>
                            </div>
                            <p className="font-semibold text-foreground leading-snug">
                              {seat.allocation.classLabel} / {seat.allocation.rollNumber}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {seat.allocation.studentName}
                            </p>
                          </div>
                        );
                      }
                      if (seat.state === "filtered_out" && seat.allocation) {
                        return (
                          <div
                            key={seat.seatNumber}
                            className="min-h-[84px] rounded-lg border border-slate-200 bg-slate-50 p-3 opacity-50"
                          >
                            <p className="text-xs font-semibold text-muted-foreground">
                              Seat {seat.seatNumber} — {seat.label}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {seat.allocation.classLabel} (filtered out)
                            </p>
                          </div>
                        );
                      }
                      if (seat.state === "empty") {
                        return (
                          <div
                            key={seat.seatNumber}
                            className="flex min-h-[84px] flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50/70 p-3 text-center text-muted-foreground"
                          >
                            <span className="text-xs font-semibold">
                              Seat {seat.seatNumber} — {seat.label}
                            </span>
                            <span className="mt-0.5 text-xs">Empty Seat</span>
                          </div>
                        );
                      }
                      return (
                        <div
                          key={seat.seatNumber}
                          className="flex min-h-[84px] flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-100 p-3 text-center text-slate-400"
                        >
                          <span className="text-xs font-semibold">
                            Seat {seat.seatNumber} — {seat.label}
                          </span>
                          <span className="mt-0.5 text-xs">— Not Available</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
