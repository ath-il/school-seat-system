"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { FormError } from "@/components/shared/form-error";
import type { BenchOverrideDTO, RoomDTO } from "@/types/dto";

export function ExamBenchOverrides({
  examId,
  overrides,
  rooms,
}: {
  examId: string;
  overrides: BenchOverrideDTO[];
  rooms: RoomDTO[];
}) {
  const router = useRouter();
  const [roomFilter, setRoomFilter] = React.useState("");
  const [busyId, setBusyId] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const visible = React.useMemo(() => {
    if (!roomFilter) return overrides;
    return overrides.filter((o) => o.roomId === roomFilter);
  }, [overrides, roomFilter]);

  const overrideCount = overrides.filter((o) => o.hasOverride).length;

  async function handleSetOverride(item: BenchOverrideDTO, capacity: number) {
    if (capacity === item.effectiveCapacity) return;
    setError(null);
    setBusyId(item.benchId);
    try {
      const res = await fetch(`/api/exams/${examId}/bench-overrides`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          benchId: item.benchId,
          overrideCapacity: capacity,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Unable to update bench override.");
        return;
      }
      toast.success(
        `${item.roomName} - Bench ${item.benchNumber} exam capacity set to ${capacity}.`
      );
      router.refresh();
    } catch {
      setError("Network error while saving override.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleRemoveOverride(item: BenchOverrideDTO) {
    setError(null);
    setBusyId(item.benchId);
    try {
      const res = await fetch(
        `/api/exams/${examId}/bench-overrides/${item.benchId}`,
        { method: "DELETE" }
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Unable to remove bench override.");
        return;
      }
      toast.success(
        `Restored ${item.roomName} - Bench ${item.benchNumber} to normal capacity (${item.normalCapacity}).`
      );
      router.refresh();
    } catch {
      setError("Network error while removing override.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-col gap-2 pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
            Exam-Specific Bench Capacity Overrides
            {overrideCount > 0 ? (
              <Badge variant="warning">{overrideCount} Active</Badge>
            ) : null}
          </CardTitle>
          <p className="mt-1 text-xs text-muted-foreground">
            Temporarily adjust bench capacities for this examination without
            modifying normal room configuration.
          </p>
        </div>
        {rooms.length > 0 ? (
          <div className="w-48">
            <Select
              aria-label="Filter overrides by room"
              value={roomFilter}
              onChange={(e) => setRoomFilter(e.target.value)}
            >
              <option value="">All Rooms</option>
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.roomName}
                </option>
              ))}
            </Select>
          </div>
        ) : null}
      </CardHeader>
      <CardContent className="space-y-3 p-0">
        {error ? (
          <div className="px-6 pt-2">
            <FormError message={error} />
          </div>
        ) : null}

        {visible.length === 0 ? (
          <p className="px-6 py-6 text-sm text-muted-foreground">
            No benches found. Add rooms and benches first.
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Room</TableHead>
                <TableHead>Bench</TableHead>
                <TableHead>Normal Capacity</TableHead>
                <TableHead>Exam Effective Capacity</TableHead>
                <TableHead className="text-right">Reset</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((item) => (
                <TableRow key={item.benchId}>
                  <TableCell className="font-medium">{item.roomName}</TableCell>
                  <TableCell>Bench {item.benchNumber}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      {item.normalCapacity}{" "}
                      {item.normalCapacity === 1 ? "Seat" : "Seats"}
                    </Badge>
                  </TableCell>
                  <TableCell className="w-56">
                    <div className="flex items-center gap-2">
                      <Select
                        aria-label={`Exam capacity for ${item.roomName} Bench ${item.benchNumber}`}
                        value={String(item.effectiveCapacity)}
                        disabled={busyId === item.benchId}
                        onChange={(e) =>
                          handleSetOverride(item, Number(e.target.value))
                        }
                      >
                        <option value="1">1 Student</option>
                        <option value="2">2 Students</option>
                        <option value="3">3 Students</option>
                      </Select>
                      {item.hasOverride ? (
                        <Badge variant="warning" className="shrink-0">
                          Override
                        </Badge>
                      ) : null}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    {item.hasOverride ? (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={busyId === item.benchId}
                        onClick={() => handleRemoveOverride(item)}
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Remove Override
                      </Button>
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        Using normal
                      </span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
