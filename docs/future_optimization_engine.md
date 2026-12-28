# Future Optimization Engine (Python + Google OR-Tools)

This document defines the **interface contract** between the Next.js application (`web/`) and a future standalone Python optimization microservice for research-oriented examination seating allocation.

> **Scope Notice:** No OR-Tools algorithms, graph coloring solvers, or multi-objective optimization pipelines are implemented during the initial migration. Only this clean architectural boundary is prepared now.

---

## 1. Planned Architecture

```text
Next.js (web/)                       Python Optimization Service (future: optimization-service/)
──────────────────────               ──────────────────────────────────────────────────────────
1. Loads Exam, Students,             FastAPI + Pydantic + Google OR-Tools CP-SAT
   Rooms & Benches from PG           • Constraint Programming (hard rules: capacity, no dupes,
2. Builds JSON SolveRequest            no same-class neighbors, conflict graph edges)
3. POST /v1/optimize  ────────────▶  • Multi-objective optimization (minimize same-class pairs,
   (X-API-Key header, timeout)         balance room utilization, spread across halls)
4. Receives SolveResponse ◀────────  • Returns assignments, objective score, solver stats,
5. Validates invariants in TS          feasibility status & optimality gap
6. Writes atomically to PG
   (only after ALL checks pass!)
```

**Why keep Next.js as the sole writer to PostgreSQL?**
- Guarantees zero partial/invalid writes (Next.js validates every returned seat against `ExamRegistration` and `Bench.capacity` inside `prisma.$transaction`).
- Keeps the Python service stateless, easy to benchmark reproducibly, and isolated from web authentication.

---

## 2. Planned REST/JSON Contract

### `POST /v1/optimize`

**Headers:** `Content-Type: application/json`, `X-API-Key: <shared-secret>`

**Request Body:**
```json
{
  "requestId": "uuid-v4",
  "examId": "1",
  "strategy": "cp_sat",
  "timeLimitSeconds": 30,
  "students": [
    { "id": "10", "rollNumber": "1", "classId": "1", "classLabel": "10 A" }
  ],
  "benches": [
    { "id": "5", "roomId": "2", "roomName": "Room 101", "benchNumber": 1, "capacity": 3 }
  ],
  "objectives": {
    "avoidSameClassOnBenchWeight": 100,
    "avoidSameClassAdjacentWeight": 50,
    "balanceRoomsWeight": 10
  },
  "constraints": {
    "disallowSameClassOnBenchIfPossible": true,
    "seed": 42
  }
}
```

**Response Body:**
```json
{
  "requestId": "uuid-v4",
  "status": "OPTIMAL",
  "algorithmVersion": "ortools-cp-sat-0.1",
  "solveTimeMs": 142,
  "objectiveValue": 0,
  "assignments": [
    { "studentId": "10", "benchId": "5", "seatNumber": 1 }
  ],
  "metrics": {
    "sameClassBenches": 0,
    "roomsUsed": 1,
    "benchesUsed": 1,
    "emptySeats": 2,
    "mixingNote": "Optimal mixing achieved."
  }
}
```

### Possible `status` Values
- `OPTIMAL` — Proven optimal solution found.
- `FEASIBLE` — Valid solution found within time limit (may not be proven optimal).
- `INFEASIBLE` — Hard constraints cannot be satisfied simultaneously.
- `TIMEOUT` / `ERROR` — Solver timed out or failed; Next.js safely keeps existing allocations untouched.

---

## 3. Research & Experimental Readiness (Future Phases)

When you begin research experiments later, you can optionally add dedicated experiment tables (separate from existing `core_*` tables!) to record:
- Solver name (`greedy_baseline`, `cp_sat`, `graph_coloring`, etc.), hyperparameters & random seed.
- Runtime (`solveTimeMs`), objective value, optimality gap, conflict counts, and room balance metrics.
- Side-by-side comparison exports (CSV/JSON) against the migrated **greedy class-mixing baseline** (`allocation.service.ts`).
