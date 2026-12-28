# 03 — Database Design

SeatWise uses **SQLite** (`db.sqlite3`) configured in `config/settings.py` with `DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'`. All 7 models live in `core/models.py`.

> **Schema Stability:** All remaining modules (Automatic Seating Allocation, Class Mixing, Allocation Management, Seating Chart, PDF Export, Search/Filtering, Reports) were implemented **without any breaking schema changes or new migrations**. The existing 3 migrations (`0001`, `0002`, `0003`) remain unchanged.

---

## 1. Entity-Relationship Diagram (Mermaid)

```mermaid
erDiagram
    SchoolClass {
        BigAutoField id PK
        CharField class_name "max_length=20"
        CharField section "max_length=10"
    }

    Student {
        BigAutoField id PK
        CharField name "max_length=100"
        CharField roll_number "max_length=20"
        ForeignKey school_class_id FK "PROTECT -> SchoolClass"
    }

    Room {
        BigAutoField id PK
        CharField room_name "max_length=50, UNIQUE"
    }

    Bench {
        BigAutoField id PK
        ForeignKey room_id FK "PROTECT -> Room"
        PositiveIntegerField bench_number "clean >= 1"
        PositiveSmallIntegerField capacity "default=2, CHECK 1..3"
    }

    Exam {
        BigAutoField id PK
        CharField subject "max_length=100"
        DateField exam_date
        TimeField start_time
        TimeField end_time "clean > start_time"
    }

    ExamRegistration {
        BigAutoField id PK
        ForeignKey exam_id FK "CASCADE -> Exam"
        ForeignKey student_id FK "CASCADE -> Student"
    }

    Allocation {
        BigAutoField id PK
        ForeignKey exam_id FK "CASCADE -> Exam"
        ForeignKey student_id FK "CASCADE -> Student"
        ForeignKey bench_id FK "PROTECT -> Bench"
        PositiveSmallIntegerField seat_number "1=Left, 2=Middle, 3=Right"
    }

    SchoolClass ||--o{ Student : "has (students)"
    Room ||--o{ Bench : "contains (benches)"
    Exam ||--o{ ExamRegistration : "has (registrations)"
    Student ||--o{ ExamRegistration : "enrolled in (exam_registrations)"
    Exam ||--o{ Allocation : "has (allocations)"
    Student ||--o{ Allocation : "assigned to (allocations)"
    Bench ||--o{ Allocation : "holds (allocations)"
```

---

## 2. Database Constraints & Model `clean()` Validation

| Model | DB-Level Constraints | Model-Level `clean()` Validation |
| --- | --- | --- |
| `SchoolClass` | None (preserved to avoid migration risk) | Rejects case-insensitive duplicate `(class_name, section)` |
| `Student` | `UniqueConstraint(["school_class", "roll_number"], name="unique_roll_number_per_class")` | Django `ModelForm` surfaces constraint via `non_field_errors` |
| `Room` | `room_name` `unique=True` | Standard uniqueness validation |
| `Bench` | `UniqueConstraint(["room", "bench_number"], name="unique_bench_per_room")`; `CheckConstraint(capacity 1..3, name="bench_capacity_1_to_3")` | Rejects `bench_number < 1` and `capacity` outside `1..3` |
| `Exam` | None | Rejects `start_time >= end_time` |
| `ExamRegistration` | `UniqueConstraint(["exam", "student"], name="unique_student_exam_registration")` | Duplicate prevention also enforced via `get_or_create` in `transaction.atomic()` |
| `Allocation` | `UniqueConstraint(["exam", "student"], name="unique_student_allocation_per_exam")`; `UniqueConstraint(["exam", "bench", "seat_number"], name="unique_seat_per_exam")` | Rejects `seat_number < 1` or `seat_number > bench.capacity`; rejects students without an `ExamRegistration` for the exam |

---

## 3. Deletion Behavior (`on_delete`) & UI Safety

| Parent Deleted | Child Model | Behavior | UI Handling |
| --- | --- | --- | --- |
| `SchoolClass` | `Student` | `PROTECT` | Caught in `class_delete` → friendly error message, no HTTP 500 |
| `Room` | `Bench` | `PROTECT` | Caught in `room_delete` → friendly error message, no HTTP 500 |
| `Bench` | `Allocation` | `PROTECT` | Caught in `bench_delete` → friendly error message, no HTTP 500 |
| `Exam` | `ExamRegistration`, `Allocation` | `CASCADE` | Confirmation page shown before POST delete |
| `Student` | `ExamRegistration`, `Allocation` | `CASCADE` | Confirmation page shown before POST delete |
| `ExamRegistration` | Linked `Allocation` | Removed together in `registration_remove` | Wrapped in `transaction.atomic()` so no orphan allocations remain |

---

## 4. Migration History (Unchanged)

| Migration | Generated | Summary |
| --- | --- | --- |
| `0001_initial.py` | 2026-12-25 | Created `SchoolClass`, `Student`, `unique_roll_number_per_class`. |
| `0002_exam_room_bench_allocation_examregistration_and_more.py` | 2026-12-25 | Created `Exam`, `Room`, `Bench`, `Allocation`, `ExamRegistration`, `unique_bench_per_room`. |
| `0003_bench_capacity_alter_allocation_seat_number_and_more.py` | 2026-12-27 | Added `Bench.capacity` (`1`–`3`), updated `seat_number` choices to `Left`/`Middle`/`Right`, set `Bench.room` to `PROTECT`, added `bench_capacity_1_to_3`. |
