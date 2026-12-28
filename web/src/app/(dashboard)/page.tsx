import Link from "next/link";
import {
  Users,
  School,
  Building2,
  Armchair,
  CalendarDays,
  ClipboardList,
  CheckCircle2,
  AlertTriangle,
  Grid3x3,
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
import { EmptyState } from "@/components/shared/empty-state";
import { getDashboardSummary } from "@/server/services/dashboard.service";
import { formatShortDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const summary = await getDashboardSummary();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Live overview of students, classrooms, capacity, exams, and seating allocations."
        actions={
          <>
            <Button variant="outline" size="sm" asChild>
              <Link href="/exams/new">Create Exam</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/allocations">Manage Allocations</Link>
            </Button>
          </>
        }
      />

      {/* KPI Grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Total Students"
          value={summary.totalStudents}
          icon={<Users className="h-4 w-4" />}
          tone="primary"
        />
        <StatCard
          label="Total Classes"
          value={summary.totalClasses}
          icon={<School className="h-4 w-4" />}
        />
        <StatCard
          label="Total Rooms"
          value={summary.totalRooms}
          icon={<Building2 className="h-4 w-4" />}
        />
        <StatCard
          label="Total Benches"
          value={summary.totalBenches}
          icon={<Armchair className="h-4 w-4" />}
        />
        <StatCard
          label="Seating Capacity"
          value={summary.totalCapacity}
          sublabel="Total seats across all benches"
          icon={<Grid3x3 className="h-4 w-4" />}
          tone="info"
        />
        <StatCard
          label="Total Exams"
          value={summary.totalExams}
          icon={<CalendarDays className="h-4 w-4" />}
        />
        <StatCard
          label="Registrations"
          value={summary.totalRegisteredEntries}
          sublabel="Student-exam entries"
          icon={<ClipboardList className="h-4 w-4" />}
          tone="primary"
        />
        <StatCard
          label="Allocated / Unallocated"
          value={`${summary.totalAllocatedEntries} / ${summary.totalUnallocatedEntries}`}
          icon={
            summary.totalUnallocatedEntries > 0 ? (
              <AlertTriangle className="h-4 w-4 text-amber-600" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            )
          }
          tone={summary.totalUnallocatedEntries > 0 ? "warning" : "success"}
        />
      </div>

      {/* Exam Allocation Overview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
          <div>
            <CardTitle>Exam Allocation Overview</CardTitle>
            <p className="mt-1 text-xs text-muted-foreground">
              Showing up to 8 most recent examinations.
            </p>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/exams">View All Exams</Link>
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {summary.examRows.length === 0 ? (
            <EmptyState
              icon={<CalendarDays className="h-6 w-6" />}
              title="No exams scheduled yet"
              description="Create your first examination to register students and manage seating."
              action={
                <Button size="sm" asChild>
                  <Link href="/exams/new">Create Exam</Link>
                </Button>
              }
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Date &amp; Time</TableHead>
                  <TableHead className="text-right">Registered</TableHead>
                  <TableHead className="text-right">Allocated</TableHead>
                  <TableHead className="text-right">Unallocated</TableHead>
                  <TableHead className="text-right">Available Seats</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {summary.examRows.map((row) => (
                  <TableRow key={row.exam.id}>
                    <TableCell className="font-medium">
                      {row.exam.subject}
                    </TableCell>
                    <TableCell className="text-muted-foreground whitespace-nowrap">
                      {formatShortDate(row.exam.examDate)}
                      <span className="block text-xs">
                        {row.exam.startTime} – {row.exam.endTime}
                      </span>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {row.registeredCount}
                    </TableCell>
                    <TableCell className="text-right text-emerald-700 font-medium">
                      {row.allocatedCount}
                    </TableCell>
                    <TableCell
                      className={`text-right font-medium ${
                        row.unallocatedCount > 0
                          ? "text-red-700"
                          : "text-muted-foreground"
                      }`}
                    >
                      {row.unallocatedCount}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {row.availableSeats}
                    </TableCell>
                    <TableCell>
                      <AllocationStatusBadge
                        status={row.status}
                        label={row.statusLabel}
                      />
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/exams/${row.exam.id}/registrations`}>
                            Register
                          </Link>
                        </Button>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/exams/${row.exam.id}/allocation`}>
                            Allocate
                          </Link>
                        </Button>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/exams/${row.exam.id}/seating-chart`}>
                            Chart
                          </Link>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
