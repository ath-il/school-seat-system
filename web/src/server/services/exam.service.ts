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
      },
      orderBy: [{ exam_date: "desc" }, { start_time: "asc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return {
    items: rows.map((row) => ({
      id: idToString(row.id),
      subject: row.subject,
      examDate: formatDbDate(row.exam_date),
      startTime: formatDbTime(row.start_time),
      endTime: formatDbTime(row.end_time),
      registeredCount: row._count.registrations,
      allocatedCount: row._count.allocations,
    })),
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
    },
  });
  if (!row) throw new NotFoundError("Exam not found.");

  return {
    id: idToString(row.id),
    subject: row.subject,
    examDate: formatDbDate(row.exam_date),
    startTime: formatDbTime(row.start_time),
    endTime: formatDbTime(row.end_time),
    registeredCount: row._count.registrations,
    allocatedCount: row._count.allocations,
  };
}

export async function createExam(input: {
  subject: string;
  examDate: string;
  startTime: string;
  endTime: string;
}): Promise<ExamDTO> {
  if (input.endTime <= input.startTime) {
    throw new ValidationError("End time must be later than start time.", {
      endTime: ["End time must be later than start time."],
    });
  }

  const created = await prisma.exam.create({
    data: {
      subject: input.subject.trim(),
      exam_date: parseDbDate(input.examDate),
      start_time: parseDbTime(input.startTime),
      end_time: parseDbTime(input.endTime),
    },
  });

  return {
    id: idToString(created.id),
    subject: created.subject,
    examDate: formatDbDate(created.exam_date),
    startTime: formatDbTime(created.start_time),
    endTime: formatDbTime(created.end_time),
    registeredCount: 0,
    allocatedCount: 0,
  };
}

export async function updateExam(
  idRaw: string,
  input: {
    subject: string;
    examDate: string;
    startTime: string;
    endTime: string;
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

  const updated = await prisma.exam.update({
    where: { id },
    data: {
      subject: input.subject.trim(),
      exam_date: parseDbDate(input.examDate),
      start_time: parseDbTime(input.startTime),
      end_time: parseDbTime(input.endTime),
    },
    include: {
      _count: { select: { registrations: true, allocations: true } },
    },
  });

  return {
    id: idToString(updated.id),
    subject: updated.subject,
    examDate: formatDbDate(updated.exam_date),
    startTime: formatDbTime(updated.start_time),
    endTime: formatDbTime(updated.end_time),
    registeredCount: updated._count.registrations,
    allocatedCount: updated._count.allocations,
  };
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
