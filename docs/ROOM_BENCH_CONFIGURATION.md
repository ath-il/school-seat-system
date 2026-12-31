# Room and Bench Configuration

## Purpose
Provides an efficient room-selected workspace to view, add, edit, and remove benches with individual seating capacities (`1`, `2`, or `3` students) while seeing live total room capacity.

## Existing Implementation
`core_room` and `core_bench` already enforce unique room names, unique `(room_id, bench_number)`, and a PostgreSQL `CHECK (capacity >= 1 AND capacity <= 3)` constraint.

## Architecture & Changes
- Reuses existing `Room` and `Bench` models and APIs (`/api/rooms`, `/api/benches`).
- Added `src/components/modules/room-bench-manager.tsx`, embedded on `/benches?roomId=<id>`.
- Updated `/rooms` action label to **Configure Benches** linking directly to `/benches?roomId=<id>`.

## Validation Rules
- Bench capacity strictly restricted to `1`, `2`, or `3`.
- Reducing capacity below an already-allocated `seat_number` is rejected.
- Deleting a bench with existing allocations is blocked with `ProtectedDeleteError` (`409`).

## Known Limitations
- Bulk bench creation (e.g., add 20 benches at once) is not yet exposed in the inline form.
