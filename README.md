# SeatWise — School Examination Seat Management System

**SeatWise** has been migrated from Django to a modern **Next.js + TypeScript + Tailwind CSS + shadcn/ui + Prisma + PostgreSQL 19 + Auth.js** full-stack application inside [`web/`](./web/).

All existing PostgreSQL tables (`core_*` and `auth_user`), records, constraints, business logic, greedy class-mixing seating allocation, room-wise seating charts, and PDF exports have been preserved.

---

## Technology Stack

- **Framework:** Next.js `16.5.3` (App Router, Turbopack)
- **Language:** TypeScript (strict mode, `ES2022`)
- **UI:** React `19.3.1`, Tailwind CSS `4.3.3`, shadcn/ui (Radix UI), Lucide icons, Sonner toasts
- **Database:** PostgreSQL `19` (`seatwise_db`) — preserving Django's original table & column names
- **ORM:** Prisma `7.10.1` (`@prisma/adapter-pg`)
- **Validation:** Zod `4.6.7`
- **Authentication:** Auth.js (`next-auth@4.24.15`) verifying Django `pbkdf2_sha256` password hashes against `auth_user`
- **PDF Export:** PDFKit `0.21.0` (landscape Seating Chart PDF & portrait Student List PDF)
- **Testing:** Vitest `3.2.4`
- **Future Optimization Engine:** Typed REST/JSON client boundary ready for a standalone Python + Google OR-Tools CP-SAT microservice

---

## Quick Start (Windows)

### 1. Set your PostgreSQL password
Open `web/.env.local` and replace `YOUR_PASSWORD` with your local `postgres` user password:

```env
DATABASE_URL="postgresql://postgres:YOUR_REAL_PASSWORD@localhost:5432/seatwise_db?schema=public"
```

### 2. Verify PostgreSQL connection & records
```cmd
cd web
npx prisma db pull
npx prisma generate
npm run db:verify
```

### 3. Run the application
```cmd
npm run dev
```

Open **http://localhost:3000** and sign in with your existing admin username (`athil`) and password.

### 4. Verify quality & tests
```cmd
npm run typecheck
npm run test
npm run lint
npm run build
```

---

## Repository Structure

```text
school-seat-system/
├── web/                  # Next.js full-stack application (all pages, APIs, Prisma, tests)
├── docs/                 # Migration & architecture documentation (plus docs/legacy-django/)
├── backups/              # Gitignored verified SQLite & PostgreSQL backups
├── db.sqlite3            # Original SQLite DB (kept untouched for safety)
└── README.md
```

Legacy Django code (`config/`, `core/`, `manage.py`, `requirements.txt`, `venv/`, `scripts/`) has been removed after migrating and verifying all data in PostgreSQL (`seatwise_db`). Both `backups/` and `db.sqlite3` are kept untouched for rollback safety.

---

## Documentation

- [Architecture](./docs/architecture.md)
- [Database Schema](./docs/database_schema.md)
- [Database Changes (Enhancements)](./docs/DATABASE_CHANGES.md)
- [Quick Student Identification](./docs/QUICK_IDENTIFICATION.md)
- [Room & Bench Configuration](./docs/ROOM_BENCH_CONFIGURATION.md)
- [Timetable Integration](./docs/TIMETABLE_INTEGRATION.md)
- [Seating Algorithm](./docs/SEATING_ALGORITHM.md)
- [Testing Guide](./docs/TESTING.md)
- [Development Progress](./docs/DEVELOPMENT_PROGRESS.md)
- [Database Migration Log](./docs/database_migration.md)
- [Django Feature Inventory](./docs/django_feature_inventory.md)
- [Migration Progress](./docs/migration_progress.md)
- [API Documentation](./docs/api_documentation.md)
- [Testing Strategy](./docs/testing_strategy.md)
- [Setup & Deployment Guide](./docs/setup_guide.md)
- [Future Optimization Engine (OR-Tools)](./docs/future_optimization_engine.md)
