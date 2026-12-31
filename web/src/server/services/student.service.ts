import { prisma } from "@/lib/db";
import {
  ConflictError,
  NotFoundError,
  ValidationError,
  isPrismaErrorCode,
} from "@/lib/errors";
import { idToString, parseBigIntId } from "@/lib/serialize";
import type { PaginatedResult, StudentDTO } from "@/types/dto";

export interface StudentListQuery {
  q?: string;
  classId?: string;
  page?: number;
  pageSize?: number;
}

function toStudentDTO(row: {
  id: bigint;
  name: string | null;
  roll_number: string;
  identification_mode: string;
  school_class_id: bigint;
  school_class: { class_name: string; section: string };
}): StudentDTO {
  const mode = row.identification_mode === "quick" ? "quick" : "full";
  return {
    id: idToString(row.id),
    name: row.name,
    displayName: row.name?.trim() || `Roll ${row.roll_number}`,
    identificationMode: mode,
    rollNumber: row.roll_number,
    schoolClassId: idToString(row.school_class_id),
    classLabel: `${row.school_class.class_name} ${row.school_class.section}`,
  };
}

export async function listStudents(
  query: StudentListQuery = {}
): Promise<PaginatedResult<StudentDTO>> {
  const q = query.q?.trim() ?? "";
  const classIdParsed = query.classId ? parseBigIntId(query.classId) : null;
  const page = Math.max(query.page ?? 1, 1);
  const pageSize = Math.min(Math.max(query.pageSize ?? 20, 1), 100);

  const where = {
    ...(q
      ? {
          OR: [
            { name: { contains: q, mode: "insensitive" as const } },
            { roll_number: { contains: q, mode: "insensitive" as const } },
          ],
        }
      : {}),
    ...(classIdParsed ? { school_class_id: classIdParsed } : {}),
  };

  const [total, rows] = await Promise.all([
    prisma.student.count({ where }),
    prisma.student.findMany({
      where,
      include: { school_class: true },
      orderBy: [
        { school_class: { class_name: "asc" } },
        { school_class: { section: "asc" } },
        { roll_number: "asc" },
      ],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return {
    items: rows.map(toStudentDTO),
    total,
    page,
    pageSize,
    totalPages: Math.max(Math.ceil(total / pageSize), 1),
  };
}

export async function getStudentById(idRaw: string): Promise<StudentDTO> {
  const id = parseBigIntId(idRaw);
  if (!id) throw new NotFoundError("Student not found.");

  const row = await prisma.student.findUnique({
    where: { id },
    include: { school_class: true },
  });
  if (!row) throw new NotFoundError("Student not found.");

  return toStudentDTO(row);
}

export async function createStudent(input: {
  name: string;
  rollNumber: string;
  schoolClassId: string;
}): Promise<StudentDTO> {
  const schoolClassId = parseBigIntId(input.schoolClassId);
  if (!schoolClassId) {
    throw new ValidationError("Please select a valid class.", {
      schoolClassId: ["Please select a valid class."],
    });
  }

  const cls = await prisma.schoolClass.findUnique({
    where: { id: schoolClassId },
  });
  if (!cls) {
    throw new ValidationError("Selected class does not exist.", {
      schoolClassId: ["Selected class does not exist."],
    });
  }

  try {
    const created = await prisma.student.create({
      data: {
        name: input.name.trim(),
        roll_number: input.rollNumber.trim(),
        identification_mode: "full",
        school_class_id: schoolClassId,
      },
      include: { school_class: true },
    });

    return toStudentDTO(created);
  } catch (err) {
    if (isPrismaErrorCode(err, "P2002")) {
      throw new ConflictError(
        `Student with roll number '${input.rollNumber.trim()}' already exists in Class ${cls.class_name} ${cls.section}.`,
        {
          rollNumber: [
            `Roll number '${input.rollNumber.trim()}' already exists in this class.`,
          ],
        }
      );
    }
    throw err;
  }
}

export async function createQuickStudent(input: {
  rollNumber: string;
  schoolClassId: string;
}): Promise<StudentDTO> {
  const schoolClassId = parseBigIntId(input.schoolClassId);
  if (!schoolClassId) {
    throw new ValidationError("Please select a valid class.", {
      schoolClassId: ["Please select a valid class."],
    });
  }

  const cls = await prisma.schoolClass.findUnique({
    where: { id: schoolClassId },
  });
  if (!cls) {
    throw new ValidationError("Selected class does not exist.", {
      schoolClassId: ["Selected class does not exist."],
    });
  }

  const rollNumber = input.rollNumber.trim();
  try {
    const created = await prisma.student.create({
      data: {
        name: null,
        roll_number: rollNumber,
        identification_mode: "quick",
        school_class_id: schoolClassId,
      },
      include: { school_class: true },
    });

    return toStudentDTO(created);
  } catch (err) {
    if (isPrismaErrorCode(err, "P2002")) {
      throw new ConflictError(
        `Student with roll number '${rollNumber}' already exists in Class ${cls.class_name} ${cls.section}.`,
        {
          rollNumber: [
            `Roll number '${rollNumber}' already exists in this class.`,
          ],
        }
      );
    }
    throw err;
  }
}

export async function bulkCreateQuickStudents(
  entries: Array<{ rollNumber: string; schoolClassId: string }>
): Promise<{ createdCount: number; items: StudentDTO[] }> {
  if (entries.length === 0) {
    throw new ValidationError("Please provide at least one student entry.");
  }

  const normalized = entries.map((e, idx) => ({
    index: idx,
    rollNumber: e.rollNumber.trim(),
    schoolClassIdRaw: e.schoolClassId.trim(),
    schoolClassId: parseBigIntId(e.schoolClassId),
  }));

  const invalidRow = normalized.find((r) => !r.schoolClassId || !r.rollNumber);
  if (invalidRow) {
    throw new ValidationError(
      `Row ${invalidRow.index + 1}: Roll number and valid class are required.`
    );
  }

  // Detect duplicate (classId, rollNumber) within the batch itself
  const seenKeys = new Set<string>();
  for (const row of normalized) {
    const key = `${row.schoolClassId!.toString()}:${row.rollNumber.toLowerCase()}`;
    if (seenKeys.has(key)) {
      throw new ConflictError(
        `Duplicate roll number '${row.rollNumber}' found in the same class within your batch (row ${row.index + 1}).`
      );
    }
    seenKeys.add(key);
  }

  const uniqueClassIds = Array.from(
    new Set(normalized.map((r) => r.schoolClassId!))
  );
  const classes = await prisma.schoolClass.findMany({
    where: { id: { in: uniqueClassIds } },
  });
  const classMap = new Map(classes.map((c) => [c.id.toString(), c]));

  for (const row of normalized) {
    if (!classMap.has(row.schoolClassId!.toString())) {
      throw new ValidationError(
        `Row ${row.index + 1}: Selected class does not exist.`
      );
    }
  }

  // Check existing students in those classes
  const existing = await prisma.student.findMany({
    where: { school_class_id: { in: uniqueClassIds } },
    select: { school_class_id: true, roll_number: true },
  });
  const existingKeys = new Set(
    existing.map((s) => `${s.school_class_id.toString()}:${s.roll_number}`)
  );

  for (const row of normalized) {
    const key = `${row.schoolClassId!.toString()}:${row.rollNumber}`;
    if (existingKeys.has(key)) {
      const cls = classMap.get(row.schoolClassId!.toString())!;
      throw new ConflictError(
        `Roll number '${row.rollNumber}' already exists in Class ${cls.class_name} ${cls.section} (row ${row.index + 1}).`
      );
    }
  }

  try {
    const createdRows = await prisma.$transaction(async (tx) => {
      const results = [];
      for (const row of normalized) {
        const created = await tx.student.create({
          data: {
            name: null,
            roll_number: row.rollNumber,
            identification_mode: "quick",
            school_class_id: row.schoolClassId!,
          },
          include: { school_class: true },
        });
        results.push(created);
      }
      return results;
    });

    return {
      createdCount: createdRows.length,
      items: createdRows.map(toStudentDTO),
    };
  } catch (err) {
    if (isPrismaErrorCode(err, "P2002")) {
      throw new ConflictError(
        "A duplicate roll number within the same class was detected. No students were saved."
      );
    }
    throw err;
  }
}

export async function updateStudent(
  idRaw: string,
  input: { name: string; rollNumber: string; schoolClassId: string }
): Promise<StudentDTO> {
  const id = parseBigIntId(idRaw);
  if (!id) throw new NotFoundError("Student not found.");

  const schoolClassId = parseBigIntId(input.schoolClassId);
  if (!schoolClassId) {
    throw new ValidationError("Please select a valid class.", {
      schoolClassId: ["Please select a valid class."],
    });
  }

  const [existing, cls] = await Promise.all([
    prisma.student.findUnique({ where: { id } }),
    prisma.schoolClass.findUnique({ where: { id: schoolClassId } }),
  ]);
  if (!existing) throw new NotFoundError("Student not found.");
  if (!cls) {
    throw new ValidationError("Selected class does not exist.", {
      schoolClassId: ["Selected class does not exist."],
    });
  }

  try {
    const updated = await prisma.student.update({
      where: { id },
      data: {
        name: input.name.trim(),
        roll_number: input.rollNumber.trim(),
        identification_mode: "full",
        school_class_id: schoolClassId,
      },
      include: { school_class: true },
    });

    return toStudentDTO(updated);
  } catch (err) {
    if (isPrismaErrorCode(err, "P2002")) {
      throw new ConflictError(
        `Student with roll number '${input.rollNumber.trim()}' already exists in Class ${cls.class_name} ${cls.section}.`,
        {
          rollNumber: [
            `Roll number '${input.rollNumber.trim()}' already exists in this class.`,
          ],
        }
      );
    }
    throw err;
  }
}

export async function deleteStudent(idRaw: string): Promise<{ name: string }> {
  const id = parseBigIntId(idRaw);
  if (!id) throw new NotFoundError("Student not found.");

  const existing = await prisma.student.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError("Student not found.");

  // Django defines CASCADE on ExamRegistration.student and Allocation.student in Python;
  // PostgreSQL FKs are NO ACTION (DEFERRABLE), so delete dependents explicitly in a transaction.
  await prisma.$transaction(async (tx) => {
    await tx.allocation.deleteMany({ where: { student_id: id } });
    await tx.examRegistration.deleteMany({ where: { student_id: id } });
    await tx.student.delete({ where: { id } });
  });

  return { name: existing.name ?? `Roll ${existing.roll_number}` };
}
