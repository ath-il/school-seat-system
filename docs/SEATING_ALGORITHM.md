# Seating Algorithm & Allocation Workflow

## Purpose
Enhances the existing deterministic greedy class-mixing seating baseline to respect exam-specific bench capacity overrides, support both full and quick-identified students, provide a preview with manual seat swaps, and persist confirmed allocations atomically.

## Key Capabilities
- **Effective Capacity:** Every bench's capacity for an exam is resolved as `override_capacity ?? bench.capacity` using `core_exambenchoverride`.
- **Preview Before Save:** `POST /api/exams/[id]/allocations/preview` runs `planClassMixedAllocations` and `validateAllocationPlan` without writing to the database.
- **Manual Adjustments:** Staff can swap any two students' seat assignments in the preview UI before committing.
- **Atomic Commit:** `POST /api/exams/[id]/allocations/confirm` re-validates every invariant (no duplicates, valid seat range against effective capacity, every registered student assigned) and saves inside a PostgreSQL transaction with `SELECT id FROM core_exam WHERE id = $1 FOR UPDATE`.

## Future Optimization Boundary
- `src/server/services/optimization-client.ts` is preserved untouched as the typed REST/JSON boundary for a future Python FastAPI + Google OR-Tools CP-SAT microservice.
- No Python backend or OR-Tools dependency was added.

## Testing
- Covered by `web/tests/allocation-planner.test.ts` and `web/tests/enhancements.test.ts`.
