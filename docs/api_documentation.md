# API Documentation (Planned Next.js Route Handlers)

All API endpoints under `/api/*` (except `/api/auth/*` and `/api/health`) require an authenticated admin session from Auth.js. Unauthenticated requests return `401 Unauthorized`; unauthorized roles return `403 Forbidden`.

> **Serialization Rule:** `BigInt` database IDs are returned as strings (or safe numeric strings) consistently across all JSON responses. Dates use `YYYY-MM-DD`; times use `HH:mm` (24-hour).

---

## 1. Standard Error Format

```json
{
  "error": "Cannot delete Class '10 A' because students are still assigned to it.",
  "code": "PROTECTED_RESOURCE",
  "fieldErrors": {
    "rollNumber": ["A student with this roll number already exists in the selected class."]
  }
}
```

| HTTP Status | Meaning |
| --- | --- |
| `200` / `201` | Success / Created |
| `400` | Validation error (Zod or business rule) |
| `401` | Not authenticated |
| `403` | Authenticated but insufficient permission |
| `404` | Record not found |
| `405` | HTTP method not allowed (e.g., `GET` on `POST`-only action) |
| `409` | Conflict (unique constraint or `PROTECT` foreign key block) |
| `500` | Unexpected server error (no stack traces or DB secrets leaked) |

---

## 2. Endpoints Overview (To Be Implemented in Phases 6–7)

### Health & Auth
| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Verifies app & PostgreSQL connectivity (`{ status: "ok", db: "connected" }`) |
| `*` | `/api/auth/[...nextauth]` | Public | Auth.js login / logout / session endpoints |

### Dashboard
| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/dashboard` | KPI totals + recent exams allocation overview |

### Classes
| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/classes?q=&page=&pageSize=` | Paginated classes with `studentCount` |
| `POST` | `/api/classes` | Create class (case-insensitive duplicate check) |
| `GET` | `/api/classes/:id` | Get class detail |
| `PATCH` | `/api/classes/:id` | Update class |
| `DELETE` | `/api/classes/:id` | Delete class (`409` if students exist) |

### Students
| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/students?q=&classId=&page=&pageSize=` | Search by name/roll, filter by class |
| `POST` | `/api/students` | Create student (unique per class) |
| `GET` | `/api/students/:id` | Get student detail |
| `PATCH` | `/api/students/:id` | Update student |
| `DELETE` | `/api/students/:id` | Delete student (cascades registrations & allocations) |

### Rooms
| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/rooms?q=&page=&pageSize=` | List rooms with `benchCount` and `totalCapacity` |
| `POST` | `/api/rooms` | Create room (unique `roomName`) |
| `GET` | `/api/rooms/:id` | Get room detail |
| `PATCH` | `/api/rooms/:id` | Update room |
| `DELETE` | `/api/rooms/:id` | Delete room (`409` if benches exist) |

### Benches
| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/benches?roomId=&page=&pageSize=` | List benches + `totalDisplayedCapacity` |
| `POST` | `/api/benches` | Create bench (`benchNumber >= 1`, `capacity 1..3`) |
| `GET` | `/api/benches/:id` | Get bench detail |
| `PATCH` | `/api/benches/:id` | Update bench |
| `DELETE` | `/api/benches/:id` | Delete bench (`409` if allocations exist) |

### Exams
| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/exams?q=&date=&page=&pageSize=` | Search by subject, filter by `YYYY-MM-DD` |
| `POST` | `/api/exams` | Create exam (`endTime > startTime`) |
| `GET` | `/api/exams/:id` | Get exam detail with registration/allocation counts |
| `PATCH` | `/api/exams/:id` | Update exam |
| `DELETE` | `/api/exams/:id` | Delete exam (cascades registrations & allocations) |

### Exam Registrations
| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/exams/:examId/registrations` | Registered list + unregistered students + capacity summary |
| `POST` | `/api/exams/:examId/registrations` | Bulk register `{ studentIds: string[] }` (transactional, skips duplicates) |
| `DELETE` | `/api/exams/:examId/registrations/:registrationId` | Atomically deletes linked `Allocation` + `ExamRegistration` |

### Allocations, Seating Chart & PDF Export
| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/exams/:examId/allocations` | Allocation summary, room utilization, unallocated students |
| `POST` | `/api/exams/:examId/allocations/generate` | Generate allocations (`replaceExisting: false`, optional `roomIds[]`) |
| `POST` | `/api/exams/:examId/allocations/regenerate` | Validate then atomically replace allocations (`replaceExisting: true`) |
| `POST` | `/api/exams/:examId/allocations/clear` | Clear exam allocations (keeps registrations) |
| `GET` | `/api/exams/:examId/seating-chart?roomId=&classId=` | Structured Room → Bench → Seat slot JSON |
| `GET` | `/api/exams/:examId/seating-chart/pdf?roomId=&classId=` | Landscape A4 Seating Chart PDF (`application/pdf`) |
| `GET` | `/api/exams/:examId/allocations/student-list/pdf?roomId=&classId=` | Portrait A4 Student Allocation List PDF (`application/pdf`) |
