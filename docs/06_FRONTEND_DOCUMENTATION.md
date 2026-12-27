# 06 — Frontend Documentation

The frontend uses Django templates rendered server-side with **HTML5**, inline **CSS3**, and **Bootstrap `5.3.3` CSS** loaded via CDN (`https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css`). There is no custom JavaScript file and no Bootstrap JavaScript bundle currently loaded.

---

## 1. Base Layout (`core/templates/core/base.html`)

All 17 page templates extend `core/base.html` and override `{% block title %}` and `{% block content %}`.

### Structure
- **Sidebar (`aside.sidebar`):** Fixed 250px dark blue (`#172554`) navigation rail collapsing to full width below `768px`.
  - Brand header: `SeatWise`
  - **Main Menu:**
    - Dashboard → `href="/"` (**hardcoded `class="active"`** on every page)
    - Students → `{% url 'student_list' %}`
    - Classes → `{% url 'class_list' %}`
    - Rooms → `{% url 'room_list' %}`
    - Benches → `{% url 'bench_list' %}`
  - **Examination:**
    - Exams → `{% url 'exam_list' %}`
    - Registrations → `href="#"` *(placeholder link; registration is accessed per exam from Exams → Manage Students)*
    - Seat Allocation → `href="#"` *(placeholder link for pending module)*
- **Main Content (`main.main-content`):** Light background (`#f5f7fb`), shifted right by `250px` on desktop.
- **Topbar (`.topbar`):** Static display showing `School Administration / Seat Management System` on the left and `Administrator / Management Panel` on the right.

### Notable Gaps in `base.html`
- No `{% if messages %}` section to display success/error alerts.
- No Bootstrap JS bundle (needed later if modals, dropdowns, alerts, or collapses are added).
- `.stat-card` and `.stat-number` CSS classes are defined in `base.html` but unused in `dashboard.html`.
- Active sidebar link is hardcoded to Dashboard instead of reflecting the active route.

---

## 2. Template Inventory (18 Files)

| Template | Purpose | Rendering Notes |
| --- | --- | --- |
| `base.html` | Global layout shell | Bootstrap 5.3.3 CSS CDN + inline CSS |
| `dashboard.html` | Summary dashboard | 5 cards in a `row g-4` / `col-md-4` grid |
| `class_list.html` | List classes | `table-hover`, Edit (`btn-warning`), Delete (`btn-danger`), `{% empty %}` row |
| `class_form.html` | Add/Edit class | `{{ form.as_p }}`, CSRF token, Save/Cancel buttons |
| `class_confirm_delete.html` | Confirm class delete | POST form with Confirm Delete / Cancel |
| `student_list.html` | List students | `table-responsive` + `table-hover`, `btn-outline-primary`/`btn-outline-danger`, `{% empty %}` row |
| `student_form.html` | Add/Edit student | Custom field loop showing `field.errors` (**missing `form.non_field_errors`**) |
| `student_confirm_delete.html` | Confirm student delete | `max-width: 550px` card, POST form |
| `room_list.html` | List rooms | `table-hover`, Edit/Delete, `{% empty %}` row |
| `room_form.html` | Add/Edit room | `{{ form.as_p }}`, CSRF token, Save/Cancel |
| `room_confirm_delete.html` | Confirm room delete | POST form with Confirm Delete / Cancel |
| `bench_list.html` | List benches | Displays Room, Bench Number, `{{ bench.capacity }} Students`, Edit/Delete, `{% empty %}` row |
| `bench_form.html` | Add/Edit bench | `{{ form.as_p }}`, CSRF token, Save/Cancel |
| `bench_confirm_delete.html` | Confirm bench delete | POST form with Confirm Delete / Cancel |
| `exam_list.html` | List exams | Displays Subject, Date, Start/End Time, Edit, Delete, and **Manage Students** (`btn-success`) |
| `exam_form.html` | Create/Edit exam | `{{ form.as_p }}` (native date/time pickers), CSRF token, Save/Cancel |
| `exam_confirm_delete.html` | Confirm exam delete | POST form with Confirm Delete / Cancel |
| `registration_manage.html` | Manage exam registrations | Card 1: `{{ form.students }}` checkboxes + submit button; Card 2: total count + registered table with inline `POST` Remove buttons |

---

## 3. Forms & Tables

- **Forms:**
  - `class_form.html`, `room_form.html`, `bench_form.html`, and `exam_form.html` use `{{ form.as_p }}`, which automatically includes both field errors and non-field errors (such as `unique_bench_per_room`).
  - `student_form.html` iterates manually over `form` fields and prints `field.errors`, which omits `form.non_field_errors` (hiding duplicate roll number errors).
  - Form inputs do not carry Bootstrap `form-control` / `form-select` classes yet, so controls render with default browser appearance.
- **Tables:**
  - All 5 CRUD list templates include an `{% empty %}` row with a helpful message.
  - Only `student_list.html` wraps its table in `<div class="table-responsive">`.
  - `registration_manage.html` omits an `{% empty %}` row when zero students are registered.

---

## 4. User Interactions

- **CRUD navigation:** `+ Add ...` / `+ Create Exam` buttons lead to form pages; `Edit` and `Delete` buttons navigate to dedicated edit/confirmation pages.
- **Exam Registration flow:**
  1. Open **Exams** → click **Manage Students** on an exam row.
  2. Check one or more student checkboxes rendered by `CheckboxSelectMultiple`.
  3. Click **Register Selected Students** (`POST`).
  4. Page reloads showing updated **Total Registered** count and student table.
  5. Click **Remove** on a registered student row to submit an immediate CSRF-protected `POST` removal request (no confirmation dialog).
- **Missing UI conveniences (candidates for future polish):**
  - Error display for empty selection on `registration_manage.html`.
  - Filtering/grouping by class and "Select All / Clear" controls on `registration_manage.html`.
  - "Back to Exams" navigation button on `registration_manage.html`.
  - Visual consistency between the newer `student_*.html` styling (`btn-outline-*`, `border-0`) and the earlier `class_*`/`room_*`/`bench_*`/`exam_*` templates (`btn-warning`/`btn-danger`).
  - Local copy of Bootstrap assets (currently depends on internet access to `cdn.jsdelivr.net`).
