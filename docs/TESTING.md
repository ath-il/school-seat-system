# Testing Guide

## Test Runner
Vitest `3.2.4` inside `web/`.

## Commands
```bash
cd web
npm run typecheck
npm run test
npm run lint
npm run build
```

## Test Files
- `web/tests/allocation-planner.test.ts` — Greedy class-mixing baseline, capacities 1–3, duplicate rejection.
- `web/tests/api-guards.test.ts` — Auth guards (`401`/`403`), HTTP method safety, error mapping.
- `web/tests/pdf-export.test.ts` — Landscape seating chart PDF & portrait student list PDF generation.
- `web/tests/validation-and-auth.test.ts` — Django PBKDF2 hash verification, UTC-safe date/time serialization, natural roll sort, Zod schemas.
- `web/tests/enhancements.test.ts` — Quick ID schemas, bulk batches, same roll in different classes, exam bench override bounds, effective capacity validation, timetable overlap detection, exam eligibility schemas, and allocation confirm payload validation.
