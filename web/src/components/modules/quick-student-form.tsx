"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FileSpreadsheet, ListPlus, Loader2, Save, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { FieldError, FormError } from "@/components/shared/form-error";
import { expandRollRange } from "@/lib/range-parser";
import { extractFieldErrors, quickStudentSchema } from "@/lib/validation/schemas";

type ModeTab = "single" | "bulk" | "csv";

interface ParsedCsvRow {
  rowNum: number;
  rollNumber: string;
  classText: string;
  schoolClassId: string | null;
  classLabel: string | null;
  error: string | null;
}

export function QuickStudentForm({
  classes,
}: {
  classes: Array<{ id: string; label: string }>;
}) {
  const router = useRouter();
  const [tab, setTab] = React.useState<ModeTab>("single");
  const [saving, setSaving] = React.useState(false);
  const [formError, setFormError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string[]>>({});

  // Single entry state
  const [rollNumber, setRollNumber] = React.useState("");
  const [schoolClassId, setSchoolClassId] = React.useState(classes[0]?.id ?? "");

  // Bulk entry state
  const [bulkClassId, setBulkClassId] = React.useState(classes[0]?.id ?? "");
  const [bulkRollsText, setBulkRollsText] = React.useState("");

  // CSV state
  const [csvRows, setCsvRows] = React.useState<ParsedCsvRow[]>([]);
  const [csvFileName, setCsvFileName] = React.useState<string | null>(null);

  const classByNormalizedLabel = React.useMemo(() => {
    const map = new Map<string, { id: string; label: string }>();
    for (const c of classes) {
      const norm = c.label.toLowerCase().replace(/\s+/g, " ").trim();
      map.set(norm, c);
      map.set(norm.replace(/\s+/g, ""), c);
    }
    return map;
  }, [classes]);

  async function handleSingleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = quickStudentSchema.safeParse({ rollNumber, schoolClassId });
    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/students/quick", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(data.error || "Unable to save student.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      toast.success(`Student Roll '${parsed.data.rollNumber}' added.`);
      setRollNumber("");
      router.refresh();
    } catch {
      setFormError("Network error while saving. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const bulkParsed = React.useMemo(
    () => expandRollRange(bulkRollsText),
    [bulkRollsText]
  );

  async function handleBulkSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    if (!bulkClassId) {
      setFormError("Please select a class for bulk entry.");
      return;
    }
    if (bulkParsed.error) {
      setFormError(bulkParsed.error);
      return;
    }
    if (bulkParsed.values.length === 0) {
      setFormError("Please enter a roll number or range (e.g. 1-45).");
      return;
    }

    const entries = bulkParsed.values.map((r) => ({
      rollNumber: r,
      schoolClassId: bulkClassId,
    }));

    setSaving(true);
    try {
      const res = await fetch("/api/students/quick/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entries }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(data.error || "Unable to save bulk students.");
        return;
      }
      toast.success(`Added ${data.createdCount} quick-identified student(s).`);
      setBulkRollsText("");
      router.push("/students");
      router.refresh();
    } catch {
      setFormError("Network error while saving. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function handleCsvFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    setCsvFileName(file.name);

    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result ?? "");
      const lines = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);

      if (lines.length === 0) {
        setCsvRows([]);
        setFormError("CSV file is empty.");
        return;
      }

      const firstCols = lines[0].split(",").map((c) => c.trim().toLowerCase());
      const hasHeader =
        firstCols.some((c) => c.includes("roll")) ||
        firstCols.some((c) => c.includes("class"));
      const startIdx = hasHeader ? 1 : 0;

      const parsedRows: ParsedCsvRow[] = [];
      for (let i = startIdx; i < lines.length; i++) {
        const cols = lines[i].split(",").map((c) => c.trim());
        const roll = cols[0] ?? "";
        const classText =
          cols.length >= 3 ? `${cols[1]} ${cols[2]}`.trim() : (cols[1] ?? "");

        const norm = classText.toLowerCase().replace(/\s+/g, " ").trim();
        const match =
          classByNormalizedLabel.get(norm) ??
          classByNormalizedLabel.get(norm.replace(/\s+/g, ""));

        let err: string | null = null;
        if (!roll) err = "Missing roll number";
        else if (roll.length > 20) err = "Roll number > 20 chars";
        else if (!match) err = `Class '${classText || "(empty)"}' not found`;

        parsedRows.push({
          rowNum: i + 1,
          rollNumber: roll,
          classText,
          schoolClassId: match?.id ?? null,
          classLabel: match?.label ?? null,
          error: err,
        });
      }
      setCsvRows(parsedRows);
    };
    reader.readAsText(file);
  }

  async function handleCsvImport() {
    setFormError(null);
    const validRows = csvRows.filter((r) => !r.error && r.schoolClassId);
    if (validRows.length === 0) {
      setFormError("No valid rows to import.");
      return;
    }
    const invalidCount = csvRows.length - validRows.length;
    if (invalidCount > 0) {
      setFormError(
        `Please fix ${invalidCount} invalid row(s) in your CSV before importing.`
      );
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/students/quick/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entries: validRows.map((r) => ({
            rollNumber: r.rollNumber,
            schoolClassId: r.schoolClassId!,
          })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(data.error || "Unable to import CSV students.");
        return;
      }
      toast.success(`Imported ${data.createdCount} student(s) from CSV.`);
      router.push("/students");
      router.refresh();
    } catch {
      setFormError("Network error while importing CSV.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4 max-w-3xl">
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant={tab === "single" ? "default" : "outline"}
          size="sm"
          onClick={() => {
            setTab("single");
            setFormError(null);
          }}
        >
          <Save className="h-4 w-4" />
          Single Entry
        </Button>
        <Button
          type="button"
          variant={tab === "bulk" ? "default" : "outline"}
          size="sm"
          onClick={() => {
            setTab("bulk");
            setFormError(null);
          }}
        >
          <ListPlus className="h-4 w-4" />
          Bulk Entry
        </Button>
        <Button
          type="button"
          variant={tab === "csv" ? "default" : "outline"}
          size="sm"
          onClick={() => {
            setTab("csv");
            setFormError(null);
          }}
        >
          <FileSpreadsheet className="h-4 w-4" />
          CSV Import
        </Button>
      </div>

      {tab === "single" ? (
        <Card className="max-w-xl">
          <CardHeader className="pb-3">
            <CardTitle>Quick Identification — Single Student</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSingleSubmit} className="space-y-4">
              <FormError message={formError} />

              <div className="space-y-1.5">
                <Label htmlFor="quickRollNumber">Roll Number</Label>
                <Input
                  id="quickRollNumber"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  placeholder="e.g. 12"
                  maxLength={20}
                  required
                />
                <FieldError errors={fieldErrors.rollNumber} />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="quickSchoolClassId">Class</Label>
                <Select
                  id="quickSchoolClassId"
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
                  Save Quick Student
                </Button>
                <Button type="button" variant="outline" asChild>
                  <Link href="/students">Back to Students</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : null}

      {tab === "bulk" ? (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Quick Identification — Bulk Entry</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleBulkSubmit} className="space-y-4">
              <FormError message={formError} />

              <div className="space-y-1.5 max-w-sm">
                <Label htmlFor="bulkClassId">Target Class</Label>
                <Select
                  id="bulkClassId"
                  value={bulkClassId}
                  onChange={(e) => setBulkClassId(e.target.value)}
                  required
                >
                  <option value="">Select a class...</option>
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="bulkRollsText">
                  Roll Numbers or Range (e.g. <code>1-45</code>,{" "}
                  <code>1-20, 25, 30-35</code>, or one per line)
                </Label>
                <textarea
                  id="bulkRollsText"
                  rows={4}
                  value={bulkRollsText}
                  onChange={(e) => setBulkRollsText(e.target.value)}
                  placeholder={"1-45"}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                {bulkParsed.error ? (
                  <p className="text-xs text-destructive">{bulkParsed.error}</p>
                ) : bulkParsed.values.length > 0 ? (
                  <p className="text-xs text-muted-foreground">
                    Will create{" "}
                    <strong className="text-foreground">
                      {bulkParsed.values.length}
                    </strong>{" "}
                    student{bulkParsed.values.length === 1 ? "" : "s"}:{" "}
                    {bulkParsed.values.length <= 12
                      ? bulkParsed.values.join(", ")
                      : `${bulkParsed.values.slice(0, 6).join(", ")} ... ${bulkParsed.values.slice(-3).join(", ")}`}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center gap-2">
                <Button type="submit" disabled={saving || classes.length === 0}>
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ListPlus className="h-4 w-4" />
                  )}
                  Save Bulk Students
                </Button>
                <Button type="button" variant="outline" asChild>
                  <Link href="/students">Cancel</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : null}

      {tab === "csv" ? (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Quick Identification — CSV Import</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormError message={formError} />
            <p className="text-sm text-muted-foreground">
              Upload a CSV file with columns{" "}
              <code className="rounded bg-secondary px-1 py-0.5 text-xs">
                roll_number,class
              </code>{" "}
              (e.g. <code className="text-xs">12,10 A</code>) or{" "}
              <code className="rounded bg-secondary px-1 py-0.5 text-xs">
                roll_number,class_name,section
              </code>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm font-medium hover:bg-accent">
                <Upload className="h-4 w-4" />
                {csvFileName ? csvFileName : "Choose CSV File"}
                <input
                  type="file"
                  accept=".csv,text/csv"
                  onChange={handleCsvFileChange}
                  className="hidden"
                />
              </label>
            </div>

            {csvRows.length > 0 ? (
              <div className="space-y-3">
                <div className="max-h-64 overflow-y-auto rounded-lg border border-border">
                  <table className="w-full text-sm">
                    <thead className="bg-secondary/50 text-left text-xs uppercase text-muted-foreground">
                      <tr>
                        <th className="px-3 py-2">Row</th>
                        <th className="px-3 py-2">Roll Number</th>
                        <th className="px-3 py-2">Class</th>
                        <th className="px-3 py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {csvRows.map((row) => (
                        <tr key={row.rowNum}>
                          <td className="px-3 py-1.5 text-muted-foreground">
                            {row.rowNum}
                          </td>
                          <td className="px-3 py-1.5 font-mono">
                            {row.rollNumber || "—"}
                          </td>
                          <td className="px-3 py-1.5">
                            {row.classLabel ?? row.classText}
                          </td>
                          <td className="px-3 py-1.5">
                            {row.error ? (
                              <Badge variant="destructive">{row.error}</Badge>
                            ) : (
                              <Badge variant="success">Ready</Badge>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <Button
                  type="button"
                  disabled={saving || csvRows.some((r) => Boolean(r.error))}
                  onClick={handleCsvImport}
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4" />
                  )}
                  Import {csvRows.length} Student(s)
                </Button>
              </div>
            ) : null}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
