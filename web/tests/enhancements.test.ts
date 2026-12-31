import { describe, expect, it } from "vitest";
import {
  allocationConfirmSchema,
  benchOverrideSchema,
  examClassesSchema,
  examSchema,
  quickStudentBulkSchema,
  quickStudentSchema,
} from "@/lib/validation/schemas";
import { timesOverlap } from "@/server/services/timetable.service";
import { AllocationError } from "@/lib/errors";
import { expandBenchRange, expandRollRange } from "@/lib/range-parser";
import { validateAllocationPlan } from "@/server/services/allocation-planner";

describe("Quick Student Identification validation", () => {
  it("accepts valid roll number and class ID without name", () => {
    const parsed = quickStudentSchema.safeParse({
      rollNumber: " 12 ",
      schoolClassId: "3",
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.rollNumber).toBe("12");
      expect(parsed.data.schoolClassId).toBe("3");
    }
  });

  it("rejects missing roll number or invalid class ID", () => {
    expect(
      quickStudentSchema.safeParse({ rollNumber: "  ", schoolClassId: "1" })
        .success
    ).toBe(false);
    expect(
      quickStudentSchema.safeParse({ rollNumber: "12", schoolClassId: "abc" })
        .success
    ).toBe(false);
  });

  it("allows same roll number in different classes inside a bulk batch", () => {
    const parsed = quickStudentBulkSchema.safeParse({
      entries: [
        { rollNumber: "12", schoolClassId: "1" },
        { rollNumber: "12", schoolClassId: "2" },
      ],
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects empty bulk batch", () => {
    expect(quickStudentBulkSchema.safeParse({ entries: [] }).success).toBe(
      false
    );
  });
});

describe("Exam-specific bench capacity override validation", () => {
  it("accepts override capacities 1, 2, and 3", () => {
    for (const cap of [1, 2, 3]) {
      expect(
        benchOverrideSchema.safeParse({ benchId: "10", overrideCapacity: cap })
          .success
      ).toBe(true);
    }
  });

  it("rejects override capacities outside 1..3", () => {
    expect(
      benchOverrideSchema.safeParse({ benchId: "10", overrideCapacity: 0 })
        .success
    ).toBe(false);
    expect(
      benchOverrideSchema.safeParse({ benchId: "10", overrideCapacity: 4 })
        .success
    ).toBe(false);
  });

  it("rejects allocation exceeding effective (overridden) bench capacity", () => {
    expect(() =>
      validateAllocationPlan(
        [
          {
            id: 1n,
            name: "Roll 1",
            rollNumber: "1",
            schoolClassId: 1n,
            className: "10",
            section: "A",
          },
          {
            id: 2n,
            name: "Roll 2",
            rollNumber: "2",
            schoolClassId: 2n,
            className: "9",
            section: "B",
          },
        ],
        [
          {
            id: 10n,
            roomId: 1n,
            roomName: "Room 101",
            benchNumber: 1,
            capacity: 1, // overridden down from 3 to 1
          },
        ],
        [
          { studentId: 1n, benchId: 10n, roomId: 1n, seatNumber: 1 },
          { studentId: 2n, benchId: 10n, roomId: 1n, seatNumber: 2 },
        ]
      )
    ).toThrow(AllocationError);
  });
});

describe("Timetable overlap & eligibility validation", () => {
  it("detects overlapping time intervals correctly", () => {
    expect(timesOverlap("09:00", "11:00", "10:00", "12:00")).toBe(true);
    expect(timesOverlap("09:00", "11:00", "11:00", "13:00")).toBe(false);
    expect(timesOverlap("13:00", "15:00", "09:00", "11:00")).toBe(false);
  });

  it("accepts optional session and classIds on examSchema", () => {
    expect(
      examSchema.safeParse({
        subject: "Physics",
        examDate: "2026-12-30",
        startTime: "09:00",
        endTime: "11:00",
        session: "Morning",
        classIds: ["1", "2"],
      }).success
    ).toBe(true);
  });

  it("validates examClassesSchema", () => {
    expect(examClassesSchema.safeParse({ classIds: ["1", "2"] }).success).toBe(
      true
    );
    expect(examClassesSchema.safeParse({ classIds: ["bad"] }).success).toBe(
      false
    );
  });
});

describe("Allocation confirm payload validation", () => {
  it("accepts valid assignments array", () => {
    expect(
      allocationConfirmSchema.safeParse({
        replaceExisting: true,
        assignments: [
          { studentId: "1", benchId: "10", seatNumber: 1 },
          { studentId: "2", benchId: "10", seatNumber: 2 },
        ],
      }).success
    ).toBe(true);
  });

  it("rejects empty assignments or out-of-range seat numbers", () => {
    expect(
      allocationConfirmSchema.safeParse({ assignments: [] }).success
    ).toBe(false);
    expect(
      allocationConfirmSchema.safeParse({
        assignments: [{ studentId: "1", benchId: "10", seatNumber: 4 }],
      }).success
    ).toBe(false);
  });
});

describe("Range parser for quick roll numbers and benches", () => {
  it("expands roll number range 1-45 automatically", () => {
    const res = expandRollRange("1-45");
    expect(res.error).toBeUndefined();
    expect(res.values).toHaveLength(45);
    expect(res.values[0]).toBe("1");
    expect(res.values[44]).toBe("45");
  });

  it("supports mixed ranges, lists, and zero padding", () => {
    expect(expandRollRange("1-3, 5, 8-9").values).toEqual([
      "1",
      "2",
      "3",
      "5",
      "8",
      "9",
    ]);
    expect(expandRollRange("01-03").values).toEqual(["01", "02", "03"]);
  });

  it("rejects reversed roll ranges", () => {
    expect(expandRollRange("45-1").error).toBeDefined();
  });

  it("expands bench ranges like 1-10 and deduplicates", () => {
    const res = expandBenchRange("1-5, 3, 8-10");
    expect(res.error).toBeUndefined();
    expect(res.values).toEqual([1, 2, 3, 4, 5, 8, 9, 10]);
  });

  it("rejects invalid bench range inputs", () => {
    expect(expandBenchRange("0-5").error).toBeDefined();
    expect(expandBenchRange("10-2").error).toBeDefined();
    expect(expandBenchRange("abc").error).toBeDefined();
  });
});
