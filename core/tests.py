from datetime import date, time

from django.core.exceptions import ValidationError
from django.test import TestCase
from django.urls import reverse

from core.models import (
    Allocation,
    Bench,
    Exam,
    ExamRegistration,
    Room,
    SchoolClass,
    Student,
)
from core.services.allocation import (
    AllocationError,
    generate_allocations_for_exam,
    get_exam_allocation_summary,
    get_room_wise_chart_data,
    get_seat_positions,
)


def create_exam(subject="Mathematics", exam_date=date(2026, 12, 30)):
    return Exam.objects.create(
        subject=subject,
        exam_date=exam_date,
        start_time=time(9, 0),
        end_time=time(11, 0),
    )


def create_students(school_class, count, prefix=""):
    students = []
    for i in range(1, count + 1):
        students.append(
            Student.objects.create(
                name=f"{prefix}{school_class.class_name}{school_class.section} Student {i}",
                roll_number=str(i),
                school_class=school_class,
            )
        )
    return students


def register_students(exam, students):
    for student in students:
        ExamRegistration.objects.create(exam=exam, student=student)


class SeatPositionHelperTests(TestCase):
    def test_seat_positions_match_capacity(self):
        self.assertEqual(get_seat_positions(1), [1])
        self.assertEqual(get_seat_positions(2), [1, 2])
        self.assertEqual(get_seat_positions(3), [1, 2, 3])

    def test_invalid_capacity_raises_error(self):
        with self.assertRaises(AllocationError):
            get_seat_positions(0)
        with self.assertRaises(AllocationError):
            get_seat_positions(4)


class ModelValidationTests(TestCase):
    def test_duplicate_school_class_rejected(self):
        SchoolClass.objects.create(class_name="10", section="A")
        dup = SchoolClass(class_name="10", section="a")
        with self.assertRaises(ValidationError):
            dup.full_clean()

    def test_bench_number_zero_rejected(self):
        room = Room.objects.create(room_name="R1")
        bench = Bench(room=room, bench_number=0, capacity=2)
        with self.assertRaises(ValidationError):
            bench.full_clean()

    def test_bench_capacity_out_of_range_rejected(self):
        room = Room.objects.create(room_name="R1")
        bench = Bench(room=room, bench_number=1, capacity=4)
        with self.assertRaises(ValidationError):
            bench.full_clean()

    def test_exam_end_time_must_be_after_start_time(self):
        exam = Exam(
            subject="Science",
            exam_date=date(2026, 12, 30),
            start_time=time(11, 0),
            end_time=time(10, 0),
        )
        with self.assertRaises(ValidationError):
            exam.full_clean()

    def test_allocation_rejects_seat_above_bench_capacity(self):
        cls = SchoolClass.objects.create(class_name="8", section="A")
        student = Student.objects.create(name="Ali", roll_number="1", school_class=cls)
        room = Room.objects.create(room_name="R1")
        bench = Bench.objects.create(room=room, bench_number=1, capacity=2)
        exam = create_exam()
        ExamRegistration.objects.create(exam=exam, student=student)

        alloc = Allocation(exam=exam, student=student, bench=bench, seat_number=3)
        with self.assertRaises(ValidationError):
            alloc.full_clean()

    def test_allocation_rejects_unregistered_student(self):
        cls = SchoolClass.objects.create(class_name="8", section="A")
        student = Student.objects.create(name="Sara", roll_number="1", school_class=cls)
        room = Room.objects.create(room_name="R1")
        bench = Bench.objects.create(room=room, bench_number=1, capacity=2)
        exam = create_exam()

        alloc = Allocation(exam=exam, student=student, bench=bench, seat_number=1)
        with self.assertRaises(ValidationError):
            alloc.full_clean()


class AutomaticAllocationTests(TestCase):
    def setUp(self):
        self.exam = create_exam()
        self.c8 = SchoolClass.objects.create(class_name="8", section="A")
        self.c9 = SchoolClass.objects.create(class_name="9", section="A")
        self.c10 = SchoolClass.objects.create(class_name="10", section="A")

    def _assert_allocation_invariants(self, exam):
        reg_ids = set(
            ExamRegistration.objects.filter(exam=exam).values_list("student_id", flat=True)
        )
        allocs = list(Allocation.objects.filter(exam=exam).select_related("bench", "student"))
        alloc_student_ids = [a.student_id for a in allocs]
        seat_keys = [(a.bench_id, a.seat_number) for a in allocs]

        # Exactly one seat per registered student, no duplicates.
        self.assertEqual(len(alloc_student_ids), len(set(alloc_student_ids)))
        self.assertEqual(set(alloc_student_ids), reg_ids)
        self.assertEqual(len(seat_keys), len(set(seat_keys)))

        for a in allocs:
            self.assertGreaterEqual(a.seat_number, 1)
            self.assertLessEqual(a.seat_number, a.bench.capacity)

    def test_01_students_from_multiple_classes_optimal_mixing(self):
        room = Room.objects.create(room_name="Room 101")
        Bench.objects.create(room=room, bench_number=1, capacity=3)
        Bench.objects.create(room=room, bench_number=2, capacity=3)

        students = (
            create_students(self.c8, 2)
            + create_students(self.c9, 2)
            + create_students(self.c10, 2)
        )
        register_students(self.exam, students)

        result = generate_allocations_for_exam(self.exam)
        self.assertEqual(result["created_count"], 6)
        self.assertEqual(result["same_class_benches"], 0)
        self._assert_allocation_invariants(self.exam)

        # Each bench must contain 3 distinct classes.
        for bnum in (1, 2):
            cids = set(
                Allocation.objects.filter(exam=self.exam, bench__bench_number=bnum)
                .values_list("student__school_class_id", flat=True)
            )
            self.assertEqual(len(cids), 3)

    def test_02_only_one_registered_student(self):
        room = Room.objects.create(room_name="Room 101")
        Bench.objects.create(room=room, bench_number=1, capacity=3)
        students = create_students(self.c8, 1)
        register_students(self.exam, students)

        result = generate_allocations_for_exam(self.exam)
        self.assertEqual(result["created_count"], 1)
        self.assertEqual(result["empty_seats"], 2)
        alloc = Allocation.objects.get(exam=self.exam)
        self.assertEqual(alloc.seat_number, 1)  # Left seat
        self._assert_allocation_invariants(self.exam)

    def test_03_odd_number_of_registered_students(self):
        room = Room.objects.create(room_name="Room 101")
        for i in range(1, 4):
            Bench.objects.create(room=room, bench_number=i, capacity=2)
        students = create_students(self.c8, 3) + create_students(self.c9, 2)
        register_students(self.exam, students)

        result = generate_allocations_for_exam(self.exam)
        self.assertEqual(result["created_count"], 5)
        self.assertEqual(result["empty_seats"], 1)
        self._assert_allocation_invariants(self.exam)

    def test_04_bench_capacity_1_uses_left_only(self):
        room = Room.objects.create(room_name="Single Room")
        for i in range(1, 4):
            Bench.objects.create(room=room, bench_number=i, capacity=1)
        students = create_students(self.c8, 3)
        register_students(self.exam, students)

        generate_allocations_for_exam(self.exam)
        seat_nums = set(
            Allocation.objects.filter(exam=self.exam).values_list("seat_number", flat=True)
        )
        self.assertEqual(seat_nums, {1})
        self._assert_allocation_invariants(self.exam)

    def test_05_bench_capacity_2_uses_left_and_middle(self):
        room = Room.objects.create(room_name="Double Room")
        for i in range(1, 3):
            Bench.objects.create(room=room, bench_number=i, capacity=2)
        students = create_students(self.c8, 2) + create_students(self.c9, 2)
        register_students(self.exam, students)

        generate_allocations_for_exam(self.exam)
        seat_nums = set(
            Allocation.objects.filter(exam=self.exam).values_list("seat_number", flat=True)
        )
        self.assertEqual(seat_nums, {1, 2})
        self._assert_allocation_invariants(self.exam)

    def test_06_bench_capacity_3_uses_all_positions(self):
        room = Room.objects.create(room_name="Triple Room")
        Bench.objects.create(room=room, bench_number=1, capacity=3)
        students = (
            create_students(self.c8, 1)
            + create_students(self.c9, 1)
            + create_students(self.c10, 1)
        )
        register_students(self.exam, students)

        generate_allocations_for_exam(self.exam)
        seat_nums = set(
            Allocation.objects.filter(exam=self.exam).values_list("seat_number", flat=True)
        )
        self.assertEqual(seat_nums, {1, 2, 3})
        self._assert_allocation_invariants(self.exam)

    def test_07_insufficient_capacity_raises_and_preserves_existing(self):
        room = Room.objects.create(room_name="Small Room")
        Bench.objects.create(room=room, bench_number=1, capacity=2)
        s1, s2 = create_students(self.c8, 2)
        register_students(self.exam, [s1, s2])
        generate_allocations_for_exam(self.exam)

        # Register a 3rd student so capacity (2) is now exceeded.
        s3 = Student.objects.create(name="Extra", roll_number="3", school_class=self.c8)
        ExamRegistration.objects.create(exam=self.exam, student=s3)

        with self.assertRaises(AllocationError) as ctx:
            generate_allocations_for_exam(self.exam, replace_existing=True)
        self.assertIn("Insufficient seating capacity", str(ctx.exception))
        # Original 2 allocations must remain untouched.
        self.assertEqual(Allocation.objects.filter(exam=self.exam).count(), 2)

    def test_08_no_registered_students_raises_error(self):
        room = Room.objects.create(room_name="Room 101")
        Bench.objects.create(room=room, bench_number=1, capacity=2)
        with self.assertRaises(AllocationError) as ctx:
            generate_allocations_for_exam(self.exam)
        self.assertIn("No students are registered", str(ctx.exception))

    def test_09_no_available_benches_raises_error(self):
        students = create_students(self.c8, 2)
        register_students(self.exam, students)
        with self.assertRaises(AllocationError) as ctx:
            generate_allocations_for_exam(self.exam)
        self.assertIn("No benches are available", str(ctx.exception))

    def test_10_regenerating_existing_allocation_and_duplicate_block(self):
        room = Room.objects.create(room_name="Room 101")
        Bench.objects.create(room=room, bench_number=1, capacity=2)
        Bench.objects.create(room=room, bench_number=2, capacity=2)
        students = create_students(self.c8, 2) + create_students(self.c9, 1)
        register_students(self.exam, students)

        generate_allocations_for_exam(self.exam)
        self.assertEqual(Allocation.objects.filter(exam=self.exam).count(), 3)

        # Calling without replace_existing=True must fail safely.
        with self.assertRaises(AllocationError) as ctx:
            generate_allocations_for_exam(self.exam, replace_existing=False)
        self.assertIn("already has 3 existing allocation", str(ctx.exception))

        # Calling with replace_existing=True replaces cleanly.
        s4 = Student.objects.create(name="Late", roll_number="2", school_class=self.c9)
        ExamRegistration.objects.create(exam=self.exam, student=s4)
        result = generate_allocations_for_exam(self.exam, replace_existing=True)
        self.assertEqual(result["created_count"], 4)
        self._assert_allocation_invariants(self.exam)

    def test_11_duplicate_allocation_prevention_constraints(self):
        room = Room.objects.create(room_name="Room 101")
        bench = Bench.objects.create(room=room, bench_number=1, capacity=2)
        s1, s2 = create_students(self.c8, 2)
        register_students(self.exam, [s1, s2])
        Allocation.objects.create(exam=self.exam, student=s1, bench=bench, seat_number=1)

        from django.db import IntegrityError, transaction
        with self.assertRaises(IntegrityError):
            with transaction.atomic():
                Allocation.objects.create(exam=self.exam, student=s1, bench=bench, seat_number=2)

        with self.assertRaises(IntegrityError):
            with transaction.atomic():
                Allocation.objects.create(exam=self.exam, student=s2, bench=bench, seat_number=1)

    def test_12_different_rooms_with_different_capacities(self):
        r1 = Room.objects.create(room_name="Hall A")
        r2 = Room.objects.create(room_name="Hall B")
        Bench.objects.create(room=r1, bench_number=1, capacity=1)
        Bench.objects.create(room=r1, bench_number=2, capacity=2)
        Bench.objects.create(room=r2, bench_number=1, capacity=3)

        students = (
            create_students(self.c8, 2)
            + create_students(self.c9, 2)
            + create_students(self.c10, 2)
        )
        register_students(self.exam, students)

        result = generate_allocations_for_exam(self.exam)
        self.assertEqual(result["rooms_used"], 2)
        self.assertEqual(result["benches_used"], 3)
        self._assert_allocation_invariants(self.exam)

        chart_data = get_room_wise_chart_data(self.exam)
        self.assertEqual(len(chart_data), 2)
        # Hall A bench 1 (cap 1): seats 2 and 3 must be unavailable
        hall_a_b1_states = [s["state"] for s in chart_data[0]["benches"][0]["seats"]]
        self.assertEqual(hall_a_b1_states, ["occupied", "unavailable", "unavailable"])
        # Hall A bench 2 (cap 2): seat 3 must be unavailable
        hall_a_b2_states = [s["state"] for s in chart_data[0]["benches"][1]["seats"]]
        self.assertEqual(hall_a_b2_states, ["occupied", "occupied", "unavailable"])

    def test_13_students_from_same_class_reports_limitation(self):
        room = Room.objects.create(room_name="Room 101")
        Bench.objects.create(room=room, bench_number=1, capacity=3)
        students = create_students(self.c8, 3)
        register_students(self.exam, students)

        result = generate_allocations_for_exam(self.exam)
        self.assertEqual(result["created_count"], 3)
        self.assertEqual(result["same_class_benches"], 1)
        self.assertIn("single class", result["mixing_note"])
        self._assert_allocation_invariants(self.exam)

    def test_14_uneven_class_counts_best_effort_mixing(self):
        room = Room.objects.create(room_name="Room 101")
        for i in range(1, 5):
            Bench.objects.create(room=room, bench_number=i, capacity=2)
        # 6 from Class 8, 2 from Class 9 -> only 2 benches can be mixed, 2 must have 8+8
        students = create_students(self.c8, 6) + create_students(self.c9, 2)
        register_students(self.exam, students)

        result = generate_allocations_for_exam(self.exam)
        self.assertEqual(result["created_count"], 8)
        self.assertEqual(result["same_class_benches"], 2)
        self.assertIn("Best possible mixing", result["mixing_note"])
        self._assert_allocation_invariants(self.exam)


class ViewsAndIntegrationTests(TestCase):
    def setUp(self):
        self.c8 = SchoolClass.objects.create(class_name="8", section="A")
        self.c9 = SchoolClass.objects.create(class_name="9", section="B")
        self.s1 = Student.objects.create(name="Aarav & Sons", roll_number="1", school_class=self.c8)
        self.s2 = Student.objects.create(name="Diya", roll_number="2", school_class=self.c9)
        self.room = Room.objects.create(room_name="Hall A & B")
        self.bench = Bench.objects.create(room=self.room, bench_number=1, capacity=2)
        self.exam = create_exam(subject="Science & Tech")

    def test_dashboard_and_index_pages_render(self):
        for name in (
            "dashboard",
            "student_list",
            "class_list",
            "room_list",
            "bench_list",
            "exam_list",
            "registration_index",
            "allocation_index",
        ):
            response = self.client.get(reverse(name))
            self.assertEqual(response.status_code, 200, msg=f"Failed route: {name}")

    def test_protected_error_handled_gracefully(self):
        # Deleting class with student redirects with error message instead of 500.
        resp = self.client.post(reverse("class_delete", args=[self.c8.id]), follow=True)
        self.assertEqual(resp.status_code, 200)
        self.assertTrue(SchoolClass.objects.filter(id=self.c8.id).exists())
        self.assertContains(resp, "Cannot delete Class")

        # Deleting room with bench redirects with error message instead of 500.
        resp = self.client.post(reverse("room_delete", args=[self.room.id]), follow=True)
        self.assertEqual(resp.status_code, 200)
        self.assertTrue(Room.objects.filter(id=self.room.id).exists())
        self.assertContains(resp, "Cannot delete Room")

        # Allocate student, then deleting bench with allocation must be caught gracefully.
        register_students(self.exam, [self.s1])
        generate_allocations_for_exam(self.exam)
        resp = self.client.post(reverse("bench_delete", args=[self.bench.id]), follow=True)
        self.assertEqual(resp.status_code, 200)
        self.assertTrue(Bench.objects.filter(id=self.bench.id).exists())
        self.assertContains(resp, "Cannot delete Bench")

    def test_student_duplicate_roll_shows_non_field_error(self):
        resp = self.client.post(
            reverse("student_add"),
            {"name": "Duplicate", "roll_number": "1", "school_class": self.c8.id},
        )
        self.assertEqual(resp.status_code, 200)
        self.assertContains(resp, "already exists")

    def test_search_and_filtering_views(self):
        resp = self.client.get(reverse("student_list"), {"q": "Diya"})
        self.assertContains(resp, "Diya")
        self.assertNotContains(resp, "Aarav &amp; Sons")

        resp = self.client.get(reverse("student_list"), {"class_id": self.c8.id})
        self.assertContains(resp, "Aarav &amp; Sons")
        self.assertNotContains(resp, "Diya")

        resp = self.client.get(reverse("exam_list"), {"q": "Science"})
        self.assertContains(resp, "Science")

        resp = self.client.get(reverse("exam_list"), {"date": "not-a-date"}, follow=True)
        self.assertEqual(resp.status_code, 200)
        self.assertContains(resp, "Invalid date filter ignored")

    def test_registration_and_removal_clears_allocation(self):
        # Empty submission displays error message.
        resp = self.client.post(reverse("registration_manage", args=[self.exam.id]), {})
        self.assertEqual(resp.status_code, 200)
        self.assertContains(resp, "Please select at least one student")

        # Register both students.
        resp = self.client.post(
            reverse("registration_manage", args=[self.exam.id]),
            {"students": [self.s1.id, self.s2.id]},
            follow=True,
        )
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(ExamRegistration.objects.filter(exam=self.exam).count(), 2)

        # Duplicate POST must not create duplicates.
        self.client.post(
            reverse("registration_manage", args=[self.exam.id]),
            {"students": [self.s1.id]},
        )
        self.assertEqual(ExamRegistration.objects.filter(exam=self.exam).count(), 2)

        # Allocate, then GET remove does nothing, POST remove deletes both reg & allocation.
        generate_allocations_for_exam(self.exam)
        reg = ExamRegistration.objects.get(exam=self.exam, student=self.s1)
        self.client.get(reverse("registration_remove", args=[self.exam.id, reg.id]))
        self.assertEqual(ExamRegistration.objects.filter(exam=self.exam).count(), 2)

        self.client.post(reverse("registration_remove", args=[self.exam.id, reg.id]))
        self.assertEqual(ExamRegistration.objects.filter(exam=self.exam).count(), 1)
        self.assertFalse(Allocation.objects.filter(exam=self.exam, student=self.s1).exists())

    def test_allocation_views_and_pdf_exports_with_special_chars(self):
        register_students(self.exam, [self.s1, self.s2])

        # GET on POST-only endpoints returns 405.
        self.assertEqual(
            self.client.get(reverse("allocation_generate", args=[self.exam.id])).status_code,
            405,
        )
        self.assertEqual(
            self.client.get(reverse("allocation_regenerate", args=[self.exam.id])).status_code,
            405,
        )
        self.assertEqual(
            self.client.get(reverse("allocation_clear", args=[self.exam.id])).status_code,
            405,
        )

        # Generate via POST.
        resp = self.client.post(reverse("allocation_generate", args=[self.exam.id]), follow=True)
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(Allocation.objects.filter(exam=self.exam).count(), 2)

        # Summary and seating chart page.
        summary = get_exam_allocation_summary(self.exam)
        self.assertEqual(summary["status"], "allocated")
        self.assertEqual(summary["unallocated_count"], 0)

        chart_resp = self.client.get(reverse("seating_chart", args=[self.exam.id]))
        self.assertEqual(chart_resp.status_code, 200)
        self.assertContains(chart_resp, "Hall A &amp; B")
        self.assertContains(chart_resp, "Aarav &amp; Sons")

        # PDF exports succeed even with '&' in subject, room, and student name.
        chart_pdf = self.client.get(reverse("seating_chart_pdf", args=[self.exam.id]))
        self.assertEqual(chart_pdf.status_code, 200)
        self.assertEqual(chart_pdf["Content-Type"], "application/pdf")
        self.assertTrue(chart_pdf.content.startswith(b"%PDF"))

        list_pdf = self.client.get(
            reverse("allocation_student_list_pdf", args=[self.exam.id]),
            {"room_id": self.room.id},
        )
        self.assertEqual(list_pdf.status_code, 200)
        self.assertEqual(list_pdf["Content-Type"], "application/pdf")
        self.assertTrue(list_pdf.content.startswith(b"%PDF"))

        # Clear allocations via POST.
        self.client.post(reverse("allocation_clear", args=[self.exam.id]))
        self.assertEqual(Allocation.objects.filter(exam=self.exam).count(), 0)
