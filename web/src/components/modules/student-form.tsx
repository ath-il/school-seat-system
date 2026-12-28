"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { FieldError, FormError } from "@/components/shared/form-error";
import { extractFieldErrors, studentSchema } from "@/lib/validation/schemas";
import type { StudentDTO } from "@/types/dto";

export function StudentForm({
  mode,
  classes,
  initialData,
}: {
  mode: "create" | "edit";
  classes: Array<{ id: string; label: string }>;
  initialData?: StudentDTO;
}) {
  const router = useRouter();
  const [name, setName] = React.useState(initialData?.name ?? "");
  const [rollNumber, setRollNumber] = React.useState(initialData?.rollNumber ?? "");
  const [schoolClassId, setSchoolClassId] = React.useState(
    initialData?.schoolClassId ?? (classes[0]?.id ?? "")
  );
  const [formError, setFormError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string[]>>({});
  const [saving, setSaving] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = studentSchema.safeParse({ name, rollNumber, schoolClassId });
    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      return;
    }

    setSaving(true);
    try {
      const url =
        mode === "create" ? "/api/students" : `/api/students/${initialData!.id}`;
      const res = await fetch(url, {
        method: mode === "create" ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(data.error || "Unable to save student.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      toast.success(
        mode === "create"
          ? `Student '${parsed.data.name}' added successfully.`
          : `Student '${parsed.data.name}' updated successfully.`
      );
      router.push("/students");
      router.refresh();
    } catch {
      setFormError("Network error while saving. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="max-w-xl">
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormError message={formError} />

          <div className="space-y-1.5">
            <Label htmlFor="name">Student Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              maxLength={100}
              required
            />
            <FieldError errors={fieldErrors.name} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="rollNumber">Roll Number</Label>
            <Input
              id="rollNumber"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              placeholder="e.g. 101"
              maxLength={20}
              required
            />
            <FieldError errors={fieldErrors.rollNumber} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="schoolClassId">Class</Label>
            <Select
              id="schoolClassId"
              value={schoolClassId}
              onChange={(e) => setSchoolClassId(e.target.value)}
              required
            >
              <option value="">Select a class...</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </Select>
            <FieldError errors={fieldErrors.schoolClassId} />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <Button type="submit" disabled={saving || classes.length === 0}>
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {mode === "create" ? "Save Student" : "Update Student"}
            </Button>
            <Button type="button" variant="outline" asChild>
              <Link href="/students">Cancel</Link>
            </Button>
          </div>
          {classes.length === 0 ? (
            <p className="text-xs text-amber-700">
              No classes exist yet. Please{" "}
              <Link href="/classes/new" className="underline">
                add a class
              </Link>{" "}
              first.
            </p>
          ) : null}
        </form>
      </CardContent>
    </Card>
  );
}
