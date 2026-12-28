# 08 — Testing and Validation

All test results below reflect actual commands executed on `2026-12-27` in `D:\coding\school-seat-system` using system `Python 3.12.10` (`Django 5.2.20`, `reportlab 5.2.0`).

---

## 1. Automated Verification Summary

| Command | Result |
| --- | --- |
| `python manage.py check` | Passed — `System check identified no issues (0 silenced).` |
| `python manage.py makemigrations --check --dry-run` | Passed — `No changes detected` (zero schema changes needed) |
| `python manage.py test -v 2` | Passed — **`Ran 28 tests in 0.593s — OK`** |

---

## 2. Automated Test Suite (`core/tests.py`) — 28 Passing Tests

### A. Seat Position Helpers (`SeatPositionHelperTests` — 2 tests)
- `test_seat_positions_match_capacity` (`1→[1]`, `2→[1,2]`, `3→[1,2,3]`)
- `test_invalid_capacity_raises_error` (`0` and `4` rejected)

### B. Model Validation (`ModelValidationTests` — 6 tests)
- `test_duplicate_school_class_rejected`
- `test_bench_number_zero_rejected`
- `test_bench_capacity_out_of_range_rejected`
- `test_exam_end_time_must_be_after_start_time`
- `test_allocation_rejects_seat_above_bench_capacity`
- `test_allocation_rejects_unregistered_student`

### C. Automatic Seating Allocation & Class Mixing (`AutomaticAllocationTests` — 14 tests)
1. `test_01_students_from_multiple_classes_optimal_mixing` — 6 students across 3 classes on 2 capacity-3 benches → 0 same-class benches.
2. `test_02_only_one_registered_student` — Single student placed on Seat 1 (Left), 2 empty seats.
3. `test_03_odd_number_of_registered_students` — 5 students on 3 capacity-2 benches → 1 trailing empty seat.
4. `test_04_bench_capacity_1_uses_left_only` — Only seat `1` used.
5. `test_05_bench_capacity_2_uses_left_and_middle` — Only seats `1` and `2` used.
6. `test_06_bench_capacity_3_uses_all_positions` — Seats `1`, `2`, and `3` used.
7. `test_07_insufficient_capacity_raises_and_preserves_existing` — Fails safely without deleting prior allocations.
8. `test_08_no_registered_students_raises_error` — Clear error message.
9. `test_09_no_available_benches_raises_error` — Clear error message.
10. `test_10_regenerating_existing_allocation_and_duplicate_block` — Blocks accidental overwrite (`replace_existing=False`) and regenerates atomically (`replace_existing=True`).
11. `test_11_duplicate_allocation_prevention_constraints` — Verifies DB `IntegrityError` for duplicate `(exam, student)` and duplicate `(exam, bench, seat_number)`.
12. `test_12_different_rooms_with_different_capacities` — Verifies multi-room allocation & chart slot states (`occupied`, `unavailable`).
13. `test_13_students_from_same_class_reports_limitation` — Honest single-class limitation notice.
14. `test_14_uneven_class_counts_best_effort_mixing` — Best-effort mixing for 6 + 2 students across 4 capacity-2 benches.

### D. Views, Integration, Security & PDF Export (`ViewsAndIntegrationTests` — 6 tests)
- `test_dashboard_and_index_pages_render` — All 8 main routes return HTTP 200.
- `test_protected_error_handled_gracefully` — Deleting referenced `SchoolClass`, `Room`, or `Bench` shows friendly error messages instead of HTTP 500.
- `test_student_duplicate_roll_shows_non_field_error` — Duplicate `(school_class, roll_number)` visibly rendered.
- `test_search_and_filtering_views` — Student name/class search, exam subject search, and malformed date filter handled gracefully.
- `test_registration_and_removal_clears_allocation` — Empty selection error, bulk registration, duplicate prevention, GET-no-op removal, POST removal clearing linked allocation.
- `test_allocation_views_and_pdf_exports_with_special_chars` — HTTP 405 on GET for POST-only allocation endpoints, generate/chart/clear flow, and ReportLab PDF generation (`%PDF` header) with `&` characters in subject, room, and student name.

---

## 3. Manual Browser Checklist (Recommended Visual Check)

Automated tests cover backend logic, views, redirects, HTML rendering, DB integrity, and PDF bytes. Before presenting or deploying, open `http://127.0.0.1:8000/` and visually confirm:
- [ ] Sidebar active highlighting moves correctly across all 8 links.
- [ ] Forms display Bootstrap styling and flash messages dismiss properly.
- [ ] Registration **Select All** / **Clear** buttons work in the browser.
- [ ] Optional room checkboxes on Allocation Management submit properly.
- [ ] Room-wise Seating Chart looks clear on desktop/mobile and prints cleanly with `Ctrl+P` (`window.print()`).
- [ ] Downloaded Seating Chart PDF and Room-wise Student List PDF open cleanly in a PDF viewer.

---

## 4. Known Remaining Limitations
- Custom views do not yet require user login (`@login_required`); only `/admin/` is authenticated.
- `config/settings.py` still uses development settings (`DEBUG = True`, inline `SECRET_KEY`, `ALLOWED_HOSTS = []`).
- Bootstrap `5.3.3` loads from CDN (requires internet access).
