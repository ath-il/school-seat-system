# 07 — Setup and Execution (Windows)

These instructions explain how to set up and run **SeatWise** on Windows 11 using PowerShell and VS Code.

---

## 1. Prerequisites

- **Python 3.12** (verified working environment: `Python 3.12.10` with `Django 5.2.20`)
- **Git** (optional, for version control)
- **VS Code** (optional, recommended editor)
- **Internet connection** (for downloading Bootstrap `5.3.3` CSS from CDN when viewing pages)

Verify Python is available:

```powershell
python --version
```

---

## 2. Project Directory

Navigate to the project folder:

```powershell
cd D:\coding\school-seat-system
```

---

## 3. Virtual Environment Setup

> **Important Environment Finding:**  
> The existing `venv\` directory in this workspace currently contains **Python 3.13.3 without Django installed**, while the global system `python` is **Python 3.12.10 with Django 5.2.20**.  
> You have two clean options:
> - **Option A (Recommended for a fresh machine/clean setup):** Create a new virtual environment using Python 3.12 and install Django `5.2.20`.
> - **Option B (Existing local machine as-is):** Run commands directly with system `python` (Python 3.12.10 + Django 5.2.20).

To create and activate a clean virtual environment (PowerShell):

```powershell
# Replace `py -3.12` with `python` if `python --version` is 3.12.x
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks script execution, allow local scripts for the current session:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process
.\.venv\Scripts\Activate.ps1
```

---

## 4. Installing Dependencies

Install the project's core requirement:

```powershell
pip install Django==5.2.20
```

> **Note about `requirements.txt`:**  
> The current `requirements.txt` contains 62 packages exported via `pip freeze` from a larger environment (including `streamlit`, `pandas`, `numpy`, `psycopg`, `reportlab`, `xhtml2pdf`, etc.). Only `Django==5.2.20` (and its automatic dependencies `asgiref`, `sqlparse`, `tzdata`) is imported by the current codebase.  
> If you specifically want to install the full frozen list:
> ```powershell
> pip install -r requirements.txt
> ```

---

## 5. Database Migrations

Because `db.sqlite3` is excluded in `.gitignore`, a fresh clone will not contain a database file. Apply migrations to create/update the SQLite schema:

```powershell
python manage.py showmigrations
python manage.py migrate
```

Expected applied migrations for `core`:
- `0001_initial`
- `0002_exam_room_bench_allocation_examregistration_and_more`
- `0003_bench_capacity_alter_allocation_seat_number_and_more`

Check project health before running:

```powershell
python manage.py check
```

*(Optional)* Create a superuser to access Django Admin at `/admin/`:

```powershell
python manage.py createsuperuser
```

---

## 6. Starting the Django Development Server

```powershell
python manage.py runserver
```

To use a custom port if `8000` is occupied:

```powershell
python manage.py runserver 8001
```

---

## 7. Accessing the Application

Open a browser and visit:

| Page | URL |
| --- | --- |
| Dashboard | `http://127.0.0.1:8000/` |
| Students | `http://127.0.0.1:8000/students/` |
| Classes | `http://127.0.0.1:8000/classes/` |
| Rooms | `http://127.0.0.1:8000/rooms/` |
| Benches | `http://127.0.0.1:8000/benches/` |
| Exams | `http://127.0.0.1:8000/exams/` |
| Exam Registrations | `http://127.0.0.1:8000/exams/<exam_id>/registrations/` *(via Exams → Manage Students)* |
| Django Admin | `http://127.0.0.1:8000/admin/` |

Stop the server anytime with `Ctrl + C`.

---

## 8. Troubleshooting

- **`ModuleNotFoundError: No module named 'django'`:** Verify which interpreter you are running (`where.exe python` or `python -c "import sys; print(sys.executable)"`). Do not use the broken `venv\` unless Django is installed into it.
- **Unstyled pages:** Ensure internet access is available so Bootstrap `5.3.3` CSS loads from `cdn.jsdelivr.net`.
- **Database locked / corrupted test data:** Only delete or reset `db.sqlite3` if you intend to lose local data and re-run `python manage.py migrate`. Keep your existing `db.sqlite3` backed up if it contains school data.
