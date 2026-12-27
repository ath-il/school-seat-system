# 09 — Pending Features

All 8 core functional modules requested for **SeatWise** have now been implemented. Only optional/production hardening enhancements remain pending:

### Completed (Moved to [02_FEATURES_COMPLETED.md](./02_FEATURES_COMPLETED.md))
- Automatic Seating Allocation
- Class-wise Student Mixing
- Bench Capacity Validation (`1`–`3`) & Seat Positions (`Left`, `Middle`, `Right`)
- Prevention of Duplicate Seat Allocations & Unregistered Allocations
- Allocation Management (Generate / Regenerate / Clear / Room Selection)
- Room-wise Seating Chart with Filters
- Search and Filtering (Students, Exams, Benches, Seating Chart)
- Print & PDF Export (Seating Chart PDF + Full/Room-wise Student List PDF)
- Dashboard Reports & Statistics
- Validation, `ProtectedError` Handling, Flash Messages, and Automated Django Tests

### Remaining Pending Items (Optional / Production Readiness)
1. **Authentication & Authorization** — Adding `@login_required` and login/logout pages for custom management views (currently only `/admin/` requires login).
2. **Environment-based Production Settings** — Moving `SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS`, and `TIME_ZONE` into `.env` (using `django-environ`).
3. **Database-Level Constraints on Existing Models** — Optional future migration to add a DB `UniqueConstraint` on `SchoolClass(class_name, section)` and `CheckConstraint` on `Exam(end_time > start_time)` and `Allocation(seat_number 1..3)` (currently enforced in Python `clean()` and service validation).
4. **Offline Bootstrap Assets** — Optional bundling of Bootstrap CSS/JS under `core/static/` for offline school intranets.
5. **Clean Virtual Environment & Trimmed `requirements.txt`** — Optional cleanup of the 62 frozen packages in `requirements.txt` and recreating `.venv` with Python 3.12.
6. **Manual Browser Verification** — End-to-end visual inspection of rendered UI pages and printed PDFs on desktop/mobile screens.
7. **Deployment Setup** — Hosting configuration (`gunicorn`, `whitenoise`, PostgreSQL if needed).
