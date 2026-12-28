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
import { benchSchema, extractFieldErrors } from "@/lib/validation/schemas";
import type { BenchDTO, RoomDTO } from "@/types/dto";

export function BenchForm({
  mode,
  rooms,
  initialData,
}: {
  mode: "create" | "edit";
  rooms: RoomDTO[];
  initialData?: BenchDTO;
}) {
  const router = useRouter();
  const [roomId, setRoomId] = React.useState(
    initialData?.roomId ?? (rooms[0]?.id ?? "")
  );
  const [benchNumber, setBenchNumber] = React.useState(
    String(initialData?.benchNumber ?? 1)
  );
  const [capacity, setCapacity] = React.useState(
    String(initialData?.capacity ?? 2)
  );
  const [formError, setFormError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string[]>>({});
  const [saving, setSaving] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = benchSchema.safeParse({
      roomId,
      benchNumber: Number(benchNumber),
      capacity: Number(capacity),
    });
    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      return;
    }

    setSaving(true);
    try {
      const url =
        mode === "create" ? "/api/benches" : `/api/benches/${initialData!.id}`;
      const res = await fetch(url, {
        method: mode === "create" ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(data.error || "Unable to save bench.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      toast.success(
        mode === "create"
          ? `Bench ${parsed.data.benchNumber} added successfully.`
          : `Bench ${parsed.data.benchNumber} updated successfully.`
      );
      router.push("/benches");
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
            <Label htmlFor="roomId">Room</Label>
            <Select
              id="roomId"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              required
            >
              <option value="">Select a room...</option>
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.roomName}
                </option>
              ))}
            </Select>
            <FieldError errors={fieldErrors.roomId} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="benchNumber">Bench Number</Label>
            <Input
              id="benchNumber"
              type="number"
              min={1}
              value={benchNumber}
              onChange={(e) => setBenchNumber(e.target.value)}
              required
            />
            <FieldError errors={fieldErrors.benchNumber} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="capacity">Seating Capacity (1–3)</Label>
            <Select
              id="capacity"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              required
            >
              <option value="1">1 Student (Left)</option>
              <option value="2">2 Students (Left, Middle)</option>
              <option value="3">3 Students (Left, Middle, Right)</option>
            </Select>
            <FieldError errors={fieldErrors.capacity} />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <Button type="submit" disabled={saving || rooms.length === 0}>
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {mode === "create" ? "Save Bench" : "Update Bench"}
            </Button>
            <Button type="button" variant="outline" asChild>
              <Link href="/benches">Cancel</Link>
            </Button>
          </div>
          {rooms.length === 0 ? (
            <p className="text-xs text-amber-700">
              No rooms exist yet. Please{" "}
              <Link href="/rooms/new" className="underline">
                add a room
              </Link>{" "}
              first.
            </p>
          ) : null}
        </form>
      </CardContent>
    </Card>
  );
}
