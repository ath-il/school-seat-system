import { prisma } from "@/lib/db";
import { NotFoundError } from "@/lib/errors";
import {
  formatDbDate,
  formatDbTime,
  idToString,
  parseBigIntId,
  parseDbDate,
} from "@/lib/serialize";
import { isValidIsoDate } from "@/lib/validation/schemas";
import type {
  TimetableExamSummaryDTO,
  TimetableSessionSummaryDTO,
} from "@/types/dto";

export function timesOverlap(
  startA: string,
  endA: string,
  startB: string,
  endB: string
): boolean {
  return startA < endB && startB < endA;
}

export async function listTimetableOptions(): Promise<{
  dates: string[];
  sessions: string[];
}> {
  const exams = await prisma.exam.findMany({
    select: { exam_date: true, session: true },
    orderBy: [{ exam_date: "desc" }, { start_time: "asc" }],
  });

  const dates = Array.from(new Set(exams.map((e) => formatDbDate(e.exam_date))));
  const sessions = Array.from(
    new Set(
      exams
        .map((e) => e.session?.trim() || "")
        .filter(Boolean)
    )
  ).sort();

  return { dates, sessions };
}

export async function getTimetableSessionOverview(query: {
  date?: string;
  session?: string;
}): Promise<TimetableSessionSummaryDTO | null> {
  const rawDate = query.date?.trim() ?? "";
  if (!rawDate || !isValidIsoDate(rawDate)) {
    return null;
  }

  const sessionFilter = query.session?.trim() ?? "";
  const parsedDate = parseDbDate(rawDate);

  const [examsOnDate, capAgg] = await Promise.all([
    prisma.exam.findMany({
      where: { exam_date: parsedDate },
      include: {
        exam_classes: {
          include: {
            school_class: {
              include: {
                students: { select: { id: true } },
              },
            },
          },
          orderBy: [
            { school_class: { class_name: "asc" } },
            { school_class: { section: "asc" } },
          ],
        },
        registrations: { select: { student_id: true } },
        _count: { select: { registrations: true, allocations: true } },
      },
      orderBy: [{ start_time: "asc" }, { subject: "asc" }],
    }),
    prisma.bench.aggregate({ _sum: { capacity: true } }),
  ]);

  const filteredExams = sessionFilter
    ? examsOnDate.filter(
        (e) =>
          (e.session?.trim().toLowerCase() ?? "") ===
          sessionFilter.toLowerCase()
      )
    : examsOnDate;

  const totalRoomCapacity = capAgg._sum.capacity ?? 0;
  const sessionConflicts: string[] = [];

  // Detect class-level & student-level overlaps across all exams on that date
  const conflictMap = new Map<string, string[]>();
  for (let i = 0; i < examsOnDate.length; i++) {
    for (let j = i + 1; j < examsOnDate.length; j++) {
      const a = examsOnDate[i];
      const b = examsOnDate[j];
      const startA = formatDbTime(a.start_time);
      const endA = formatDbTime(a.end_time);
      const startB = formatDbTime(b.start_time);
      const endB = formatDbTime(b.end_time);

      if (!timesOverlap(startA, endA, startB, endB)) continue;

      const aClassIds = new Set(
        a.exam_classes.map((ec) => ec.school_class_id.toString())
      );
      for (const ec of b.exam_classes) {
        if (aClassIds.has(ec.school_class_id.toString())) {
          const msg = `Class ${ec.school_class.class_name} ${ec.school_class.section} is scheduled for both "${a.subject}" (${startA}-${endA}) and "${b.subject}" (${startB}-${endB}).`;
          sessionConflicts.push(msg);
          const aKey = a.id.toString();
          const bKey = b.id.toString();
          conflictMap.set(aKey, [...(conflictMap.get(aKey) ?? []), msg]);
          conflictMap.set(bKey, [...(conflictMap.get(bKey) ?? []), msg]);
        }
      }

      const aRegIds = new Set(
        a.registrations.map((r) => r.student_id.toString())
      );
      let overlappingStudents = 0;
      for (const r of b.registrations) {
        if (aRegIds.has(r.student_id.toString())) overlappingStudents += 1;
      }
      if (overlappingStudents > 0) {
        const msg = `${overlappingStudents} student(s) are registered for both "${a.subject}" and "${b.subject}" in overlapping times.`;
        sessionConflicts.push(msg);
        const aKey = a.id.toString();
        const bKey = b.id.toString();
        conflictMap.set(aKey, [...(conflictMap.get(aKey) ?? []), msg]);
        conflictMap.set(bKey, [...(conflictMap.get(bKey) ?? []), msg]);
      }
    }
  }

  const uniqueStudentIds = new Set<string>();
  let totalEligibleStudents = 0;

  const examSummaries: TimetableExamSummaryDTO[] = filteredExams.map((ex) => {
    const registeredSet = new Set(
      ex.registrations.map((r) => r.student_id.toString())
    );
    const eligibleStudentIds = new Set<string>();
    const eligibleClasses = ex.exam_classes.map((ec) => {
      for (const s of ec.school_class.students) {
        eligibleStudentIds.add(s.id.toString());
        uniqueStudentIds.add(s.id.toString());
      }
      return {
        id: idToString(ec.school_class_id),
        label: `${ec.school_class.class_name} ${ec.school_class.section}`,
        studentCount: ec.school_class.students.length,
      };
    });

    totalEligibleStudents += eligibleStudentIds.size;
    let unregisteredEligibleCount = 0;
    for (const sid of eligibleStudentIds) {
      if (!registeredSet.has(sid)) unregisteredEligibleCount += 1;
    }

    const reasons = conflictMap.get(ex.id.toString()) ?? [];

    return {
      exam: {
        id: idToString(ex.id),
        subject: ex.subject,
        examDate: formatDbDate(ex.exam_date),
        startTime: formatDbTime(ex.start_time),
        endTime: formatDbTime(ex.end_time),
        session: ex.session ?? null,
        eligibleClassIds: eligibleClasses.map((c) => c.id),
        eligibleClassLabels: eligibleClasses.map((c) => c.label),
        registeredCount: ex._count.registrations,
        allocatedCount: ex._count.allocations,
      },
      eligibleClasses,
      eligibleStudentCount: eligibleStudentIds.size,
      registeredCount: ex._count.registrations,
      unregisteredEligibleCount,
      hasConflict: reasons.length > 0,
      conflictReasons: reasons,
    };
  });

  const totalUniqueStudents = uniqueStudentIds.size;
  const capacityShortage = Math.max(totalUniqueStudents - totalRoomCapacity, 0);

  return {
    examDate: rawDate,
    session: sessionFilter || "All Sessions",
    exams: examSummaries,
    totalEligibleStudents,
    totalUniqueStudents,
    totalRoomCapacity,
    capacityShortage,
    conflicts: Array.from(new Set(sessionConflicts)),
  };
}

export async function updateExamEligibleClasses(
  examIdRaw: string,
  classIdStrings: string[]
): Promise<{ classCount: number }> {
  const examId = parseBigIntId(examIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");

  const exam = await prisma.exam.findUnique({ where: { id: examId } });
  if (!exam) throw new NotFoundError("Exam not found.");

  const classIds = Array.from(
    new Set(
      classIdStrings
        .map((c) => parseBigIntId(c))
        .filter((v): v is bigint => v !== null)
    )
  );

  await prisma.$transaction(async (tx) => {
    await tx.examClass.deleteMany({ where: { exam_id: examId } });
    if (classIds.length > 0) {
      await tx.examClass.createMany({
        data: classIds.map((cid) => ({
          exam_id: examId,
          school_class_id: cid,
        })),
        skipDuplicates: true,
      });
    }
  });

  return { classCount: classIds.length };
}

export async function syncEligibleClassStudentsToExam(
  examIdRaw: string
): Promise<{ addedCount: number; alreadyRegisteredCount: number; totalEligible: number }> {
  const examId = parseBigIntId(examIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");

  const exam = await prisma.exam.findUnique({
    where: { id: examId },
    include: {
      exam_classes: {
        include: {
          school_class: {
            include: { students: { select: { id: true } } },
          },
        },
      },
    },
  });
  if (!exam) throw new NotFoundError("Exam not found.");

  const studentIds = Array.from(
    new Set(
      exam.exam_classes.flatMap((ec) =>
        ec.school_class.students.map((s) => s.id)
      )
    )
  );

  if (studentIds.length === 0) {
    return { addedCount: 0, alreadyRegisteredCount: 0, totalEligible: 0 };
  }

  const res = await prisma.$transaction(async (tx) => {
    return tx.examRegistration.createMany({
      data: studentIds.map((sid) => ({
        exam_id: examId,
        student_id: sid,
      })),
      skipDuplicates: true,
    });
  });

  return {
    addedCount: res.count,
    alreadyRegisteredCount: studentIds.length - res.count,
    totalEligible: studentIds.length,
  };
}
