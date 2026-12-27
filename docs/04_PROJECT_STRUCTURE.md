# 04 — Project Structure

Below is the actual layout of `D:\coding\school-seat-system` (excluding `.git/`, `venv/`, and `__pycache__/`).

```text
school-seat-system/
├── config/                                # Django project configuration package
│   ├── __init__.py
│   ├── asgi.py                            # ASGI entry point
│   ├── settings.py                        # Project settings (SQLite, apps, middleware, templates)
│   ├── urls.py                            # Root URLconf (/admin/ and core.urls)
│   └── wsgi.py                            # WSGI entry point
│
├── core/                                  # Main Django application
│   ├── migrations/
│   │   ├── __init__.py
│   │   ├── 0001_initial.py                # SchoolClass, Student
│   │   ├── 0002_exam_room_bench_allocation_examregistration_and_more.py
│   │   └── 0003_bench_capacity_alter_allocation_seat_number_and_more.py
│   │
│   ├── templates/
│   │   └── core/
│   │       ├── base.html                  # Shared sidebar, topbar, Bootstrap 5.3.3 CDN layout
│   │       ├── dashboard.html             # Summary count cards
│   │       ├── class_list.html            # Class listing table
│   │       ├── class_form.html            # Add / Edit class form
│   │       ├── class_confirm_delete.html  # Class delete confirmation
│   │       ├── student_list.html          # Student listing table
│   │       ├── student_form.html          # Add / Edit student form
│   │       ├── student_confirm_delete.html# Student delete confirmation
│   │       ├── room_list.html             # Room listing table
│   │       ├── room_form.html             # Add / Edit room form
│   │       ├── room_confirm_delete.html   # Room delete confirmation
│   │       ├── bench_list.html            # Bench listing table
│   │       ├── bench_form.html            # Add / Edit bench form
│   │       ├── bench_confirm_delete.html  # Bench delete confirmation
│   │       ├── exam_list.html             # Exam listing table + Manage Students button
│   │       ├── exam_form.html             # Create / Edit exam form
│   │       ├── exam_confirm_delete.html   # Exam delete confirmation
│   │       └── registration_manage.html   # Bulk student registration + registered list
│   │
│   ├── __init__.py
│   ├── admin.py                           # Registers all 7 models in Django Admin
│   ├── apps.py                            # CoreConfig app configuration
│   ├── forms.py                           # 5 ModelForms + ExamRegistrationForm
│   ├── models.py                          # 7 ORM models and DB constraints
│   ├── tests.py                           # Empty test placeholder
│   ├── urls.py                            # 23 URL routes for core views
│   └── views.py                           # 23 function-based views
│
├── docs/                                  # Project documentation (Markdown)
│   ├── README.md                          # Documentation index
│   ├── 01_PROJECT_OVERVIEW.md
│   ├── 02_FEATURES_COMPLETED.md
│   ├── 03_DATABASE_DESIGN.md
│   ├── 04_PROJECT_STRUCTURE.md
│   ├── 05_BACKEND_DOCUMENTATION.md
│   ├── 06_FRONTEND_DOCUMENTATION.md
│   ├── 07_SETUP_AND_EXECUTION.md
│   ├── 08_TESTING_AND_VALIDATION.md
│   ├── 09_PENDING_FEATURES.md
│   ├── 10_DEVELOPMENT_ROADMAP.md
│   └── 11_AI_HANDOVER_PROMPT.md
│
├── .gitignore                             # Excludes pycache, db.sqlite3, venv/, .env, .vscode/
├── db.sqlite3                             # Local SQLite database (gitignored, not committed)
├── manage.py                              # Django management CLI
├── README.md                              # Root README linking to docs/
└── requirements.txt                       # Frozen Python dependencies (62 packages; see note below)
```

---

## Key Files & Responsibilities

| Path | Responsibility |
| --- | --- |
| `manage.py` | Sets `DJANGO_SETTINGS_MODULE=config.settings` and runs Django CLI commands. |
| `config/settings.py` | Configures installed apps (`core`), middleware, templates (`APP_DIRS=True`), SQLite DB, static URL, and `BigAutoField`. Contains a development `SECRET_KEY` and `DEBUG = True` (must be changed via environment variables for production). |
| `config/urls.py` | Mounts `admin/` (`django.contrib.admin`) and includes `core.urls` at root `""`. |
| `core/models.py` | Defines `SchoolClass`, `Student`, `Room`, `Bench`, `Exam`, `ExamRegistration`, and `Allocation`. |
| `core/forms.py` | Defines `SchoolClassForm`, `StudentForm`, `RoomForm`, `BenchForm`, `ExamForm`, and `ExamRegistrationForm`. |
| `core/views.py` | Implements all 23 function-based views covering dashboard, 5 CRUD modules, and exam registration management. |
| `core/urls.py` | Maps URL paths to the 23 views in `core/views.py`. |
| `core/admin.py` | Registers all 7 models with Django Admin. |
| `core/tests.py` | Placeholder file; no automated tests written yet. |
| `core/templates/core/` | Contains all 18 Django templates. No custom `static/` folder exists; styling uses inline CSS in `base.html` plus Bootstrap 5.3.3 from CDN. |
| `.gitignore` | Ignores Python cache files, `db.sqlite3`, `media/`, `staticfiles/`, `venv/`, `.venv/`, `env/`, `.env`, and `.vscode/`. |
| `requirements.txt` | Lists 62 pinned packages (includes `Django==5.2.20` along with many unused packages exported from a shared environment, such as `streamlit`, `pandas`, `numpy`, `psycopg`, `reportlab`, and `xhtml2pdf`). |

---

## Environment Note

A `venv/` directory exists in the workspace root (ignored by Git). During verification it was found to contain **Python 3.13.3 without Django installed**, while the system `python` is **Python 3.12.10 with Django 5.2.20 installed**. See [07_SETUP_AND_EXECUTION.md](./07_SETUP_AND_EXECUTION.md) for recommended setup steps.
