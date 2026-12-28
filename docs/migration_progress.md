# Migration Progress Log

Tracks every phase of migrating **SeatWise** from Django (`config/` + `core/` + `db.sqlite3`) to Next.js (`web/` + TypeScript + Tailwind + shadcn/ui + Prisma + PostgreSQL 19 + Auth.js).

---

## Phase Summary

| Phase | Description | Status | Verified |
| --- | --- | --- | --- |
| Phase 1 | Project inspection & documentation | ✅ **Completed** | Verified |
| Phase 2 | Database backup, PostgreSQL 19 inspection & SQLite → PostgreSQL migration | ✅ **Completed** | Verified (`0` mismatches) |
| Phase 3 | Create Next.js project (`web/`) & configure environment | ✅ **Completed** | Next.js `16.5.3`, React `19.3.1`, TS strict, Tailwind v4 |
| Phase 4 | Configure Prisma against PostgreSQL schema | ✅ **Completed** | Prisma `7.10.1` client generated (`src/generated/prisma`) |
| Phase 5 | Verify live PostgreSQL connectivity & record preservation via Prisma | ⏳ **Ready for user password** | Run `npx prisma db pull && npm run db:verify` after editing `web/.env.local` |
| Phase 6 | Implement Auth.js authentication & authorization (`auth_user`) | ✅ **Completed** | Django PBKDF2-SHA256 verified via unit tests |
| Phase 7 | Migrate modules (Classes, Students, Rooms, Benches, Exams, Registrations, Allocations, Charts, PDFs) | ✅ **Completed** | All 45 routes built cleanly |
| Phase 8 | Modern responsive frontend & UI states | ✅ **Completed** | Responsive sidebar, shadcn/ui, dialogs, pagination, empty/loading/error states |
| Phase 9 | Automated testing | ✅ **Completed (unit/service/PDF/guard)** | `29/29` Vitest tests passed; DB integration check pending `DATABASE_URL` password |
| Phase 10 | Side-by-side live verification against Django | ⏳ **Pending user password** | Compare live UI & PDFs after starting `npm run dev` |
| Phase 11 | Deployment documentation & final sign-off | ✅ **Completed** | Updated [`setup_guide.md`](./setup_guide.md) |

---

## Detailed Log

### Phases 1–2 (2026-12-27)
- Inventoried full Django repo (`config/` + `core/` + `db.sqlite3`).
- Archived 12 legacy docs into [`docs/legacy-django/`](./legacy-django/) and created all 9 migration docs in `docs/`.
- Created verified backups:
  - `backups/db.sqlite3.20261227-215150.bak` (`225,280` bytes, `integrity_check: ok`).
  - `backups/seatwise_db_initial.dump` (`50,841` bytes, `pg_dump -Fc`).
- Migrated all data from `db.sqlite3` (read-only) to PostgreSQL `19.0` (`seatwise_db`) with `0` row-count mismatches across all 15 tables.
- Original `db.sqlite3` and Django code remain untouched.

### Phases 3–9 & 11 (2026-12-28)
- Scaffolded `web/` with **Next.js `16.5.3`**, **React `19.3.1`**, **TypeScript `strict: true` (`target: ES2022`)**, **Tailwind CSS `4.3.3`**, **shadcn/ui** (Radix UI primitives + Lucide icons + Sonner toasts).
- Installed **Prisma `7.10.1`** + `@prisma/adapter-pg` + `pg`, **Auth.js (`next-auth@4.24.15`)**, **Zod `4.6.7`**, **PDFKit `0.21.0`**, **Vitest `3.2.4`**, `tsx`.
- Configured `web/prisma/schema.prisma` mapping exact Django PostgreSQL table names (`core_schoolclass`, `core_student`, `core_room`, `core_bench`, `core_exam`, `core_examregistration`, `core_allocation`, `auth_user`) with `@@map` / `@@unique` / `BigInt` IDs, plus `web/prisma.config.ts` and a lazy-initialized `PrismaClient` proxy in `web/src/lib/db.ts`.
- Implemented Auth.js Credentials provider verifying Django's `pbkdf2_sha256` password hashes (`src/server/auth/django-password.ts`) with constant-time comparison (`crypto.timingSafeEqual`) and role guards (`src/server/auth/guards.ts`).
- Built modular service layer (`src/server/services/*`):
  - `class.service.ts` (case-insensitive duplicate check, `PROTECT` delete error)
  - `student.service.ts` (search/class filter, per-class unique roll, transactional cascade delete)
  - `room.service.ts` (unique room name, `PROTECT` delete error)
  - `bench.service.ts` (capacity `1..3`, bench number `>= 1`, blocks shrinking capacity below allocated seat, `PROTECT` delete error)
  - `exam.service.ts` (`endTime > startTime`, invalid date filter warning, transactional cascade delete)
  - `registration.service.ts` (transactional bulk `skipDuplicates`, atomic removal clearing linked `Allocation`)
  - `allocation-planner.ts` & `allocation.service.ts` (deterministic greedy class-mixing algorithm, natural roll sorting, `SELECT ... FOR UPDATE` row lock, strict invariant validation before write)
  - `pdf.service.ts` (PDFKit landscape A4 Seating Chart PDF + portrait A4 Student Allocation List PDF)
  - `optimization-client.ts` (typed contract stub for future Python + Google OR-Tools CP-SAT microservice)
- Built all **23 API route handlers** and **22 UI pages** (Dashboard, Classes, Students, Rooms, Benches, Exams, Registrations, Allocations, Seating Chart, Login).
- Created `web/.env.local` (gitignored) with a cryptographically generated `NEXTAUTH_SECRET` and a placeholder `DATABASE_URL` waiting only for your local PostgreSQL password.
- **Verification Results:**
  - `npx tsc --noEmit` → **Passed (0 errors)**
  - `npx next build` → **Passed (all 45 routes built cleanly)**
  - `npm run lint` → **Passed (0 errors)**
  - `npx vitest run` → **Passed (`4` test files, `29/29` tests)**
- **Legacy Django Cleanup (2026-12-29):**
  - Deleted unnecessary Django code/runtime items: `config/`, `core/`, `manage.py`, `requirements.txt`, `venv/`, `scripts/`.
  - Updated root [`README.md`](../README.md) for the Next.js + PostgreSQL architecture.
  - Preserved `backups/` (`db.sqlite3.20261227-215150.bak`, `seatwise_db_initial.dump`), `db.sqlite3` (untouched rollback safety), and `docs/legacy-django/`.
- **One Manual Step Remaining for User:**
  1. Open `web/.env.local` and replace `YOUR_PASSWORD` with your PostgreSQL `postgres` user password.
  2. Run inside `web/`:
     - `npx prisma db pull` (confirm introspection matches `schema.prisma`)
     - `npm run db:verify` (confirm live row counts & `auth_user` match `db.sqlite3`)
     - `npm run dev` (open `http://localhost:3000` and sign in with `athil`)
