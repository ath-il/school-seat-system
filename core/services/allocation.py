"""Automatic seating allocation and class-mixing services for SeatWise.

Seat position convention (matches Allocation.seat_number choices):
    1 = Left
    2 = Middle
    3 = Right

Bench capacity mapping:
    capacity 1 -> [1]         (Left)
    capacity 2 -> [1, 2]      (Left, Middle)
    capacity 3 -> [1, 2, 3]   (Left, Middle, Right)
"""

import re
from collections import defaultdict

from django.db import IntegrityError, transaction
from django.db.models import Count, Sum

from core.models import Allocation, Bench, Exam, ExamRegistration, Room


SEAT_LABELS = {
    1: "Left",
    2: "Middle",
    3: "Right",
}

ALL_SEAT_NUMBERS = (1, 2, 3)


class AllocationError(Exception):
    """Raised when an allocation cannot be generated safely."""


def get_seat_positions(capacity):
    """Return the valid seat numbers for a bench based on its capacity."""
    if capacity < 1 or capacity > 3:
        raise AllocationError(
            f"Invalid bench capacity ({capacity}). Capacity must be between 1 and 3."
        )
    return list(range(1, capacity + 1))


def natural_roll_key(student):
    """Sort key so numeric roll numbers order naturally (2 before 10)."""
    parts = re.split(r"(\d+)", str(student.roll_number).strip())
    return [int(part) if part.isdigit() else part.lower() for part in parts]


def _class_sort_key(school_class):
    """Deterministic ordering for SchoolClass objects."""
    return (
        school_class.class_name.strip().lower(),
        school_class.section.strip().lower(),
        school_class.id,
    )


def plan_class_mixed_allocations(exam, students, benches):
    """Compute bench/seat assignments that minimize same-class neighbors.

    Algorithm:
    1. Group registered students by their SchoolClass and sort each group
       naturally by roll number.
    2. Walk through benches ordered by room name and bench number.
    3. For each seat slot (1..bench.capacity) on the current bench:
       - Prefer a student from the largest remaining class NOT already
         seated on the current bench.
       - If every remaining student belongs to a class already seated on
         the current bench, pick from the largest remaining class so no
         student is left unallocated (and record a mixing conflict).

    Returns:
        tuple[list[Allocation], int]: (unsaved Allocation objects, number of
        benches that have two or more students from the same class).
    """
    if not students:
        return [], 0

    class_buckets = defaultdict(list)
    class_lookup = {}
    for student in students:
        cid = student.school_class_id
        class_buckets[cid].append(student)
        class_lookup[cid] = student.school_class

    for cid in class_buckets:
        class_buckets[cid].sort(key=natural_roll_key)

    remaining_total = len(students)
    allocations = []
    same_class_benches = 0

    for bench in benches:
        if remaining_total == 0:
            break

        seat_positions = get_seat_positions(bench.capacity)
        classes_on_bench = set()
        bench_has_same_class = False

        for seat_number in seat_positions:
            if remaining_total == 0:
                break

            active_cids = [cid for cid, bucket in class_buckets.items() if bucket]
            preferred_cids = [cid for cid in active_cids if cid not in classes_on_bench]

            candidate_pool = preferred_cids if preferred_cids else active_cids

            # Pick from the class with the most remaining students first;
            # break ties deterministically by class name, section, and id.
            chosen_cid = min(
                candidate_pool,
                key=lambda cid: (
                    -len(class_buckets[cid]),
                    _class_sort_key(class_lookup[cid]),
                ),
            )

            student = class_buckets[chosen_cid].pop(0)
            remaining_total -= 1

            if chosen_cid in classes_on_bench:
                bench_has_same_class = True
            classes_on_bench.add(chosen_cid)

            allocations.append(
                Allocation(
                    exam=exam,
                    student=student,
                    bench=bench,
                    seat_number=seat_number,
                )
            )

        if bench_has_same_class:
            same_class_benches += 1

    return allocations, same_class_benches


def _build_mixing_note(num_classes, same_class_benches):
    """Create a clear, honest explanation of class mixing quality."""
    if num_classes <= 1:
        return (
            "All registered students belong to a single class, so mixing different "
            "classes on the same bench is mathematically impossible."
        )
    if same_class_benches == 0:
        return "Optimal mixing achieved: no bench has two students from the same class."
    return (
        f"Best possible mixing applied. Due to uneven class counts relative to bench "
        f"capacities, {same_class_benches} bench(es) contain students from the same class."
    )


def generate_allocations_for_exam(exam, replace_existing=False, room_ids=None):
    """Validate and atomically generate seating allocations for an exam.

    Raises AllocationError with a readable message if validation fails.
    Existing allocations are NEVER deleted unless all validation passes and
    replace_existing=True.
    """
    registrations = list(
        ExamRegistration.objects.filter(exam=exam)
        .select_related("student", "student__school_class")
    )
    if not registrations:
        raise AllocationError(
            "No students are registered for this exam. Please register students first."
        )

    students = [reg.student for reg in registrations]

    benches_qs = Bench.objects.select_related("room").order_by(
        "room__room_name",
        "bench_number",
    )
    if room_ids is not None:
        if not room_ids:
            raise AllocationError("Please select at least one room for allocation.")
        benches_qs = benches_qs.filter(room_id__in=room_ids)

    benches = list(benches_qs)
    if not benches:
        raise AllocationError(
            "No benches are available. Please add rooms and benches before allocating seats."
        )

    total_capacity = sum(bench.capacity for bench in benches)
    total_registered = len(students)

    if total_registered > total_capacity:
        shortage = total_registered - total_capacity
        raise AllocationError(
            f"Insufficient seating capacity: {total_registered} student(s) registered, "
            f"but only {total_capacity} seat(s) available ({shortage} seat(s) short)."
        )

    # Plan assignments BEFORE opening the delete/write step.
    planned_allocations, same_class_benches = plan_class_mixed_allocations(
        exam=exam,
        students=students,
        benches=benches,
    )

    if len(planned_allocations) != total_registered:
        raise AllocationError(
            "Allocation planning failed to assign all registered students. "
            "No changes were saved."
        )

    # Validate each planned allocation's invariants in memory.
    seen_students = set()
    seen_seats = set()
    registered_ids = {s.id for s in students}

    for alloc in planned_allocations:
        if alloc.student_id not in registered_ids:
            raise AllocationError("Attempted to allocate an unregistered student.")
        if alloc.seat_number < 1 or alloc.seat_number > alloc.bench.capacity:
            raise AllocationError(
                f"Invalid seat {alloc.seat_number} for {alloc.bench} "
                f"(capacity {alloc.bench.capacity})."
            )
        if alloc.student_id in seen_students:
            raise AllocationError("Duplicate student detected in allocation plan.")
        seat_key = (alloc.bench_id, alloc.seat_number)
        if seat_key in seen_seats:
            raise AllocationError("Duplicate bench seat detected in allocation plan.")
        seen_students.add(alloc.student_id)
        seen_seats.add(seat_key)

    try:
        with transaction.atomic():
            # Serialize concurrent allocation attempts on the exam row
            # (effective on databases supporting row-level locks; safe on SQLite).
            Exam.objects.select_for_update().get(pk=exam.pk)

            existing_count = Allocation.objects.filter(exam=exam).count()
            if existing_count > 0 and not replace_existing:
                raise AllocationError(
                    f"This exam already has {existing_count} existing allocation(s). "
                    "Use Regenerate Allocation to safely replace them."
                )

            if existing_count > 0:
                Allocation.objects.filter(exam=exam).delete()

            Allocation.objects.bulk_create(planned_allocations)
    except IntegrityError as exc:
        raise AllocationError(
            "A database constraint conflict occurred while saving allocations. "
            "No partial allocation was saved. Please try again."
        ) from exc

    num_classes = len({s.school_class_id for s in students})
    rooms_used = len({a.bench.room_id for a in planned_allocations})
    benches_used = len({a.bench_id for a in planned_allocations})

    return {
        "created_count": len(planned_allocations),
        "total_registered": total_registered,
        "total_capacity": total_capacity,
        "empty_seats": total_capacity - len(planned_allocations),
        "rooms_used": rooms_used,
        "benches_used": benches_used,
        "same_class_benches": same_class_benches,
        "num_classes": num_classes,
        "mixing_note": _build_mixing_note(num_classes, same_class_benches),
    }


def clear_allocations_for_exam(exam):
    """Delete all seating allocations for an exam atomically."""
    with transaction.atomic():
        deleted_count, _ = Allocation.objects.filter(exam=exam).delete()
    return deleted_count


def get_exam_allocation_summary(exam):
    """Compute accurate, database-backed allocation statistics for an exam."""
    registrations_qs = ExamRegistration.objects.filter(exam=exam).select_related(
        "student", "student__school_class"
    )
    allocations_qs = Allocation.objects.filter(exam=exam).select_related(
        "student", "student__school_class", "bench", "bench__room"
    )

    registered_ids = set(registrations_qs.values_list("student_id", flat=True))
    allocations = list(allocations_qs)
    allocated_ids = {alloc.student_id for alloc in allocations}

    unallocated_ids = registered_ids - allocated_ids
    unallocated_students = [
        reg.student
        for reg in registrations_qs
        if reg.student_id in unallocated_ids
    ]
    unallocated_students.sort(
        key=lambda s: (_class_sort_key(s.school_class), natural_roll_key(s))
    )

    total_capacity = Bench.objects.aggregate(total=Sum("capacity"))["total"] or 0
    total_registered = len(registered_ids)
    total_allocated = len(allocations)

    # Calculate class-mixing quality from actual DB rows
    bench_classes = defaultdict(list)
    for alloc in allocations:
        bench_classes[alloc.bench_id].append(alloc.student.school_class_id)
    same_class_benches = sum(
        1 for cids in bench_classes.values() if len(cids) != len(set(cids))
    )
    num_classes = len(
        {alloc.student.school_class_id for alloc in allocations}
    )

    # Room-wise utilization
    rooms = list(
        Room.objects.annotate(
            bench_count=Count("benches", distinct=True),
            room_capacity=Sum("benches__capacity"),
        ).order_by("room_name")
    )
    allocated_per_room = defaultdict(int)
    for alloc in allocations:
        allocated_per_room[alloc.bench.room_id] += 1

    room_utilization = []
    for room in rooms:
        cap = room.room_capacity or 0
        occ = allocated_per_room[room.id]
        pct = round((occ / cap) * 100, 1) if cap > 0 else 0
        room_utilization.append(
            {
                "room": room,
                "bench_count": room.bench_count,
                "capacity": cap,
                "occupied": occ,
                "empty": max(cap - occ, 0),
                "utilization_pct": pct,
            }
        )

    if total_allocated == 0:
        status = "not_allocated"
        status_label = "Not Allocated"
    elif unallocated_students:
        status = "partial"
        status_label = "Partially Allocated"
    else:
        status = "allocated"
        status_label = "Allocated"

    return {
        "status": status,
        "status_label": status_label,
        "total_registered": total_registered,
        "total_allocated": total_allocated,
        "total_capacity": total_capacity,
        "available_seats": max(total_capacity - total_allocated, 0),
        "shortage": max(total_registered - total_capacity, 0),
        "unallocated_count": len(unallocated_students),
        "unallocated_students": unallocated_students,
        "same_class_benches": same_class_benches,
        "num_classes": num_classes,
        "mixing_note": (
            _build_mixing_note(num_classes, same_class_benches)
            if total_allocated > 0
            else ""
        ),
        "room_utilization": room_utilization,
    }


def get_room_wise_chart_data(exam, room_id=None, class_id=None):
    """Return structured room -> bench -> seat slots built strictly from DB data.

    Each seat slot dict contains:
        seat_number: 1, 2, or 3
        label: 'Left', 'Middle', or 'Right'
        state: 'occupied' | 'empty' | 'filtered_out' | 'unavailable'
        allocation: Allocation instance or None
    """
    benches_qs = Bench.objects.select_related("room").order_by(
        "room__room_name", "bench_number"
    )
    if room_id:
        benches_qs = benches_qs.filter(room_id=room_id)
    benches = list(benches_qs)

    allocations = list(
        Allocation.objects.filter(exam=exam)
        .select_related("student", "student__school_class", "bench", "bench__room")
    )

    alloc_map = {
        (alloc.bench_id, alloc.seat_number): alloc
        for alloc in allocations
    }

    rooms_dict = {}
    for bench in benches:
        room = bench.room
        if room.id not in rooms_dict:
            rooms_dict[room.id] = {
                "room": room,
                "benches": [],
                "total_capacity": 0,
                "occupied_count": 0,
                "empty_count": 0,
                "matching_count": 0,
            }

        room_entry = rooms_dict[room.id]
        room_entry["total_capacity"] += bench.capacity

        seats = []
        active_positions = set(get_seat_positions(bench.capacity))
        bench_has_same_class = False
        seen_classes = set()

        for seat_number in ALL_SEAT_NUMBERS:
            label = SEAT_LABELS[seat_number]
            if seat_number not in active_positions:
                seats.append(
                    {
                        "seat_number": seat_number,
                        "label": label,
                        "state": "unavailable",
                        "allocation": None,
                    }
                )
                continue

            alloc = alloc_map.get((bench.id, seat_number))
            if alloc is None:
                room_entry["empty_count"] += 1
                seats.append(
                    {
                        "seat_number": seat_number,
                        "label": label,
                        "state": "empty",
                        "allocation": None,
                    }
                )
            else:
                room_entry["occupied_count"] += 1
                cid = alloc.student.school_class_id
                if cid in seen_classes:
                    bench_has_same_class = True
                seen_classes.add(cid)

                if class_id and str(cid) != str(class_id):
                    state = "filtered_out"
                else:
                    state = "occupied"
                    room_entry["matching_count"] += 1

                seats.append(
                    {
                        "seat_number": seat_number,
                        "label": label,
                        "state": state,
                        "allocation": alloc,
                    }
                )

        room_entry["benches"].append(
            {
                "bench": bench,
                "seats": seats,
                "has_same_class": bench_has_same_class,
            }
        )

    rooms_list = list(rooms_dict.values())
    if class_id:
        # Keep rooms that have at least one matching student when filtering by class.
        rooms_list = [r for r in rooms_list if r["matching_count"] > 0]

    return rooms_list
