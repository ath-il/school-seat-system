# Testing Strategy

This document defines the testing layers required to verify that the migrated Next.js application matches Django's existing **28 passing tests** plus adds authentication, authorization, and API coverage.

---

## 1. Test Stack (To Be Installed in Phase 3 / Phase 9)

- **Unit, Validation, Service & API Tests:** **Vitest** (fast, TypeScript-native, works cleanly with Next.js).
- **Database Integration Tests:** Run against a dedicated **test PostgreSQL database** or rolled-back transactions — **never** against production/primary data.
- **UI / End-to-End Smoke Tests (optional Phase 9):** Playwright for critical login, CRUD, registration, allocation, seating chart, and PDF download flows.

---

## 2. Test Categories

| Category | What Must Be Verified |
| --- | --- |
| **1. Zod Validation Tests** | Trimming whitespace; duplicate/empty strings; `benchNumber >= 1`; `capacity` strictly `1..3`; `endTime > startTime`; invalid date filter handling; empty registration selection rejected. |
| **2. Django Password & Auth Tests** | Valid Django `pbkdf2_sha256` hash verifies `true`; wrong password fails; inactive user rejected; `is_staff`/`is_superuser` role mapping works; unauthenticated requests to dashboard & APIs return redirect/`401`. |
| **3. Database Preservation Tests** | Exact row counts match `db.sqlite3` snapshot; `BigInt` IDs serialize safely; `DATE` (`exam_date`) and `TIME` (`start_time`/`end_time`) have zero timezone drift; unique & `CHECK` constraints trigger properly. |
| **4. CRUD & `PROTECT` Error Tests** | Create/read/update/delete for Classes, Students, Rooms, Benches, Exams; deleting a class with students, room with benches, or bench with allocations returns friendly `409` error without crashing. |
| **5. Registration Regression Tests** | Bulk add registers multiple students atomically; duplicate student submissions skip cleanly; removing a registration also deletes any linked allocation for that exam/student; `GET` cannot mutate state. |
| **6. Allocation & Mixing Regression Tests (Parity with Django's 14 tests)** | Seat positions (`1→[1]`, `2→[1,2]`, `3→[1,2,3]`); optimal 3-class mixing; single student; odd student counts; insufficient capacity preserves existing allocations; zero students / zero benches errors; regenerate vs. duplicate block; DB unique constraint violations; uneven class best-effort mixing; single-class honest limitation message. |
| **7. Seating Chart & PDF Export Tests** | Room/class filter logic; `occupied` / `empty` / `unavailable` / `filtered_out` states; special characters (`&`, `<`, `>`) render safely in HTML & PDF; PDF endpoints return `200` with `application/pdf` and `%PDF` header. |
| **8. Authorization & Method Safety Tests** | Unauthenticated `GET`/`POST` to protected routes blocked; `GET` to `POST`-only endpoints (`generate`, `regenerate`, `clear`) returns `405`. |

---

## 3. Baseline Reference

Original Django test suite: [`core/tests.py`](../core/tests.py) (`28` tests documented in [`docs/legacy-django/08_TESTING_AND_VALIDATION.md`](./legacy-django/08_TESTING_AND_VALIDATION.md)). Every scenario there will have an explicit TypeScript counterpart.
