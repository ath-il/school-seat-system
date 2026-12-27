# 05 — Backend Documentation

The backend is built with **Django `5.2.20`** using **function-based views (FBVs)**, standard **Django ModelForms / Forms**, and the **Django ORM** over SQLite.

---

## 1. Request / Response Flow

```text
Browser Request
   │
   ▼
config/urls.py  ──► /admin/  ──► Django Admin
   │
   └──► "" ──► core/urls.py
                    │
                    ▼
              core/views.py (Function-Based View)
                ├── Validates/binds form (core/forms.py) on POST
                ├── Queries/mutates models (core/models.py) via ORM
                ├── On valid POST: redirect() (Post/Redirect/Get pattern)
                └── On GET or invalid POST: render() template in core/templates/core/
```

All mutating views follow the **Post/Redirect/Get (PRG)** pattern, preventing duplicate form submissions on browser refresh.

---

## 2. URL Configuration (`core/urls.py`)

Root inclusion in `config/urls.py`:
- `path("admin/", admin.site.urls)`
- `path("", include("core.urls"))`

All 23 routes in `core/urls.py`:

| Pattern | View Function | Route Name | Methods Used |
| --- | --- | --- | --- |
| `""` | `views.dashboard` | `dashboard` | `GET` |
| `students/` | `views.student_list` | `student_list` | `GET` |
| `students/add/` | `views.student_add` | `student_add` | `GET`, `POST` |
| `students/edit/<int:student_id>/` | `views.student_edit` | `student_edit` | `GET`, `POST` |
| `students/delete/<int:student_id>/` | `views.student_delete` | `student_delete` | `GET`, `POST` |
| `classes/` | `views.class_list` | `class_list` | `GET` |
| `classes/add/` | `views.class_add` | `class_add` | `GET`, `POST` |
| `classes/edit/<int:class_id>/` | `views.class_edit` | `class_edit` | `GET`, `POST` |
| `classes/delete/<int:class_id>/` | `views.class_delete` | `class_delete` | `GET`, `POST` |
| `rooms/` | `views.room_list` | `room_list` | `GET` |
| `rooms/add/` | `views.room_add` | `room_add` | `GET`, `POST` |
| `rooms/edit/<int:room_id>/` | `views.room_edit` | `room_edit` | `GET`, `POST` |
| `rooms/delete/<int:room_id>/` | `views.room_delete` | `room_delete` | `GET`, `POST` |
| `benches/` | `views.bench_list` | `bench_list` | `GET` |
| `benches/add/` | `views.bench_add` | `bench_add` | `GET`, `POST` |
| `benches/edit/<int:bench_id>/` | `views.bench_edit` | `bench_edit` | `GET`, `POST` |
| `benches/delete/<int:bench_id>/` | `views.bench_delete` | `bench_delete` | `GET`, `POST` |
| `exams/` | `views.exam_list` | `exam_list` | `GET` |
| `exams/add/` | `views.exam_add` | `exam_add` | `GET`, `POST` |
| `exams/edit/<int:exam_id>/` | `views.exam_edit` | `exam_edit` | `GET`, `POST` |
| `exams/delete/<int:exam_id>/` | `views.exam_delete` | `exam_delete` | `GET`, `POST` |
| `exams/<int:exam_id>/registrations/` | `views.registration_manage` | `registration_manage` | `GET`, `POST` |
| `exams/<int:exam_id>/registrations/remove/<int:registration_id>/` | `views.registration_remove` | `registration_remove` | `POST` (redirects on `GET`) |

---

## 3. Forms (`core/forms.py`)

| Form Class | Base Class | Model / Fields | Widgets / Notes |
| --- | --- | --- | --- |
| `SchoolClassForm` | `forms.ModelForm` | `SchoolClass`: `["class_name", "section"]` | Default widgets |
| `StudentForm` | `forms.ModelForm` | `Student`: `["name", "roll_number", "school_class"]` | Default widgets |
| `RoomForm` | `forms.ModelForm` | `Room`: `["room_name"]` | Default widget |
| `BenchForm` | `forms.ModelForm` | `Bench`: `["room", "bench_number", "capacity"]` | Default widgets; validates capacity `1`–`3` via model validators |
| `ExamForm` | `forms.ModelForm` | `Exam`: `["subject", "exam_date", "start_time", "end_time"]` | HTML5 `type="date"` and `type="time"` inputs |
| `ExamRegistrationForm` | `forms.Form` | `students` (`ModelMultipleChoiceField`) | `CheckboxSelectMultiple`, `required=True`, queryset ordered by `("school_class__class_name", "roll_number")` |

Notes:
- None of the forms attach Bootstrap classes (`form-control` / `form-select`) to widgets.
- `ExamForm` does not validate `end_time > start_time`.
- `ExamRegistrationForm` uses a `CharField` (`roll_number`) in `order_by`, so roll numbers sort lexicographically (`"10"` before `"2"`), and does not include `school_class__section` in `order_by`.

---

## 4. Views (`core/views.py`)

### 4.1 Dashboard
- `dashboard(request)` queries `.count()` on `SchoolClass`, `Student`, `Room`, `Bench`, and `Exam`, passing them as `total_classes`, `total_students`, `total_rooms`, `total_benches`, and `total_exams`.

### 4.2 Standard CRUD Pattern (Classes, Students, Rooms, Benches, Exams)
Each of the 5 modules follows the same 4-view structure:
1. `*_list(request)`: Queries all rows (`select_related` used in `student_list` for `"school_class"` and `bench_list` for `"room"`; `exam_list` uses `order_by("-exam_date")`).
2. `*_add(request)`: Instantiates empty form on `GET`; binds `request.POST`, saves if valid, and redirects to `*_list` on `POST`.
3. `*_edit(request, <id>)`: Fetches record via `get_object_or_404`; binds `instance=` on both `GET` and `POST`, saves if valid, and redirects to `*_list`.
4. `*_delete(request, <id>)`: Fetches record via `get_object_or_404`; renders confirmation page on `GET`; calls `.delete()` and redirects to `*_list` on `POST`.

> **Important Edge Case:** `class_delete`, `room_delete`, and `bench_delete` do **not** catch `django.db.models.ProtectedError`. If a parent record is still referenced (`Student.school_class`, `Bench.room`, or `Allocation.bench`), Django raises an unhandled HTTP 500 error.

### 4.3 Exam Registration Logic

#### `registration_manage(request, exam_id)`
1. Loads `exam = get_object_or_404(Exam, id=exam_id)`.
2. On `POST`:
   - Binds `ExamRegistrationForm(request.POST)`.
   - When valid, iterates through `form.cleaned_data["students"]` and calls:
     ```python
     ExamRegistration.objects.get_or_create(exam=exam, student=student)
     ```
   - Redirects to `registration_manage` with `exam_id=exam.id`.
3. On `GET` (or invalid `POST`):
   - Queries existing registrations with `ExamRegistration.objects.filter(exam=exam).select_related("student", "student__school_class")`.
   - Renders `core/registration_manage.html` with `exam`, `form`, and `registrations`.

Why duplicates are prevented:
- Application layer: `get_or_create` avoids inserting an existing `(exam, student)` pair.
- Database layer: `UniqueConstraint(fields=["exam", "student"], name="unique_student_exam_registration")` prevents duplicates even under concurrent requests.

#### `registration_remove(request, exam_id, registration_id)`
1. Loads `exam = get_object_or_404(Exam, id=exam_id)`.
2. Loads `registration = get_object_or_404(ExamRegistration, id=registration_id, exam=exam)` (ensuring the registration actually belongs to the specified exam).
3. Deletes `registration` **only** when `request.method == "POST"`.
4. Always redirects back to `registration_manage` for `exam.id`.

---

## 5. Models & Admin

- Models are detailed in [03_DATABASE_DESIGN.md](./03_DATABASE_DESIGN.md).
- `core/admin.py` registers all 7 models (`SchoolClass`, `Student`, `Room`, `Bench`, `Exam`, `ExamRegistration`, `Allocation`) using default `admin.site.register(...)` calls.

---

## 6. Security & Reliability Notes

- **CSRF Protection:** Enabled globally via `CsrfViewMiddleware`; every `POST` form template includes `{% csrf_token %}`.
- **Safe HTTP Methods:** Deletions and removals occur only on `POST`.
- **Missing Authentication:** None of the 23 views in `core/views.py` apply `@login_required` or permission checks.
- **No Transaction Wrapping:** `registration_manage` performs multiple `get_or_create` calls in a loop without `transaction.atomic()`.
- **No User Feedback Messages:** Django's `messages` framework is configured in `MIDDLEWARE`/`INSTALLED_APPS` but not used in any view or template.
- **Production Settings:** `config/settings.py` currently uses `DEBUG = True`, `ALLOWED_HOSTS = []`, and an inline development `SECRET_KEY`.
