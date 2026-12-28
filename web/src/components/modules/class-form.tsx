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
import { FieldError, FormError } from "@/components/shared/form-error";
import { extractFieldErrors, schoolClassSchema } from "@/lib/validation/schemas";
import type { SchoolClassDTO } from "@/types/dto";

export function ClassForm({
  mode,
  initialData,
}: {
  mode: "create" | "edit";
  initialData?: SchoolClassDTO;
}) {
  const router = useRouter();
  const [className, setClassName] = React.useState(initialData?.className ?? "");
  const [section, setSection] = React.useState(initialData?.section ?? "");
  const [formError, setFormError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string[]>>({});
  const [saving, setSaving] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = schoolClassSchema.safeParse({ className, section });
    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      return;
    }

    setSaving(true);
    try {
      const url =
        mode === "create" ? "/api/classes" : `/api/classes/${initialData!.id}`;
      const res = await fetch(url, {
        method: mode === "create" ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(data.error || "Unable to save class.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      toast.success(
        mode === "create"
          ? `Class '${parsed.data.className} ${parsed.data.section}' added successfully.`
          : `Class '${parsed.data.className} ${parsed.data.section}' updated successfully.`
      );
      router.push("/classes");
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
            <Label htmlFor="className">Class Name</Label>
            <Input
              id="className"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="e.g. 10"
              maxLength={20}
              required
            />
            <FieldError errors={fieldErrors.className} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="section">Section</Label>
            <Input
              id="section"
              value={section}
              onChange={(e) => setSection(e.target.value)}
              placeholder="e.g. A"
              maxLength={10}
              required
            />
            <FieldError errors={fieldErrors.section} />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <Button type="submit" disabled={saving}>
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {mode === "create" ? "Save Class" : "Update Class"}
            </Button>
            <Button type="button" variant="outline" asChild>
              <Link href="/classes">Cancel</Link>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
