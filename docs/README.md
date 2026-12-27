# SeatWise — Documentation Index

**SeatWise** is a Django-based **School Examination Seat Management System** designed to help school administrators manage classes, students, rooms, benches, exams, and exam registrations from a single web dashboard.

> **Current Development Milestone:** Completed through **Exam Registration**  
> **Next Development Milestone:** **Automatic Seating Allocation** (not yet implemented)

---

## Project Summary

| Property | Value |
| --- | --- |
| Project Name | SeatWise — School Examination Seat Management System |
| Backend Framework | Django `5.2.20` |
| Language | Python `3.12` (verified local system interpreter: `3.12.10`) |
| Database | SQLite (`db.sqlite3`) |
| Frontend | HTML5, CSS3, Bootstrap `5.3.3` (via CDN) |
| Django Project / App | `config` / `core` |
| Primary Environment | Windows 11, VS Code |
| Repository | `https://github.com/ath-il/school-seat-system.git` (`main` branch) |

---

## Completed Modules

The following modules are implemented in the existing codebase:

1. **Dashboard** — Overview counts for classes, students, rooms, benches, and exams.
2. **Class Management (CRUD)** — Create, list, edit, and delete `SchoolClass` records (`class_name`, `section`).
3. **Student Management (CRUD)** — Create, list, edit, and delete `Student` records linked to classes with per-class unique roll numbers.
4. **Room Management (CRUD)** — Create, list, edit, and delete `Room` records with unique room names.
5. **Bench Management (CRUD)** — Create, list, edit, and delete `Bench` records assigned to rooms with configurable capacity (`1`–`3` students, default `2`).
6. **Exam Management (CRUD)** — Create, list, edit, and delete `Exam` records (`subject`, `exam_date`, `start_time`, `end_time`).
7. **Exam Registration** — Register multiple students per exam via checkboxes, display registered students and total count, prevent duplicates, and remove registrations via `POST`.

> **Note on `Allocation`:** The `Allocation` database model and its migrations (`0002`, `0003`) already exist and are registered in Django Admin, but no views, forms, URLs, templates, or allocation algorithms exist yet.

---

## Documentation Directory

| File | Description |
| --- | --- |
| [01_PROJECT_OVERVIEW.md](./01_PROJECT_OVERVIEW.md) | Problem statement, objectives, target users, scope, and expected outcomes |
| [02_FEATURES_COMPLETED.md](./02_FEATURES_COMPLETED.md) | Detailed breakdown of every verified implemented module |
| [03_DATABASE_DESIGN.md](./03_DATABASE_DESIGN.md) | All models, fields, constraints, migrations, and Mermaid ER diagram |
| [04_PROJECT_STRUCTURE.md](./04_PROJECT_STRUCTURE.md) | Directory tree and responsibility of each file |
| [05_BACKEND_DOCUMENTATION.md](./05_BACKEND_DOCUMENTATION.md) | Models, forms, views, URLs, CRUD flows, and registration logic |
| [06_FRONTEND_DOCUMENTATION.md](./06_FRONTEND_DOCUMENTATION.md) | Base layout, Bootstrap styling, templates, forms, tables, and UI caveats |
| [07_SETUP_AND_EXECUTION.md](./07_SETUP_AND_EXECUTION.md) | Step-by-step Windows setup, migration, and run instructions |
| [08_TESTING_AND_VALIDATION.md](./08_TESTING_AND_VALIDATION.md) | Verification status, manual test checklist, code review findings, and applied fixes |
| [09_PENDING_FEATURES.md](./09_PENDING_FEATURES.md) | Future features not yet implemented |
| [10_DEVELOPMENT_ROADMAP.md](./10_DEVELOPMENT_ROADMAP.md) | Recommended step-by-step sequence to reach completion |
| [11_AI_HANDOVER_PROMPT.md](./11_AI_HANDOVER_PROMPT.md) | Ready-to-use handover prompt for continuing development with an AI assistant |

---

## Quick Start (Windows PowerShell)

For full instructions and environment notes (including the existing `venv/` mismatch), see [07_SETUP_AND_EXECUTION.md](./07_SETUP_AND_EXECUTION.md).

```powershell
# Confirm Python 3.12 and Django 5.2
python --version
python -c "import django; print(django.get_version())"

# Apply migrations (if starting from a fresh database)
python manage.py migrate

# Start the development server
python manage.py runserver
```

Then open `http://127.0.0.1:8000/` in your browser.
