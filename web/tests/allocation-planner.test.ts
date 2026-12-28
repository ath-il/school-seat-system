import { describe, expect, it } from "vitest";
import { AllocationError } from "@/lib/errors";
import {
  getSeatPositions,
  planClassMixedAllocations,
  validateAllocationPlan,
  type PlannerBench,
  type PlannerStudent,
} from "@/server/services/allocation-planner";

function makeStudents(
  classId: bigint,
  className: string,
  section: string,
  count: number,
  startId: number
): PlannerStudent[] {
  return Array.from({ length: count }, (_, i) => ({
    id: BigInt(startId + i),
    name: `${className}${section} Student ${i + 1}`,
    rollNumber: String(i + 1),
    schoolClassId: classId,
    className,
    section,
  }));
}

function makeBench(id: number, roomId: number, roomName: string, benchNumber: number, capacity: number): PlannerBench {
  return { id: BigInt(id), roomId: BigInt(roomId), roomName, benchNumber, capacity };
}

describe("getSeatPositions", () => {
  it("matches capacity 1, 2, and 3", () => {
    expect(getSeatPositions(1)).toEqual([1]);
    expect(getSeatPositions(2)).toEqual([1, 2]);
    expect(getSeatPositions(3)).toEqual([1, 2, 3]);
  });

  it("rejects invalid capacities", () => {
    expect(() => getSeatPositions(0)).toThrow(AllocationError);
    expect(() => getSeatPositions(4)).toThrow(AllocationError);
  });
});

describe("planClassMixedAllocations (parity with Django tests)", () => {
  it("01: optimal mixing across 3 classes on 2 capacity-3 benches", () => {
    const benches = [makeBench(1, 1, "Room 101", 1, 3), makeBench(2, 1, "Room 101", 2, 3)];
    const students = [
      ...makeStudents(1n, "8", "A", 2, 1),
      ...makeStudents(2n, "9", "A", 2, 3),
      ...makeStudents(3n, "10", "A", 2, 5),
    ];

    const plan = planClassMixedAllocations(students, benches);
    expect(plan.assignments).toHaveLength(6);
    expect(plan.sameClassBenches).toBe(0);
    expect(plan.mixingNote).toContain("Optimal mixing achieved");
    validateAllocationPlan(students, benches, plan.assignments);

    for (const benchId of [1n, 2n]) {
      const classes = new Set(
        plan.assignments
          .filter((a) => a.benchId === benchId)
          .map((a) => students.find((s) => s.id === a.studentId)!.schoolClassId)
      );
      expect(classes.size).toBe(3);
    }
  });

  it("02: single registered student gets seat 1 (Left)", () => {
    const benches = [makeBench(1, 1, "Room 101", 1, 3)];
    const students = makeStudents(1n, "8", "A", 1, 1);
    const plan = planClassMixedAllocations(students, benches);
    expect(plan.assignments).toHaveLength(1);
    expect(plan.assignments[0].seatNumber).toBe(1);
    validateAllocationPlan(students, benches, plan.assignments);
  });

  it("03: odd number of students leaves trailing empty seat", () => {
    const benches = [
      makeBench(1, 1, "Room 101", 1, 2),
      makeBench(2, 1, "Room 101", 2, 2),
      makeBench(3, 1, "Room 101", 3, 2),
    ];
    const students = [
      ...makeStudents(1n, "8", "A", 3, 1),
      ...makeStudents(2n, "9", "A", 2, 4),
    ];
    const plan = planClassMixedAllocations(students, benches);
    expect(plan.assignments).toHaveLength(5);
    validateAllocationPlan(students, benches, plan.assignments);
  });

  it("04: capacity 1 uses Left seat only", () => {
    const benches = [
      makeBench(1, 1, "Single", 1, 1),
      makeBench(2, 1, "Single", 2, 1),
      makeBench(3, 1, "Single", 3, 1),
    ];
    const students = makeStudents(1n, "8", "A", 3, 1);
    const plan = planClassMixedAllocations(students, benches);
    expect(new Set(plan.assignments.map((a) => a.seatNumber))).toEqual(new Set([1]));
  });

  it("05: capacity 2 uses Left and Middle seats", () => {
    const benches = [makeBench(1, 1, "Double", 1, 2), makeBench(2, 1, "Double", 2, 2)];
    const students = [
      ...makeStudents(1n, "8", "A", 2, 1),
      ...makeStudents(2n, "9", "A", 2, 3),
    ];
    const plan = planClassMixedAllocations(students, benches);
    expect(new Set(plan.assignments.map((a) => a.seatNumber))).toEqual(new Set([1, 2]));
  });

  it("06: capacity 3 uses all three seat positions", () => {
    const benches = [makeBench(1, 1, "Triple", 1, 3)];
    const students = [
      ...makeStudents(1n, "8", "A", 1, 1),
      ...makeStudents(2n, "9", "A", 1, 2),
      ...makeStudents(3n, "10", "A", 1, 3),
    ];
    const plan = planClassMixedAllocations(students, benches);
    expect(new Set(plan.assignments.map((a) => a.seatNumber))).toEqual(new Set([1, 2, 3]));
  });

  it("07: single class reports mathematical impossibility honestly", () => {
    const benches = [makeBench(1, 1, "Room 101", 1, 3)];
    const students = makeStudents(1n, "8", "A", 3, 1);
    const plan = planClassMixedAllocations(students, benches);
    expect(plan.sameClassBenches).toBe(1);
    expect(plan.mixingNote).toContain("single class");
  });

  it("08: uneven class counts apply best-effort mixing", () => {
    const benches = [
      makeBench(1, 1, "Room 101", 1, 2),
      makeBench(2, 1, "Room 101", 2, 2),
      makeBench(3, 1, "Room 101", 3, 2),
      makeBench(4, 1, "Room 101", 4, 2),
    ];
    const students = [
      ...makeStudents(1n, "8", "A", 6, 1),
      ...makeStudents(2n, "9", "A", 2, 7),
    ];
    const plan = planClassMixedAllocations(students, benches);
    expect(plan.assignments).toHaveLength(8);
    expect(plan.sameClassBenches).toBe(2);
    expect(plan.mixingNote).toContain("Best possible mixing");
    validateAllocationPlan(students, benches, plan.assignments);
  });

  it("09: validateAllocationPlan rejects duplicate student or seat", () => {
    const benches = [makeBench(1, 1, "R1", 1, 2)];
    const students = makeStudents(1n, "8", "A", 2, 1);
    expect(() =>
      validateAllocationPlan(students, benches, [
        { studentId: 1n, benchId: 1n, roomId: 1n, seatNumber: 1 },
        { studentId: 1n, benchId: 1n, roomId: 1n, seatNumber: 2 },
      ])
    ).toThrow(AllocationError);

    expect(() =>
      validateAllocationPlan(students, benches, [
        { studentId: 1n, benchId: 1n, roomId: 1n, seatNumber: 1 },
        { studentId: 2n, benchId: 1n, roomId: 1n, seatNumber: 1 },
      ])
    ).toThrow(AllocationError);
  });
});
