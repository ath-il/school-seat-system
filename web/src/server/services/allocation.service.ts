import { prisma } from "@/lib/db";
import {
  AllocationError,
  NotFoundError,
  isPrismaErrorCode,
} from "@/lib/errors";
import {
  ALL_SEAT_NUMBERS,
  SEAT_LABELS,
  compareNaturalRoll,
  idToString,
  parseBigIntId,
  seatPositionsLabel,
} from "@/lib/serialize";
import {
  buildMixingNote,
  getSeatPositions,
  planClassMixedAllocations,
  validateAllocationPlan,
} from "@/server/services/allocation-planner";
import { getEffectiveOverrideMapForExam } from "@/server/services/override.service";
import type {
  AllocationPreviewDTO,
  AllocationStatus,
  ExamAllocationSummaryDTO,
  GenerateAllocationResultDTO,
  RoomChartDTO,
  RoomUtilizationDTO,
  SeatSlotDTO,
  StudentDTO,
} from "@/types/dto";
import type { StudentAllocationPdfRow } from "@/server/services/pdf.service";

export async function generateAllocationsForExam(
  examIdRaw: string,
  options: { replaceExisting?: boolean; roomIds?: string[] } = {}
): Promise<GenerateAllocationResultDTO> {
  const examId = parseBigIntId(examIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");

  const exam = await prisma.exam.findUnique({ where: { id: examId } });
  if (!exam) throw new NotFoundError("Exam not found.");

  const registrations = await prisma.examRegistration.findMany({
    where: { exam_id: examId },
    include: { student: { include: { school_class: true } } },
  });

  if (registrations.length === 0) {
    throw new AllocationError(
      "No students are registered for this exam. Please register students first."
    );
  }

  let roomIdFilter: bigint[] | undefined;
  if (options.roomIds !== undefined && options.roomIds.length > 0) {
    roomIdFilter = options.roomIds
      .map((r) => parseBigIntId(r))
      .filter((v): v is bigint => v !== null);
    if (roomIdFilter.length === 0) {
      throw new AllocationError("Please select at least one room for allocation.");
    }
  }

  const [benchesRaw, overrideMap] = await Promise.all([
    prisma.bench.findMany({
      where: roomIdFilter ? { room_id: { in: roomIdFilter } } : undefined,
      include: { room: true },
      orderBy: [{ room: { room_name: "asc" } }, { bench_number: "asc" }],
    }),
    getEffectiveOverrideMapForExam(examId),
  ]);

  if (benchesRaw.length === 0) {
    throw new AllocationError(
      "No benches are available. Please add rooms and benches before allocating seats."
    );
  }

  const students = registrations.map((reg) => ({
    id: reg.student.id,
    name: reg.student.name?.trim() || `Roll ${reg.student.roll_number}`,
    rollNumber: reg.student.roll_number,
    schoolClassId: reg.student.school_class_id,
    className: reg.student.school_class.class_name,
    section: reg.student.school_class.section,
  }));

  const benches = benchesRaw.map((b) => ({
    id: b.id,
    roomId: b.room_id,
    roomName: b.room.room_name,
    benchNumber: b.bench_number,
    capacity: overrideMap.get(b.id.toString()) ?? b.capacity,
  }));

  const totalCapacity = benches.reduce((sum, b) => sum + b.capacity, 0);
  const totalRegistered = students.length;

  if (totalRegistered > totalCapacity) {
    const shortage = totalRegistered - totalCapacity;
    throw new AllocationError(
      `Insufficient seating capacity: ${totalRegistered} student(s) registered, but only ${totalCapacity} seat(s) available (${shortage} seat(s) short).`
    );
  }

  // Compute & validate the entire plan BEFORE opening any write transaction.
  const plan = planClassMixedAllocations(students, benches);
  validateAllocationPlan(students, benches, plan.assignments);

  try {
    await prisma.$transaction(async (tx) => {
      // Serialize concurrent allocation requests on this exam row (PostgreSQL row lock).
      await tx.$queryRaw`SELECT id FROM core_exam WHERE id = ${examId} FOR UPDATE`;

      const existingCount = await tx.allocation.count({
        where: { exam_id: examId },
      });

      if (existingCount > 0 && !options.replaceExisting) {
        throw new AllocationError(
          `This exam already has ${existingCount} existing allocation(s). Use Regenerate Allocation to safely replace them.`
        );
      }

      if (existingCount > 0) {
        await tx.allocation.deleteMany({ where: { exam_id: examId } });
      }

      await tx.allocation.createMany({
        data: plan.assignments.map((a) => ({
          exam_id: examId,
          student_id: a.studentId,
          bench_id: a.benchId,
          seat_number: a.seatNumber,
        })),
      });
    });
  } catch (err) {
    if (err instanceof AllocationError) throw err;
    if (isPrismaErrorCode(err, "P2002")) {
      throw new AllocationError(
        "A database constraint conflict occurred while saving allocations. No partial allocation was saved. Please try again."
      );
    }
    throw err;
  }

  return {
    createdCount: plan.assignments.length,
    totalRegistered,
    totalCapacity,
    emptySeats: totalCapacity - plan.assignments.length,
    roomsUsed: plan.roomsUsed,
    benchesUsed: plan.benchesUsed,
    sameClassBenches: plan.sameClassBenches,
    numClasses: plan.numClasses,
    mixingNote: plan.mixingNote,
  };
}

export async function previewAllocationsForExam(
  examIdRaw: string,
  options: { roomIds?: string[] } = {}
): Promise<AllocationPreviewDTO> {
  const examId = parseBigIntId(examIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");

  const exam = await prisma.exam.findUnique({ where: { id: examId } });
  if (!exam) throw new NotFoundError("Exam not found.");

  const registrations = await prisma.examRegistration.findMany({
    where: { exam_id: examId },
    include: { student: { include: { school_class: true } } },
  });

  if (registrations.length === 0) {
    throw new AllocationError(
      "No students are registered for this exam. Please register students first."
    );
  }

  let roomIdFilter: bigint[] | undefined;
  if (options.roomIds !== undefined && options.roomIds.length > 0) {
    roomIdFilter = options.roomIds
      .map((r) => parseBigIntId(r))
      .filter((v): v is bigint => v !== null);
    if (roomIdFilter.length === 0) {
      throw new AllocationError("Please select at least one room for allocation.");
    }
  }

  const [benchesRaw, overrideMap] = await Promise.all([
    prisma.bench.findMany({
      where: roomIdFilter ? { room_id: { in: roomIdFilter } } : undefined,
      include: { room: true },
      orderBy: [{ room: { room_name: "asc" } }, { bench_number: "asc" }],
    }),
    getEffectiveOverrideMapForExam(examId),
  ]);

  if (benchesRaw.length === 0) {
    throw new AllocationError(
      "No benches are available. Please add rooms and benches before allocating seats."
    );
  }

  const students = registrations.map((reg) => ({
    id: reg.student.id,
    name: reg.student.name?.trim() || `Roll ${reg.student.roll_number}`,
    rollNumber: reg.student.roll_number,
    schoolClassId: reg.student.school_class_id,
    className: reg.student.school_class.class_name,
    section: reg.student.school_class.section,
  }));

  const benches = benchesRaw.map((b) => ({
    id: b.id,
    roomId: b.room_id,
    roomName: b.room.room_name,
    benchNumber: b.bench_number,
    capacity: overrideMap.get(b.id.toString()) ?? b.capacity,
  }));

  const totalCapacity = benches.reduce((sum, b) => sum + b.capacity, 0);
  if (students.length > totalCapacity) {
    const shortage = students.length - totalCapacity;
    throw new AllocationError(
      `Insufficient seating capacity: ${students.length} student(s) registered, but only ${totalCapacity} effective seat(s) available (${shortage} seat(s) short).`
    );
  }

  const plan = planClassMixedAllocations(students, benches);
  validateAllocationPlan(students, benches, plan.assignments);

  const studentMap = new Map(students.map((s) => [s.id.toString(), s]));
  const benchMap = new Map(benches.map((b) => [b.id.toString(), b]));

  return {
    assignments: plan.assignments.map((a) => {
      const s = studentMap.get(a.studentId.toString())!;
      const b = benchMap.get(a.benchId.toString())!;
      return {
        studentId: idToString(a.studentId),
        studentName: s.name,
        rollNumber: s.rollNumber,
        classLabel: `${s.className} ${s.section}`,
        benchId: idToString(a.benchId),
        roomId: idToString(a.roomId),
        roomName: b.roomName,
        benchNumber: b.benchNumber,
        benchCapacity: b.capacity,
        seatNumber: a.seatNumber,
      };
    }),
    benches: benches.map((b) => ({
      id: idToString(b.id),
      roomId: idToString(b.roomId),
      roomName: b.roomName,
      benchNumber: b.benchNumber,
      capacity: b.capacity,
    })),
    totalRegistered: students.length,
    totalCapacity,
    emptySeats: totalCapacity - plan.assignments.length,
    roomsUsed: plan.roomsUsed,
    benchesUsed: plan.benchesUsed,
    sameClassBenches: plan.sameClassBenches,
    numClasses: plan.numClasses,
    mixingNote: plan.mixingNote,
  };
}

export async function confirmAllocationsForExam(
  examIdRaw: string,
  input: {
    replaceExisting?: boolean;
    roomIds?: string[];
    assignments: Array<{ studentId: string; benchId: string; seatNumber: number }>;
  }
): Promise<GenerateAllocationResultDTO> {
  const examId = parseBigIntId(examIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");

  const exam = await prisma.exam.findUnique({ where: { id: examId } });
  if (!exam) throw new NotFoundError("Exam not found.");

  const [registrations, benchesRaw, overrideMap] = await Promise.all([
    prisma.examRegistration.findMany({
      where: { exam_id: examId },
      include: { student: { include: { school_class: true } } },
    }),
    prisma.bench.findMany({
      include: { room: true },
      orderBy: [{ room: { room_name: "asc" } }, { bench_number: "asc" }],
    }),
    getEffectiveOverrideMapForExam(examId),
  ]);

  if (registrations.length === 0) {
    throw new AllocationError(
      "No students are registered for this exam. Please register students first."
    );
  }

  const students = registrations.map((reg) => ({
    id: reg.student.id,
    name: reg.student.name?.trim() || `Roll ${reg.student.roll_number}`,
    rollNumber: reg.student.roll_number,
    schoolClassId: reg.student.school_class_id,
    className: reg.student.school_class.class_name,
    section: reg.student.school_class.section,
  }));

  const benches = benchesRaw.map((b) => ({
    id: b.id,
    roomId: b.room_id,
    roomName: b.room.room_name,
    benchNumber: b.bench_number,
    capacity: overrideMap.get(b.id.toString()) ?? b.capacity,
  }));

  const benchMap = new Map(benches.map((b) => [b.id.toString(), b]));
  const planned = input.assignments.map((a) => {
    const sid = parseBigIntId(a.studentId);
    const bid = parseBigIntId(a.benchId);
    if (!sid || !bid) {
      throw new AllocationError("Invalid student or bench ID in allocation plan.");
    }
    const bench = benchMap.get(bid.toString());
    if (!bench) {
      throw new AllocationError("Attempted to allocate a student to an unknown bench.");
    }
    return {
      studentId: sid,
      benchId: bid,
      roomId: bench.roomId,
      seatNumber: a.seatNumber as 1 | 2 | 3,
    };
  });

  validateAllocationPlan(students, benches, planned);

  const studentClassMap = new Map(
    students.map((s) => [s.id.toString(), s.schoolClassId.toString()])
  );
  const benchClasses = new Map<string, string[]>();
  const distinctClasses = new Set<string>();
  const roomsUsedSet = new Set<string>();
  const benchesUsedSet = new Set<string>();

  for (const p of planned) {
    const bKey = p.benchId.toString();
    const cid = studentClassMap.get(p.studentId.toString())!;
    distinctClasses.add(cid);
    roomsUsedSet.add(p.roomId.toString());
    benchesUsedSet.add(bKey);
    const list = benchClasses.get(bKey) ?? [];
    list.push(cid);
    benchClasses.set(bKey, list);
  }

  let sameClassBenches = 0;
  for (const cids of benchClasses.values()) {
    if (cids.length !== new Set(cids).size) sameClassBenches += 1;
  }

  const totalCapacity = benches.reduce((sum, b) => sum + b.capacity, 0);

  try {
    await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT id FROM core_exam WHERE id = ${examId} FOR UPDATE`;

      const existingCount = await tx.allocation.count({
        where: { exam_id: examId },
      });

      if (existingCount > 0 && !input.replaceExisting) {
        throw new AllocationError(
          `This exam already has ${existingCount} existing allocation(s). Confirm replacement to overwrite them.`
        );
      }

      if (existingCount > 0) {
        await tx.allocation.deleteMany({ where: { exam_id: examId } });
      }

      await tx.allocation.createMany({
        data: planned.map((a) => ({
          exam_id: examId,
          student_id: a.studentId,
          bench_id: a.benchId,
          seat_number: a.seatNumber,
        })),
      });
    });
  } catch (err) {
    if (err instanceof AllocationError) throw err;
    if (isPrismaErrorCode(err, "P2002")) {
      throw new AllocationError(
        "A database constraint conflict occurred while saving allocations. No partial allocation was saved."
      );
    }
    throw err;
  }

  return {
    createdCount: planned.length,
    totalRegistered: students.length,
    totalCapacity,
    emptySeats: totalCapacity - planned.length,
    roomsUsed: roomsUsedSet.size,
    benchesUsed: benchesUsedSet.size,
    sameClassBenches,
    numClasses: distinctClasses.size,
    mixingNote: buildMixingNote(distinctClasses.size, sameClassBenches),
  };
}

export async function clearAllocationsForExam(
  examIdRaw: string
): Promise<{ deletedCount: number; examSubject: string }> {
  const examId = parseBigIntId(examIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");

  const exam = await prisma.exam.findUnique({ where: { id: examId } });
  if (!exam) throw new NotFoundError("Exam not found.");

  const deletedCount = await prisma.$transaction(async (tx) => {
    const res = await tx.allocation.deleteMany({ where: { exam_id: examId } });
    return res.count;
  });

  return { deletedCount, examSubject: exam.subject };
}

export async function getExamAllocationSummary(
  examIdRaw: string
): Promise<ExamAllocationSummaryDTO> {
  const examId = parseBigIntId(examIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");

  const [registrations, allocations, rooms, overrideMap] = await Promise.all([
    prisma.examRegistration.findMany({
      where: { exam_id: examId },
      include: { student: { include: { school_class: true } } },
    }),
    prisma.allocation.findMany({
      where: { exam_id: examId },
      include: {
        student: { include: { school_class: true } },
        bench: { include: { room: true } },
      },
    }),
    prisma.room.findMany({
      include: { benches: { select: { id: true, capacity: true } } },
      orderBy: { room_name: "asc" },
    }),
    getEffectiveOverrideMapForExam(examId),
  ]);

  const allocatedIds = new Set(allocations.map((a) => a.student_id.toString()));

  const unallocatedStudents: StudentDTO[] = registrations
    .filter((r) => !allocatedIds.has(r.student_id.toString()))
    .map((r) => ({
      id: idToString(r.student.id),
      name: r.student.name,
      displayName: r.student.name?.trim() || `Roll ${r.student.roll_number}`,
      identificationMode:
        r.student.identification_mode === "quick"
          ? ("quick" as const)
          : ("full" as const),
      rollNumber: r.student.roll_number,
      schoolClassId: idToString(r.student.school_class_id),
      classLabel: `${r.student.school_class.class_name} ${r.student.school_class.section}`,
    }))
    .sort((a, b) => {
      const clsCmp = a.classLabel.localeCompare(b.classLabel);
      if (clsCmp !== 0) return clsCmp;
      return compareNaturalRoll(a.rollNumber, b.rollNumber);
    });

  const totalCapacity = rooms.reduce(
    (sum, r) =>
      sum +
      r.benches.reduce(
        (bSum, b) => bSum + (overrideMap.get(b.id.toString()) ?? b.capacity),
        0
      ),
    0
  );
  const totalRegistered = registrations.length;
  const totalAllocated = allocations.length;

  // Class mixing quality derived from actual persisted DB rows
  const benchClasses = new Map<string, string[]>();
  const distinctClasses = new Set<string>();
  const allocatedPerRoom = new Map<string, number>();

  for (const alloc of allocations) {
    const bKey = alloc.bench_id.toString();
    const cKey = alloc.student.school_class_id.toString();
    const rKey = alloc.bench.room_id.toString();

    const list = benchClasses.get(bKey) ?? [];
    list.push(cKey);
    benchClasses.set(bKey, list);

    distinctClasses.add(cKey);
    allocatedPerRoom.set(rKey, (allocatedPerRoom.get(rKey) ?? 0) + 1);
  }

  let sameClassBenches = 0;
  for (const cids of benchClasses.values()) {
    if (cids.length !== new Set(cids).size) {
      sameClassBenches += 1;
    }
  }

  const roomUtilization: RoomUtilizationDTO[] = rooms.map((room) => {
    const capacity = room.benches.reduce(
      (sum, b) => sum + (overrideMap.get(b.id.toString()) ?? b.capacity),
      0
    );
    const occupied = allocatedPerRoom.get(room.id.toString()) ?? 0;
    const pct = capacity > 0 ? Math.round((occupied / capacity) * 1000) / 10 : 0;

    return {
      room: {
        id: idToString(room.id),
        roomName: room.room_name,
        benchCount: room.benches.length,
        totalCapacity: capacity,
      },
      benchCount: room.benches.length,
      capacity,
      occupied,
      empty: Math.max(capacity - occupied, 0),
      utilizationPct: pct,
    };
  });

  let status: AllocationStatus;
  let statusLabel: string;
  if (totalAllocated === 0) {
    status = "not_allocated";
    statusLabel = "Not Allocated";
  } else if (unallocatedStudents.length > 0) {
    status = "partial";
    statusLabel = "Partially Allocated";
  } else {
    status = "allocated";
    statusLabel = "Allocated";
  }

  const numClasses = distinctClasses.size;

  return {
    status,
    statusLabel,
    totalRegistered,
    totalAllocated,
    totalCapacity,
    availableSeats: Math.max(totalCapacity - totalAllocated, 0),
    shortage: Math.max(totalRegistered - totalCapacity, 0),
    unallocatedCount: unallocatedStudents.length,
    unallocatedStudents,
    sameClassBenches,
    numClasses,
    mixingNote:
      totalAllocated > 0 ? buildMixingNote(numClasses, sameClassBenches) : "",
    roomUtilization,
  };
}

export async function getRoomWiseChartData(
  examIdRaw: string,
  filters: { roomId?: string; classId?: string } = {}
): Promise<RoomChartDTO[]> {
  const examId = parseBigIntId(examIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");

  const roomIdParsed = filters.roomId ? parseBigIntId(filters.roomId) : null;
  const classIdFilter = filters.classId?.trim() || null;

  const [benches, allocations, overrideMap] = await Promise.all([
    prisma.bench.findMany({
      where: roomIdParsed ? { room_id: roomIdParsed } : undefined,
      include: { room: true },
      orderBy: [{ room: { room_name: "asc" } }, { bench_number: "asc" }],
    }),
    prisma.allocation.findMany({
      where: { exam_id: examId },
      include: {
        student: { include: { school_class: true } },
        bench: { include: { room: true } },
      },
    }),
    getEffectiveOverrideMapForExam(examId),
  ]);

  const allocMap = new Map<string, (typeof allocations)[number]>();
  for (const a of allocations) {
    allocMap.set(`${a.bench_id.toString()}:${a.seat_number}`, a);
  }

  const roomsMap = new Map<string, RoomChartDTO>();

  for (const bench of benches) {
    const rKey = bench.room_id.toString();
    let entry = roomsMap.get(rKey);
    if (!entry) {
      entry = {
        room: {
          id: rKey,
          roomName: bench.room.room_name,
          benchCount: 0,
          totalCapacity: 0,
        },
        benches: [],
        totalCapacity: 0,
        occupiedCount: 0,
        emptyCount: 0,
        matchingCount: 0,
      };
      roomsMap.set(rKey, entry);
    }

    const overrideCap = overrideMap.get(bench.id.toString());
    const effectiveCapacity = overrideCap ?? bench.capacity;

    entry.room.benchCount += 1;
    entry.room.totalCapacity += effectiveCapacity;
    entry.totalCapacity += effectiveCapacity;

    const activePositions = new Set(getSeatPositions(effectiveCapacity));
    const seenClasses = new Set<string>();
    let hasSameClass = false;
    const seats: SeatSlotDTO[] = [];

    for (const seatNumber of ALL_SEAT_NUMBERS) {
      const label = SEAT_LABELS[seatNumber];
      if (!activePositions.has(seatNumber)) {
        seats.push({
          seatNumber,
          label,
          state: "unavailable",
          allocation: null,
        });
        continue;
      }

      const alloc = allocMap.get(`${bench.id.toString()}:${seatNumber}`);
      if (!alloc) {
        entry.emptyCount += 1;
        seats.push({
          seatNumber,
          label,
          state: "empty",
          allocation: null,
        });
      } else {
        entry.occupiedCount += 1;
        const cid = alloc.student.school_class_id.toString();
        if (seenClasses.has(cid)) {
          hasSameClass = true;
        }
        seenClasses.add(cid);

        const isFilteredOut = classIdFilter !== null && cid !== classIdFilter;
        if (!isFilteredOut) {
          entry.matchingCount += 1;
        }

        seats.push({
          seatNumber,
          label,
          state: isFilteredOut ? "filtered_out" : "occupied",
          allocation: {
            id: idToString(alloc.id),
            studentId: idToString(alloc.student_id),
            studentName:
              alloc.student.name?.trim() || `Roll ${alloc.student.roll_number}`,
            rollNumber: alloc.student.roll_number,
            schoolClassId: cid,
            classLabel: `${alloc.student.school_class.class_name} ${alloc.student.school_class.section}`,
          },
        });
      }
    }

    entry.benches.push({
      bench: {
        id: idToString(bench.id),
        roomId: rKey,
        roomName: bench.room.room_name,
        benchNumber: bench.bench_number,
        capacity: effectiveCapacity,
        normalCapacity: bench.capacity,
        hasOverride: overrideCap !== undefined,
        seatPositionsLabel: seatPositionsLabel(effectiveCapacity),
      },
      seats,
      hasSameClass,
    });
  }

  let list = Array.from(roomsMap.values());
  if (classIdFilter) {
    list = list.filter((r) => r.matchingCount > 0);
  }
  return list;
}

export async function getStudentAllocationListRows(
  examIdRaw: string,
  filters: { roomId?: string; classId?: string } = {}
): Promise<{ rows: StudentAllocationPdfRow[]; roomName?: string }> {
  const examId = parseBigIntId(examIdRaw);
  if (!examId) throw new NotFoundError("Exam not found.");

  let selectedRoomName: string | undefined;
  let roomIdParsed: bigint | null = null;
  if (filters.roomId) {
    roomIdParsed = parseBigIntId(filters.roomId);
    if (roomIdParsed) {
      const room = await prisma.room.findUnique({ where: { id: roomIdParsed } });
      if (!room) throw new NotFoundError("Room not found.");
      selectedRoomName = room.room_name;
    }
  }

  const classIdParsed = filters.classId ? parseBigIntId(filters.classId) : null;

  const allocations = await prisma.allocation.findMany({
    where: {
      exam_id: examId,
      ...(roomIdParsed ? { bench: { room_id: roomIdParsed } } : {}),
      ...(classIdParsed ? { student: { school_class_id: classIdParsed } } : {}),
    },
    include: {
      student: { include: { school_class: true } },
      bench: { include: { room: true } },
    },
    orderBy: [
      { bench: { room: { room_name: "asc" } } },
      { bench: { bench_number: "asc" } },
      { seat_number: "asc" },
    ],
  });

  return {
    roomName: selectedRoomName,
    rows: allocations.map((a) => ({
      roomName: a.bench.room.room_name,
      benchNumber: a.bench.bench_number,
      seatNumber: a.seat_number,
      rollNumber: a.student.roll_number,
      studentName: a.student.name?.trim() || `Roll ${a.student.roll_number}`,
      classLabel: `${a.student.school_class.class_name} ${a.student.school_class.section}`,
    })),
  };
}
