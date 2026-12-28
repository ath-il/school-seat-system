import Link from "next/link";
import { ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { getExamOverviewRows } from "@/server/services/dashboard.service";
import { formatShortDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function RegistrationsIndexPage() {
  const { examRows, totalCapacity } = await getExamOverviewRows();

  return (
    <div className="space-y-5">
      <PageHeader
        title="Exam Registrations"
        description={
          <span>
            Select an examination to enroll or remove students. Current total seating capacity:{" "}
            <strong className="text-foreground">{totalCapacity}</strong> seats.
          </span>
        }
      />

      <Card>
        <CardContent className="p-0">
          {examRows.length === 0 ? (
            <EmptyState
              icon={<ClipboardList className="h-6 w-6" />}
              title="No exams available"
              description="Create an examination first before registering students."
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
                  <TableHead>Registered</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead className="text-right">Action</TableHead>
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
                    <TableCell>
                      <Badge variant="default">{row.registeredCount}</Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {row.totalCapacity}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" asChild>
                        <Link href={`/exams/${row.exam.id}/registrations`}>
                          Manage Registrations
                        </Link>
                      </Button>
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
