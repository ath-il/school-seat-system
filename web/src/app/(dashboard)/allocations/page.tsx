import Link from "next/link";
import { Grid3x3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { AllocationStatusBadge } from "@/components/shared/status-badge";
import { getExamOverviewRows } from "@/server/services/dashboard.service";
import { formatShortDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AllocationsIndexPage() {
  const { examRows, totalCapacity } = await getExamOverviewRows();

  return (
    <div className="space-y-5">
      <PageHeader
        title="Seating Allocations"
        description={
          <span>
            Generate, inspect, and export room-wise seating arrangements. Total capacity:{" "}
            <strong className="text-foreground">{totalCapacity}</strong> seats.
          </span>
        }
      />

      <Card>
        <CardContent className="p-0">
          {examRows.length === 0 ? (
            <EmptyState
              icon={<Grid3x3 className="h-6 w-6" />}
              title="No exams available"
              description="Create an exam and register students before allocating seats."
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
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {examRows.map((row) => (
                  <TableRow key={row.exam.id}>
                    <TableCell className="font-medium">{row.exam.subject}</TableCell>
                    <TableCell className="text-muted-foreground whitespace-nowrap">
                      {formatShortDate(row.exam.examDate)}
                      <span className="block text-xs">
                        {row.exam.startTime} – {row.exam.endTime}
                      </span>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {row.registeredCount}
                    </TableCell>
                    <TableCell className="text-right font-medium text-emerald-700">
                      {row.allocatedCount}
                    </TableCell>
                    <TableCell>
                      <AllocationStatusBadge
                        status={row.status}
                        label={row.statusLabel}
                      />
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Button size="sm" asChild>
                          <Link href={`/exams/${row.exam.id}/allocation`}>
                            Manage Allocation
                          </Link>
                        </Button>
                        {row.allocatedCount > 0 ? (
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/exams/${row.exam.id}/seating-chart`}>
                              Chart
                            </Link>
                          </Button>
                        ) : null}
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
