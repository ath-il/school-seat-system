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
import { extractFieldErrors, roomSchema } from "@/lib/validation/schemas";
import type { RoomDTO } from "@/types/dto";

export function RoomForm({
  mode,
  initialData,
}: {
  mode: "create" | "edit";
  initialData?: RoomDTO;
}) {
  const router = useRouter();
  const [roomName, setRoomName] = React.useState(initialData?.roomName ?? "");
  const [formError, setFormError] = React.useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string[]>>({});
  const [saving, setSaving] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = roomSchema.safeParse({ roomName });
    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      return;
    }

    setSaving(true);
    try {
      const url = mode === "create" ? "/api/rooms" : `/api/rooms/${initialData!.id}`;
      const res = await fetch(url, {
        method: mode === "create" ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(data.error || "Unable to save room.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      toast.success(
        mode === "create"
          ? `Room '${parsed.data.roomName}' added successfully.`
          : `Room '${parsed.data.roomName}' updated successfully.`
      );
      router.push("/rooms");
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
            <Label htmlFor="roomName">Room Name</Label>
            <Input
              id="roomName"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              placeholder="e.g. Hall A / Room 101"
              maxLength={50}
              required
            />
            <FieldError errors={fieldErrors.roomName} />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <Button type="submit" disabled={saving}>
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {mode === "create" ? "Save Room" : "Update Room"}
            </Button>
            <Button type="button" variant="outline" asChild>
              <Link href="/rooms">Cancel</Link>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
