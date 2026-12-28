# 05 — Backend Documentation

The backend uses **Django `5.2.20`**, function-based views, Django forms, ORM constraints, and a clean service layer under `core/services/`.

---

## 1. Service Layer (`core/services/`)

### 1.1 `core/services/allocation.py`
| Function / Constant | Purpose |
| --- | --- |
| `SEAT_LABELS` | `{1: "Left", 2: "Middle", 3: "Right"}` |
| `AllocationError` | Custom exception carrying safe, readable error messages |
| `get_seat_positions(capacity)` | Returns `[1]`, `[1, 2]`, or `[1, 2, 3]` (raises `AllocationError` otherwise) |
| `natural_roll_key(student)` | Natural sort key so `"2"` precedes `"10"` |
| `plan_class_mixed_allocations(exam, students, benches)` | Greedy max-remaining-class algorithm avoiding same-class neighbors on each bench |
| `generate_allocations_for_exam(exam, replace_existing=False, room_ids=None)` | Validates inputs, plans assignments, checks all invariants in memory, then writes atomically via `transaction.atomic()` + `select_for_update()` + `bulk_create()` |
| `clear_allocations_for_exam(exam)` | Atomically deletes all allocations for an exam |
| `get_exam_allocation_summary(exam)` | Computes DB-backed status, counts, shortage, unallocated student list, mixing quality, and room utilization percentages |
| `get_room_wise_chart_data(exam, room_id=None, class_id=None)` | Builds room → bench → 3 seat slot dicts (`occupied`, `empty`, `filtered_out`, `unavailable`) strictly from DB rows |

### 1.2 `core/services/pdf_export.py`
Uses **ReportLab `5.2.0`** and escapes all dynamic text using `xml.sax.saxutils.escape`:
- `build_seating_chart_pdf(exam, rooms_data, summary)` → Landscape A4 PDF, one room per page, columns `Bench | Seat 1 — Left | Seat 2 — Middle | Seat 3 — Right`.
- `build_student_allocation_list_pdf(exam, allocations, room=None)` → Portrait A4 PDF listing `Room | Bench | Seat | Roll No. | Student Name | Class`.

---

## 2. URL Routes (`core/urls.py`)

In addition to `admin/`, `core/urls.py` defines **32 routes**:

| Group | Route Pattern | Name | Method |
| --- | --- | --- | --- |
| Dashboard | `""` | `dashboard` | `GET` |
| Students | `students/`, `add/`, `edit/<student_id>/`, `delete/<student_id>/` | `student_*` | `GET`/`POST` |
| Classes | `classes/`, `add/`, `edit/<class_id>/`, `delete/<class_id>/` | `class_*` | `GET`/`POST` |
| Rooms | `rooms/`, `add/`, `edit/<room_id>/`, `delete/<room_id>/` | `room_*` | `GET`/`POST` |
| Benches | `benches/`, `add/`, `edit/<bench_id>/`, `delete/<bench_id>/` | `bench_*` | `GET`/`POST` |
| Exams | `exams/`, `add/`, `edit/<exam_id>/`, `delete/<exam_id>/` | `exam_*` | `GET`/`POST` |
| Registrations | `registrations/` | `registration_index` | `GET` |
| Registrations | `exams/<exam_id>/registrations/` | `registration_manage` | `GET`/`POST` |
| Registrations | `exams/<exam_id>/registrations/remove/<registration_id>/` | `registration_remove` | `POST` (redirects on `GET`) |
| Allocations | `allocations/` | `allocation_index` | `GET` |
| Allocations | `exams/<exam_id>/allocation/` | `allocation_manage` | `GET` |
| Allocations | `exams/<exam_id>/allocation/generate/` | `allocation_generate` | `POST` (`@require_POST`) |
| Allocations | `exams/<exam_id>/allocation/regenerate/` | `allocation_regenerate` | `POST` (`@require_POST`) |
| Allocations | `exams/<exam_id>/allocation/clear/` | `allocation_clear` | `POST` (`@require_POST`) |
| Charts & PDFs | `exams/<exam_id>/seating-chart/` | `seating_chart` | `GET` |
| Charts & PDFs | `exams/<exam_id>/seating-chart/pdf/` | `seating_chart_pdf` | `GET` |
| Charts & PDFs | `exams/<exam_id>/allocation/student-list/pdf/` | `allocation_student_list_pdf` | `GET` |

---

## 3. Forms (`core/forms.py`)
- `_apply_bootstrap_classes(form)` attaches `form-control` / `form-select` / `form-check-input` classes cleanly (skipping `CheckboxSelectMultiple`).
- All text fields strip leading/trailing whitespace.
- `BenchForm` sets HTML `min=1` on `bench_number` and `min=1, max=3` on `capacity` (also enforced server-side by `Bench.clean()` and DB constraints).
- `ExamRegistrationForm` accepts optional `exclude_student_ids` to show only unregistered students on GET while still validating normal POST submissions; includes custom error message `"Please select at least one student to register."`.

---

## 4. Reliability & Concurrency Measures
- All state-changing allocation endpoints use `@require_POST` + CSRF protection.
- `generate_allocations_for_exam` validates **everything before** opening the delete/insert block inside `transaction.atomic()`, preventing accidental loss of existing allocations.
- `Exam.objects.select_for_update()` serializes concurrent allocation attempts on databases that support row locks.
- `registration_remove` atomically removes both the `ExamRegistration` and any matching `Allocation` for that exam.
- `exam_list` safely validates `?date=` with `datetime.date.fromisoformat()` and ignores malformed dates with a warning flash message.
- `class_delete`, `room_delete`, and `bench_delete` catch `ProtectedError` and surface helpful error messages.
