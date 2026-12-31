import { prisma } from "@/lib/db";
import { NotFoundError, ValidationError } from "@/lib/errors";
import {
  formatDbDate,
  formatDbTime,
  idToString,
  parseBigIntId,
  parseDbDate,
  parseDbTime,
} from "@/lib/serialize";
import { isValidIsoDate } from "@/lib/validation/schemas";
import type { ExamDTO, PaginatedResult } from "@/types/dto";

export interface ExamListQuery {
  q?: string;
  date?: string;
  page?: number;
  pageSize?: number;
}

function mapExamDTO(row: {
  id: bigint;
  subject: string;
  exam_date: Date;
  start_time: Date;
  end_time: Date;
  session: string | null;
  exam_classes?: Array<{
    school_class_id: bigint;
    school_class: { class_name: string; section: string };
  }>;
  _count?: { registrations: number; allocations: number };
}): ExamDTO {
  const classes = row.exam_classes ?? [];
  return {
    id: idToString(row.id),
    subject: row.subject,
    examDate: formatDbDate(row.exam_date),
    startTime: formatDbTime(row.start_time),
    endTime: formatDbTime(row.end_time),
    session: row.session ?? null,
    eligibleClassIds: classes.map((ec) => idToString(ec.school_class_id)),
    eligibleClassLabels: classes.map(
      (ec) => `${ec.school_class.class_name} ${ec.school_class.section}`
    ),
    registeredCount: row._count?.registrations ?? 0,
    allocatedCount: row._count?.allocations ?? 0,
  };
}

export interface ExamListResult extends PaginatedResult<ExamDTO> {
  invalidDateWarning?: string;
}

export async function listExams(
  query: ExamListQuery = {}
): Promise<ExamListResult> {
  const q = query.q?.trim() ?? "";
  const rawDate = query.date?.trim() ?? "";
  const page = Math.max(query.page ?? 1, 1);
  const pageSize = Math.min(Math.max(query.pageSize ?? 20, 1), 100);

  let invalidDateWarning: string | undefined;
  let parsedDate: Date | undefined;
  if (rawDate) {
    if (isValidIsoDate(rawDate)) {
      parsedDate = parseDbDate(rawDate);
    } else {
      invalidDateWarning =
        "Invalid date filter ignored. Please use YYYY-MM-DD format.";
    }
  }

  const where = {
    ...(q ? { subject: { contains: q, mode: "insensitive" as const } } : {}),
    ...(parsedDate ? { exam_date: parsedDate } : {}),
  };

  const [total, rows] = await Promise.all([
    prisma.exam.count({ where }),
    prisma.exam.findMany({
      where,
      include: {
        _count: { select: { registrations: true, allocations: true } },
        exam_classes: {
          include: { school_class: true },
          orderBy: [
            { school_class: { class_name: "asc" } },
            { school_class: { section: "asc" } },
          ],
        },
      },
      orderBy: [{ exam_date: "desc" }, { start_time: "asc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return {
    items: rows.map(mapExamDTO),
    total,
    page,
    pageSize,
    totalPages: Math.max(Math.ceil(total / pageSize), 1),
    invalidDateWarning,
  };
}

export async function getExamById(idRaw: string): Promise<ExamDTO> {
  const id = parseBigIntId(idRaw);
  if (!id) throw new NotFoundError("Exam not found.");

  const row = await prisma.exam.findUnique({
    where: { id },
    include: {
      _count: { select: { registrations: true, allocations: true } },
      exam_classes: {
        include: { school_class: true },
        orderBy: [
          { school_class: { class_name: "asc" } },
          { school_class: { section: "asc" } },
        ],
      },
    },
  });
  if (!row) throw new NotFoundError("Exam not found.");

  return mapExamDTO(row);
}

export async function createExam(input: {
  subject: string;
  examDate: string;
  startTime: string;
  endTime: string;
  session?: string | null;
  classIds?: string[];
}): Promise<ExamDTO> {
  if (input.endTime <= input.startTime) {
    throw new ValidationError("End time must be later than start time.", {
      endTime: ["End time must be later than start time."],
    });
  }

  const classIdsParsed = Array.from(
    new Set(
      (input.classIds ?? [])
        .map((c) => parseBigIntId(c))
        .filter((v): v is bigint => v !== null)
    )
  );

  const created = await prisma.$transaction(async (tx) => {
    const exam = await tx.exam.create({
      data: {
        subject: input.subject.trim(),
        exam_date: parseDbDate(input.examDate),
        start_time: parseDbTime(input.startTime),
        end_time: parseDbTime(input.endTime),
        session: input.session?.trim() || null,
      },
    });

    if (classIdsParsed.length > 0) {
      await tx.examClass.createMany({
        data: classIdsParsed.map((cid) => ({
          exam_id: exam.id,
          school_class_id: cid,
        })),
        skipDuplicates: true,
      });
    }

    return tx.exam.findUniqueOrThrow({
      where: { id: exam.id },
      include: {
        _count: { select: { registrations: true, allocations: true } },
        exam_classes: { include: { school_class: true } },
      },
    });
  });

  return mapExamDTO(created);
}

export async function updateExam(
  idRaw: string,
  input: {
    subject: string;
    examDate: string;
    startTime: string;
    endTime: string;
    session?: string | null;
    classIds?: string[];
  }
): Promise<ExamDTO> {
  const id = parseBigIntId(idRaw);
  if (!id) throw new NotFoundError("Exam not found.");

  const existing = await prisma.exam.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError("Exam not found.");

  if (input.endTime <= input.startTime) {
    throw new ValidationError("End time must be later than start time.", {
      endTime: ["End time must be later than start time."],
    });
  }

  const classIdsParsed =
    input.classIds !== undefined
      ? Array.from(
          new Set(
            input.classIds
              .map((c) => parseBigIntId(c))
              .filter((v): v is bigint => v !== null)
          )
        )
      : undefined;

  const updated = await prisma.$transaction(async (tx) => {
    await tx.exam.update({
      where: { id },
      data: {
        subject: input.subject.trim(),
        exam_date: parseDbDate(input.examDate),
        start_time: parseDbTime(input.startTime),
        end_time: parseDbTime(input.endTime),
        session: input.session !== undefined ? input.session?.trim() || null : undefined,
      },
    });

    if (classIdsParsed !== undefined) {
      await tx.examClass.deleteMany({ where: { exam_id: id } });
      if (classIdsParsed.length > 0) {
        await tx.examClass.createMany({
          data: classIdsParsed.map((cid) => ({
            exam_id: id,
            school_class_id: cid,
          })),
          skipDuplicates: true,
        });
      }
    }

    return tx.exam.findUniqueOrThrow({
      where: { id },
      include: {
        _count: { select: { registrations: true, allocations: true } },
        exam_classes: {
          include: { school_class: true },
          orderBy: [
            { school_class: { class_name: "asc" } },
            { school_class: { section: "asc" } },
          ],
        },
      },
    });
  });

  return mapExamDTO(updated);
}

export async function deleteExam(idRaw: string): Promise<{ subject: string }> {
  const id = parseBigIntId(idRaw);
  if (!id) throw new NotFoundError("Exam not found.");

  const existing = await prisma.exam.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError("Exam not found.");

  // Explicitly delete dependents inside a transaction to mirror Django's CASCADE on PostgreSQL.
  await prisma.$transaction(async (tx) => {
    await tx.allocation.deleteMany({ where: { exam_id: id } });
    await tx.examRegistration.deleteMany({ where: { exam_id: id } });
    await tx.exam.delete({ where: { id } });
  });

  return { subject: existing.subject };
}
