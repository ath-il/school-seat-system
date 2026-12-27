# 11 — AI Handover Prompt

Copy and paste the prompt block below when starting a new session with another AI coding assistant.

---

```text
You are continuing development on my existing Django project called **SeatWise — School Examination Seat Management System**.

## Project Location & Stack
- Directory: `D:\coding\school-seat-system`
- Git Repository: `https://github.com/ath-il/school-seat-system.git` (branch `main`)
- Python: `3.12.10` (system `python` has Django `5.2.20` installed; NOTE: the existing `venv\` folder is Python 3.13.3 WITHOUT Django installed — do not use it unless recreated)
- Framework: Django `5.2.20`
- Database: SQLite (`db.sqlite3`, gitignored)
- Frontend: HTML5, CSS3, Bootstrap `5.3.3` via CDN (no custom JS yet)
- Django project package: `config`
- Django application package: `core`

## Documentation First
Before making any changes, read the documentation inside `docs/`:
- `docs/README.md`
- `docs/02_FEATURES_COMPLETED.md`
- `docs/03_DATABASE_DESIGN.md`
- `docs/05_BACKEND_DOCUMENTATION.md`
- `docs/08_TESTING_AND_VALIDATION.md`
- `docs/09_PENDING_FEATURES.md`
- `docs/10_DEVELOPMENT_ROADMAP.md`

## Current Milestone (Completed — DO NOT Break or Rewrite)
The project is completed through **Exam Registration**:
1. Dashboard (`/`): counts for classes, students, rooms, benches, exams.
2. Class Management CRUD (`/classes/...`): `SchoolClass` (`class_name`, `section`).
3. Student Management CRUD (`/students/...`): `Student` (`name`, `roll_number`, `school_class`, `unique_roll_number_per_class`).
4. Room Management CRUD (`/rooms/...`): `Room` (`room_name`, unique).
5. Bench Management CRUD (`/benches/...`): `Bench` (`room`, `bench_number`, `capacity` 1..3 default 2, `unique_bench_per_room`, `bench_capacity_1_to_3`).
6. Exam Management CRUD (`/exams/...`): `Exam` (`subject`, `exam_date`, `start_time`, `end_time`).
7. Exam Registration (`/exams/<exam_id>/registrations/`): checkbox multi-select registration via `ExamRegistrationForm`, `get_or_create` + `unique_student_exam_registration`, total count, POST-only removal scoped to exam.

All 3 migrations (`0001`, `0002`, `0003`) are applied and up to date.
All 7 models are registered in `core/admin.py`.

## Important: Existing `Allocation` Model
`Allocation` already exists in `core/models.py` (migrated in `0002` and `0003`):
- FKs: `exam` (CASCADE), `student` (CASCADE), `bench` (PROTECT)
- `seat_number`: `PositiveSmallIntegerField`, choices `[(1, "Left"), (2, "Middle"), (3, "Right")]`
- Constraints: `unique_student_allocation_per_exam`, `unique_seat_per_exam`
- NO views, forms, URLs, templates, or allocation algorithms exist yet.

## Important Key Files
- `config/settings.py`, `config/urls.py`
- `core/models.py`, `core/forms.py`, `core/views.py`, `core/urls.py`, `core/admin.py`, `core/tests.py`
- `core/templates/core/` (18 templates extending `base.html`)

## Known Existing Issues to Keep in Mind
- `class_delete`, `room_delete`, `bench_delete` do not catch `ProtectedError`.
- `student_form.html` does not render `form.non_field_errors` (hides duplicate roll number errors).
- `registration_manage.html` does not render `form.students.errors` or an `{% empty %}` row.
- `base.html` has hardcoded `active` on Dashboard, placeholder `#` links for Registrations and Seat Allocation, and no `messages` block.
- `Allocation` does not yet validate `seat_number <= bench.capacity` or that the student is registered for the exam.
- `core/tests.py` has 0 tests.
- No login/permission decorators are on custom views.

## Strict Working Rules
1. Continue from **Exam Registration**.
2. Implement **ONLY ONE feature at a time** — do not build multiple pending modules in a single pass.
3. Ask before modifying database schema/models or changing design ambiguities (especially: how seat positions map when `bench.capacity == 2`, and whether allocation uses all rooms or selected rooms).
4. Do NOT delete, overwrite, or break existing working CRUD or registration features.
5. Keep `python manage.py check` and migrations clean after every change, and write tests in `core/tests.py` for new logic.
6. Never commit `db.sqlite3`, `.env`, or secret keys.

## Next Task to Start With
Confirm with me before writing code whether we should:
- **Option A:** Fix the small stabilization bugs listed in `docs/08_TESTING_AND_VALIDATION.md` first (e.g., `ProtectedError`, form error display, `messages` block), OR
- **Option B:** Begin implementing **Automatic Seating Allocation** (Phase 2 in `docs/10_DEVELOPMENT_ROADMAP.md`), starting with clarifying seat-position mapping and room selection rules.
```
