# Database Changes (Enhancements)

All schema changes are strictly **additive and backward-compatible**. Existing Django-originated tables (`core_schoolclass`, `core_student`, `core_room`, `core_bench`, `core_exam`, `core_examregistration`, `core_allocation`, `auth_user`), primary keys, foreign keys, unique constraints, and records are preserved.

Migration script: [20261231_seatwise_enhancements.sql](../web/prisma/migrations/20261231_seatwise_enhancements.sql)  
Runner script: [apply-enhancements.ts](../web/scripts/apply-enhancements.ts)

## Summary of Changes

| Table | Change | Purpose | Backward Compatibility |
|---|---|---|---|
| `core_student` | `name` altered to `NULL`; added `identification_mode VARCHAR(20) NOT NULL DEFAULT 'full'` + CHECK | Quick Student Identification | Existing rows retain `name` and receive `'full'`. `unique_roll_number_per_class` untouched. |
| `core_exambenchoverride` | New table (`exam_id`, `bench_id`, `override_capacity` CHECK `1..3`, timestamps, unique `(exam_id, bench_id)`) | Exam-specific bench capacity overrides | Exams without overrides use `core_bench.capacity`. |
| `core_exam` | Added nullable `session VARCHAR(50)` | Timetable session grouping | Existing exams continue working with `session = NULL`. |
| `core_examclass` | New table (`exam_id`, `school_class_id`, unique `(exam_id, school_class_id)`) | Timetable class-to-exam eligibility | Existing exams continue supporting manual `core_examregistration`. |

## Verification
- Applied via `npx tsx scripts/apply-enhancements.ts` (no reset, no data loss).
- Verified with `npx prisma generate` and `npm run db:verify`.
