import Link from "next/link";
import { Pencil, Plus, Search, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { EmptyState } from "@/components/shared/empty-state";
import { PaginationBar } from "@/components/shared/pagination-bar";
import { DeleteActionButton } from "@/components/shared/delete-action-button";
import { listAllClassOptions } from "@/server/services/class.service";
import { listStudents } from "@/server/services/student.service";
import { parsePositiveIntParam } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function StudentsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; classId?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const q = sp.q?.trim() ?? "";
  const classId = sp.classId?.trim() ?? "";
  const page = parsePositiveIntParam(sp.page, 1);

  const [data, classes] = await Promise.all([
    listStudents({ q, classId: classId || undefined, page, pageSize: 20 }),
    listAllClassOptions(),
  ]);

  return (
    <div className="space-y-5">
      <PageHeader
        title="Students"
        description="Search students by name or roll number and filter by class. Roll numbers are unique per class."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" asChild>
              <Link href="/students/quick">
                <Plus className="h-4 w-4" />
                Quick Identification
              </Link>
            </Button>
            <Button asChild>
              <Link href="/students/new">
                <Plus className="h-4 w-4" />
                Add Student
              </Link>
            </Button>
          </div>
        }
      />

      <Card>
        <CardContent className="pt-5">
          <form
            method="GET"
            action="/students"
            className="flex flex-wrap items-center gap-2"
          >
            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                name="q"
                defaultValue={q}
                placeholder="Search name or roll number..."
                className="pl-9"
              />
            </div>
            <div className="w-48">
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
            {q || classId ? (
              <Button variant="outline" size="sm" asChild>
                <Link href="/students">Reset</Link>
              </Button>
            ) : null}
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          {data.items.length === 0 ? (
            <EmptyState
              icon={<Users className="h-6 w-6" />}
              title="No students found"
              description={
                q || classId
                  ? "Try clearing your search or class filter."
                  : "Add students to enroll them in examinations."
              }
              action={
                <Button size="sm" asChild>
                  <Link href="/students/new">Add Student</Link>
                </Button>
              }
            />
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Roll Number</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.items.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell className="font-mono text-xs font-semibold">
                        {student.rollNumber}
                      </TableCell>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <span>{student.name ?? "—"}</span>
                          {student.identificationMode === "quick" ? (
                            <Badge variant="secondary" className="text-[11px]">
                              Quick ID
                            </Badge>
                          ) : null}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{student.classLabel}</Badge>
                      </TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/students/${student.id}/edit`}>
                              <Pencil className="h-3.5 w-3.5" />
                              Edit
                            </Link>
                          </Button>
                          <DeleteActionButton
                            endpoint={`/api/students/${student.id}`}
                            title={`Delete Student "${student.displayName}"?`}
                            description={`Deleting "${student.displayName}" will also remove all of their exam registrations and seat allocations.`}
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
                basePath="/students"
                query={{
                  q: q || undefined,
                  classId: classId || undefined,
                }}
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
