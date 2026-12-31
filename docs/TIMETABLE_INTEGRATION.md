# Timetable Integration & Class Eligibility

## Purpose
Enables staff to group examinations by date and session, assign eligible classes, calculate total eligible student headcount vs. room capacity, detect overlapping timetable conflicts, and sync eligible students into exam registrations.

## Database Changes
- Added nullable `session VARCHAR(50)` column to `core_exam`.
- Added `core_examclass` (`id`, `exam_id` FK `ON DELETE CASCADE`, `school_class_id` FK `ON DELETE RESTRICT`, unique `(exam_id, school_class_id)`).

## API & Service Changes
- `src/server/services/timetable.service.ts`:
  - `timesOverlap(startA, endA, startB, endB)`
  - `listTimetableOptions()`
  - `getTimetableSessionOverview({ date, session })`
  - `updateExamEligibleClasses(examId, classIds)`
  - `syncEligibleClassStudentsToExam(examId)` (uses `createMany` with `skipDuplicates: true`)
- API Routes:
  - `GET /api/timetable?date=YYYY-MM-DD&session=...`
  - `PUT /api/exams/[id]/classes`
  - `POST /api/exams/[id]/sync-eligible`

## UI
- New `/timetable` page linked in the sidebar under Exams.
- `ExamForm` updated with optional `Session` input and `Eligible Classes` checkboxes.
- Displays scheduled exams, unique eligible student headcount, room capacity, shortage warning, conflict alerts, and one-click **Sync Eligible Students**.

## Known Limitations
- Conflict detection checks same-date overlapping time windows across all exams; cross-midnight exams are excluded by `endTime > startTime`.
