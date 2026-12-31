import { prisma } from "@/lib/db";
import {
  ConflictError,
  NotFoundError,
  ProtectedDeleteError,
  ValidationError,
  isPrismaErrorCode,
} from "@/lib/errors";
import { idToString, parseBigIntId, seatPositionsLabel } from "@/lib/serialize";
import type { BenchDTO, PaginatedResult } from "@/types/dto";

export interface BenchListQuery {
  roomId?: string;
  page?: number;
  pageSize?: number;
}

export interface BenchListResult extends PaginatedResult<BenchDTO> {
  totalDisplayedCapacity: number;
}

export async function listBenches(
  query: BenchListQuery = {}
): Promise<BenchListResult> {
  const roomIdParsed = query.roomId ? parseBigIntId(query.roomId) : null;
  const page = Math.max(query.page ?? 1, 1);
  const pageSize = Math.min(Math.max(query.pageSize ?? 25, 1), 100);

  const where = roomIdParsed ? { room_id: roomIdParsed } : {};

  const [total, capacityAgg, rows] = await Promise.all([
    prisma.bench.count({ where }),
    prisma.bench.aggregate({ where, _sum: { capacity: true } }),
    prisma.bench.findMany({
      where,
      include: { room: true },
      orderBy: [{ room: { room_name: "asc" } }, { bench_number: "asc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return {
    items: rows.map((row) => ({
      id: idToString(row.id),
      roomId: idToString(row.room_id),
      roomName: row.room.room_name,
      benchNumber: row.bench_number,
      capacity: row.capacity,
      seatPositionsLabel: seatPositionsLabel(row.capacity),
    })),
    total,
    page,
    pageSize,
    totalPages: Math.max(Math.ceil(total / pageSize), 1),
    totalDisplayedCapacity: capacityAgg._sum.capacity ?? 0,
  };
}

export async function getBenchById(idRaw: string): Promise<BenchDTO> {
  const id = parseBigIntId(idRaw);
  if (!id) throw new NotFoundError("Bench not found.");

  const row = await prisma.bench.findUnique({
    where: { id },
    include: { room: true },
  });
  if (!row) throw new NotFoundError("Bench not found.");

  return {
    id: idToString(row.id),
    roomId: idToString(row.room_id),
    roomName: row.room.room_name,
    benchNumber: row.bench_number,
    capacity: row.capacity,
    seatPositionsLabel: seatPositionsLabel(row.capacity),
  };
}

export async function createBench(input: {
  roomId: string;
  benchNumber: number;
  capacity: number;
}): Promise<BenchDTO> {
  const roomId = parseBigIntId(input.roomId);
  if (!roomId) {
    throw new ValidationError("Please select a valid room.", {
      roomId: ["Please select a valid room."],
    });
  }

  const room = await prisma.room.findUnique({ where: { id: roomId } });
  if (!room) {
    throw new ValidationError("Selected room does not exist.", {
      roomId: ["Selected room does not exist."],
    });
  }

  try {
    const created = await prisma.bench.create({
      data: {
        room_id: roomId,
        bench_number: input.benchNumber,
        capacity: input.capacity,
      },
      include: { room: true },
    });

    return {
      id: idToString(created.id),
      roomId: idToString(created.room_id),
      roomName: created.room.room_name,
      benchNumber: created.bench_number,
      capacity: created.capacity,
      seatPositionsLabel: seatPositionsLabel(created.capacity),
    };
  } catch (err) {
    if (isPrismaErrorCode(err, "P2002")) {
      throw new ConflictError(
        `Bench ${input.benchNumber} already exists in ${room.room_name}.`,
        {
          benchNumber: [
            `Bench ${input.benchNumber} already exists in this room.`,
          ],
        }
      );
    }
    throw err;
  }
}

export async function bulkCreateBenches(input: {
  roomId: string;
  benchNumbers: number[];
  capacity: number;
}): Promise<{ createdCount: number; items: BenchDTO[] }> {
  const roomId = parseBigIntId(input.roomId);
  if (!roomId) {
    throw new ValidationError("Please select a valid room.", {
      roomId: ["Please select a valid room."],
    });
  }

  const room = await prisma.room.findUnique({ where: { id: roomId } });
  if (!room) {
    throw new ValidationError("Selected room does not exist.", {
      roomId: ["Selected room does not exist."],
    });
  }

  const uniqueNumbers = Array.from(new Set(input.benchNumbers)).sort(
    (a, b) => a - b
  );
  if (uniqueNumbers.length === 0) {
    throw new ValidationError("Please provide at least one bench number.");
  }

  const existing = await prisma.bench.findMany({
    where: { room_id: roomId, bench_number: { in: uniqueNumbers } },
    select: { bench_number: true },
  });
  if (existing.length > 0) {
    const conflicts = existing
      .map((b) => b.bench_number)
      .sort((a, b) => a - b)
      .join(", ");
    throw new ConflictError(
      `Bench(es) already exist in ${room.room_name}: ${conflicts}.`
    );
  }

  try {
    const createdRows = await prisma.$transaction(async (tx) => {
      const rows = [];
      for (const num of uniqueNumbers) {
        const created = await tx.bench.create({
          data: {
            room_id: roomId,
            bench_number: num,
            capacity: input.capacity,
          },
          include: { room: true },
        });
        rows.push(created);
      }
      return rows;
    });

    return {
      createdCount: createdRows.length,
      items: createdRows.map((row) => ({
        id: idToString(row.id),
        roomId: idToString(row.room_id),
        roomName: row.room.room_name,
        benchNumber: row.bench_number,
        capacity: row.capacity,
        seatPositionsLabel: seatPositionsLabel(row.capacity),
      })),
    };
  } catch (err) {
    if (isPrismaErrorCode(err, "P2002")) {
      throw new ConflictError(
        `One or more benches already exist in ${room.room_name}. No benches were created.`
      );
    }
    throw err;
  }
}

export async function updateBench(
  idRaw: string,
  input: { roomId: string; benchNumber: number; capacity: number }
): Promise<BenchDTO> {
  const id = parseBigIntId(idRaw);
  if (!id) throw new NotFoundError("Bench not found.");

  const roomId = parseBigIntId(input.roomId);
  if (!roomId) {
    throw new ValidationError("Please select a valid room.", {
      roomId: ["Please select a valid room."],
    });
  }

  const [existing, room, maxAllocSeat] = await Promise.all([
    prisma.bench.findUnique({ where: { id } }),
    prisma.room.findUnique({ where: { id: roomId } }),
    prisma.allocation.aggregate({
      where: { bench_id: id },
      _max: { seat_number: true },
    }),
  ]);

  if (!existing) throw new NotFoundError("Bench not found.");
  if (!room) {
    throw new ValidationError("Selected room does not exist.", {
      roomId: ["Selected room does not exist."],
    });
  }

  const highestAllocatedSeat = maxAllocSeat._max.seat_number ?? 0;
  if (highestAllocatedSeat > input.capacity) {
    throw new ValidationError(
      `Cannot reduce capacity to ${input.capacity} because seat ${highestAllocatedSeat} is currently allocated on this bench. Clear or regenerate those allocations first.`,
      {
        capacity: [
          `Seat ${highestAllocatedSeat} is currently allocated on this bench.`,
        ],
      }
    );
  }

  try {
    const updated = await prisma.bench.update({
      where: { id },
      data: {
        room_id: roomId,
        bench_number: input.benchNumber,
        capacity: input.capacity,
      },
      include: { room: true },
    });

    return {
      id: idToString(updated.id),
      roomId: idToString(updated.room_id),
      roomName: updated.room.room_name,
      benchNumber: updated.bench_number,
      capacity: updated.capacity,
      seatPositionsLabel: seatPositionsLabel(updated.capacity),
    };
  } catch (err) {
    if (isPrismaErrorCode(err, "P2002")) {
      throw new ConflictError(
        `Bench ${input.benchNumber} already exists in ${room.room_name}.`,
        {
          benchNumber: [
            `Bench ${input.benchNumber} already exists in this room.`,
          ],
        }
      );
    }
    throw err;
  }
}

export async function deleteBench(idRaw: string): Promise<{ label: string }> {
  const id = parseBigIntId(idRaw);
  if (!id) throw new NotFoundError("Bench not found.");

  const existing = await prisma.bench.findUnique({
    where: { id },
    include: { room: true, _count: { select: { allocations: true } } },
  });
  if (!existing) throw new NotFoundError("Bench not found.");

  const label = `${existing.room.room_name} - Bench ${existing.bench_number}`;
  if (existing._count.allocations > 0) {
    throw new ProtectedDeleteError(
      `Cannot delete Bench '${label}' because it has existing exam seat allocations. Clear those allocations first.`
    );
  }

  try {
    await prisma.bench.delete({ where: { id } });
    return { label };
  } catch (err) {
    if (isPrismaErrorCode(err, "P2003")) {
      throw new ProtectedDeleteError(
        `Cannot delete Bench '${label}' because it has existing exam seat allocations. Clear those allocations first.`
      );
    }
    throw err;
  }
}
