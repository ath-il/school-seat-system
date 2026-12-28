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

export interface StudentDTO {
  id: string;
  name: string;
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
  seatPositionsLabel: string;
}

export type AllocationStatus = "not_allocated" | "partial" | "allocated";

export interface ExamDTO {
  id: string;
  subject: string;
  examDate: string;
  startTime: string;
  endTime: string;
  registeredCount: number;
  allocatedCount: number;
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
