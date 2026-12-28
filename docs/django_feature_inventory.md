# Django Feature Inventory

Complete inventory of the existing Django application (`config/` + `core/`) at commit `9b36056` that must be preserved in the Next.js migration.

---

## 1. Status Overview

All 8 functional areas in the repository are **implemented and tested** (28 passing Django tests per [`docs/legacy-django/08_TESTING_AND_VALIDATION.md`](./legacy-django/08_TESTING_AND_VALIDATION.md)).

| # | Module | Django Status | Next.js Target Status |
| --- | --- | --- | --- |
| 1 | Dashboard & Reports | Completed | Migrate in Phase 7 |
| 2 | Class Management (CRUD) | Completed | Migrate in Phase 7 |
| 3 | Student Management (CRUD + Search/Filter) | Completed | Migrate in Phase 7 |
| 4 | Room Management (CRUD) | Completed | Migrate in Phase 7 |
| 5 | Bench Management (CRUD + Room Filter) | Completed | Migrate in Phase 7 |
| 6 | Exam Management (CRUD + Search/Date Filter) | Completed | Migrate in Phase 7 |
| 7 | Exam Registration (Bulk Add + Atomic Remove) | Completed | Migrate in Phase 7 |
| 8 | Automatic Allocation, Seating Chart & PDF Export | Completed (`9b36056`) | Migrate in Phase 7 (approved) |
| 9 | Authentication & Authorization | **Only `/admin/`** (custom views open) | **New in Phase 6** (Auth.js + `auth_user`) |

---

## 2. Route-by-Route Inventory (`core/urls.py` — 33 Routes)

### Dashboard
- `GET /` (`dashboard`) — 8 KPI cards (`total_classes`, `total_students`, `total_rooms`, `total_benches`, `total_capacity`, `total_exams`, `total_registered_entries`, `total_allocated_entries`, `total_unallocated_entries`) + top 8 most recent exams overview table (`Registered`, `Allocated`, `Unallocated`, `Available Seats`, status badge `Not Allocated` / `Partial` / `Allocated`, quick actions).

### Classes (`SchoolClass`)
- `GET /classes/` — List sorted by `(class_name, section)` with annotated `student_count`.
- `GET/POST /classes/add/` — Trim strings; reject case-insensitive duplicate `(class_name, section)`.
- `GET/POST /classes/edit/<id>/` — Same validation excluding self.
- `GET/POST /classes/delete/<id>/` — Confirmation dialog; catch `ProtectedError` if students exist and show friendly error.

### Students (`Student`)
- `GET /students/?q=&class_id=` — Search by `name` or `roll_number` (case-insensitive), filter by `school_class_id`, sorted by `(class_name, section, roll_number)`.
- `GET/POST /students/add/` — Trim `name`, `roll_number`; enforce unique `(school_class, roll_number)` with visible error.
- `GET/POST /students/edit/<id>/` — Same validation.
- `GET/POST /students/delete/<id>/` — Confirmation dialog; cascades `ExamRegistration` & `Allocation`.

### Rooms (`Room`)
- `GET /rooms/` — List sorted by `room_name` with annotated `bench_count` and `total_capacity`.
- `GET/POST /rooms/add/` — Trim `room_name`; enforce uniqueness.
- `GET/POST /rooms/edit/<id>/` — Same validation.
- `GET/POST /rooms/delete/<id>/` — Confirmation dialog; catch `ProtectedError` if benches exist.

### Benches (`Bench`)
- `GET /benches/?room_id=` — Filter by room, sorted by `(room_name, bench_number)`, show total displayed capacity + seat positions used (`1=Left`, `2=Left, Middle`, `3=Left, Middle, Right`).
- `GET/POST /benches/add/` — Validate `bench_number >= 1`, `1 <= capacity <= 3`, unique `(room, bench_number)`.
- `GET/POST /benches/edit/<id>/` — Same validation (also consider warning/checking if shrinking capacity below currently allocated `seat_number`).
- `GET/POST /benches/delete/<id>/` — Confirmation dialog; catch `ProtectedError` if allocations exist.

### Exams (`Exam`)
- `GET /exams/?q=&date=` — Search by `subject` (case-insensitive), filter by `exam_date` (`YYYY-MM-DD`; ignore invalid date with warning), show `registered_count` & `allocated_count` badges, ordered by `(-exam_date, start_time)`.
- `GET/POST /exams/add/` — Trim `subject`; validate `end_time > start_time`.
- `GET/POST /exams/edit/<id>/` — Same validation.
- `GET/POST /exams/delete/<id>/` — Confirmation dialog; cascades `ExamRegistration` & `Allocation`.

### Exam Registrations (`ExamRegistration`)
- `GET /registrations/` — Index table of all exams with registration counts & capacity.
- `GET/POST /exams/<exam_id>/registrations/` — Summary cards (`Registered`, `Capacity`, `Unregistered`), capacity warning banner if `registered > capacity`, bulk checkbox list of unregistered students with **Select All / Clear**, requires ≥1 student selected, transactional `get_or_create` skipping duplicates with accurate added/skipped feedback.
- `POST /exams/<exam_id>/registrations/remove/<registration_id>/` — **`POST`-only**; atomically deletes both `Allocation` (for that exam + student) **and** `ExamRegistration`.

### Automatic Seating Allocation, Seating Chart & PDF Export
- `GET /allocations/` — Index table of exams with allocation status & capacity.
- `GET /exams/<exam_id>/allocation/` — Status badge (`Not Allocated`, `Partially Allocated`, `Allocated`), KPI cards, shortage alert, mixing quality note, optional room checkboxes (empty = all rooms), unallocated students table, room utilization summary table with progress bars and per-room PDF links.
- `POST /exams/<exam_id>/allocation/generate/` — **`POST`-only** (GET returns 405); refuses if allocations already exist (`replace_existing=False`).
- `POST /exams/<exam_id>/allocation/regenerate/` — **`POST`-only**; validates **before** replacing existing allocations inside a transaction.
- `POST /exams/<exam_id>/allocation/clear/` — **`POST`-only**; deletes exam allocations atomically while keeping registrations intact.
- `GET /exams/<exam_id>/seating-chart/?room_id=&class_id=` — Room → Bench → Seats (`1..3`) grid distinguishing `occupied`, `empty`, `unavailable` (capacity `< 3`), and `filtered_out`; flags benches with same-class pairs; print-friendly layout (`@media print`).
- `GET /exams/<exam_id>/seating-chart/pdf/?room_id=&class_id=` — Landscape A4 PDF (one room per page, XML-escaped text).
- `GET /exams/<exam_id>/allocation/student-list/pdf/?room_id=&class_id=` — Portrait A4 PDF (full exam or single room).

---

## 3. Allocation Business Rules (`core/services/allocation.py`)

1. **Seat convention:** `1 = Left`, `2 = Middle`, `3 = Right`.
   - Capacity `1` → `[1]`
   - Capacity `2` → `[1, 2]`
   - Capacity `3` → `[1, 2, 3]`
2. **Natural roll-number sorting:** `"2"` sorts before `"10"` (numeric chunk split).
3. **Deterministic class-mixing heuristic:**
   - Group registered students by `school_class_id`.
   - Iterate benches ordered by `(room_name, bench_number)`.
   - For each valid seat position, pick from the class with the **most remaining students not already seated on that bench** (tie-break: `class_name`, `section`, `id`).
   - If every remaining student belongs to a class already on that bench, pick from the largest remaining class so no student is left unallocated, and increment `same_class_benches`.
4. **Honest mixing summary message:**
   - Single class → explains mixing is mathematically impossible.
   - `same_class_benches === 0` → optimal mixing achieved.
   - Otherwise → best possible mixing applied + exact count of benches with same-class students.
5. **Strict safety invariants (checked before any write):**
   - Reject if 0 registered students, 0 benches, invalid capacity, or `registered > total_capacity`.
   - Never delete prior allocations until planning & in-memory validation succeed.
   - Wrap delete + bulk insert inside a DB transaction (`SELECT ... FOR UPDATE` on the `core_exam` row).
   - Map unique constraint conflicts cleanly with zero partial writes.

---

## 4. Known Legacy Gaps Fixed During Migration

1. Custom views lacked login/authorization → Next.js adds Auth.js protection on all pages and APIs.
2. No pagination on lists → Next.js DataTable adds pagination alongside search and filters.
3. Inline `confirm()` browser popups → replaced with accessible shadcn/ui confirmation dialogs.
4. `settings.py` had inline `SECRET_KEY` and `DEBUG = True` → Next.js uses `.env.local` + strict env validation.
5. `bench_edit` didn't warn if reducing `capacity` below an existing allocation's `seat_number` → worth validating in the Next.js bench service!
