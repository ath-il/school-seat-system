export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface SchoolClassDTO {
  id: string;
  className: string;
  section: string;
  label: string;
  studentCount: number;
}

export type StudentIdentificationMode = "full" | "quick";

export interface StudentDTO {
  id: string;
  name: string | null;
  displayName: string;
  identificationMode: StudentIdentificationMode;
  rollNumber: string;
  schoolClassId: string;
  classLabel: string;
}

export interface RoomDTO {
  id: string;
  roomName: string;
  benchCount: number;
  totalCapacity: number;
}

export interface BenchDTO {
  id: string;
  roomId: string;
  roomName: string;
  benchNumber: number;
  capacity: number;
  normalCapacity?: number;
  hasOverride?: boolean;
  seatPositionsLabel: string;
}

export interface BenchOverrideDTO {
  benchId: string;
  roomId: string;
  roomName: string;
  benchNumber: number;
  normalCapacity: number;
  overrideCapacity: number | null;
  effectiveCapacity: number;
  hasOverride: boolean;
  seatPositionsLabel: string;
}

export type AllocationStatus = "not_allocated" | "partial" | "allocated";

export interface ExamDTO {
  id: string;
  subject: string;
  examDate: string;
  startTime: string;
  endTime: string;
  session: string | null;
  eligibleClassIds: string[];
  eligibleClassLabels: string[];
  registeredCount: number;
  allocatedCount: number;
}

export interface TimetableExamSummaryDTO {
  exam: ExamDTO;
  eligibleClasses: Array<{
    id: string;
    label: string;
    studentCount: number;
  }>;
  eligibleStudentCount: number;
  registeredCount: number;
  unregisteredEligibleCount: number;
  hasConflict: boolean;
  conflictReasons: string[];
}

export interface TimetableSessionSummaryDTO {
  examDate: string;
  session: string;
  exams: TimetableExamSummaryDTO[];
  totalEligibleStudents: number;
  totalUniqueStudents: number;
  totalRoomCapacity: number;
  capacityShortage: number;
  conflicts: string[];
}

export interface ExamOverviewRowDTO {
  exam: ExamDTO;
  registeredCount: number;
  allocatedCount: number;
  unallocatedCount: number;
  availableSeats: number;
  totalCapacity: number;
  status: AllocationStatus;
  statusLabel: string;
}

export interface DashboardSummaryDTO {
  totalClasses: number;
  totalStudents: number;
  totalRooms: number;
  totalBenches: number;
  totalExams: number;
  totalCapacity: number;
  totalRegisteredEntries: number;
  totalAllocatedEntries: number;
  totalUnallocatedEntries: number;
  examRows: ExamOverviewRowDTO[];
}

export interface RegistrationRowDTO {
  id: string;
  examId: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  schoolClassId: string;
  classLabel: string;
}

export interface RoomUtilizationDTO {
  room: RoomDTO;
  benchCount: number;
  capacity: number;
  occupied: number;
  empty: number;
  utilizationPct: number;
}

export interface ExamAllocationSummaryDTO {
  status: AllocationStatus;
  statusLabel: string;
  totalRegistered: number;
  totalAllocated: number;
  totalCapacity: number;
  availableSeats: number;
  shortage: number;
  unallocatedCount: number;
  unallocatedStudents: StudentDTO[];
  sameClassBenches: number;
  numClasses: number;
  mixingNote: string;
  roomUtilization: RoomUtilizationDTO[];
}

export type SeatSlotState = "occupied" | "empty" | "filtered_out" | "unavailable";

export interface SeatSlotDTO {
  seatNumber: 1 | 2 | 3;
  label: string;
  state: SeatSlotState;
  allocation: {
    id: string;
    studentId: string;
    studentName: string;
    rollNumber: string;
    schoolClassId: string;
    classLabel: string;
  } | null;
}

export interface RoomChartBenchDTO {
  bench: BenchDTO;
  seats: SeatSlotDTO[];
  hasSameClass: boolean;
}

export interface RoomChartDTO {
  room: RoomDTO;
  benches: RoomChartBenchDTO[];
  totalCapacity: number;
  occupiedCount: number;
  emptyCount: number;
  matchingCount: number;
}

export interface AllocationPreviewAssignmentDTO {
  studentId: string;
  studentName: string;
  rollNumber: string;
  classLabel: string;
  benchId: string;
  roomId: string;
  roomName: string;
  benchNumber: number;
  benchCapacity: number;
  seatNumber: 1 | 2 | 3;
}

export interface AllocationPreviewDTO {
  assignments: AllocationPreviewAssignmentDTO[];
  benches: Array<{
    id: string;
    roomId: string;
    roomName: string;
    benchNumber: number;
    capacity: number;
  }>;
  totalRegistered: number;
  totalCapacity: number;
  emptySeats: number;
  roomsUsed: number;
  benchesUsed: number;
  sameClassBenches: number;
  numClasses: number;
  mixingNote: string;
}

export interface GenerateAllocationResultDTO {
  createdCount: number;
  totalRegistered: number;
  totalCapacity: number;
  emptySeats: number;
  roomsUsed: number;
  benchesUsed: number;
  sameClassBenches: number;
  numClasses: number;
  mixingNote: string;
}

export interface ApiErrorResponse {
  error: string;
  code: string;
  fieldErrors?: Record<string, string[]>;
}
