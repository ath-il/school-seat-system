# 01 — Project Overview

## 1. Problem Statement

Schools frequently manage examination seating using spreadsheets, printed rosters, or manual pen-and-paper assignment. That manual process is:

- **Time-consuming:** Matching hundreds of students across classes to rooms and benches before every exam requires repeated clerical work.
- **Error-prone:** Duplicate seat assignments, missed students, or exceeding bench capacity easily occur when changes happen late.
- **Hard to maintain:** Updating student rolls, adding a room, or handling varying bench capacities (1, 2, or 3 seats per bench) forces manual rework across documents.
- **Difficult to audit:** Administrators lack a single source of truth linking classes, students, rooms, benches, exams, and registrations.

**SeatWise** addresses this by providing a centralized Django web application for maintaining school examination master data and exam registrations, laying the foundation for automated seating allocation.

---

## 2. Project Objectives

1. Maintain structured records for **classes**, **students**, **rooms**, **benches**, and **exams**.
2. Enforce core data integrity rules at the database level (unique roll numbers per class, unique room names, unique bench numbers per room, bench capacity bounded between `1` and `3`, unique exam registrations per student/exam).
3. Provide a clean, simple web dashboard for viewing summary counts and navigating across modules.
4. Enable administrators to register and unregister multiple students for each examination without creating duplicates.
5. Prepare a clean schema (`Allocation` model) to support future automatic seating allocation with **Left**, **Middle**, and **Right** seat positions.

---

## 3. Target Users

- **School Administrators / Exam Controllers:** Primary users who configure classes, rooms, benches, exams, and student registrations.
- **Examination Cell Staff:** Users who maintain student lists and verify exam registration counts.
- **Teachers / Invigilators (Future):** Intended consumers of generated room-wise seating charts and printable PDFs once future milestones are implemented.

*(Note: Authentication and role-based permissions are not yet implemented in the application views; currently only the built-in Django Admin at `/admin/` requires login.)*

---

## 4. Scope

### In Scope (Current Milestone — Completed)
- Dashboard summary counters
- Full CRUD for Classes (`SchoolClass`)
- Full CRUD for Students (`Student`)
- Full CRUD for Rooms (`Room`)
- Full CRUD for Benches (`Bench`) with configurable capacity `1`–`3`
- Full CRUD for Exams (`Exam`)
- Exam Registration management (multi-select add, list, count, duplicate prevention, POST removal)
- Database schema and Django Admin registration for `Allocation` (model only)

### Out of Scope (Pending Future Milestones)
- Automatic seating allocation algorithm
- Class-wise student mixing / anti-cheating separation rules
- Bench capacity enforcement during allocation
- Seating chart visualization and regeneration
- Printable views and PDF/Excel export
- Reporting and analytics
- User authentication/authorization for custom views
- Automated unit/integration test suite

---

## 5. Expected Outcomes

Once all planned milestones are finished, SeatWise is expected to provide:

- Accurate, centrally managed school examination records with database-enforced constraints.
- Fast bulk registration of students per examination.
- Reliable, conflict-free automatic seating allocation respecting bench capacity (`1`–`3`) and separating students from the same class where possible.
- Ready-to-print room-wise seating charts and summary reports for exam days.

---

## 6. Current Milestone Status

- **Completed:** Dashboard, Class Management, Student Management, Room Management, Bench Management, Exam Management, and Exam Registration.
- **Next Milestone:** Automatic Seating Allocation.
