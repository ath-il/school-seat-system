# Target Architecture — SeatWise (Next.js + TypeScript + PostgreSQL)

This document defines the target full-stack architecture for migrating **SeatWise** from Django (`config/` + `core/`) to a modern, strict TypeScript Next.js application located in `web/`, sharing the same PostgreSQL database and staying ready for a future Python Google OR-Tools optimization service.

> Legacy Django documentation has been archived in [`docs/legacy-django/`](./legacy-django/).

---

## 1. Approved Migration Decisions

| Area | Decision |
| --- | --- |
| **Application Location** | New Next.js app in `web/` alongside the untouched Django project at the repository root (safe side-by-side comparison until Phase 10). |
| **Database Engine** | PostgreSQL `19` (migrating existing records from `db.sqlite3` non-destructively in Phase 2 after creating a verified backup). |
| **ORM Strategy** | Prisma ORM in **introspection-only mode** (`prisma db pull` + `prisma generate`) preserving all existing Django table/column names (`@@map` / `@map`). |
| **Package Manager** | **`npm`** (bundled with Node.js, zero extra setup on Windows, reliable lockfile). |
| **Included Modules** | All currently completed modules in commit `9b36056`, **including** greedy class-mixed seating allocation, room-wise seating chart, and PDF exports. |
| **Authentication** | **Auth.js** (Credentials provider) verifying Django's `pbkdf2_sha256` password hashes against the existing `auth_user` table (`is_staff` / `is_superuser` mapped to admin role). All dashboard pages and API routes require authentication. |
| **Future Optimization Engine** | Separate Python FastAPI microservice using **Google OR-Tools CP-SAT**, communicating over REST/JSON (contract defined, algorithms **not** implemented yet). |

---

## 2. High-Level System Architecture

```mermaid
flowchart LR
    Browser["Browser (Desktop / Mobile)"]
    NextUI["Next.js App Router\n(React + Tailwind + shadcn/ui)"]
    ServerLayer["Server Actions & API Routes\n(Auth.js Guard + Zod Validation)"]
    Services["Service Layer\n(Business Logic & Transactions)"]
    Repos["Repository Layer\n(Prisma Client + Error Mapping)"]
    PG[("PostgreSQL 19\n(Django core_* & auth_user tables)")]
    PyOpt["Future Python Service\n(FastAPI + Google OR-Tools CP-SAT)"]

    Browser <-->|"HTTPS / Forms / JSON / PDF"| NextUI
    NextUI <--> ServerLayer
    ServerLayer <--> Services
    Services <--> Repos
    Repos <--> PG
    Services -.->|"Future REST/JSON API"| PyOpt
```

---

## 3. Target Folder Structure (`web/`)

```text
web/
├── prisma/
│   └── schema.prisma                # Introspected from PostgreSQL (@@map / @map)
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   └── login/page.tsx       # Public login page
│   │   ├── (dashboard)/             # Protected layout (responsive sidebar + topbar)
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx             # Dashboard & KPI overview
│   │   │   ├── classes/             # Class CRUD pages
│   │   │   ├── students/            # Student CRUD + search/filter pages
│   │   │   ├── rooms/               # Room CRUD pages
│   │   │   ├── benches/             # Bench CRUD + room filter pages
│   │   │   ├── exams/               # Exam CRUD + search/date filter pages
│   │   │   ├── registrations/       # Index + /exams/[examId]/registrations
│   │   │   └── allocations/         # Index + manage + seating chart
│   │   └── api/
│   │       ├── auth/[...nextauth]/  # Auth.js route handler
│   │       ├── health/              # DB connectivity health check
│   │       ├── classes/             # REST endpoints
│   │       ├── students/
│   │       ├── rooms/
│   │       ├── benches/
│   │       ├── exams/
│   │       │   └── [examId]/
│   │       │       ├── registrations/
│   │       │       └── allocations/ # Generate / Regenerate / Clear / Chart / PDFs
│   │       └── ...
│   ├── components/
│   │   ├── ui/                      # shadcn/ui primitives (Button, Dialog, Table, etc.)
│   │   ├── layout/                  # AppSidebar, Topbar, MobileNav
│   │   └── shared/                  # DataTable, ConfirmDialog, EmptyState, FormErrorBanner
│   ├── server/
│   │   ├── auth/
│   │   │   ├── auth.ts              # Auth.js configuration
│   │   │   ├── django-password.ts   # PBKDF2-SHA256 verifier compatible with Django auth_user
│   │   │   └── guards.ts            # requireAuth() / requireAdmin() helpers
│   │   ├── services/                # Pure business logic & transaction orchestration
│   │   │   ├── class.service.ts
│   │   │   ├── student.service.ts
│   │   │   ├── room.service.ts
│   │   │   ├── bench.service.ts
│   │   │   ├── exam.service.ts
│   │   │   ├── registration.service.ts
│   │   │   ├── allocation.service.ts
│   │   │   ├── pdf.service.ts
│   │   │   └── optimization-client.ts  # Typed placeholder contract for future OR-Tools API
│   │   └── repositories/            # Prisma queries + P2002/P2003 error translation
│   ├── lib/
│   │   ├── db.ts                    # Singleton PrismaClient
│   │   ├── errors.ts                # Domain errors (ValidationError, ConflictError, ProtectedDeleteError)
│   │   ├── serialize.ts             # BigInt / Date / Time safe serialization helpers
│   │   ├── utils.ts                 # cn(), formatting helpers
│   │   └── validation/              # Zod schemas mirroring Django forms.py + model clean()
│   └── types/                       # Shared DTOs & view models
├── tests/                           # Unit, validation, integration, API, and regression tests
├── .env.local                       # Local secrets (gitignored — NEVER commit)
├── .env.example                     # Safe template with placeholder values
├── next.config.ts
├── tsconfig.json                    # strict: true
└── package.json
```

---

## 4. Layer Responsibilities

1. **UI Components (`src/components/`, `src/app/(dashboard)/`):** Rendering, accessibility, loading skeletons, empty states, confirmation dialogs, and optimistic/inline UX. **No direct Prisma queries in client components.**
2. **Route Handlers & Server Actions (`src/app/`):** Parse request parameters, call `requireAdmin()` / `requireAuth()`, validate input with Zod, call a service function, and return serialized DTOs or HTTP status codes.
3. **Service Layer (`src/server/services/`):** Enforce every business rule (duplicate checks, `end_time > start_time`, `seat_number <= bench.capacity`, atomic registration removal + allocation cleanup, greedy class-mixing algorithm, capacity checks).
4. **Repository Layer (`src/server/repositories/`):** Encapsulate Prisma queries, transactions (`prisma.$transaction`), and convert Prisma errors (`P2002` unique violation, `P2003` foreign key `PROTECT` violation, `P2025` not found) into typed domain errors.
5. **Validation (`src/lib/validation/`):** Shared Zod schemas usable by both React forms and server-side handlers (server is always authoritative).

---

## 5. Key Engineering Guardrails

- **Database credentials & secrets** (`DATABASE_URL`, `AUTH_SECRET`) exist only on the server (never prefixed with `NEXT_PUBLIC_`).
- **`BigInt` safety:** PostgreSQL `bigint` primary/foreign keys are mapped cleanly and converted via `src/lib/serialize.ts` before crossing the Server → Client or JSON boundary.
- **Timezone safety:** PostgreSQL `DATE` (`exam_date`) and `TIME` (`start_time`, `end_time`) are formatted/parsed as explicit strings (`YYYY-MM-DD`, `HH:mm`) so server/browser UTC offsets never shift exam dates.
- **No silent downgrades:** All existing validation rules, error messages, and `PROTECT` delete semantics from Django are preserved.
- **Future-ready solver boundary:** `allocation.service.ts` exposes a clean planner interface so the current greedy heuristic can later call the Python OR-Tools service behind a feature flag or solver selector.
