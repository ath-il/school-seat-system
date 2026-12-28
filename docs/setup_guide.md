# Setup & Execution Guide (Windows)

Instructions for running **both** the legacy Django reference app and the new **Next.js (`web/`)** app on Windows with PowerShell or Command Prompt (`cmd.exe`).

---

## 1. Prerequisites Verified on This Machine

- **Python:** `3.12.10` (`Django 5.2.20`, `ReportLab 5.2.0`, `psycopg 3.3.11`)
- **PostgreSQL:** `19.0` running on `localhost:5432` (database: `seatwise_db`)
- **Node.js:** `v22.15.1`
- **npm:** `10.9.2`

---

## 2. Database Backups Created

| Backup | Path | Details |
| --- | --- | --- |
| Original SQLite | `backups/db.sqlite3.20261227-215150.bak` | `225,280` bytes, `integrity_check: ok` |
| Initial PostgreSQL 19 | `backups/seatwise_db_initial.dump` | `50,841` bytes (`pg_dump -Fc`) |

Both `backups/` and `web/.env.local` are listed in `.gitignore` and must never be committed.

---

## 3. Running the New Next.js App (`web/`)

### Step 1 — Set your PostgreSQL password in `web/.env.local`
`web/.env.local` already exists with a freshly generated `NEXTAUTH_SECRET`. Open `web/.env.local` and replace `YOUR_PASSWORD` with your local `postgres` user password:

```env
DATABASE_URL="postgresql://postgres:YOUR_REAL_PASSWORD@localhost:5432/seatwise_db?schema=public"
```

### Step 2 — Verify PostgreSQL connectivity & existing records (read-only)
From `D:\coding\school-seat-system\web`:

```cmd
cd web
npx prisma db pull
npx prisma generate
npm run db:verify
```

Expected output from `npm run db:verify`:
- `auth_user: 1` (`username=athil`, `staff=true`, `superuser=true`, `algo=pbkdf2_sha256`)
- `core_schoolclass: 1`
- `core_student: 4`
- `core_room: 2`
- `core_bench: 2`
- `core_exam: 1`
- `core_examregistration: 2`
- `core_allocation: 2`

### Step 3 — Start the development server

```cmd
npm run dev
```

Open **http://localhost:3000** and sign in using your existing Django admin account (`athil` and its existing password — verified via Django's `pbkdf2_sha256` hash directly from PostgreSQL `auth_user`).

### Step 4 — Verification Commands

```cmd
npm run typecheck
npm run test
npm run lint
npm run build
```

---

## 4. Production Deployment Checklist

1. Set strong `NEXTAUTH_SECRET`, `NEXTAUTH_URL` (HTTPS domain), and production `DATABASE_URL` in your hosting environment.
2. Back up PostgreSQL before any future schema changes (`pg_dump -Fc`).
3. Run `npx prisma generate` and `npm run build`.
4. Start with `npm run start` behind HTTPS (e.g., Nginx / Caddy / managed Node hosting).
5. Confirm `GET /api/health` returns `{"status":"ok","db":"connected"}` and unauthenticated `GET /api/students` returns `401`.
6. When adding the future Python Google OR-Tools service, set `OPTIMIZATION_SERVICE_URL` and `OPTIMIZATION_SERVICE_API_KEY`.

---

## 5. Legacy Django App (Read-Only Reference)

`db.sqlite3` and the root Django codebase remain completely untouched for side-by-side comparison:

```cmd
python manage.py check
python manage.py test
python manage.py runserver
```

URL: `http://127.0.0.1:8000/`
