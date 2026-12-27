# 03 — Database Design

SeatWise uses **SQLite** (`db.sqlite3`) configured in `config/settings.py` with `DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'`. Every model therefore has an auto-incrementing 64-bit integer primary key field named `id`.

All 7 models live in `core/models.py`. All 3 migrations in `core/migrations/` are applied.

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
        PositiveIntegerField bench_number
        PositiveSmallIntegerField capacity "default=2, CHECK 1..3"
    }

    Exam {
        BigAutoField id PK
        CharField subject "max_length=100"
        DateField exam_date
        TimeField start_time
        TimeField end_time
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

## 2. Model-by-Model Reference

### 2.1 `SchoolClass`
- **Purpose:** Represents a school class/grade and section (e.g., `10 A`).
- **String Representation:** `f"{self.class_name} {self.section}"`

| Field | Type | Constraints / Options |
| --- | --- | --- |
| `id` | `BigAutoField` | Primary key (auto-created) |
| `class_name` | `CharField(max_length=20)` | Required |
| `section` | `CharField(max_length=10)` | Required |

- **Database Constraints:** None (note: no uniqueness constraint on `(class_name, section)` yet).
- **Reverse Relations:** `students` (from `Student.school_class`).

---

### 2.2 `Student`
- **Purpose:** Represents a student belonging to a single `SchoolClass`.
- **String Representation:** `f"{self.roll_number} - {self.name}"`

| Field | Type | Constraints / Options |
| --- | --- | --- |
| `id` | `BigAutoField` | Primary key (auto-created) |
| `name` | `CharField(max_length=100)` | Required |
| `roll_number` | `CharField(max_length=20)` | Required |
| `school_class` | `ForeignKey(SchoolClass)` | `on_delete=models.PROTECT`, `related_name="students"` |

- **Database Constraints:**
  - `UniqueConstraint(fields=["school_class", "roll_number"], name="unique_roll_number_per_class")` — prevents duplicate roll numbers within the same class.
- **Reverse Relations:** `exam_registrations` (from `ExamRegistration.student`), `allocations` (from `Allocation.student`).

---

### 2.3 `Room`
- **Purpose:** Represents an examination hall or classroom.
- **String Representation:** `self.room_name`

| Field | Type | Constraints / Options |
| --- | --- | --- |
| `id` | `BigAutoField` | Primary key (auto-created) |
| `room_name` | `CharField(max_length=50)` | `unique=True`, Required |

- **Database Constraints:** Column-level `UNIQUE` on `room_name`.
- **Reverse Relations:** `benches` (from `Bench.room`).

---

### 2.4 `Bench`
- **Purpose:** Represents a physical bench inside a `Room` with a configurable seating capacity (`1`–`3`).
- **String Representation:** `f"{self.room.room_name} - Bench {self.bench_number}"`

| Field | Type | Constraints / Options |
| --- | --- | --- |
| `id` | `BigAutoField` | Primary key (auto-created) |
| `room` | `ForeignKey(Room)` | `on_delete=models.PROTECT`, `related_name="benches"` |
| `bench_number` | `PositiveIntegerField` | Required (note: `0` is allowed at DB/model level) |
| `capacity` | `PositiveSmallIntegerField` | `default=2`, `validators=[MinValueValidator(1), MaxValueValidator(3)]` |

- **Database Constraints:**
  - `UniqueConstraint(fields=["room", "bench_number"], name="unique_bench_per_room")` — each room cannot have two benches with the same number.
  - `CheckConstraint(condition=Q(capacity__gte=1) & Q(capacity__lte=3), name="bench_capacity_1_to_3")` — enforces capacity `1`–`3` at the database level as well as form validation.
- **Reverse Relations:** `allocations` (from `Allocation.bench`).

---

### 2.5 `Exam`
- **Purpose:** Represents a scheduled examination.
- **String Representation:** `f"{self.subject} - {self.exam_date}"`

| Field | Type | Constraints / Options |
| --- | --- | --- |
| `id` | `BigAutoField` | Primary key (auto-created) |
| `subject` | `CharField(max_length=100)` | Required |
| `exam_date` | `DateField` | Required |
| `start_time` | `TimeField` | Required |
| `end_time` | `TimeField` | Required |

- **Database Constraints:** None (note: no validation that `end_time > start_time`).
- **Reverse Relations:** `registrations` (from `ExamRegistration.exam`), `allocations` (from `Allocation.exam`).

---

### 2.6 `ExamRegistration`
- **Purpose:** Join model recording which students are registered for which exams.
- **String Representation:** `f"{self.student} - {self.exam}"`

| Field | Type | Constraints / Options |
| --- | --- | --- |
| `id` | `BigAutoField` | Primary key (auto-created) |
| `exam` | `ForeignKey(Exam)` | `on_delete=models.CASCADE`, `related_name="registrations"` |
| `student` | `ForeignKey(Student)` | `on_delete=models.CASCADE`, `related_name="exam_registrations"` |

- **Database Constraints:**
  - `UniqueConstraint(fields=["exam", "student"], name="unique_student_exam_registration")` — prevents a student from being registered twice for the same exam.

---

### 2.7 `Allocation` *(Schema Exists — Feature Not Implemented)*
- **Purpose:** Stores a student's assigned bench and seat position for a specific exam.
- **Current Status:** Present in `core/models.py`, migrated in `0002` and `0003`, and registered in Django Admin. **Not used by any view, form, URL, or template yet.**
- **String Representation:** `f"{self.student} - {self.bench}"`

| Field | Type | Constraints / Options |
| --- | --- | --- |
| `id` | `BigAutoField` | Primary key (auto-created) |
| `exam` | `ForeignKey(Exam)` | `on_delete=models.CASCADE`, `related_name="allocations"` |
| `student` | `ForeignKey(Student)` | `on_delete=models.CASCADE`, `related_name="allocations"` |
| `bench` | `ForeignKey(Bench)` | `on_delete=models.PROTECT`, `related_name="allocations"` |
| `seat_number` | `PositiveSmallIntegerField` | `choices=[(1, "Left"), (2, "Middle"), (3, "Right")]` |

- **Database Constraints:**
  - `UniqueConstraint(fields=["exam", "student"], name="unique_student_allocation_per_exam")` — a student can occupy at most one seat per exam.
  - `UniqueConstraint(fields=["exam", "bench", "seat_number"], name="unique_seat_per_exam")` — no two students can share the same seat on the same bench for the same exam.
- **Missing Constraints / Rules (to address during Automatic Seating Allocation):**
  - Does not enforce `seat_number <= bench.capacity` (e.g., seat `3` on a capacity-`2` bench).
  - Does not enforce that `student` has an `ExamRegistration` for `exam`.
  - No `CheckConstraint` restricting `seat_number` to `1..3` at the database level (choices only validate in Django forms/full_clean).

---

## 3. Deletion Behavior Summary

| Parent Deleted | Child Model | Behavior (`on_delete`) | UI Impact |
| --- | --- | --- | --- |
| `SchoolClass` | `Student` | `PROTECT` | Unhandled `ProtectedError` (HTTP 500) if students exist |
| `Room` | `Bench` | `PROTECT` | Unhandled `ProtectedError` (HTTP 500) if benches exist |
| `Bench` | `Allocation` | `PROTECT` | Unhandled `ProtectedError` (HTTP 500) if allocations exist |
| `Exam` | `ExamRegistration` | `CASCADE` | Registrations automatically deleted |
| `Exam` | `Allocation` | `CASCADE` | Allocations automatically deleted |
| `Student` | `ExamRegistration` | `CASCADE` | Registrations automatically deleted |
| `Student` | `Allocation` | `CASCADE` | Allocations automatically deleted |

---

## 4. Migration History

| Migration | Generated | Summary |
| --- | --- | --- |
| `0001_initial.py` | 2026-12-25 15:28 | Created `SchoolClass` and `Student` with `unique_roll_number_per_class`. |
| `0002_exam_room_bench_allocation_examregistration_and_more.py` | 2026-12-25 15:34 | Created `Exam`, `Room`, `Bench` (initially `on_delete=CASCADE`), `Allocation` (`Left`/`Right`), `ExamRegistration`, and `unique_bench_per_room`. |
| `0003_bench_capacity_alter_allocation_seat_number_and_more.py` | 2026-12-27 02:35 | Added `Bench.capacity` (default `2`, validators `1`–`3`), updated `Allocation.seat_number` choices to `Left`/`Middle`/`Right`, changed `Bench.room` to `on_delete=PROTECT`, added `bench_capacity_1_to_3` `CheckConstraint`. |
