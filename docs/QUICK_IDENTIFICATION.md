# Quick Student Identification

## Purpose
Allows staff to register and identify students using only **Roll Number + Class** alongside the existing **Full Student Details** workflow, without maintaining two separate student tables.

## Existing Implementation
Previously, `core_student.name` was `NOT NULL`, requiring a full name for every student record.

## Architecture & Database Changes
- Altered `core_student.name` to nullable (`VARCHAR(100) NULL`).
- Added `core_student.identification_mode VARCHAR(20) NOT NULL DEFAULT 'full'` with a PostgreSQL `CHECK` constraint (`'full' | 'quick'`).
- Existing `unique_roll_number_per_class` constraint on `(school_class_id, roll_number)` is preserved.
- Existing student rows keep their exact names and receive `identification_mode = 'full'`.

## API & Service Changes
- `src/server/services/student.service.ts`:
  - `createQuickStudent({ rollNumber, schoolClassId })`
  - `bulkCreateQuickStudents(entries)` (transactional, rejects intra-batch and DB duplicates)
  - `StudentDTO` includes `displayName` and `identificationMode`.
- API Routes (all protected by `requireApiAdmin()`):
  - `POST /api/students/quick`
  - `POST /api/students/quick/bulk`

## Validation Rules
- `rollNumber`: required, trimmed, 1–20 chars.
- `schoolClassId`: required positive numeric ID referencing an existing class.
- Same roll number allowed across different classes; duplicate roll numbers within the same class are rejected with HTTP `409`.

## UI
- `/students/quick` with **Single Entry**, **Bulk Entry**, and **CSV Import** (`roll_number,class` or `roll_number,class_name,section`) with preview.
- Quick mode switcher buttons on `/students`, `/students/new`, and `/students/quick`.
- Students created via Quick ID display a `Quick ID` badge and can be upgraded to full details at any time via Edit.

## Testing & Limitations
- Covered by `web/tests/enhancements.test.ts`.
- Native `.xlsx` binary parsing is not bundled; CSV export from Excel is supported cleanly with client-side preview before import.
