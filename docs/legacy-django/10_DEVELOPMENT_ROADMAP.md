# 10 — Development Roadmap

```mermaid
flowchart TD
    M0["Milestone 0: Dashboard, CRUD & Exam Registration"] --> M1["Milestone 1: Allocation Engine & Class Mixing (Done)"]
    M1 --> M2["Milestone 2: Allocation Management & Room-wise Chart (Done)"]
    M2 --> M3["Milestone 3: Search, Filtering, Print & PDF Export (Done)"]
    M3 --> M4["Milestone 4: Reports, Validation & Automated Tests (Done)"]
    M4 --> M5["Milestone 5: Auth, Production Config & Deployment (Optional Next)"]
```

## Completed Phases
- **Phase 0:** Dashboard, Class/Student/Room/Bench/Exam CRUD, Exam Registration.
- **Phase 1:** Validation & model `clean()` rules, `core/services/allocation.py` with class mixing, capacity checks, seat mapping (`1=Left`, `2=Middle`, `3=Right`), and atomic transactions.
- **Phase 2:** Allocation Index & Management UI (`generate`, `regenerate`, `clear`, room selection, utilization summary) + Room-wise Seating Chart with filters.
- **Phase 3:** Search & filtering (Students, Exams, Benches, Charts), `@media print` stylesheets, and ReportLab PDF exports (Seating Chart & Student Lists).
- **Phase 4:** Upgraded Dashboard reports & statistics, `ProtectedError` handling, Bootstrap forms & alerts, Django Admin customization, and comprehensive automated test suite (`core/tests.py`).

## Next Steps (Production Hardening)
1. Perform manual browser & print verification using the checklist in [08_TESTING_AND_VALIDATION.md](./08_TESTING_AND_VALIDATION.md).
2. Add user authentication (`@login_required`) and role-based access control.
3. Move `SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS`, and `TIME_ZONE` to environment variables.
4. Recreate a clean Python 3.12 virtual environment and trim `requirements.txt` to minimal dependencies (`Django`, `reportlab`, etc.).
5. Optionally vendor Bootstrap assets locally for offline school use.
