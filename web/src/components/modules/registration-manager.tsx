"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { FormError } from "@/components/shared/form-error";
import { DeleteActionButton } from "@/components/shared/delete-action-button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
import type { RegistrationRowDTO, StudentDTO } from "@/types/dto";

export function RegistrationManager({
  examId,
  examSubject,
  registrations,
  unregisteredStudents,
}: {
  examId: string;
  examSubject: string;
  registrations: RegistrationRowDTO[];
  unregisteredStudents: StudentDTO[];
}) {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const selectedSet = React.useMemo(() => new Set(selectedIds), [selectedIds]);

  function toggleStudent(id: string, checked: boolean) {
    setSelectedIds((prev) =>
      checked ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((x) => x !== id)
    );
  }

  function handleSelectAll() {
    setSelectedIds(unregisteredStudents.map((s) => s.id));
  }

  function handleClear() {
    setSelectedIds([]);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (selectedIds.length === 0) {
      setError("Please select at least one student to register.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`/api/exams/${examId}/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentIds: selectedIds }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        addedCount?: number;
        skippedCount?: number;
      };
      if (!res.ok) {
        setError(data.error || "Unable to save registrations.");
        return;
      }

      if (data.addedCount && data.addedCount > 0) {
        toast.success(`Registered ${data.addedCount} student(s) for ${examSubject}.`);
      }
      if (data.skippedCount && data.skippedCount > 0) {
        toast.info(`${data.skippedCount} selected student(s) were already registered.`);
      }
      setSelectedIds([]);
      router.refresh();
    } catch {
      setError("Network error while saving registrations. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
          <CardTitle>Register Students</CardTitle>
          {unregisteredStudents.length > 0 ? (
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleSelectAll}
              >
                Select All
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleClear}
              >
                Clear
              </Button>
            </div>
          ) : null}
        </CardHeader>
        <CardContent>
          {unregisteredStudents.length > 0 ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormError message={error} />

              <div className="max-h-72 overflow-y-auto rounded-lg border border-border bg-secondary/30 p-3">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {unregisteredStudents.map((student) => {
                    const checked = selectedSet.has(student.id);
                    const checkboxId = `reg-student-${student.id}`;
                    return (
                      <label
                        key={student.id}
                        htmlFor={checkboxId}
                        className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-border bg-card p-2.5 text-sm transition-colors hover:border-blue-300 hover:bg-blue-50/40"
                      >
                        <Checkbox
                          id={checkboxId}
                          checked={checked}
                          onCheckedChange={(val) =>
                            toggleStudent(student.id, val === true)
                          }
                          className="mt-0.5"
                        />
                        <div className="min-w-0 leading-tight">
                          <span className="block truncate font-medium text-foreground">
                            {student.displayName}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            Roll {student.rollNumber} · {student.classLabel}
                            {student.identificationMode === "quick" ? " · Quick ID" : ""}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button type="submit" disabled={submitting}>
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <UserPlus className="h-4 w-4" />
                  )}
                  Register Selected Students
                  {selectedIds.length > 0 ? ` (${selectedIds.length})` : ""}
                </Button>
              </div>
            </form>
          ) : (
            <p className="text-sm text-muted-foreground">
              All existing students are already registered for this exam (or no students have been added yet).{" "}
              <Link href="/students/new" className="font-medium text-primary underline">
                Add a new student
              </Link>
              .
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Registered Students ({registrations.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {registrations.length === 0 ? (
            <EmptyState
              title="No students registered yet"
              description="Select students above to register them for this examination."
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Roll Number</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {registrations.map((reg) => (
                  <TableRow key={reg.id}>
                    <TableCell className="font-mono text-xs font-semibold">
                      {reg.rollNumber}
                    </TableCell>
                    <TableCell className="font-medium">{reg.studentName}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{reg.classLabel}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DeleteActionButton
                        endpoint={`/api/exams/${examId}/registrations/${reg.id}`}
                        label="Remove"
                        title={`Remove "${reg.studentName}"?`}
                        description={`Remove "${reg.studentName}" from ${examSubject}? Any seat allocated to this student for this exam will also be cleared atomically.`}
                      />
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
