# 02 — Features Completed

This document records **only** features verified directly in the existing source code as of commit `c289f7a` (`Completed exam registration module`).

> **Milestone:** Completed through **Exam Registration**  
> **Automatic Seating Allocation:** **Not implemented** (only the `Allocation` database model and Django Admin registration exist).

---

## A. Dashboard

- **Status:** Implemented in code (not yet verified via automated browser tests).
- **URL:** `/` (name: `dashboard`)
- **View:** `core.views.dashboard`
- **Template:** `core/templates/core/dashboard.html`
- **Verified Capabilities:**
  - Displays 5 summary cards with live ORM `.count()` totals:
    - Total Students (`Student.objects.count()`)
    - Total Classes (`SchoolClass.objects.count()`)
    - Total Rooms (`Room.objects.count()`)
    - Total Benches (`Bench.objects.count()`)
    - Total Exams (`Exam.objects.count()`)
- **Not Included Yet:** Registered student totals, allocation counts, or charts.

---

## B. Class Management (CRUD)

- **Status:** Implemented in code.
- **Model:** `SchoolClass` (`class_name`, `section`)
- **Form:** `SchoolClassForm`
- **URLs & Views:**
  - `GET /classes/` → `class_list`
  - `GET/POST /classes/add/` → `class_add`
  - `GET/POST /classes/edit/<int:class_id>/` → `class_edit`
  - `GET/POST /classes/delete/<int:class_id>/` → `class_delete`
- **Templates:** `class_list.html`, `class_form.html`, `class_confirm_delete.html`
- **Verified Capabilities:**
  - Lists all classes with Class Name, Section, Edit, and Delete actions.
  - Empty-state row shown when no classes exist.
  - Adds and edits classes via `SchoolClassForm` with CSRF protection.
  - Confirms deletion on `GET` and deletes on `POST`.
- **Known Limitations:**
  - No unique constraint preventing duplicate `(class_name, section)` records.
  - Deleting a class that still has assigned students triggers an unhandled `ProtectedError` (because `Student.school_class` uses `on_delete=models.PROTECT`).

---

## C. Student Management (CRUD)

- **Status:** Implemented in code.
- **Model:** `Student` (`name`, `roll_number`, `school_class`)
- **Form:** `StudentForm`
- **URLs & Views:**
  - `GET /students/` → `student_list` (uses `select_related("school_class")`)
  - `GET/POST /students/add/` → `student_add`
  - `GET/POST /students/edit/<int:student_id>/` → `student_edit`
  - `GET/POST /students/delete/<int:student_id>/` → `student_delete`
- **Templates:** `student_list.html`, `student_form.html`, `student_confirm_delete.html`
- **Verified Capabilities:**
  - Lists Roll Number, Student Name, Class, Edit, and Delete actions.
  - Empty-state row shown when no students exist.
  - Adds and edits students assigned to a `SchoolClass`.
  - Database enforces unique `(school_class, roll_number)` via `unique_roll_number_per_class`.
  - Confirms deletion on `GET` and deletes on `POST`.
- **Known Limitations:**
  - `student_form.html` loops over `{% for field in form %}` and prints `field.errors`, but does **not** render `form.non_field_errors`, so `unique_roll_number_per_class` validation errors are hidden from the user.
  - Deleting a student cascades to `ExamRegistration` and `Allocation` records (`on_delete=models.CASCADE`).

---

## D. Room Management (CRUD)

- **Status:** Implemented in code.
- **Model:** `Room` (`room_name`, `unique=True`)
- **Form:** `RoomForm`
- **URLs & Views:**
  - `GET /rooms/` → `room_list`
  - `GET/POST /rooms/add/` → `room_add`
  - `GET/POST /rooms/edit/<int:room_id>/` → `room_edit`
  - `GET/POST /rooms/delete/<int:room_id>/` → `room_delete`
- **Templates:** `room_list.html`, `room_form.html`, `room_confirm_delete.html`
- **Verified Capabilities:**
  - Lists rooms with Room Name, Edit, and Delete actions.
  - Empty-state row shown when no rooms exist.
  - Enforces unique room names at the model/database level.
  - Confirms deletion on `GET` and deletes on `POST`.
- **Known Limitations:**
  - Deleting a room that still has benches triggers an unhandled `ProtectedError` (because `Bench.room` uses `on_delete=models.PROTECT` since migration `0003`).

---

## E. Bench Management (CRUD)

- **Status:** Implemented in code.
- **Model:** `Bench` (`room`, `bench_number`, `capacity`)
- **Form:** `BenchForm`
- **URLs & Views:**
  - `GET /benches/` → `bench_list` (uses `select_related("room")`)
  - `GET/POST /benches/add/` → `bench_add`
  - `GET/POST /benches/edit/<int:bench_id>/` → `bench_edit`
  - `GET/POST /benches/delete/<int:bench_id>/` → `bench_delete`
- **Templates:** `bench_list.html`, `bench_form.html`, `bench_confirm_delete.html`
- **Verified Capabilities:**
  - Lists Room, Bench Number, Capacity (`"<capacity> Students"`), Edit, and Delete actions.
  - Empty-state row shown when no benches exist.
  - Assigns each bench to a room (`on_delete=models.PROTECT`).
  - Configurable `capacity` defaulting to `2`, validated with `MinValueValidator(1)` and `MaxValueValidator(3)`, and enforced at the database level via `CheckConstraint` `bench_capacity_1_to_3`.
  - Unique `(room, bench_number)` enforced via `unique_bench_per_room`.
  - `bench_form.html` uses `{{ form.as_p }}`, which displays both field errors and non-field constraint errors.
- **Known Limitations:**
  - `bench_number` is a `PositiveIntegerField` (allows `0`).
  - Deleting a bench referenced by any `Allocation` raises an unhandled `ProtectedError`.

---

## F. Exam Management (CRUD)

- **Status:** Implemented in code.
- **Model:** `Exam` (`subject`, `exam_date`, `start_time`, `end_time`)
- **Form:** `ExamForm` (HTML5 `date` and `time` input widgets)
- **URLs & Views:**
  - `GET /exams/` → `exam_list` (ordered by `-exam_date`)
  - `GET/POST /exams/add/` → `exam_add`
  - `GET/POST /exams/edit/<int:exam_id>/` → `exam_edit`
  - `GET/POST /exams/delete/<int:exam_id>/` → `exam_delete`
- **Templates:** `exam_list.html`, `exam_form.html`, `exam_confirm_delete.html`
- **Verified Capabilities:**
  - Lists exams newest-first (`order_by("-exam_date")`) with Subject, Exam Date, Start Time, End Time, Edit, Delete, and **Manage Students** button.
  - Uses HTML5 native date and time pickers for `exam_date`, `start_time`, and `end_time`.
  - Confirms deletion on `GET` and deletes on `POST`.
- **Known Limitations:**
  - No validation ensuring `end_time > start_time`.
  - Deleting an exam cascades to its `ExamRegistration` and `Allocation` records (`on_delete=models.CASCADE`).

---

## G. Exam Registration

- **Status:** Implemented in code.
- **Model:** `ExamRegistration` (`exam`, `student`)
- **Form:** `ExamRegistrationForm` (`ModelMultipleChoiceField` with `CheckboxSelectMultiple`)
- **URLs & Views:**
  - `GET/POST /exams/<int:exam_id>/registrations/` → `registration_manage`
  - `POST /exams/<int:exam_id>/registrations/remove/<int:registration_id>/` → `registration_remove` (redirects back on `GET` without deleting)
- **Template:** `core/templates/core/registration_manage.html`
- **Verified Capabilities:**
  - Accessible via the **Manage Students** button on each row in `exam_list.html`.
  - Displays checkboxes for all students ordered by `school_class__class_name` and `roll_number`.
  - Registers multiple selected students on `POST` using `ExamRegistration.objects.get_or_create(exam=exam, student=student)`.
  - Duplicate registrations are prevented by both `get_or_create` in the view and `UniqueConstraint(fields=["exam", "student"], name="unique_student_exam_registration")` in the database.
  - Displays all registered students using `select_related("student", "student__school_class")`.
  - Displays total registered count (`{{ registrations.count }}`).
  - Removes a registration strictly via a CSRF-protected `POST` form scoped to both `exam` and `registration_id` (`get_object_or_404(ExamRegistration, id=registration_id, exam=exam)`).
- **Known Limitations:**
  - `registration_manage.html` does not render `{{ form.students.errors }}` or `{{ form.non_field_errors }}` — submitting with zero checkboxes selected silently reloads the page.
  - Already-registered students still appear as unchecked checkboxes in the registration form.
  - Missing `{% empty %}` row in the registered students table and no "Back to Exams" button.
  - Sidebar `Registrations` link in `base.html` is a placeholder (`href="#"`) instead of directing users to the exams list.

---

## H. Django Admin Registration

All 7 models are registered with the default `ModelAdmin` in `core/admin.py`:
- `SchoolClass`, `Student`, `Room`, `Bench`, `Exam`, `ExamRegistration`, `Allocation`.
