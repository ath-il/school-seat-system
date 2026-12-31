import Link from "next/link";
import { AlertTriangle, CalendarClock, CheckCircle2, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
import { StatCard } from "@/components/shared/stat-card";
import { EmptyState } from "@/components/shared/empty-state";
import { TimetableSyncButton } from "@/components/modules/timetable-sync-button";
import {
  getTimetableSessionOverview,
  listTimetableOptions,
} from "@/server/services/timetable.service";
import { formatShortDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function TimetablePage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string; session?: string }>;
}) {
  const sp = await searchParams;
  const options = await listTimetableOptions();
  const selectedDate = sp.date?.trim() || options.dates[0] || "";
  const selectedSession = sp.session?.trim() ?? "";

  const overview = selectedDate
    ? await getTimetableSessionOverview({
        date: selectedDate,
        session: selectedSession || undefined,
      })
    : null;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Exam Timetable & Eligibility"
        description="Select an exam date and session to identify scheduled exams, eligible classes, total student headcount, conflicts, and capacity shortages."
        actions={
          <Button asChild>
            <Link href="/exams/new">Schedule Exam</Link>
          </Button>
        }
      />

      <Card>
        <CardContent className="pt-5">
          <form
            method="GET"
            action="/timetable"
            className="flex flex-wrap items-end gap-3"
          >
            <div className="w-48 space-y-1">
              <label className="text-xs font-semibold text-muted-foreground">
                Exam Date
              </label>
              <Input type="date" name="date" defaultValue={selectedDate} />
            </div>
            <div className="w-48 space-y-1">
              <label className="text-xs font-semibold text-muted-foreground">
                Session
              </label>
              <Select name="session" defaultValue={selectedSession}>
                <option value="">All Sessions</option>
                {options.sessions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </div>
            <Button type="submit" size="sm">
              Load Timetable
            </Button>
          </form>
        </CardContent>
      </Card>

      {!overview ? (
        <Card>
          <CardContent className="p-0">
            <EmptyState
              icon={<CalendarClock className="h-6 w-6" />}
              title="No exams scheduled yet"
              description="Schedule an exam with a date, session, and eligible classes to inspect headcount and capacity."
              action={
                <Button size="sm" asChild>
                  <Link href="/exams/new">Create Exam</Link>
                </Button>
              }
            />
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard
              label="Scheduled Exams"
              value={overview.exams.length}
              tone="default"
            />
            <StatCard
              label="Unique Eligible Students"
              value={overview.totalUniqueStudents}
              tone="info"
            />
            <StatCard
              label="Total Room Capacity"
              value={overview.totalRoomCapacity}
              tone="success"
            />
            <StatCard
              label="Capacity Shortage"
              value={overview.capacityShortage}
              tone={overview.capacityShortage > 0 ? "danger" : "default"}
            />
          </div>

          {overview.conflicts.length > 0 ? (
            <div
              role="alert"
              className="space-y-1.5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
            >
              <div className="flex items-center gap-2 font-semibold">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                Timetable Conflicts Detected ({overview.conflicts.length})
              </div>
              <ul className="list-disc pl-6 text-xs space-y-0.5">
                {overview.conflicts.map((msg, idx) => (
                  <li key={idx}>{msg}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              No timetable conflicts detected for{" "}
              <strong>{formatShortDate(overview.examDate)}</strong> ({overview.session}).
            </div>
          )}

          {overview.capacityShortage > 0 ? (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-800"
            >
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>
                <strong>Capacity Shortage:</strong> {overview.totalUniqueStudents}{" "}
                eligible student(s) vs {overview.totalRoomCapacity} total seat(s) (
                {overview.capacityShortage} short).
              </span>
            </div>
          ) : null}

          <Card>
            <CardHeader className="pb-3">
              <CardTitle>
                Exams on {formatShortDate(overview.examDate)} · {overview.session}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {overview.exams.length === 0 ? (
                <EmptyState
                  title="No exams match this session filter"
                  description="Try switching to All Sessions or picking another date."
                />
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead>Time &amp; Session</TableHead>
                      <TableHead>Eligible Classes</TableHead>
                      <TableHead>Eligible / Registered</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {overview.exams.map((row) => (
                      <TableRow key={row.exam.id}>
                        <TableCell className="font-medium">
                          {row.exam.subject}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                          <div>
                            {row.exam.startTime} – {row.exam.endTime}
                          </div>
                          {row.exam.session ? (
                            <Badge variant="secondary" className="mt-1">
                              {row.exam.session}
                            </Badge>
                          ) : null}
                        </TableCell>
                        <TableCell>
                          {row.eligibleClasses.length === 0 ? (
                            <span className="text-xs text-muted-foreground">
                              None assigned
                            </span>
                          ) : (
                            <div className="flex flex-wrap gap-1">
                              {row.eligibleClasses.map((c) => (
                                <Badge key={c.id} variant="outline">
                                  {c.label} ({c.studentCount})
                                </Badge>
                              ))}
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="text-sm">
                          <strong>{row.eligibleStudentCount}</strong> /{" "}
                          {row.registeredCount}
                          {row.unregisteredEligibleCount > 0 ? (
                            <div className="text-xs text-amber-700">
                              {row.unregisteredEligibleCount} not registered
                            </div>
                          ) : null}
                        </TableCell>
                        <TableCell>
                          {row.hasConflict ? (
                            <Badge variant="warning">Conflict</Badge>
                          ) : (
                            <Badge variant="success">OK</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <TimetableSyncButton
                              examId={row.exam.id}
                              examSubject={row.exam.subject}
                              disabled={row.eligibleClasses.length === 0}
                            />
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/exams/${row.exam.id}/allocation`}>
                                <Settings2 className="h-3.5 w-3.5" />
                                Allocate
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
        </>
      )}
    </div>
  );
}
