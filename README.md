# SeatWise — School Examination Seat Management System

**SeatWise** is a Django-based web application for managing school classes, students, examination rooms, configurable benches, exams, and student exam registrations.

> **Current Milestone:** Completed through **Exam Registration**  
> **Next Milestone:** **Automatic Seating Allocation** *(not yet implemented)*

---

## Technology Stack

- **Python:** 3.12 (`3.12.10` verified locally)
- **Framework:** Django `5.2.20`
- **Database:** SQLite (`db.sqlite3`)
- **Frontend:** HTML5, CSS3, Bootstrap `5.3.3` (CDN)
- **Django Structure:** Project `config` / Application `core`

---

## Features Implemented

- **Dashboard** — Summary counts for classes, students, rooms, benches, and exams
- **Class Management (CRUD)** — Classes and sections
- **Student Management (CRUD)** — Students linked to classes with per-class unique roll numbers
- **Room Management (CRUD)** — Unique exam rooms/halls
- **Bench Management (CRUD)** — Benches assigned to rooms with configurable capacity (`1`–`3`, default `2`)
- **Exam Management (CRUD)** — Subject, exam date, start time, and end time
- **Exam Registration** — Bulk checkbox registration, registered student list, total count, duplicate prevention, and `POST`-only removal

*Note: The `Allocation` database model exists in `core/models.py` (with migrations `0002` and `0003`) in preparation for the next milestone, but automatic seating allocation and seating charts are not yet implemented.*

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

See [docs/07_SETUP_AND_EXECUTION.md](docs/07_SETUP_AND_EXECUTION.md) for complete Windows setup instructions (including the existing `venv/` Python version note).

```powershell
python manage.py check
python manage.py migrate
python manage.py runserver
```

Visit `http://127.0.0.1:8000/`.
