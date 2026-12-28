# SeatWise — Documentation Index

**SeatWise** is a Django-based **School Examination Seat Management System** helping school administrators manage classes, students, rooms, benches, exams, registrations, automatic class-mixed seating allocations, room-wise seating charts, PDF exports, and summary reports.

> **Current Development Milestone:** Core modules **completed through Reports, Print/PDF Export, Validation & Automated Tests**.  
> **Remaining Optional/Production Items:** Authentication/role-based permissions, environment-based production settings, manual browser verification, and deployment configuration.

---

## Project Summary

| Property | Value |
| --- | --- |
| Project Name | SeatWise — School Examination Seat Management System |
| Backend Framework | Django `5.2.20` |
| PDF Library | ReportLab `5.2.0` (already installed & listed in `requirements.txt`) |
| Language | Python `3.12` (verified local system interpreter: `3.12.10`) |
| Database | SQLite (`db.sqlite3`) |
| Frontend | HTML5, CSS3, Bootstrap `5.3.3` (CDN CSS + JS bundle), print stylesheet |
| Django Project / App | `config` / `core` |
| Service Layer | `core/services/allocation.py`, `core/services/pdf_export.py` |
| Primary Environment | Windows 11, VS Code |
| Repository | `https://github.com/ath-il/school-seat-system.git` (`main` branch) |

---

## Completed Modules

1. **Dashboard & Reports** — Live database counts and exam allocation overview table.
2. **Class Management (CRUD)** — `SchoolClass` management with student count and duplicate `clean()` validation.
3. **Student Management (CRUD + Search/Filter)** — Name/roll search, class filter, per-class unique roll numbers.
4. **Room Management (CRUD)** — Unique rooms with bench counts and total seating capacity.
5. **Bench Management (CRUD + Room Filter)** — Configurable capacity (`1`–`3`), seat-position indicator (`Left`, `Middle`, `Right`).
6. **Exam Management (CRUD + Search/Filter)** — Subject search, date filter, `end_time > start_time` check, registration/allocation counts.
7. **Exam Registration** — Registrations index, unregistered student checklist, Select All/Clear, duplicate prevention, capacity warning, POST removal clearing linked allocation.
8. **Automatic Seating Allocation & Class Mixing** — Greedy max-remaining class-mixing algorithm respecting bench capacity (`1`→Left, `2`→Left+Middle, `3`→Left+Middle+Right), optional room filter, atomic transaction protection.
9. **Allocation Management** — Allocations index, summary cards, Generate / Regenerate / Clear (`POST` only), unallocated student list, room utilization progress bars.
10. **Room-wise Seating Chart** — Visual grid of occupied, empty, unavailable, and filtered-out seats with room/class filters.
11. **Print & PDF Export** — Print CSS + ReportLab landscape Seating Chart PDF & portrait Student Allocation List PDF (full or room-wise).
12. **Validation & Reliability** — `ProtectedError` handling, model `clean()` methods, form error display, Bootstrap flash messages, XML-escaped PDF output, automated tests.

---

## Documentation Directory

| File | Description |
| --- | --- |
| [01_PROJECT_OVERVIEW.md](./01_PROJECT_OVERVIEW.md) | Problem statement, objectives, target users, scope, and expected outcomes |
| [02_FEATURES_COMPLETED.md](./02_FEATURES_COMPLETED.md) | Detailed breakdown of every implemented module |
| [03_DATABASE_DESIGN.md](./03_DATABASE_DESIGN.md) | All models, fields, constraints, model `clean()` rules, and Mermaid ER diagram |
| [04_PROJECT_STRUCTURE.md](./04_PROJECT_STRUCTURE.md) | Directory tree and responsibility of each file |
| [05_BACKEND_DOCUMENTATION.md](./05_BACKEND_DOCUMENTATION.md) | Services, views, forms, URLs, allocation algorithm, and PDF generation |
| [06_FRONTEND_DOCUMENTATION.md](./06_FRONTEND_DOCUMENTATION.md) | Base layout, Bootstrap styling, templates, print CSS, filters, and interactions |
| [07_SETUP_AND_EXECUTION.md](./07_SETUP_AND_EXECUTION.md) | Step-by-step Windows setup, migration, test, and run instructions |
| [08_TESTING_AND_VALIDATION.md](./08_TESTING_AND_VALIDATION.md) | Automated Django test results, manual test checklist, and review notes |
| [09_PENDING_FEATURES.md](./09_PENDING_FEATURES.md) | Remaining optional/production enhancements |
| [10_DEVELOPMENT_ROADMAP.md](./10_DEVELOPMENT_ROADMAP.md) | Milestone progress and next steps for production readiness |
| [11_AI_HANDOVER_PROMPT.md](./11_AI_HANDOVER_PROMPT.md) | Handover prompt reflecting the completed core application |
