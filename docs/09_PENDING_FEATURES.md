# 09 — Pending Features

All items below are **Pending (Not Implemented)** in the current codebase. Do **not** assume any of these features work yet.

> **Next Development Milestone:** Automatic Seating Allocation  
> **Partial Groundwork Already Present:** Only the `Allocation` database model (`core/models.py`), migrations `0002` and `0003`, and default Django Admin registration (`core/admin.py`) exist. No allocation views, forms, URLs, templates, or algorithms have been written.

---

## Pending Feature List

### 1. Automatic Seating Allocation — **Pending**
- Build an allocation service/algorithm that assigns registered students (`ExamRegistration`) for a chosen `Exam` to available `Bench` records across rooms.
- Trigger allocation from the UI (e.g., button on the exam row or dedicated Seat Allocation page; link the placeholder `Seat Allocation` item in `base.html`).
- Wrap allocation writes in `transaction.atomic()`.

### 2. Class-Wise Student Mixing — **Pending**
- Avoid placing two students from the same `SchoolClass` adjacent to each other on the same bench whenever sufficient students from other classes exist.
- Define and document a fallback strategy when one class has significantly more students than all others (e.g., round-robin interleaving, followed by remaining seats).

### 3. Bench Capacity Validation — **Pending**
- Respect each bench's configurable `capacity` (`1`, `2`, or `3`).
- Validate that total registered students for an exam do not exceed total available seating capacity across selected/available benches before allocating; show a clear error message if capacity is insufficient.
- Prevent assigning `seat_number > bench.capacity` (e.g., seat `3` on a capacity-`2` bench) both in allocation logic and via model validation (`Allocation.clean()`).

### 4. Seat Positions (Left, Middle, Right) — **Pending**
- Model choices already define `(1, "Left")`, `(2, "Middle")`, and `(3, "Right")`, but no UI or logic maps capacity to active seat positions.
- Decide exact mapping convention before coding (e.g., for capacity `2`, use `1` Left and `2` Middle, or `1` Left and `3` Right — keep it consistent everywhere, including charts and PDFs).

### 5. Prevention of Duplicate Seat Allocations — **Pending**
- The database already defines `unique_student_allocation_per_exam` and `unique_seat_per_exam`.
- Pending: application-level validation ensuring a student is registered in `ExamRegistration` for the exam before receiving an `Allocation`, plus handling `IntegrityError` cleanly if concurrent runs occur.

### 6. Room-Wise Seating Chart — **Pending**
- Display allocated students grouped by `Room` and ordered by `Bench.bench_number` and `seat_number`.
- Show Student Name, Roll Number, Class/Section, and Seat Position (`Left` / `Middle` / `Right`), highlighting empty seats when benches are partially filled.

### 7. Allocation Regeneration — **Pending**
- Allow administrators to safely clear and regenerate an exam's seating allocation (with explicit confirmation and `POST` request) when registrations, rooms, or bench capacities change.

### 8. Printing and PDF Export — **Pending**
- Add print-friendly CSS (`@media print`) for room-wise seating charts and door/invigilator notices.
- Generate downloadable PDF seating charts (note: `reportlab` and `xhtml2pdf` are present in `requirements.txt`, though not currently imported anywhere in the project; confirm which library to use before implementing).

### 9. Reports and Statistics — **Pending**
- Exam-wise summary: registered students vs. allocated students vs. remaining unallocated seats.
- Room-wise utilization (occupied seats / total capacity).
- Class-wise attendance/seating distribution reports and dashboard metric updates.

### 10. Error Handling and Edge Cases — **Pending**
- Friendly handling of `ProtectedError` in `class_delete`, `room_delete`, and `bench_delete` (with Django `messages`).
- Show `form.non_field_errors` in `student_form.html` and `form.students.errors` in `registration_manage.html`.
- Validate `Exam.end_time > Exam.start_time` and `Bench.bench_number >= 1`.
- Prevent duplicate `SchoolClass(class_name, section)` entries.
- Add Django `messages` alerts in `base.html`.
- Handle zero registered students, zero benches, fewer seats than students, and overlapping exam schedules cleanly.

---

## Additional Quality / Production Items (Also Pending)
- Automated unit and integration tests in `core/tests.py`.
- Authentication (`@login_required`) and role-based access control for custom views.
- Environment-based `SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS`, and `TIME_ZONE` configuration.
- Cleanup of `requirements.txt` and recreating a clean Python 3.12 virtual environment.
- Active sidebar link highlighting and replacing placeholder `#` links in `base.html`.
- Consistent Bootstrap form widget styling across all forms.
