# SeatWise — School Examination Seat Management System

**SeatWise** is a Django-based web application for managing school classes, students, examination rooms, configurable benches, exams, student registrations, **automatic class-mixed seating allocation**, **room-wise seating charts**, **search & filtering**, **PDF export**, and **reports/statistics**.

> **Current Milestone:** All core examination seat management modules implemented and verified with automated Django tests. *(See [docs/08_TESTING_AND_VALIDATION.md](docs/08_TESTING_AND_VALIDATION.md) for test results and remaining production hardening items such as login/auth.)*

---

## Technology Stack

- **Python:** 3.12 (`3.12.10` verified locally)
- **Framework:** Django `5.2.20`
- **PDF Generation:** ReportLab `5.2.0`
- **Database:** SQLite (`db.sqlite3`)
- **Frontend:** HTML5, CSS3, Bootstrap `5.3.3` (CDN) + print stylesheets (`@media print`)
- **Django Structure:** Project `config` / Application `core`

---

## Features Implemented

- **Dashboard & Reports** — Totals for students, classes, rooms, benches, seating capacity, exams, registrations, allocated/unallocated counts, and exam allocation overview table
- **Class Management (CRUD)** — Classes and sections with student counts and duplicate protection
- **Student Management (CRUD + Search/Filter)** — Search by name/roll number, filter by class, per-class unique roll numbers
- **Room Management (CRUD)** — Unique rooms with bench counts and total capacity
- **Bench Management (CRUD + Room Filter)** — Configurable capacity (`1`–`3`), seat-position summary, safe `ProtectedError` handling
- **Exam Management (CRUD + Search/Filter)** — Search by subject, filter by date, validation ensuring `end_time > start_time`, registration/allocation badges
- **Exam Registration** — Dedicated Registrations index, bulk checkbox registration (showing unregistered students + Select All/Clear), duplicate prevention, capacity warning, and safe `POST`-only removal (also clears matching seat allocation)
- **Automatic Seating Allocation & Class Mixing** — Greedy max-remaining class-mixing algorithm across rooms and benches (`1=Left`, `2=Middle`, `3=Right`), capacity checks, optional room selection, atomic transactions, duplicate prevention, honest mixing quality summary
- **Allocation Management** — Dedicated Allocations index, per-exam status/utilization page, safe `POST`-only Generate / Regenerate / Clear actions
- **Room-wise Seating Chart** — Database-backed visual grid per room and bench with occupied / empty / unavailable / filtered-out seat states, room & class filters
- **Print & PDF Export** — Print-friendly CSS (`window.print()`) plus ReportLab landscape A4 **Seating Chart PDF** and portrait A4 **Student Allocation List PDF** (full exam or room-wise)
- **Validation & Reliability** — Model `clean()` rules, graceful `ProtectedError` messages, form error rendering, Bootstrap 5 alerts, XML-escaped PDF text, and automated Django test suite

---

## Documentation

All detailed project documentation is organized inside [`docs/`](docs/):

- [Documentation Index](docs/README.md)
- [01 — Project Overview](docs/01_PROJECT_OVERVIEW.md)
- [02 — Features Completed](docs/02_FEATURES_COMPLETED.md)
- [03 — Database Design & ER Diagram](docs/03_DATABASE_DESIGN.md)
- [04 — Project Structure](docs/04_PROJECT_STRUCTURE.md)
- [05 — Backend Documentation](docs/05_BACKEND_DOCUMENTATION.md)
- [06 — Frontend Documentation](docs/06_FRONTEND_DOCUMENTATION.md)
- [07 — Setup and Execution (Windows)](docs/07_SETUP_AND_EXECUTION.md)
- [08 — Testing, Validation & Code Review](docs/08_TESTING_AND_VALIDATION.md)
- [09 — Pending Features](docs/09_PENDING_FEATURES.md)
- [10 — Development Roadmap](docs/10_DEVELOPMENT_ROADMAP.md)
- [11 — AI Handover Prompt](docs/11_AI_HANDOVER_PROMPT.md)

---

## Quick Start

See [docs/07_SETUP_AND_EXECUTION.md](docs/07_SETUP_AND_EXECUTION.md) for complete Windows setup instructions.

```powershell
python manage.py check
python manage.py migrate
python manage.py test
python manage.py runserver
```

Visit `http://127.0.0.1:8000/`.
