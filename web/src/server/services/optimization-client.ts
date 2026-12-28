import crypto from "crypto";
import type { GenerateAllocationResultDTO } from "@/types/dto";

/**
 * Typed client contract for the future Python Google OR-Tools CP-SAT optimization service.
 *
 * NOTE: The Python optimization microservice is intentionally NOT implemented during
 * this initial migration. When it is ready, `allocation.service.ts` can call
 * `requestExternalOptimization(...)` while continuing to validate invariants and write
 * atomically to PostgreSQL from Next.js.
 */

export interface OptimizationStudentInput {
  id: string;
  rollNumber: string;
  classId: string;
  classLabel: string;
}

export interface OptimizationBenchInput {
  id: string;
  roomId: string;
  roomName: string;
  benchNumber: number;
  capacity: number;
}

export interface OptimizationRequest {
  requestId: string;
  examId: string;
  strategy: "cp_sat" | "graph_coloring" | "multi_objective";
  timeLimitSeconds: number;
  students: OptimizationStudentInput[];
  benches: OptimizationBenchInput[];
  objectives: {
    avoidSameClassOnBenchWeight: number;
    avoidSameClassAdjacentWeight: number;
    balanceRoomsWeight: number;
  };
  constraints: {
    disallowSameClassOnBenchIfPossible: boolean;
    seed?: number;
  };
}

export interface OptimizationAssignment {
  studentId: string;
  benchId: string;
  seatNumber: 1 | 2 | 3;
}

export interface OptimizationResponse {
  requestId: string;
  status: "OPTIMAL" | "FEASIBLE" | "INFEASIBLE" | "TIMEOUT" | "ERROR";
  algorithmVersion: string;
  solveTimeMs: number;
  objectiveValue: number | null;
  assignments: OptimizationAssignment[];
  metrics: Pick<
    GenerateAllocationResultDTO,
    "sameClassBenches" | "roomsUsed" | "benchesUsed" | "emptySeats" | "mixingNote"
  >;
}

export function isOptimizationServiceConfigured(): boolean {
  return Boolean(process.env.OPTIMIZATION_SERVICE_URL?.trim());
}

export async function requestExternalOptimization(
  input: Omit<OptimizationRequest, "requestId">
): Promise<OptimizationResponse> {
  const baseUrl = process.env.OPTIMIZATION_SERVICE_URL?.trim();
  if (!baseUrl) {
    throw new Error(
      "OPTIMIZATION_SERVICE_URL is not configured. Using built-in greedy class-mixing allocator."
    );
  }

  const endpoint = `${baseUrl.replace(/\/+$/, "")}/v1/optimize`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const apiKey = process.env.OPTIMIZATION_SERVICE_API_KEY?.trim();
  if (apiKey) {
    headers["X-API-Key"] = apiKey;
  }

  const payload: OptimizationRequest = {
    ...input,
    requestId: crypto.randomUUID(),
  };

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    Math.max((input.timeLimitSeconds + 5) * 1000, 10_000)
  );

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`Optimization service returned HTTP ${res.status}`);
    }
    return (await res.json()) as OptimizationResponse;
  } finally {
    clearTimeout(timeout);
  }
}
