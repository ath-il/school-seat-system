"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { expandBenchRange } from "@/lib/range-parser";
import type { BenchDTO, RoomDTO } from "@/types/dto";

export function RoomBenchManager({
  rooms,
  selectedRoomId,
  benches,
}: {
  rooms: RoomDTO[];
  selectedRoomId: string;
  benches: BenchDTO[];
}) {
  const router = useRouter();
  const nextBenchNumber = React.useMemo(() => {
    if (benches.length === 0) return 1;
    return Math.max(...benches.map((b) => b.benchNumber)) + 1;
  }, [benches]);

  const [benchNumber, setBenchNumber] = React.useState(String(nextBenchNumber));
  const [capacity, setCapacity] = React.useState("2");
  const [adding, setAdding] = React.useState(false);
  const [busyId, setBusyId] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const selectedRoom = rooms.find((r) => r.id === selectedRoomId);
  const totalCapacity = benches.reduce((sum, b) => sum + b.capacity, 0);

  const benchParsed = React.useMemo(
    () => expandBenchRange(benchNumber),
    [benchNumber]
  );

  async function handleAddBench(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (benchParsed.error) {
      setError(benchParsed.error);
      return;
    }
    if (benchParsed.values.length === 0) {
      setError("Enter a bench number (e.g. 5) or range (e.g. 1-10).");
      return;
    }

    setAdding(true);
    try {
      if (benchParsed.values.length === 1) {
        const res = await fetch("/api/benches", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            roomId: selectedRoomId,
            benchNumber: benchParsed.values[0],
            capacity: Number(capacity),
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.error || "Unable to add bench.");
          return;
        }
        toast.success(
          `Added Bench ${data.benchNumber} (capacity ${data.capacity}) to ${selectedRoom?.roomName ?? "room"}.`
        );
        setBenchNumber(String(Math.max(nextBenchNumber, Number(data.benchNumber) + 1)));
      } else {
        const res = await fetch("/api/benches/bulk", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            roomId: selectedRoomId,
            benchNumbers: benchParsed.values,
            capacity: Number(capacity),
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          setError(data.error || "Unable to add benches.");
          return;
        }
        const maxNum = Math.max(...benchParsed.values);
        toast.success(
          `Added ${data.createdCount} bench(es) (capacity ${capacity} each) to ${selectedRoom?.roomName ?? "room"}.`
        );
        setBenchNumber(String(Math.max(nextBenchNumber, maxNum + 1)));
      }
      router.refresh();
    } catch {
      setError("Network error while adding bench.");
    } finally {
      setAdding(false);
    }
  }

  async function handleCapacityChange(bench: BenchDTO, newCap: number) {
    if (newCap === bench.capacity) return;
    setError(null);
    setBusyId(bench.id);
    try {
      const res = await fetch(`/api/benches/${bench.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomId: bench.roomId,
          benchNumber: bench.benchNumber,
          capacity: newCap,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Unable to update bench capacity.");
        return;
      }
      toast.success(
        `Updated Bench ${bench.benchNumber} capacity to ${newCap}.`
      );
      router.refresh();
    } catch {
      setError("Network error while updating bench.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteBench(bench: BenchDTO) {
    setError(null);
    setBusyId(bench.id);
    try {
      const res = await fetch(`/api/benches/${bench.id}`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Unable to delete bench.");
        return;
      }
      toast.success(data.message || `Deleted Bench ${bench.benchNumber}.`);
      router.refresh();
    } catch {
      setError("Network error while deleting bench.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-col gap-2 pb-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>
              Room Configuration: {selectedRoom?.roomName ?? "Selected Room"}
            </CardTitle>
            <p className="mt-1 text-xs text-muted-foreground">
              {benches.length} bench{benches.length === 1 ? "" : "es"} · Total
              Room Capacity:{" "}
              <strong className="text-foreground">{totalCapacity} seats</strong>
            </p>
          </div>
          <Badge variant="info" className="w-fit text-sm">
            {totalCapacity} Total Seats
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <FormError message={error} />

          <form
            onSubmit={handleAddBench}
            className="flex flex-wrap items-end gap-3 rounded-lg border border-border bg-secondary/30 p-3"
          >
            <div className="w-48 space-y-1">
              <Label htmlFor="inlineBenchNum" className="text-xs">
                Bench Number or Range
              </Label>
              <Input
                id="inlineBenchNum"
                type="text"
                value={benchNumber}
                onChange={(e) => setBenchNumber(e.target.value)}
                placeholder="e.g. 1-10 or 5"
                required
              />
            </div>
            <div className="w-52 space-y-1">
              <Label htmlFor="inlineBenchCap" className="text-xs">
                Capacity
              </Label>
              <Select
                id="inlineBenchCap"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
              >
                <option value="1">1 Student (Left)</option>
                <option value="2">2 Students (Left, Middle)</option>
                <option value="3">3 Students (Left, Middle, Right)</option>
              </Select>
            </div>
            <Button type="submit" size="sm" disabled={adding || Boolean(benchParsed.error)}>
              {adding ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
              {benchParsed.values.length > 1
                ? `Add ${benchParsed.values.length} Benches`
                : "Add Bench"}
            </Button>
          </form>
          {benchParsed.error ? (
            <p className="text-xs text-destructive">{benchParsed.error}</p>
          ) : benchParsed.values.length > 1 ? (
            <p className="text-xs text-muted-foreground">
              Will create{" "}
              <strong className="text-foreground">
                {benchParsed.values.length}
              </strong>{" "}
              benches ({benchParsed.values[0]}–{benchParsed.values[benchParsed.values.length - 1]}) with capacity{" "}
              {capacity} each.
            </p>
          ) : null}

          {benches.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bench</TableHead>
                  <TableHead>Individual Capacity</TableHead>
                  <TableHead>Seat Positions</TableHead>
                  <TableHead className="text-right">Remove</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {benches.map((bench) => (
                  <TableRow key={bench.id}>
                    <TableCell className="font-medium">
                      Bench {bench.benchNumber}
                    </TableCell>
                    <TableCell className="w-56">
                      <Select
                        aria-label={`Capacity for Bench ${bench.benchNumber}`}
                        value={String(bench.capacity)}
                        disabled={busyId === bench.id}
                        onChange={(e) =>
                          handleCapacityChange(bench, Number(e.target.value))
                        }
                      >
                        <option value="1">1 Student</option>
                        <option value="2">2 Students</option>
                        <option value="3">3 Students</option>
                      </Select>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {bench.seatPositionsLabel}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={busyId === bench.id}
                        onClick={() => handleDeleteBench(bench)}
                        className="border-red-200 text-red-700 hover:bg-red-50"
                      >
                        {busyId === bench.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                        Remove
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-sm text-muted-foreground">
              No benches in this room yet. Use the form above to add Bench 1.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
