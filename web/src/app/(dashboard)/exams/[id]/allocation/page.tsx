import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Map,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { AllocationStatusBadge } from "@/components/shared/status-badge";
import { AllocationControls } from "@/components/modules/allocation-controls";
import { ExamBenchOverrides } from "@/components/modules/exam-bench-overrides";
import { NotFoundError } from "@/lib/errors";
import { getExamAllocationSummary } from "@/server/services/allocation.service";
import { getExamById } from "@/server/services/exam.service";
import { listExamBenchOverrides } from "@/server/services/override.service";
import { listAllRoomOptions } from "@/server/services/room.service";
import { formatShortDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AllocationManagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let exam;
  let summary;
  let rooms;
  let overrides;
  try {
    [exam, summary, rooms, overrides] = await Promise.all([
      getExamById(id),
      getExamAllocationSummary(id),
      listAllRoomOptions(),
      listExamBenchOverrides(id),
    ]);
  } catch (err) {
    if (err instanceof NotFoundError) notFound();
    throw err;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Allocation Management"
        description={
          <span>
            Subject: <strong className="text-foreground">{exam.subject}</strong> · Date:{" "}
            <strong className="text-foreground">{formatShortDate(exam.examDate)}</strong> · Time:{" "}
            <strong className="text-foreground">
              {exam.startTime} – {exam.endTime}
            </strong>
          </span>
        }
        actions={
          <>
            <Button variant="outline" size="sm" asChild>
              <Link href="/allocations">
                <ArrowLeft className="h-4 w-4" />
                All Allocations
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href={`/exams/${exam.id}/registrations`}>
                Manage Registrations
              </Link>
            </Button>
            {summary.totalAllocated > 0 ? (
              <Button variant="success" size="sm" asChild>
                <Link href={`/exams/${exam.id}/seating-chart`}>
                  <Map className="h-4 w-4" />
                  View Seating Chart
                </Link>
              </Button>
            ) : null}
          </>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card className="p-5">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Status
          </span>
          <div className="mt-3">
            <AllocationStatusBadge
              status={summary.status}
              label={summary.statusLabel}
            />
          </div>
        </Card>
        <StatCard
          label="Registered / Allocated"
          value={`${summary.totalRegistered} / ${summary.totalAllocated}`}
          tone="success"
        />
        <StatCard
          label="Unallocated Students"
          value={summary.unallocatedCount}
          tone={summary.unallocatedCount > 0 ? "danger" : "default"}
        />
        <StatCard
          label="Available / Capacity"
          value={`${summary.availableSeats} / ${summary.totalCapacity}`}
          tone="info"
        />
      </div>

      {summary.shortage > 0 ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <strong>Insufficient Capacity:</strong> {summary.totalRegistered} student(s) are registered, but total capacity is {summary.totalCapacity} seat(s) ({summary.shortage} seat(s) short). Add more benches before generating allocations.
          </span>
        </div>
      ) : null}

      {summary.mixingNote ? (
        <div
          className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm ${
            summary.sameClassBenches > 0
              ? "border-amber-200 bg-amber-50 text-amber-900"
              : "border-emerald-200 bg-emerald-50 text-emerald-900"
          }`}
        >
          {summary.sameClassBenches > 0 ? (
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          )}
          <span>
            <strong>Class Mixing Summary:</strong> {summary.mixingNote}
          </span>
        </div>
      ) : null}

      <AllocationControls
        examId={exam.id}
        examSubject={exam.subject}
        totalAllocated={summary.totalAllocated}
        rooms={rooms}
      />

      <ExamBenchOverrides
        examId={exam.id}
        overrides={overrides}
        rooms={rooms}
      />

      {summary.unallocatedStudents.length > 0 ? (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-red-700">
              Unallocated Students ({summary.unallocatedCount})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Roll Number</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Class</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {summary.unallocatedStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-mono text-xs font-semibold">
                      {student.rollNumber}
                    </TableCell>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{student.classLabel}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Room Utilization Summary</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Room</TableHead>
                <TableHead>Benches</TableHead>
                <TableHead>Occupied</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Empty Seats</TableHead>
                <TableHead>Utilization</TableHead>
                <TableHead className="text-right">Room PDF</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {summary.roomUtilization.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="py-8 text-center text-muted-foreground"
                  >
                    No rooms added yet.{" "}
                    <Link href="/rooms/new" className="text-primary underline">
                      Add a room
                    </Link>
                    .
                  </TableCell>
                </TableRow>
              ) : (
                summary.roomUtilization.map((item) => (
                  <TableRow key={item.room.id}>
                    <TableCell className="font-medium">
                      {item.room.roomName}
                    </TableCell>
                    <TableCell>{item.benchCount}</TableCell>
                    <TableCell>{item.occupied}</TableCell>
                    <TableCell>{item.capacity}</TableCell>
                    <TableCell>{item.empty}</TableCell>
                    <TableCell className="min-w-[160px]">
                      <div className="flex items-center gap-2">
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-secondary">
                          <div
                            className={`h-full rounded-full ${
                              item.occupied > 0 ? "bg-blue-600" : "bg-slate-300"
                            }`}
                            style={{ width: `${item.utilizationPct}%` }}
                          />
                        </div>
                        <span className="w-11 text-right text-xs font-medium text-muted-foreground">
                          {item.utilizationPct}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      {item.occupied > 0 ? (
                        <Button variant="outline" size="sm" asChild>
                          <a
                            href={`/api/exams/${exam.id}/allocations/student-list/pdf?roomId=${item.room.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Student List PDF
                          </a>
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
