# Database Migration Plan (SQLite → PostgreSQL 19 → Prisma)

This document defines the **strictly non-destructive** database strategy for SeatWise.

---

## 1. Golden Safety Rules

1. **Never delete, overwrite, or modify `db.sqlite3`.** Keep it untouched as the source of truth until Phase 10 is signed off.
2. **Always create a timestamped backup** of `db.sqlite3` before touching PostgreSQL.
3. **Never run destructive Prisma commands** (`prisma db push --force-reset`, `prisma migrate reset`, `DROP TABLE`, `TRUNCATE`).
4. **Preserve every table name, column name, PK, FK, unique constraint, and `CHECK` constraint.**
5. **Verify exact row counts** in PostgreSQL against `db.sqlite3` after migration.

---

## 2. Current Situation (Phase 1 Assessment)

- Django's `config/settings.py` currently points to **SQLite** (`db.sqlite3`).
- The user confirmed there is **no separate live PostgreSQL backup**.
- PostgreSQL `19` is installed locally at `C:\Program Files\PostgreSQL\19`.
- Therefore, Phase 2 will:
  1. Back up `db.sqlite3` to a safe timestamped copy (`backups/db.sqlite3.YYYYMMDD-HHMMSS.bak`, gitignored).
  2. Verify PostgreSQL 19 service is running and check connection credentials.
  3. Create a **new** PostgreSQL database (e.g., `seatwise_db`) without touching any other PostgreSQL databases.
  4. Use Django's own schema migrations (`python manage.py migrate` via a temporary env override — **without editing** `db.sqlite3`!) **OR** create the exact Django schema in PostgreSQL so every Django table, index, `CHECK` constraint, `UNIQUE` constraint, and `auth_user` table is 100% faithful.
  5. Export all records from `db.sqlite3` (`python manage.py dumpdata` excluding nothing important, or a verified Python copy script preserving IDs and foreign keys) and import them into `seatwise_db`.
  6. Reset PostgreSQL sequences (`id` auto-increment counters) for every table.
  7. Verify **exact row-by-row parity** between `db.sqlite3` and PostgreSQL `seatwise_db`.
  8. Take a `pg_dump` backup of the newly populated PostgreSQL database (`backups/seatwise_db_initial.sql` or `.dump`).

> **Why use Django's schema to initialize the empty PostgreSQL DB?**
> Because `core/migrations/0001–0003` + Django `auth` migrations automatically create the exact PostgreSQL `core_*` tables, `auth_user`, `CHECK` constraints, `UNIQUE` constraints, and indexes that a real Django-on-PostgreSQL deployment has—with zero manual SQL guesswork!

---

## 3. Prisma Workflow (Phase 4 — Read-Only Introspection)

Once PostgreSQL `seatwise_db` is populated and backed up:

1. Point `web/.env.local` `DATABASE_URL` to `seatwise_db`.
2. Run:
   ```powershell
   npx prisma db pull
   npx prisma generate
   ```
3. Inspect `web/prisma/schema.prisma` to confirm:
   - Exact `@@map("core_...")` and `@map("...")` attributes.
   - `BigInt` IDs match PostgreSQL `bigint`.
   - Unique constraints match (`unique_roll_number_per_class`, `unique_bench_per_room`, `unique_student_exam_registration`, `unique_student_allocation_per_exam`, `unique_seat_per_exam`).
   - `onDelete` behavior matches (`Restrict`/`NoAction` for `PROTECT`, `Cascade` for `CASCADE`).
4. **Do NOT run `prisma migrate dev` or `prisma db push`** against the live database unless a documented, approved future schema change is explicitly needed.

---

## 4. Rollback Plan

- At any point, `db.sqlite3` and `backups/db.sqlite3.*.bak` remain completely unchanged.
- Django at the repository root continues to run against `db.sqlite3` safely during the entire migration.
- If a PostgreSQL import hits any issue, only the brand-new `seatwise_db` staging DB is inspected and corrected (never touching `db.sqlite3`).

---

## 5. Migration Execution Log

### Phase 2 — Backup & SQLite → PostgreSQL 19 Migration (2026-12-27)

- **SQLite Backup:** `backups/db.sqlite3.20261227-215150.bak` (`225,280` bytes, `PRAGMA integrity_check: ok`, `0` mismatches across all 18 tables).
- **Target Database:** `seatwise_db` on **PostgreSQL 19.0** (`localhost:5432`).
- **Schema Initialization:** Applied all 21 Django migrations (`admin`, `auth`, `contenttypes`, `core`, `sessions`) using [`scripts/pg_bootstrap_settings.py`](../scripts/pg_bootstrap_settings.py) — zero edits to `config/settings.py` or `db.sqlite3`.
- **Data Migration:** Executed [`scripts/migrate_sqlite_to_postgres.py`](../scripts/migrate_sqlite_to_postgres.py) (read-only SQLite → atomic PostgreSQL transaction + sequence resets + `content_type_id` remap for `django_admin_log`).
- **PostgreSQL Backup:** `backups/seatwise_db_initial.dump` (`pg_dump -Fc`).
- **Verified Row-Count Parity (`0` mismatches):**

| Table | SQLite | PostgreSQL | Status |
| --- | ---: | ---: | --- |
| `auth_user` | 1 | 1 | OK |
| `auth_group` | 0 | 0 | OK |
| `auth_user_groups` | 0 | 0 | OK |
| `core_schoolclass` | 1 | 1 | OK |
| `core_student` | 4 | 4 | OK |
| `core_room` | 2 | 2 | OK |
| `core_bench` | 2 | 2 | OK |
| `core_exam` | 1 | 1 | OK |
| `core_examregistration` | 2 | 2 | OK |
| `core_allocation` | 2 | 2 | OK |
| `django_session` | 2 | 2 | OK |
| `django_admin_log` | 2 | 2 | OK |
| `django_content_type` | 13 | 13 | OK |
| `auth_permission` | 52 | 52 | OK |
| `django_migrations` | 21 | 21 | OK |

- **Auth User Verification:** `id=1`, `username=athil`, `is_superuser=True`, `is_staff=True`, `is_active=True`, hash prefix `pbkdf2_sha256...` preserved intact.
- **Original `db.sqlite3`:** Opened read-only, completely untouched.
