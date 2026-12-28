import { prisma } from "@/lib/db";
import {
  ConflictError,
  NotFoundError,
  ProtectedDeleteError,
  isPrismaErrorCode,
} from "@/lib/errors";
import { idToString, parseBigIntId } from "@/lib/serialize";
import type { PaginatedResult, SchoolClassDTO } from "@/types/dto";

export interface ClassListQuery {
  q?: string;
  page?: number;
  pageSize?: number;
}

export async function listClasses(
  query: ClassListQuery = {}
): Promise<PaginatedResult<SchoolClassDTO>> {
  const q = query.q?.trim() ?? "";
  const page = Math.max(query.page ?? 1, 1);
  const pageSize = Math.min(Math.max(query.pageSize ?? 20, 1), 100);

  const where = q
    ? {
        OR: [
          { class_name: { contains: q, mode: "insensitive" as const } },
          { section: { contains: q, mode: "insensitive" as const } },
        ],
      }
    : {};

  const [total, rows] = await Promise.all([
    prisma.schoolClass.count({ where }),
    prisma.schoolClass.findMany({
      where,
      include: { _count: { select: { students: true } } },
      orderBy: [{ class_name: "asc" }, { section: "asc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return {
    items: rows.map((row) => ({
      id: idToString(row.id),
      className: row.class_name,
      section: row.section,
      label: `${row.class_name} ${row.section}`,
      studentCount: row._count.students,
    })),
    total,
    page,
    pageSize,
    totalPages: Math.max(Math.ceil(total / pageSize), 1),
  };
}

export async function listAllClassOptions(): Promise<
  Array<{ id: string; label: string }>
> {
  const rows = await prisma.schoolClass.findMany({
    orderBy: [{ class_name: "asc" }, { section: "asc" }],
  });
  return rows.map((r) => ({
    id: idToString(r.id),
    label: `${r.class_name} ${r.section}`,
  }));
}

export async function getClassById(idRaw: string): Promise<SchoolClassDTO> {
  const id = parseBigIntId(idRaw, "Class ID");
  if (!id) throw new NotFoundError("Class not found.");

  const row = await prisma.schoolClass.findUnique({
    where: { id },
    include: { _count: { select: { students: true } } },
  });
  if (!row) throw new NotFoundError("Class not found.");

  return {
    id: idToString(row.id),
    className: row.class_name,
    section: row.section,
    label: `${row.class_name} ${row.section}`,
    studentCount: row._count.students,
  };
}

async function assertNoDuplicateClass(
  className: string,
  section: string,
  excludeId?: bigint
): Promise<void> {
  const duplicate = await prisma.schoolClass.findFirst({
    where: {
      class_name: { equals: className, mode: "insensitive" },
      section: { equals: section, mode: "insensitive" },
      ...(excludeId ? { NOT: { id: excludeId } } : {}),
    },
    select: { id: true },
  });
  if (duplicate) {
    throw new ConflictError(`Class ${className} ${section} already exists.`, {
      className: [`Class ${className} ${section} already exists.`],
    });
  }
}

export async function createClass(input: {
  className: string;
  section: string;
}): Promise<SchoolClassDTO> {
  const className = input.className.trim();
  const section = input.section.trim();
  await assertNoDuplicateClass(className, section);

  const created = await prisma.schoolClass.create({
    data: { class_name: className, section },
  });

  return {
    id: idToString(created.id),
    className: created.class_name,
    section: created.section,
    label: `${created.class_name} ${created.section}`,
    studentCount: 0,
  };
}

export async function updateClass(
  idRaw: string,
  input: { className: string; section: string }
): Promise<SchoolClassDTO> {
  const id = parseBigIntId(idRaw, "Class ID");
  if (!id) throw new NotFoundError("Class not found.");

  const existing = await prisma.schoolClass.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError("Class not found.");

  const className = input.className.trim();
  const section = input.section.trim();
  await assertNoDuplicateClass(className, section, id);

  const updated = await prisma.schoolClass.update({
    where: { id },
    data: { class_name: className, section },
    include: { _count: { select: { students: true } } },
  });

  return {
    id: idToString(updated.id),
    className: updated.class_name,
    section: updated.section,
    label: `${updated.class_name} ${updated.section}`,
    studentCount: updated._count.students,
  };
}

export async function deleteClass(idRaw: string): Promise<{ label: string }> {
  const id = parseBigIntId(idRaw, "Class ID");
  if (!id) throw new NotFoundError("Class not found.");

  const existing = await prisma.schoolClass.findUnique({
    where: { id },
    include: { _count: { select: { students: true } } },
  });
  if (!existing) throw new NotFoundError("Class not found.");

  const label = `${existing.class_name} ${existing.section}`;
  if (existing._count.students > 0) {
    throw new ProtectedDeleteError(
      `Cannot delete Class '${label}' because students are still assigned to it. Reassign or delete those students first.`
    );
  }

  try {
    await prisma.schoolClass.delete({ where: { id } });
    return { label };
  } catch (err) {
    if (isPrismaErrorCode(err, "P2003")) {
      throw new ProtectedDeleteError(
        `Cannot delete Class '${label}' because students are still assigned to it. Reassign or delete those students first.`
      );
    }
    throw err;
  }
}
