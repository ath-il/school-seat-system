import Link from "next/link";
import { AlertCircle, CalendarDays, Pencil, Plus, Search } from "lucide-react";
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
import { listExams } from "@/server/services/exam.service";
import { formatShortDate, parsePositiveIntParam } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ExamsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; date?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const q = sp.q?.trim() ?? "";
  const date = sp.date?.trim() ?? "";
  const page = parsePositiveIntParam(sp.page, 1);

  const data = await listExams({
    q: q || undefined,
    date: date || undefined,
    page,
    pageSize: 20,
  });

  return (
    <div className="space-y-5">
      <PageHeader
        title="Exams"
        description="Schedule examinations, manage student registrations, and open seating allocations."
        actions={
          <Button asChild>
            <Link href="/exams/new">
              <Plus className="h-4 w-4" />
              Create Exam
            </Link>
          </Button>
        }
      />

      {data.invalidDateWarning ? (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          {data.invalidDateWarning}
        </div>
      ) : null}

      <Card>
        <CardContent className="pt-5">
          <form
            method="GET"
            action="/exams"
            className="flex flex-wrap items-center gap-2"
          >
            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                name="q"
                defaultValue={q}
                placeholder="Search subject..."
                className="pl-9"
              />
            </div>
            <div className="w-44">
              <Input
                name="date"
                type="date"
                defaultValue={data.invalidDateWarning ? "" : date}
              />
            </div>
            <Button type="submit" size="sm">
              Filter
            </Button>
            {q || date ? (
              <Button variant="outline" size="sm" asChild>
                <Link href="/exams">Reset</Link>
              </Button>
            ) : null}
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          {data.items.length === 0 ? (
            <EmptyState
              icon={<CalendarDays className="h-6 w-6" />}
              title="No exams found"
              description={
                q || date
                  ? "No examinations matched your filter."
                  : "Create your first exam to begin registering students."
              }
              action={
                <Button size="sm" asChild>
                  <Link href="/exams/new">Create Exam</Link>
                </Button>
              }
            />
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Subject</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Registered</TableHead>
                    <TableHead>Allocated</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.items.map((exam) => (
                    <TableRow key={exam.id}>
                      <TableCell className="font-medium">{exam.subject}</TableCell>
                      <TableCell className="whitespace-nowrap">
                        {formatShortDate(exam.examDate)}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-muted-foreground">
                        {exam.startTime} – {exam.endTime}
                      </TableCell>
                      <TableCell>
                        <Badge variant="default">{exam.registeredCount}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            exam.allocatedCount === 0
                              ? "secondary"
                              : exam.allocatedCount < exam.registeredCount
                                ? "warning"
                                : "success"
                          }
                        >
                          {exam.allocatedCount}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/exams/${exam.id}/registrations`}>
                              Students
                            </Link>
                          </Button>
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/exams/${exam.id}/allocation`}>
                              Allocation
                            </Link>
                          </Button>
                          <Button variant="ghost" size="sm" asChild>
                            <Link href={`/exams/${exam.id}/seating-chart`}>
                              Chart
                            </Link>
                          </Button>
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/exams/${exam.id}/edit`}>
                              <Pencil className="h-3.5 w-3.5" />
                              Edit
                            </Link>
                          </Button>
                          <DeleteActionButton
                            endpoint={`/api/exams/${exam.id}`}
                            title={`Delete Exam "${exam.subject}"?`}
                            description={`Deleting "${exam.subject}" will also permanently remove all student registrations and seat allocations for this exam.`}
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
                basePath="/exams"
                query={{
                  q: q || undefined,
                  date: !data.invalidDateWarning && date ? date : undefined,
                }}
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
