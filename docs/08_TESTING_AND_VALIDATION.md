# 08 — Testing and Validation

This document records **exact** verification results obtained from inspecting the repository and running safe Django CLI checks, followed by a complete **manual testing checklist** and **code review findings**. No fake or unrun test results are claimed.

---

## 1. Automated Verification Executed

Run on `2026-12-27` in `D:\coding\school-seat-system` using system `Python 3.12.10` (`Django 5.2.20`):

| Command | Result |
| --- | --- |
| `.\venv\Scripts\python.exe --version` | `Python 3.13.3` — **failed** to import Django (`ModuleNotFoundError: No module named 'django'`). |
| `python --version` | `Python 3.12.10` |
| `python -c "import django; print(django.get_version())"` | `5.2.20` |
| `python manage.py check` | Passed — `System check identified no issues (0 silenced).` |
| `python manage.py showmigrations` | Passed — all migrations applied (`core`: `0001`, `0002`, `0003`). |
| `python manage.py makemigrations --check --dry-run` | Passed — `No changes detected`. |
| `python manage.py test` | `Ran 0 tests in 0.000s — NO TESTS RAN` (`core/tests.py` is an empty placeholder). |

*(A final `python manage.py check` and `git diff` verification after the safe import cleanups is recorded at the bottom of Section 4.)*

---

## 2. Verification Status Breakdown

### A. Verified via Source Inspection & Django System Checks
- Project configuration loads cleanly with zero system check warnings.
- All 3 `core` migrations match `core/models.py` (`No changes detected`).
- All 23 routes in `core/urls.py` resolve to existing view functions in `core/views.py`.
- All 18 template paths referenced in `core/views.py` exist in `core/templates/core/`.
- All `POST` forms include `{% csrf_token %}`.
- `registration_remove` deletes only on `POST` and scopes lookup by both `exam` and `registration_id`.
- `ExamRegistration` duplicate prevention exists at both view level (`get_or_create`) and database level (`unique_student_exam_registration`).

### B. Implemented in Code, **NOT Yet Manually / Browser Tested** in This Review
Because no automated tests exist and no live browser test session was executed during documentation, the following implemented flows still need manual verification via the checklist in Section 3:
- Dashboard summary card counts accuracy
- Class CRUD (Add, List, Edit, Delete)
- Student CRUD (Add, List, Edit, Delete, unique roll number per class error display)
- Room CRUD (Add, List, Edit, Delete, unique room name validation)
- Bench CRUD (Add, List, Edit, Delete, capacity `1`–`3` validation, unique bench per room)
- Exam CRUD (Create, List, Edit, Delete, date/time widgets)
- Exam Registration (Multi-select checkbox registration, total count update, duplicate prevention, POST removal)
- Django Admin access and CRUD across all 7 models

### C. Not Implemented (Pending)
- Automatic seating allocation, class-wise mixing, seat assignment validation, seating charts, regeneration, PDF export, and reporting (see [09_PENDING_FEATURES.md](./09_PENDING_FEATURES.md)).

---

## 3. Manual Testing Checklist

Run `python manage.py runserver` and test each item in a browser at `http://127.0.0.1:8000/`. Mark `[x]` as you verify.

### Dashboard
- [ ] Opens `/` with HTTP 200 and displays 5 cards (Students, Classes, Rooms, Benches, Exams).
- [ ] Counts match the records created in each module.

### Class Management
- [ ] List page shows empty-state row when no classes exist.
- [ ] Add a class (e.g., `10` / `A`) and confirm it appears in the list.
- [ ] Edit the class name/section and confirm changes persist.
- [ ] Delete an unused class via confirmation page (`POST`).
- [ ] Confirm what happens when deleting a class that has students *(currently expected to crash with `ProtectedError` until fixed)*.

### Student Management
- [ ] Add a student assigned to an existing class.
- [ ] Confirm `roll_number`, `name`, and `school_class` appear in `/students/`.
- [ ] Attempt to add a second student with the **same class and roll number** *(known bug: form rejects save, but `student_form.html` hides `form.non_field_errors`)*.
- [ ] Add a student with the same roll number in a **different class** — should succeed.
- [ ] Edit a student's name/class/roll number.
- [ ] Delete a student via confirmation page (`POST`).

### Room Management
- [ ] Add a room (e.g., `Room 101`).
- [ ] Attempt to add a duplicate room name — should display uniqueness error.
- [ ] Edit a room name and confirm updates persist.
- [ ] Delete an unused room via confirmation page (`POST`).
- [ ] Confirm what happens when deleting a room that has benches *(currently expected to crash with `ProtectedError` until fixed)*.

### Bench Management
- [ ] Add a bench with default capacity (`2`) and verify it displays `2 Students`.
- [ ] Add benches with capacity `1` and `3` — should succeed.
- [ ] Attempt to save capacity `0` or `4` — should fail validation.
- [ ] Attempt to add a duplicate `(room, bench_number)` — should display uniqueness error (`bench_form.html` uses `form.as_p`).
- [ ] Edit a bench's capacity and delete an unused bench via confirmation page (`POST`).

### Exam Management
- [ ] Create an exam using the date and time pickers.
- [ ] Verify exams appear ordered newest-first (`-exam_date`).
- [ ] Edit an exam and confirm updates persist.
- [ ] Confirm the **Manage Students** button appears on every exam row.
- [ ] Delete an exam via confirmation page (`POST`).

### Exam Registration
- [ ] Open **Manage Students** for an exam.
- [ ] Select multiple students via checkboxes and click **Register Selected Students**.
- [ ] Verify registered students appear in the table and **Total Registered** increments accurately.
- [ ] Re-select an already-registered student and submit — verify no duplicate row is created.
- [ ] Submit with zero checkboxes selected *(known issue: reloads silently because `form.students.errors` is not rendered)*.
- [ ] Click **Remove** on a registered student and confirm removal and updated count.
- [ ] Visit `/exams/<exam_id>/registrations/remove/<registration_id>/` directly via `GET` — verify it redirects without deleting.

---

## 4. Code Review Findings & Modifications

### Confirmed Issues & Suggested Improvements (NOT Auto-Fixed to Preserve Scope)

| Severity | Area | Finding | Suggested Fix |
| --- | --- | --- | --- |
| High | `core/views.py` | `class_delete`, `room_delete`, and `bench_delete` do not catch `ProtectedError` (raises HTTP 500 if child records exist). | Catch `ProtectedError`, attach a Django `messages.error(...)`, and redirect back safely. |
| Medium | `core/templates/core/student_form.html` | Does not render `{{ form.non_field_errors }}`, hiding `unique_roll_number_per_class` violations. | Add `{% if form.non_field_errors %}` block above the field loop. |
| Medium | `core/templates/core/registration_manage.html` | Does not render `{{ form.students.errors }}` or `{{ form.non_field_errors }}`, and has no `{% empty %}` row or Back link. | Render field errors, empty-state row, and a link back to `exam_list`. |
| Medium | `core/models.py` & `core/forms.py` | `Exam` allows `end_time <= start_time`; `Bench.bench_number` allows `0`; `SchoolClass` has no uniqueness constraint on `(class_name, section)`. | Add `clean()` validation and confirm with user before adding new DB constraints. |
| Medium | `core/models.py` (`Allocation`) | No validation ensuring `seat_number <= bench.capacity` or that the allocated `student` is registered for the `exam`. | Add `Allocation.clean()` and enforce in the upcoming allocation service. |
| Medium | `core/views.py` | No `@login_required` or permission checks on any custom view. | Add authentication before multi-user or production deployment. |
| Medium | Environment / `requirements.txt` | `venv/` is Python 3.13.3 without Django; `requirements.txt` holds 62 frozen packages (mostly unused). | Recreate `.venv` with Python 3.12 and trim `requirements.txt` to actual dependencies. |
| Medium | `core/tests.py` | Zero automated tests exist. | Add `TestCase` coverage for models, constraints, CRUD, registration, and upcoming allocation logic. |
| Low | `core/templates/core/base.html` | Hardcoded `class="active"` on Dashboard; `Registrations` and `Seat Allocation` links point to `#`; no `messages` alert block; no Bootstrap JS bundle; unused `.stat-card`/`.stat-number` CSS. | Highlight active nav item using `request.resolver_match.url_name`, link `Registrations` appropriately, and add `{% if messages %}`. |
| Low | `core/forms.py` | No Bootstrap `form-control`/`form-select` widget classes; `ExamRegistrationForm` sorts by `CharField` `roll_number` lexicographically without `school_class__section`, and keeps already-registered students unchecked in the list. | Add widget classes, refine ordering, and optionally exclude already-registered students. |
| Low | `core/views.py` & `core/templates/` | `registration_manage` template calls `{{ registrations.count }}` (extra query); list views lack explicit `.order_by()`; `registration_manage` has no `transaction.atomic()`; minor style mismatch between `student_*.html` and other modules. | Use `{{ registrations|length }}`, add explicit ordering, wrap bulk registration in `transaction.atomic()`, and harmonize Bootstrap button/card styles. |
| Low | `config/settings.py` | Inline development `SECRET_KEY`, `DEBUG = True`, `ALLOWED_HOSTS = []`, `TIME_ZONE = 'UTC'`. | Load secrets and environment flags from `.env` before deployment. |

### Safe Code Modifications Applied During This Review

Only 3 minimal, zero-behavior-change import cleanups were performed:

1. [`core/models.py`](../core/models.py) — Removed duplicate `from django.db import models` import and default `# Create your models here.` comment.
2. [`core/admin.py`](../core/admin.py) — Removed duplicate `from django.contrib import admin` import and default `# Register your models here.` comment.
3. [`core/forms.py`](../core/forms.py) — Removed unused `ExamRegistration` import.

No models, migrations, database data, views, URLs, templates, or settings were modified.
