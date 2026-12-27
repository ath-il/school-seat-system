# 10 — Development Roadmap

A logical, incremental sequence from the current milestone (**Exam Registration**) to a complete, production-ready **SeatWise** application. Implement **one step at a time** and verify each step before moving to the next.

```mermaid
flowchart TD
    M0["Current Milestone: Through Exam Registration"] --> M1["Phase 1: Stabilization & Bug Fixes"]
    M1 --> M2["Phase 2: Automatic Seating Allocation Core"]
    M2 --> M3["Phase 3: Room-Wise Seating Chart & Regeneration"]
    M3 --> M4["Phase 4: Printing, PDF Export & Reports"]
    M4 --> M5["Phase 5: Automated Tests, Security & Deployment Prep"]
```

---

## Phase 1 — Stabilization & Quick Fixes (Before Allocation)
- Recreate a clean Python 3.12 virtual environment and slim down `requirements.txt` (or split dev/prod requirements).
- Add `{% if messages %}` support in `base.html`.
- Render `form.non_field_errors` in `student_form.html` and `form.students.errors` / `{% empty %}` in `registration_manage.html`.
- Handle `ProtectedError` gracefully in `class_delete`, `room_delete`, and `bench_delete`.
- Add validation for `Exam.end_time > Exam.start_time` and `Bench.bench_number >= 1` (and confirm whether to add a `UniqueConstraint` on `SchoolClass(class_name, section)`).
- Update sidebar navigation in `base.html` (dynamic active class, fix `Registrations` placeholder link).

## Phase 2 — Automatic Seating Allocation Core *(Next Milestone)*
- Confirm exact design decisions:
  - Seat position mapping for capacity `1`, `2`, and `3` (e.g., capacity `2` → `Left` + `Right` vs. `Left` + `Middle`).
  - Whether allocation uses **all** rooms/benches or allows selecting specific rooms per exam.
  - Fallback rule when one class dominates the registered count.
- Add `Allocation.clean()` validation (`seat_number <= bench.capacity` and student must be registered for the exam).
- Implement allocation service module (e.g., `core/services/allocation.py`) with:
  - Capacity check before allocating.
  - Class-wise mixing / interleaving algorithm.
  - Atomic database transaction (`transaction.atomic()`).
  - Duplicate prevention leveraging existing unique constraints.
- Add unit tests verifying capacity limits, mixing, duplicate prevention, and insufficient-capacity errors.

## Phase 3 — Seating Chart UI & Regeneration
- Wire up the **Seat Allocation** sidebar link and exam-level action button.
- Build room-wise seating chart view and template (`room` → `bench` → `seat` slots).
- Add safe `POST`-based **Regenerate Allocation** flow with confirmation prompt.
- Show summary banner: registered count, allocated count, total seats, empty seats.

## Phase 4 — Printing, PDF Export & Reports
- Add `@media print` stylesheet for clean browser printing of room-wise seating charts.
- Add PDF export per exam / per room using a single chosen library (e.g., `reportlab` or `xhtml2pdf`).
- Add summary statistics & reports (room utilization, class-wise distribution, unallocated warnings) and update dashboard counters.

## Phase 5 — Testing, Security & Polish
- Expand `core/tests.py` to cover all CRUD flows, constraints, registrations, allocations, and edge cases.
- Add authentication (`@login_required`) and login/logout pages for administrator views.
- Move `SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS`, and `TIME_ZONE` to environment variables (e.g., `.env` with `django-environ`, which is already installed).
- Unify form/table styling across all templates and add Bootstrap widget classes.
- Document deployment steps and verify backup/restore procedures.
