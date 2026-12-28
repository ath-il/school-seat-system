import { AllocationError } from "@/lib/errors";
import { compareNaturalRoll } from "@/lib/serialize";

export interface PlannerStudent {
  id: bigint;
  name: string;
  rollNumber: string;
  schoolClassId: bigint;
  className: string;
  section: string;
}

export interface PlannerBench {
  id: bigint;
  roomId: bigint;
  roomName: string;
  benchNumber: number;
  capacity: number;
}

export interface PlannedAssignment {
  studentId: bigint;
  benchId: bigint;
  roomId: bigint;
  seatNumber: 1 | 2 | 3;
}

export interface PlanResult {
  assignments: PlannedAssignment[];
  sameClassBenches: number;
  numClasses: number;
  roomsUsed: number;
  benchesUsed: number;
  mixingNote: string;
}

/**
 * Valid seat positions for a bench based on its capacity.
 * 1 = Left, 2 = Middle, 3 = Right.
 */
export function getSeatPositions(capacity: number): Array<1 | 2 | 3> {
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 3) {
    throw new AllocationError(
      `Invalid bench capacity (${capacity}). Capacity must be between 1 and 3.`
    );
  }
  const positions: Array<1 | 2 | 3> = [];
  for (let i = 1; i <= capacity; i++) {
    positions.push(i as 1 | 2 | 3);
  }
  return positions;
}

export function buildMixingNote(
  numClasses: number,
  sameClassBenches: number
): string {
  if (numClasses <= 1) {
    return "All registered students belong to a single class, so mixing different classes on the same bench is mathematically impossible.";
  }
  if (sameClassBenches === 0) {
    return "Optimal mixing achieved: no bench has two students from the same class.";
  }
  return `Best possible mixing applied. Due to uneven class counts relative to bench capacities, ${sameClassBenches} bench(es) contain students from the same class.`;
}

function compareClassMeta(
  a: { className: string; section: string; id: bigint },
  b: { className: string; section: string; id: bigint }
): number {
  const nameCmp = a.className
    .trim()
    .toLowerCase()
    .localeCompare(b.className.trim().toLowerCase());
  if (nameCmp !== 0) return nameCmp;

  const secCmp = a.section
    .trim()
    .toLowerCase()
    .localeCompare(b.section.trim().toLowerCase());
  if (secCmp !== 0) return secCmp;

  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}

/**
 * Deterministic greedy class-mixing seating planner.
 * Direct TypeScript port of Django's `core.services.allocation.plan_class_mixed_allocations`.
 */
export function planClassMixedAllocations(
  students: PlannerStudent[],
  benches: PlannerBench[]
): PlanResult {
  if (students.length === 0) {
    return {
      assignments: [],
      sameClassBenches: 0,
      numClasses: 0,
      roomsUsed: 0,
      benchesUsed: 0,
      mixingNote: "",
    };
  }

  const classBuckets = new Map<string, PlannerStudent[]>();
  const classLookup = new Map<
    string,
    { id: bigint; className: string; section: string }
  >();

  for (const student of students) {
    const key = student.schoolClassId.toString();
    let bucket = classBuckets.get(key);
    if (!bucket) {
      bucket = [];
      classBuckets.set(key, bucket);
      classLookup.set(key, {
        id: student.schoolClassId,
        className: student.className,
        section: student.section,
      });
    }
    bucket.push(student);
  }

  for (const bucket of classBuckets.values()) {
    bucket.sort((a, b) => compareNaturalRoll(a.rollNumber, b.rollNumber));
  }

  const sortedBenches = [...benches].sort((a, b) => {
    const roomCmp = a.roomName.localeCompare(b.roomName);
    if (roomCmp !== 0) return roomCmp;
    return a.benchNumber - b.benchNumber;
  });

  let remainingTotal = students.length;
  const assignments: PlannedAssignment[] = [];
  let sameClassBenches = 0;

  for (const bench of sortedBenches) {
    if (remainingTotal === 0) break;

    const seatPositions = getSeatPositions(bench.capacity);
    const classesOnBench = new Set<string>();
    let benchHasSameClass = false;

    for (const seatNumber of seatPositions) {
      if (remainingTotal === 0) break;

      const activeKeys: string[] = [];
      for (const [key, bucket] of classBuckets.entries()) {
        if (bucket.length > 0) activeKeys.push(key);
      }

      const preferredKeys = activeKeys.filter((k) => !classesOnBench.has(k));
      const candidatePool = preferredKeys.length > 0 ? preferredKeys : activeKeys;

      candidatePool.sort((ka, kb) => {
        const diff =
          (classBuckets.get(kb)?.length ?? 0) -
          (classBuckets.get(ka)?.length ?? 0);
        if (diff !== 0) return diff;
        return compareClassMeta(classLookup.get(ka)!, classLookup.get(kb)!);
      });

      const chosenKey = candidatePool[0];
      const student = classBuckets.get(chosenKey)!.shift()!;
      remainingTotal -= 1;

      if (classesOnBench.has(chosenKey)) {
        benchHasSameClass = true;
      }
      classesOnBench.add(chosenKey);

      assignments.push({
        studentId: student.id,
        benchId: bench.id,
        roomId: bench.roomId,
        seatNumber,
      });
    }

    if (benchHasSameClass) {
      sameClassBenches += 1;
    }
  }

  const numClasses = classBuckets.size;
  const roomsUsed = new Set(assignments.map((a) => a.roomId.toString())).size;
  const benchesUsed = new Set(assignments.map((a) => a.benchId.toString())).size;

  return {
    assignments,
    sameClassBenches,
    numClasses,
    roomsUsed,
    benchesUsed,
    mixingNote: buildMixingNote(numClasses, sameClassBenches),
  };
}

/**
 * Validates every hard invariant on a planned allocation BEFORE touching the database.
 */
export function validateAllocationPlan(
  students: PlannerStudent[],
  benches: PlannerBench[],
  assignments: PlannedAssignment[]
): void {
  if (assignments.length !== students.length) {
    throw new AllocationError(
      "Allocation planning failed to assign all registered students. No changes were saved."
    );
  }

  const registeredIds = new Set(students.map((s) => s.id.toString()));
  const benchMap = new Map(benches.map((b) => [b.id.toString(), b]));
  const seenStudents = new Set<string>();
  const seenSeats = new Set<string>();

  for (const a of assignments) {
    const sKey = a.studentId.toString();
    const bKey = a.benchId.toString();
    const bench = benchMap.get(bKey);

    if (!registeredIds.has(sKey)) {
      throw new AllocationError("Attempted to allocate an unregistered student.");
    }
    if (!bench) {
      throw new AllocationError("Attempted to allocate a student to an unknown bench.");
    }
    if (a.seatNumber < 1 || a.seatNumber > bench.capacity) {
      throw new AllocationError(
        `Invalid seat ${a.seatNumber} for ${bench.roomName} - Bench ${bench.benchNumber} (capacity ${bench.capacity}).`
      );
    }
    if (seenStudents.has(sKey)) {
      throw new AllocationError("Duplicate student detected in allocation plan.");
    }
    const seatKey = `${bKey}:${a.seatNumber}`;
    if (seenSeats.has(seatKey)) {
      throw new AllocationError("Duplicate bench seat detected in allocation plan.");
    }

    seenStudents.add(sKey);
    seenSeats.add(seatKey);
  }
}
