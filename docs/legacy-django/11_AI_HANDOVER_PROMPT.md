# 11 — AI Handover Prompt

Copy and paste the prompt below into another AI assistant if you continue extending **SeatWise**.

```text
You are working on **SeatWise — School Examination Seat Management System**, an existing Django 5.2.20 application at `D:\coding\school-seat-system` (`https://github.com/ath-il/school-seat-system.git`, branch `main`).

## Environment
- System Python: `3.12.10` with `Django 5.2.20` and `reportlab 5.2.0` installed.
- Note: The old `venv\` folder contains Python 3.13.3 without Django — use system `python` or recreate `.venv` with Python 3.12.
- Database: SQLite (`db.sqlite3`, gitignored). No new migrations were required; migrations `0001`, `0002`, and `0003` are intact.

## Completed Modules
All core modules are implemented:
- Dashboard & Reports (`dashboard`)
- Class, Student, Room, Bench, and Exam CRUD (with search/filtering on Students, Benches, Exams)
- Exam Registration (`registration_index`, `registration_manage`, `registration_remove`)
- Automatic Seating Allocation & Class Mixing (`core/services/allocation.py`)
  - Seat positions: 1=Left, 2=Middle, 3=Right
  - Capacity 1->Left, 2->Left+Middle, 3->Left+Middle+Right
  - Atomic transactions (`transaction.atomic()` + `select_for_update()`), duplicate/capacity checks, optional room selection
- Allocation Management (`allocation_index`, `allocation_manage`, POST-only `generate`/`regenerate`/`clear`)
- Room-wise Seating Chart (`seating_chart`, room/class filters, print CSS)
- PDF Exports (`core/services/pdf_export.py` using ReportLab with XML escaping)
- Model `clean()` validation, `ProtectedError` handling, Bootstrap 5 alerts & forms, customized Django Admin, and automated tests in `core/tests.py`.

## Read First
- `README.md`
- `docs/02_FEATURES_COMPLETED.md`
- `docs/05_BACKEND_DOCUMENTATION.md`
- `docs/08_TESTING_AND_VALIDATION.md`
- `docs/09_PENDING_FEATURES.md`

## Rules
- Preserve all existing working features and automated tests (`python manage.py test`).
- Do NOT push to GitHub without explicit permission.
- Do NOT commit `db.sqlite3` or secret keys.
- Next optional steps are authentication/authorization (`@login_required`), environment-based production settings (`.env`), offline Bootstrap assets, and manual UI/PDF verification. Ask which single item to implement next before editing code.
```
