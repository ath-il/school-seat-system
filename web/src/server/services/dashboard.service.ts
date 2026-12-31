import { prisma } from "@/lib/db";
import { formatDbDate, formatDbTime, idToString } from "@/lib/serialize";
import type {
  AllocationStatus,
  DashboardSummaryDTO,
  ExamOverviewRowDTO,
} from "@/types/dto";

export async function getExamOverviewRows(): Promise<{
  examRows: ExamOverviewRowDTO[];
  totalCapacity: number;
}> {
  const [capAgg, exams] = await Promise.all([
    prisma.bench.aggregate({ _sum: { capacity: true } }),
    prisma.exam.findMany({
      include: {
        _count: { select: { registrations: true, allocations: true } },
        exam_classes: {
          include: { school_class: true },
          orderBy: [
            { school_class: { class_name: "asc" } },
            { school_class: { section: "asc" } },
          ],
        },
        bench_overrides: {
          include: { bench: { select: { capacity: true } } },
        },
      },
      orderBy: [{ exam_date: "desc" }, { start_time: "asc" }],
    }),
  ]);

  const totalCapacity = capAgg._sum.capacity ?? 0;

  const examRows: ExamOverviewRowDTO[] = exams.map((exam) => {
    const registeredCount = exam._count.registrations;
    const allocatedCount = exam._count.allocations;
    const unallocatedCount = Math.max(registeredCount - allocatedCount, 0);
    const capacityDelta = exam.bench_overrides.reduce(
      (sum, o) => sum + (o.override_capacity - o.bench.capacity),
      0
    );
    const effectiveCapacity = Math.max(totalCapacity + capacityDelta, 0);

    let status: AllocationStatus;
    let statusLabel: string;
    if (allocatedCount === 0) {
      status = "not_allocated";
      statusLabel = "Not Allocated";
    } else if (unallocatedCount > 0) {
      status = "partial";
      statusLabel = "Partial";
    } else {
      status = "allocated";
      statusLabel = "Allocated";
    }

    return {
      exam: {
        id: idToString(exam.id),
        subject: exam.subject,
        examDate: formatDbDate(exam.exam_date),
        startTime: formatDbTime(exam.start_time),
        endTime: formatDbTime(exam.end_time),
        session: exam.session ?? null,
        eligibleClassIds: exam.exam_classes.map((ec) =>
          idToString(ec.school_class_id)
        ),
        eligibleClassLabels: exam.exam_classes.map(
          (ec) => `${ec.school_class.class_name} ${ec.school_class.section}`
        ),
        registeredCount,
        allocatedCount,
      },
      registeredCount,
      allocatedCount,
      unallocatedCount,
      availableSeats: Math.max(effectiveCapacity - allocatedCount, 0),
      totalCapacity: effectiveCapacity,
      status,
      statusLabel,
    };
  });

  return { examRows, totalCapacity };
}

export async function getDashboardSummary(): Promise<DashboardSummaryDTO> {
  const [
    totalClasses,
    totalStudents,
    totalRooms,
    totalBenches,
    totalExams,
    totalRegisteredEntries,
    totalAllocatedEntries,
    overview,
  ] = await Promise.all([
    prisma.schoolClass.count(),
    prisma.student.count(),
    prisma.room.count(),
    prisma.bench.count(),
    prisma.exam.count(),
    prisma.examRegistration.count(),
    prisma.allocation.count(),
    getExamOverviewRows(),
  ]);

  const totalUnallocatedEntries = overview.examRows.reduce(
    (sum, r) => sum + r.unallocatedCount,
    0
  );

  return {
    totalClasses,
    totalStudents,
    totalRooms,
    totalBenches,
    totalExams,
    totalCapacity: overview.totalCapacity,
    totalRegisteredEntries,
    totalAllocatedEntries,
    totalUnallocatedEntries,
    examRows: overview.examRows.slice(0, 8),
  };
}
