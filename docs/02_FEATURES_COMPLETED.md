# 02 — Features Completed

All modules below are implemented in the repository source code (`core/`). Automated test verification is tracked in [08_TESTING_AND_VALIDATION.md](./08_TESTING_AND_VALIDATION.md).

---

## A. Dashboard & Reports
- **URL:** `/` (`dashboard`)
- **View:** `core.views.dashboard`
- **Template:** `core/templates/core/dashboard.html`
- **Features:**
  - Displays 8 database-backed stat cards:
    - Total Students, Total Classes, Total Rooms, Total Benches
    - Seating Capacity (`Sum(Bench.capacity)`)
    - Total Exams, Total Registrations (`ExamRegistration.objects.count()`)
    - Allocated / Unallocated counts across exams
  - Displays an **Exam Allocation Overview** table (up to 8 most recent exams) with Registered, Allocated, Unallocated, Available Seats, Status badge, and quick action buttons (`Register`, `Allocate`, `Chart`).

## B. Class Management (CRUD)
- **URLs:** `/classes/`, `/classes/add/`, `/classes/edit/<id>/`, `/classes/delete/<id>/`
- **Features:** Add/edit/list/delete `SchoolClass`, displays annotated student count per class, case-insensitive duplicate `(class_name, section)` check in `SchoolClass.clean()`, graceful `ProtectedError` message on delete when students exist.

## C. Student Management (CRUD + Search & Filter)
- **URLs:** `/students/`, `/students/add/`, `/students/edit/<id>/`, `/students/delete/<id>/`
- **Features:** Search by name or roll number (`?q=`), filter by class (`?class_id=`), sorted listing, unique `(school_class, roll_number)` enforced by DB and now visibly shown via `form.non_field_errors` in `student_form.html`.

## D. Room Management (CRUD)
- **URLs:** `/rooms/`, `/rooms/add/`, `/rooms/edit/<id>/`, `/rooms/delete/<id>/`
- **Features:** Add/edit/list/delete `Room`, shows annotated bench count and total room seating capacity, graceful `ProtectedError` message when deleting a room that contains benches.

## E. Bench Management (CRUD + Room Filter)
- **URLs:** `/benches/`, `/benches/add/`, `/benches/edit/<id>/`, `/benches/delete/<id>/`
- **Features:** Filter benches by room (`?room_id=`), displays displayed total capacity, seat positions used (`Left`, `Left, Middle`, `Left, Middle, Right`), validates `bench_number >= 1` and `1 <= capacity <= 3`, graceful `ProtectedError` handling when deleting a bench with allocations.

## F. Exam Management (CRUD + Search & Filter)
- **URLs:** `/exams/`, `/exams/add/`, `/exams/edit/<id>/`, `/exams/delete/<id>/`
- **Features:** Search by subject (`?q=`), filter by date (`?date=YYYY-MM-DD`, safely ignoring invalid date values with a warning message), shows Registered & Allocated badges, action buttons for `Manage Students`, `Allocation`, `Chart`, `Edit`, `Delete`. Validates `end_time > start_time` in `Exam.clean()`.

## G. Exam Registration
- **URLs:** `/registrations/` (`registration_index`), `/exams/<exam_id>/registrations/` (`registration_manage`), `/exams/<exam_id>/registrations/remove/<registration_id>/` (`registration_remove`)
- **Features:**
  - Dedicated sidebar **Registrations** index listing all exams with registered counts.
  - Registration manage page shows Registered / Capacity / Unregistered summary cards, capacity warning banner when registered > capacity, unregistered student checkbox list with **Select All** / **Clear** buttons, error display (`form.students.errors` and `form.non_field_errors`), `{% empty %}` state, transactional bulk `get_or_create`, and duplicate prevention.
  - `POST`-only removal deletes the registration **and** any linked `Allocation` for that student/exam inside `transaction.atomic()` so allocations remain consistent.

## H. Automatic Seating Allocation & Class Mixing
- **Service Module:** `core/services/allocation.py`
- **Seat Convention:** `1 = Left`, `2 = Middle`, `3 = Right`
  - Capacity `1` → `[1]` (Left)
  - Capacity `2` → `[1, 2]` (Left, Middle)
  - Capacity `3` → `[1, 2, 3]` (Left, Middle, Right)
- **Class Mixing Logic:**
  - Groups registered students by `SchoolClass` and sorts each class naturally by roll number (`"2"` before `"10"`).
  - Iterates benches ordered by `(room.room_name, bench_number)` and assigns seats preferring a student from the **largest remaining class not already on the current bench**.
  - Falls back cleanly when perfect mixing is mathematically impossible and returns an honest `mixing_note` explaining whether optimal mixing was achieved, a single class was registered, or uneven counts forced same-class seating.
- **Safety Guarantees:**
  - Checks for empty registrations, empty benches, invalid capacities, and insufficient total capacity **before** modifying any DB rows.
  - Runs inside `transaction.atomic()` with `Exam.objects.select_for_update()`.
  - Prevents duplicate student allocations and duplicate bench seats in memory **and** via DB unique constraints.
  - Catches `IntegrityError` cleanly so no partial allocation is ever persisted.

## I. Allocation Management
- **URLs:** `/allocations/` (`allocation_index`), `/exams/<exam_id>/allocation/` (`allocation_manage`), plus `POST`-only endpoints `generate/`, `regenerate/`, `clear/`.
- **Features:**
  - Status badge (`Not Allocated`, `Partially Allocated`, `Allocated`).
  - Cards for Registered / Allocated, Unallocated Students, Available / Total Capacity.
  - Capacity shortage alert and class-mixing summary banner.
  - Optional room checkboxes to restrict allocation to selected rooms (leave unchecked to use all rooms).
  - Confirmation prompts for **Regenerate** and **Clear** actions.
  - Lists any unallocated students and displays a **Room Utilization Summary** table with progress bars and per-room PDF links.

## J. Room-wise Seating Chart
- **URL:** `/exams/<exam_id>/seating-chart/` (`seating_chart`)
- **Template:** `core/templates/core/seating_chart.html`
- **Features:**
  - Built directly from database `Allocation` rows (no dummy data).
  - Groups by room, ordered by bench number and seat positions `1..3`.
  - Clearly distinguishes **Occupied**, **Empty**, **Not Available** (when bench capacity < 3), and **Filtered Out** states.
  - Flags benches containing same-class pairs with a badge.
  - Supports **Room** (`?room_id=`) and **Class** (`?class_id=`) filters.

## K. Print & PDF Export
- **Service Module:** `core/services/pdf_export.py` (uses ReportLab `5.2.0`)
- **URLs:**
  - `/exams/<exam_id>/seating-chart/pdf/` (`seating_chart_pdf`, supports `?room_id=` and `?class_id=`)
  - `/exams/<exam_id>/allocation/student-list/pdf/` (`allocation_student_list_pdf`, supports `?room_id=` and `?class_id=`)
- **Features:**
  - Browser printing via `window.print()` with `@media print` CSS hiding sidebar, topbar, filters, and buttons, and breaking pages cleanly per room.
  - Landscape A4 **Seating Chart PDF** (one room per page, heading, subject/date/time, occupied/capacity counts, `Bench | Seat 1 — Left | Seat 2 — Middle | Seat 3 — Right`).
  - Portrait A4 **Student Allocation List PDF** (full exam or single room-wise list).
  - User strings are escaped with `xml.sax.saxutils.escape` so characters like `&`, `<`, or `>` in names/subjects never break PDF generation.

## L. Validation, Reliability & Admin Improvements
- Added `clean()` validation methods to `SchoolClass`, `Bench`, `Exam`, and `Allocation` (zero breaking DB migrations).
- Added Bootstrap 5 widget styling helper in `core/forms.py` and `.strip()` cleanup on text fields.
- Handled `ProtectedError` gracefully in `class_delete`, `room_delete`, and `bench_delete`.
- Added dynamic active sidebar highlighting and dismissible Django `messages` alerts in `base.html`.
- Upgraded `core/admin.py` with `list_display`, `list_filter`, `search_fields`, and `ordering`.
