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
    items: rows.map((row) => ({
      id: idToString(row.id),
      name: row.name,
      rollNumber: row.roll_number,
      schoolClassId: idToString(row.school_class_id),
      classLabel: `${row.school_class.class_name} ${row.school_class.section}`,
    })),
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

  return {
    id: idToString(row.id),
    name: row.name,
    rollNumber: row.roll_number,
    schoolClassId: idToString(row.school_class_id),
    classLabel: `${row.school_class.class_name} ${row.school_class.section}`,
  };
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
        school_class_id: schoolClassId,
      },
      include: { school_class: true },
    });

    return {
      id: idToString(created.id),
      name: created.name,
      rollNumber: created.roll_number,
      schoolClassId: idToString(created.school_class_id),
      classLabel: `${created.school_class.class_name} ${created.school_class.section}`,
    };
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
        school_class_id: schoolClassId,
      },
      include: { school_class: true },
    });

    return {
      id: idToString(updated.id),
      name: updated.name,
      rollNumber: updated.roll_number,
      schoolClassId: idToString(updated.school_class_id),
      classLabel: `${updated.school_class.class_name} ${updated.school_class.section}`,
    };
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

  return { name: existing.name };
}
