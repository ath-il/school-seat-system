import { describe, expect, it } from "vitest";
import {
  buildSeatingChartPdf,
  buildStudentAllocationListPdf,
} from "@/server/services/pdf.service";
import type {
  ExamAllocationSummaryDTO,
  ExamDTO,
  RoomChartDTO,
} from "@/types/dto";

const exam: ExamDTO = {
  id: "1",
  subject: "Science & Tech <Lab>",
  examDate: "2026-12-30",
  startTime: "09:00",
  endTime: "11:00",
  session: "Morning",
  eligibleClassIds: [],
  eligibleClassLabels: [],
  registeredCount: 2,
  allocatedCount: 2,
};

const summary: ExamAllocationSummaryDTO = {
  status: "allocated",
  statusLabel: "Allocated",
  totalRegistered: 2,
  totalAllocated: 2,
  totalCapacity: 3,
  availableSeats: 1,
  shortage: 0,
  unallocatedCount: 0,
  unallocatedStudents: [],
  sameClassBenches: 0,
  numClasses: 2,
  mixingNote: "Optimal mixing achieved.",
  roomUtilization: [],
};

const roomsData: RoomChartDTO[] = [
  {
    room: { id: "1", roomName: "Hall A & B", benchCount: 1, totalCapacity: 2 },
    totalCapacity: 2,
    occupiedCount: 2,
    emptyCount: 0,
    matchingCount: 2,
    benches: [
      {
        bench: {
          id: "1",
          roomId: "1",
          roomName: "Hall A & B",
          benchNumber: 1,
          capacity: 2,
          seatPositionsLabel: "Left, Middle",
        },
        hasSameClass: false,
        seats: [
          {
            seatNumber: 1,
            label: "Left",
            state: "occupied",
            allocation: {
              id: "1",
              studentId: "1",
              studentName: "Aarav & Sons",
              rollNumber: "1",
              schoolClassId: "1",
              classLabel: "8 A",
            },
          },
          {
            seatNumber: 2,
            label: "Middle",
            state: "occupied",
            allocation: {
              id: "2",
              studentId: "2",
              studentName: "Diya <Star>",
              rollNumber: "2",
              schoolClassId: "2",
              classLabel: "9 B",
            },
          },
          {
            seatNumber: 3,
            label: "Right",
            state: "unavailable",
            allocation: null,
          },
        ],
      },
    ],
  },
];

describe("PDF exports with special characters", () => {
  it("builds a valid landscape seating chart PDF", async () => {
    const buf = await buildSeatingChartPdf(exam, roomsData, summary);
    expect(buf.subarray(0, 4).toString("ascii")).toBe("%PDF");
    expect(buf.length).toBeGreaterThan(500);
  });

  it("builds a valid portrait student allocation list PDF", async () => {
    const buf = await buildStudentAllocationListPdf(
      exam,
      [
        {
          roomName: "Hall A & B",
          benchNumber: 1,
          seatNumber: 1,
          rollNumber: "1",
          studentName: "Aarav & Sons",
          classLabel: "8 A",
        },
      ],
      "Hall A & B"
    );
    expect(buf.subarray(0, 4).toString("ascii")).toBe("%PDF");
    expect(buf.length).toBeGreaterThan(500);
  });
});
