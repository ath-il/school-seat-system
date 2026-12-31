import { prisma } from "@/lib/db";
import { NotFoundError, ValidationError } from "@/lib/errors";
import { idToString, parseBigIntId } from "@/lib/serialize";
import { getExamById } from "@/server/services/exam.service";
import type {
  ExamDTO,
  RegistrationRowDTO,
  StudentDTO,
} from "@/types/dto";

export interface ExamRegistrationPageData {
  exam: ExamDTO;
  registrations: RegistrationRowDTO[];
  unregisteredStudents: StudentDTO[];
  totalCapacity: number;
}

export async function getExamRegistrationData(
  examIdRaw: string
): Promise<ExamRegistrationPageData> {
  const examId = parseBigIntId(examIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");

  const [exam, regRows, allStudents, capAgg] = await Promise.all([
    getExamById(examIdRaw),
    prisma.examRegistration.findMany({
      where: { exam_id: examId },
      include: { student: { include: { school_class: true } } },
      orderBy: [
        { student: { school_class: { class_name: "asc" } } },
        { student: { school_class: { section: "asc" } } },
        { student: { roll_number: "asc" } },
      ],
    }),
    prisma.student.findMany({
      include: { school_class: true },
      orderBy: [
        { school_class: { class_name: "asc" } },
        { school_class: { section: "asc" } },
        { roll_number: "asc" },
      ],
    }),
    prisma.bench.aggregate({ _sum: { capacity: true } }),
  ]);

  const registeredSet = new Set(regRows.map((r) => r.student_id.toString()));

  return {
    exam,
    registrations: regRows.map((r) => ({
      id: idToString(r.id),
      examId: idToString(r.exam_id),
      studentId: idToString(r.student_id),
      studentName: r.student.name?.trim() || `Roll ${r.student.roll_number}`,
      rollNumber: r.student.roll_number,
      schoolClassId: idToString(r.student.school_class_id),
      classLabel: `${r.student.school_class.class_name} ${r.student.school_class.section}`,
    })),
    unregisteredStudents: allStudents
      .filter((s) => !registeredSet.has(s.id.toString()))
      .map((s) => ({
        id: idToString(s.id),
        name: s.name,
        displayName: s.name?.trim() || `Roll ${s.roll_number}`,
        identificationMode: s.identification_mode === "quick" ? "quick" : "full",
        rollNumber: s.roll_number,
        schoolClassId: idToString(s.school_class_id),
        classLabel: `${s.school_class.class_name} ${s.school_class.section}`,
      })),
    totalCapacity: capAgg._sum.capacity ?? 0,
  };
}

export async function registerStudentsForExam(
  examIdRaw: string,
  studentIdStrings: string[]
): Promise<{ addedCount: number; skippedCount: number; examSubject: string }> {
  const examId = parseBigIntId(examIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");

  const exam = await prisma.exam.findUnique({ where: { id: examId } });
  if (!exam) throw new NotFoundError("Exam not found.");

  const uniqueStudentIds = Array.from(
    new Set(
      studentIdStrings
        .map((s) => parseBigIntId(s))
        .filter((v): v is bigint => v !== null)
    )
  );

  if (uniqueStudentIds.length === 0) {
    throw new ValidationError("Please select at least one student to register.", {
      studentIds: ["Please select at least one student to register."],
    });
  }

  // Verify selected students exist
  const existingStudents = await prisma.student.findMany({
    where: { id: { in: uniqueStudentIds } },
    select: { id: true },
  });
  if (existingStudents.length === 0) {
    throw new ValidationError("None of the selected students were found.");
  }

  const result = await prisma.$transaction(async (tx) => {
    const createRes = await tx.examRegistration.createMany({
      data: existingStudents.map((s) => ({
        exam_id: examId,
        student_id: s.id,
      })),
      skipDuplicates: true,
    });
    return {
      addedCount: createRes.count,
      skippedCount: existingStudents.length - createRes.count,
    };
  });

  return {
    ...result,
    examSubject: exam.subject,
  };
}

export async function removeRegistrationForExam(
  examIdRaw: string,
  registrationIdRaw: string
): Promise<{ studentName: string; examSubject: string }> {
  const examId = parseBigIntId(examIdRaw);
  const regId = parseBigIntId(registrationIdRaw);
  if (!examId || !regId) {
    throw new NotFoundError("Registration not found.");
  }

  const reg = await prisma.examRegistration.findFirst({
    where: { id: regId, exam_id: examId },
    include: { exam: true, student: true },
  });
  if (!reg) throw new NotFoundError("Registration not found.");

  // Mirror Django behavior: atomically clear any seat allocated to this student for this exam.
  await prisma.$transaction(async (tx) => {
    await tx.allocation.deleteMany({
      where: { exam_id: examId, student_id: reg.student_id },
    });
    await tx.examRegistration.delete({ where: { id: regId } });
  });

  return {
    studentName: reg.student.name?.trim() || `Roll ${reg.student.roll_number}`,
    examSubject: reg.exam.subject,
  };
}
