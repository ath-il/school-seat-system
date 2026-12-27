# 06 — Frontend Documentation

The frontend uses Django templates rendered server-side with **Bootstrap `5.3.3` CSS & JS bundle** (CDN), custom inline CSS in `base.html`, and minimal vanilla JavaScript for convenience controls (Select All/Clear checkboxes and forwarding selected room IDs into allocation forms).

---

## 1. Base Layout (`core/templates/core/base.html`)
- **Dynamic Active Sidebar:** Uses `request.resolver_match.url_name` so the active menu item highlights accurately across all sections.
- **Working Navigation Links:**
  - Dashboard → `dashboard`
  - Students → `student_list`
  - Classes → `class_list`
  - Rooms → `room_list`
  - Benches → `bench_list`
  - Exams → `exam_list`
  - Registrations → `registration_index`
  - Seat Allocation → `allocation_index`
- **Flash Messages:** Renders Django `messages` as dismissible Bootstrap alerts (`error` mapped to `alert-danger`).
- **Print CSS (`@media print`):** Automatically hides `.sidebar`, `.topbar`, and `.no-print` elements, flattens card shadows, and applies `.page-break-room` between rooms when printing seating charts.
- **Seat Box Styling:** Reusable `.seat-box`, `.seat-occupied`, `.seat-empty`, `.seat-unavailable`, and `.seat-filtered-out` classes distinguish seat states clearly.

---

## 2. Template Summary (22 Templates)

| Template | Key UI Features |
| --- | --- |
| `base.html` | Layout shell, dynamic nav, alerts, Bootstrap JS, print CSS |
| `dashboard.html` | 8 stat cards + Exam Allocation Overview table with quick action buttons |
| `class_list.html` / `class_form.html` / `class_confirm_delete.html` | Class CRUD with student counts |
| `student_list.html` / `student_form.html` / `student_confirm_delete.html` | Search (`?q=`), class filter (`?class_id=`), `form.non_field_errors` display |
| `room_list.html` / `room_form.html` / `room_confirm_delete.html` | Room CRUD with bench count & total capacity |
| `bench_list.html` / `bench_form.html` / `bench_confirm_delete.html` | Room filter (`?room_id=`), total capacity summary, seat position labels |
| `exam_list.html` / `exam_form.html` / `exam_confirm_delete.html` | Subject search, date filter, registered/allocated badges, action buttons |
| `registration_index.html` | Overview list of exams linking to `registration_manage` |
| `registration_manage.html` | Stat cards, capacity warning, Select All/Clear JS, error display, empty row, remove confirmation |
| `allocation_index.html` | Overview list of exams with allocation status badges and links |
| `allocation_manage.html` | Status cards, shortage/mixing banners, optional room checkboxes, Generate / Regenerate / Clear, unallocated list, room utilization bars, PDF links |
| `seating_chart.html` | Room-by-room visual bench layout (`Left` / `Middle` / `Right`), legend, room & class filters, Print button, Chart & Student List PDF buttons |
