import Link from "next/link";
import { Pencil, Plus, School, Search } from "lucide-react";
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
import { listClasses } from "@/server/services/class.service";
import { parsePositiveIntParam } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ClassesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const q = sp.q?.trim() ?? "";
  const page = parsePositiveIntParam(sp.page, 1);

  const data = await listClasses({ q, page, pageSize: 20 });

  return (
    <div className="space-y-5">
      <PageHeader
        title="Classes"
        description="Manage school classes and sections. Classes with enrolled students cannot be deleted."
        actions={
          <Button asChild>
            <Link href="/classes/new">
              <Plus className="h-4 w-4" />
              Add Class
            </Link>
          </Button>
        }
      />

      <Card>
        <CardContent className="pt-5">
          <form method="GET" action="/classes" className="flex flex-wrap items-center gap-2">
            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                name="q"
                defaultValue={q}
                placeholder="Search class or section..."
                className="pl-9"
              />
            </div>
            <Button type="submit" size="sm">
              Filter
            </Button>
            {q ? (
              <Button variant="outline" size="sm" asChild>
                <Link href="/classes">Reset</Link>
              </Button>
            ) : null}
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          {data.items.length === 0 ? (
            <EmptyState
              icon={<School className="h-6 w-6" />}
              title="No classes found"
              description={
                q
                  ? "No classes matched your search."
                  : "Add your first class and section to start enrolling students."
              }
              action={
                <Button size="sm" asChild>
                  <Link href="/classes/new">Add Class</Link>
                </Button>
              }
            />
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Class</TableHead>
                    <TableHead>Section</TableHead>
                    <TableHead>Students</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.items.map((cls) => (
                    <TableRow key={cls.id}>
                      <TableCell className="font-medium">{cls.className}</TableCell>
                      <TableCell>{cls.section}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {cls.studentCount}{" "}
                          {cls.studentCount === 1 ? "student" : "students"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/classes/${cls.id}/edit`}>
                              <Pencil className="h-3.5 w-3.5" />
                              Edit
                            </Link>
                          </Button>
                          <DeleteActionButton
                            endpoint={`/api/classes/${cls.id}`}
                            title={`Delete Class "${cls.label}"?`}
                            description={
                              cls.studentCount > 0
                                ? `This class still has ${cls.studentCount} student(s) assigned. You must reassign or delete those students before deleting it.`
                                : `This will permanently remove Class "${cls.label}".`
                            }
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
                basePath="/classes"
                query={{ q: q || undefined }}
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
