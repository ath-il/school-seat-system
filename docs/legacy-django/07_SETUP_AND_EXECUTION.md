# 07 — Setup and Execution (Windows)

Instructions for setting up, testing, and running **SeatWise** on Windows 11 with PowerShell.

---

## 1. Prerequisites
- **Python 3.12** (verified local interpreter: `Python 3.12.10`)
- Installed packages:
  - `Django==5.2.20`
  - `reportlab==5.2.0` *(already installed and included in `requirements.txt` — no new dependencies were added)*
- Internet access for Bootstrap `5.3.3` CSS/JS CDN.

## 2. Virtual Environment Note
The existing `venv\` folder contains **Python 3.13.3 without Django installed**, while the global system `python` is **Python 3.12.10 with Django `5.2.20` and ReportLab `5.2.0`**.
- To run on this machine immediately, use system `python`.
- For a clean isolated environment:
  ```powershell
  py -3.12 -m venv .venv
  .\.venv\Scripts\Activate.ps1
  pip install Django==5.2.20 reportlab==5.2.0
  ```

## 3. Migrations & Verification

```powershell
cd D:\coding\school-seat-system
python manage.py check
python manage.py migrate
python manage.py test -v 2
```

*(Optional)* Create a superuser for `/admin/`:
```powershell
python manage.py createsuperuser
```

## 4. Running the Server

```powershell
python manage.py runserver
```

Key URLs:
| Page | URL |
| --- | --- |
| Dashboard | `http://127.0.0.1:8000/` |
| Students | `http://127.0.0.1:8000/students/` |
| Classes | `http://127.0.0.1:8000/classes/` |
| Rooms | `http://127.0.0.1:8000/rooms/` |
| Benches | `http://127.0.0.1:8000/benches/` |
| Exams | `http://127.0.0.1:8000/exams/` |
| Registrations Index | `http://127.0.0.1:8000/registrations/` |
| Allocations Index | `http://127.0.0.1:8000/allocations/` |
| Django Admin | `http://127.0.0.1:8000/admin/` |
