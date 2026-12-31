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
import { Checkbox } from "@/components/ui/checkbox";
import { FieldError, FormError } from "@/components/shared/form-error";
import { examSchema, extractFieldErrors } from "@/lib/validation/schemas";
import type { ExamDTO } from "@/types/dto";

export function ExamForm({
  mode,
  initialData,
  classes = [],
}: {
  mode: "create" | "edit";
  initialData?: ExamDTO;
  classes?: Array<{ id: string; label: string }>;
}) {
  const router = useRouter();
  const [subject, setSubject] = React.useState(initialData?.subject ?? "");
  const [examDate, setExamDate] = React.useState(initialData?.examDate ?? "");
  const [startTime, setStartTime] = React.useState(
    initialData?.startTime ?? "09:00"
  );
  const [endTime, setEndTime] = React.useState(initialData?.endTime ?? "11:00");
  const [session, setSession] = React.useState(initialData?.session ?? "");
  const [selectedClassIds, setSelectedClassIds] = React.useState<string[]>(
    initialData?.eligibleClassIds ?? []
  );
  const [formError, setFormError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string[]>>({});
  const [saving, setSaving] = React.useState(false);

  function toggleClass(id: string, checked: boolean) {
    setSelectedClassIds((prev) =>
      checked ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((x) => x !== id)
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = examSchema.safeParse({
      subject,
      examDate,
      startTime,
      endTime,
      session: session.trim() || null,
      classIds: selectedClassIds,
    });
    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      return;
    }

    setSaving(true);
    try {
      const url =
        mode === "create" ? "/api/exams" : `/api/exams/${initialData!.id}`;
      const res = await fetch(url, {
        method: mode === "create" ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(data.error || "Unable to save exam.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      toast.success(
        mode === "create"
          ? `Exam '${parsed.data.subject}' created successfully.`
          : `Exam '${parsed.data.subject}' updated successfully.`
      );
      router.push("/exams");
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
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Mathematics"
              maxLength={100}
              required
            />
            <FieldError errors={fieldErrors.subject} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="examDate">Exam Date</Label>
            <Input
              id="examDate"
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              required
            />
            <FieldError errors={fieldErrors.examDate} />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="startTime">Start Time</Label>
              <Input
                id="startTime"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
              />
              <FieldError errors={fieldErrors.startTime} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="endTime">End Time</Label>
              <Input
                id="endTime"
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                required
              />
              <FieldError errors={fieldErrors.endTime} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="session">Session (optional)</Label>
            <Input
              id="session"
              value={session}
              onChange={(e) => setSession(e.target.value)}
              placeholder="e.g. Morning, Afternoon, FN, AN"
              maxLength={50}
            />
            <FieldError errors={fieldErrors.session} />
          </div>

          {classes.length > 0 ? (
            <div className="space-y-2">
              <Label>Eligible Classes (for Timetable)</Label>
              <div className="grid grid-cols-2 gap-2 rounded-lg border border-border bg-secondary/30 p-3 sm:grid-cols-3">
                {classes.map((cls) => {
                  const checked = selectedClassIds.includes(cls.id);
                  const cid = `exam-cls-${cls.id}`;
                  return (
                    <label
                      key={cls.id}
                      htmlFor={cid}
                      className="flex cursor-pointer items-center gap-2 text-sm"
                    >
                      <Checkbox
                        id={cid}
                        checked={checked}
                        onCheckedChange={(v) => toggleClass(cls.id, v === true)}
                      />
                      <span className="truncate">{cls.label}</span>
                    </label>
                  );
                })}
              </div>
              <p className="text-xs text-muted-foreground">
                Selecting classes lets the Timetable view calculate headcount and sync eligible students automatically.
              </p>
            </div>
          ) : null}

          <div className="flex items-center gap-2 pt-2">
            <Button type="submit" disabled={saving}>
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {mode === "create" ? "Create Exam" : "Update Exam"}
            </Button>
            <Button type="button" variant="outline" asChild>
              <Link href="/exams">Cancel</Link>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
