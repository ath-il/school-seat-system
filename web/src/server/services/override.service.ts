import { prisma } from "@/lib/db";
import { NotFoundError, ValidationError } from "@/lib/errors";
import { idToString, parseBigIntId, seatPositionsLabel } from "@/lib/serialize";
import type { BenchOverrideDTO } from "@/types/dto";

export async function getEffectiveOverrideMapForExam(
  examId: bigint
): Promise<Map<string, number>> {
  const overrides = await prisma.examBenchOverride.findMany({
    where: { exam_id: examId },
    select: { bench_id: true, override_capacity: true },
  });
  return new Map(
    overrides.map((o) => [o.bench_id.toString(), o.override_capacity])
  );
}

export async function listExamBenchOverrides(
  examIdRaw: string,
  roomIdRaw?: string
): Promise<BenchOverrideDTO[]> {
  const examId = parseBigIntId(examIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");

  const exam = await prisma.exam.findUnique({
    where: { id: examId },
    select: { id: true },
  });
  if (!exam) throw new NotFoundError("Exam not found.");

  const roomId = roomIdRaw ? parseBigIntId(roomIdRaw) : null;

  const [benches, overrideMap] = await Promise.all([
    prisma.bench.findMany({
      where: roomId ? { room_id: roomId } : undefined,
      include: { room: true },
      orderBy: [{ room: { room_name: "asc" } }, { bench_number: "asc" }],
    }),
    getEffectiveOverrideMapForExam(examId),
  ]);

  return benches.map((b) => {
    const ov = overrideMap.get(b.id.toString()) ?? null;
    const effective = ov ?? b.capacity;
    return {
      benchId: idToString(b.id),
      roomId: idToString(b.room_id),
      roomName: b.room.room_name,
      benchNumber: b.bench_number,
      normalCapacity: b.capacity,
      overrideCapacity: ov,
      effectiveCapacity: effective,
      hasOverride: ov !== null,
      seatPositionsLabel: seatPositionsLabel(effective),
    };
  });
}

export async function upsertExamBenchOverride(
  examIdRaw: string,
  benchIdRaw: string,
  overrideCapacity: number
): Promise<BenchOverrideDTO> {
  const examId = parseBigIntId(examIdRaw);
  const benchId = parseBigIntId(benchIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");
  if (!benchId) throw new NotFoundError("Bench not found.");

  const [exam, bench, maxAllocSeat] = await Promise.all([
    prisma.exam.findUnique({ where: { id: examId }, select: { id: true } }),
    prisma.bench.findUnique({
      where: { id: benchId },
      include: { room: true },
    }),
    prisma.allocation.aggregate({
      where: { exam_id: examId, bench_id: benchId },
      _max: { seat_number: true },
    }),
  ]);

  if (!exam) throw new NotFoundError("Exam not found.");
  if (!bench) throw new NotFoundError("Bench not found.");

  const highestAllocatedSeat = maxAllocSeat._max.seat_number ?? 0;
  if (highestAllocatedSeat > overrideCapacity) {
    throw new ValidationError(
      `Cannot set exam capacity to ${overrideCapacity} for ${bench.room.room_name} - Bench ${bench.bench_number} because seat ${highestAllocatedSeat} is already allocated for this exam. Clear or regenerate allocations first.`,
      {
        overrideCapacity: [
          `Seat ${highestAllocatedSeat} is currently allocated on this bench.`,
        ],
      }
    );
  }

  await prisma.examBenchOverride.upsert({
    where: {
      exam_id_bench_id: {
        exam_id: examId,
        bench_id: benchId,
      },
    },
    create: {
      exam_id: examId,
      bench_id: benchId,
      override_capacity: overrideCapacity,
    },
    update: {
      override_capacity: overrideCapacity,
    },
  });

  return {
    benchId: idToString(bench.id),
    roomId: idToString(bench.room_id),
    roomName: bench.room.room_name,
    benchNumber: bench.bench_number,
    normalCapacity: bench.capacity,
    overrideCapacity,
    effectiveCapacity: overrideCapacity,
    hasOverride: true,
    seatPositionsLabel: seatPositionsLabel(overrideCapacity),
  };
}

export async function deleteExamBenchOverride(
  examIdRaw: string,
  benchIdRaw: string
): Promise<{ benchId: string; normalCapacity: number }> {
  const examId = parseBigIntId(examIdRaw);
  const benchId = parseBigIntId(benchIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");
  if (!benchId) throw new NotFoundError("Bench not found.");

  const [existing, bench, maxAllocSeat] = await Promise.all([
    prisma.examBenchOverride.findUnique({
      where: {
        exam_id_bench_id: { exam_id: examId, bench_id: benchId },
      },
    }),
    prisma.bench.findUnique({
      where: { id: benchId },
      include: { room: true },
    }),
    prisma.allocation.aggregate({
      where: { exam_id: examId, bench_id: benchId },
      _max: { seat_number: true },
    }),
  ]);

  if (!existing || !bench) {
    throw new NotFoundError("Bench capacity override not found.");
  }

  const highestAllocatedSeat = maxAllocSeat._max.seat_number ?? 0;
  if (highestAllocatedSeat > bench.capacity) {
    throw new ValidationError(
      `Cannot remove override for ${bench.room.room_name} - Bench ${bench.bench_number} because seat ${highestAllocatedSeat} is allocated (normal capacity is ${bench.capacity}). Clear or regenerate allocations first.`
    );
  }

  await prisma.examBenchOverride.delete({
    where: {
      exam_id_bench_id: { exam_id: examId, bench_id: benchId },
    },
  });

  return {
    benchId: idToString(bench.id),
    normalCapacity: bench.capacity,
  };
}
