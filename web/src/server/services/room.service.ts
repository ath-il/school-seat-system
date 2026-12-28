import { prisma } from "@/lib/db";
import {
  ConflictError,
  NotFoundError,
  ProtectedDeleteError,
  isPrismaErrorCode,
} from "@/lib/errors";
import { idToString, parseBigIntId } from "@/lib/serialize";
import type { PaginatedResult, RoomDTO } from "@/types/dto";

export interface RoomListQuery {
  q?: string;
  page?: number;
  pageSize?: number;
}

export async function listRooms(
  query: RoomListQuery = {}
): Promise<PaginatedResult<RoomDTO>> {
  const q = query.q?.trim() ?? "";
  const page = Math.max(query.page ?? 1, 1);
  const pageSize = Math.min(Math.max(query.pageSize ?? 20, 1), 100);

  const where = q
    ? { room_name: { contains: q, mode: "insensitive" as const } }
    : {};

  const [total, rows] = await Promise.all([
    prisma.room.count({ where }),
    prisma.room.findMany({
      where,
      include: { benches: { select: { capacity: true } } },
      orderBy: { room_name: "asc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return {
    items: rows.map((row) => ({
      id: idToString(row.id),
      roomName: row.room_name,
      benchCount: row.benches.length,
      totalCapacity: row.benches.reduce((sum, b) => sum + b.capacity, 0),
    })),
    total,
    page,
    pageSize,
    totalPages: Math.max(Math.ceil(total / pageSize), 1),
  };
}

export async function listAllRoomOptions(): Promise<RoomDTO[]> {
  const rows = await prisma.room.findMany({
    include: { benches: { select: { capacity: true } } },
    orderBy: { room_name: "asc" },
  });
  return rows.map((row) => ({
    id: idToString(row.id),
    roomName: row.room_name,
    benchCount: row.benches.length,
    totalCapacity: row.benches.reduce((sum, b) => sum + b.capacity, 0),
  }));
}

export async function getRoomById(idRaw: string): Promise<RoomDTO> {
  const id = parseBigIntId(idRaw);
  if (!id) throw new NotFoundError("Room not found.");

  const row = await prisma.room.findUnique({
    where: { id },
    include: { benches: { select: { capacity: true } } },
  });
  if (!row) throw new NotFoundError("Room not found.");

  return {
    id: idToString(row.id),
    roomName: row.room_name,
    benchCount: row.benches.length,
    totalCapacity: row.benches.reduce((sum, b) => sum + b.capacity, 0),
  };
}

export async function createRoom(input: { roomName: string }): Promise<RoomDTO> {
  const roomName = input.roomName.trim();
  try {
    const created = await prisma.room.create({ data: { room_name: roomName } });
    return {
      id: idToString(created.id),
      roomName: created.room_name,
      benchCount: 0,
      totalCapacity: 0,
    };
  } catch (err) {
    if (isPrismaErrorCode(err, "P2002")) {
      throw new ConflictError(`Room '${roomName}' already exists.`, {
        roomName: [`Room '${roomName}' already exists.`],
      });
    }
    throw err;
  }
}

export async function updateRoom(
  idRaw: string,
  input: { roomName: string }
): Promise<RoomDTO> {
  const id = parseBigIntId(idRaw);
  if (!id) throw new NotFoundError("Room not found.");

  const existing = await prisma.room.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError("Room not found.");

  const roomName = input.roomName.trim();
  try {
    const updated = await prisma.room.update({
      where: { id },
      data: { room_name: roomName },
      include: { benches: { select: { capacity: true } } },
    });
    return {
      id: idToString(updated.id),
      roomName: updated.room_name,
      benchCount: updated.benches.length,
      totalCapacity: updated.benches.reduce((sum, b) => sum + b.capacity, 0),
    };
  } catch (err) {
    if (isPrismaErrorCode(err, "P2002")) {
      throw new ConflictError(`Room '${roomName}' already exists.`, {
        roomName: [`Room '${roomName}' already exists.`],
      });
    }
    throw err;
  }
}

export async function deleteRoom(idRaw: string): Promise<{ roomName: string }> {
  const id = parseBigIntId(idRaw);
  if (!id) throw new NotFoundError("Room not found.");

  const existing = await prisma.room.findUnique({
    where: { id },
    include: { _count: { select: { benches: true } } },
  });
  if (!existing) throw new NotFoundError("Room not found.");

  if (existing._count.benches > 0) {
    throw new ProtectedDeleteError(
      `Cannot delete Room '${existing.room_name}' because it still contains benches. Delete or move those benches first.`
    );
  }

  try {
    await prisma.room.delete({ where: { id } });
    return { roomName: existing.room_name };
  } catch (err) {
    if (isPrismaErrorCode(err, "P2003")) {
      throw new ProtectedDeleteError(
        `Cannot delete Room '${existing.room_name}' because it still contains benches. Delete or move those benches first.`
      );
    }
    throw err;
  }
}
