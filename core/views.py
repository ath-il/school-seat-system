from datetime import date

from django.contrib import messages
from django.db import DatabaseError, transaction
from django.db.models import Count, ProtectedError, Q, Sum
from django.http import HttpResponse
from django.shortcuts import get_object_or_404, redirect, render
from django.utils.text import slugify
from django.views.decorators.http import require_POST

from .forms import (
    BenchForm,
    ExamForm,
    ExamRegistrationForm,
    RoomForm,
    SchoolClassForm,
    StudentForm,
)
from .models import Allocation, Bench, Exam, ExamRegistration, Room, SchoolClass, Student
from .services.allocation import (
    AllocationError,
    clear_allocations_for_exam,
    generate_allocations_for_exam,
    get_exam_allocation_summary,
    get_room_wise_chart_data,
)
from .services.pdf_export import (
    build_seating_chart_pdf,
    build_student_allocation_list_pdf,
)


def _get_exam_overview_rows(exams_qs=None):
    """Build database-backed summary rows for exams."""
    total_capacity = Bench.objects.aggregate(total=Sum("capacity"))["total"] or 0
    if exams_qs is None:
        exams_qs = Exam.objects.all()

    exams = list(
        exams_qs.annotate(
            registered_count=Count("registrations", distinct=True),
            allocated_count=Count("allocations", distinct=True),
        ).order_by("-exam_date", "start_time")
    )

    rows = []
    for exam in exams:
        unallocated_count = max(exam.registered_count - exam.allocated_count, 0)
        if exam.allocated_count == 0:
            status_label = "Not Allocated"
            status_badge = "secondary"
        elif unallocated_count > 0:
            status_label = "Partial"
            status_badge = "warning text-dark"
        else:
            status_label = "Allocated"
            status_badge = "success"

        rows.append(
            {
                "exam": exam,
                "registered_count": exam.registered_count,
                "allocated_count": exam.allocated_count,
                "unallocated_count": unallocated_count,
                "available_seats": max(total_capacity - exam.allocated_count, 0),
                "total_capacity": total_capacity,
                "status_label": status_label,
                "status_badge": status_badge,
            }
        )
    return rows, total_capacity


# ---------------------------------------------------------------------------
# Dashboard & Reports
# ---------------------------------------------------------------------------

def dashboard(request):
    exam_rows, total_capacity = _get_exam_overview_rows()
    total_registered_entries = ExamRegistration.objects.count()
    total_allocated_entries = Allocation.objects.count()
    total_unallocated_entries = sum(row["unallocated_count"] for row in exam_rows)

    context = {
        "total_classes": SchoolClass.objects.count(),
        "total_students": Student.objects.count(),
        "total_rooms": Room.objects.count(),
        "total_benches": Bench.objects.count(),
        "total_exams": Exam.objects.count(),
        "total_capacity": total_capacity,
        "total_registered_entries": total_registered_entries,
        "total_allocated_entries": total_allocated_entries,
        "total_unallocated_entries": total_unallocated_entries,
        "exam_rows": exam_rows[:8],
    }
    return render(request, "core/dashboard.html", context)


# ---------------------------------------------------------------------------
# Student Management (CRUD + Search/Filter)
# ---------------------------------------------------------------------------

def student_list(request):
    query = request.GET.get("q", "").strip()
    class_id = request.GET.get("class_id", "").strip()

    students = Student.objects.select_related("school_class").order_by(
        "school_class__class_name",
        "school_class__section",
        "roll_number",
    )

    if query:
        students = students.filter(
            Q(name__icontains=query) | Q(roll_number__icontains=query)
        )

    if class_id.isdigit():
        students = students.filter(school_class_id=int(class_id))
    else:
        class_id = ""

    classes = SchoolClass.objects.order_by("class_name", "section")

    return render(
        request,
        "core/student_list.html",
        {
            "students": students,
            "classes": classes,
            "query": query,
            "selected_class_id": class_id,
        },
    )


def student_add(request):
    if request.method == "POST":
        form = StudentForm(request.POST)
        if form.is_valid():
            student = form.save()
            messages.success(request, f"Student '{student.name}' added successfully.")
            return redirect("student_list")
    else:
        form = StudentForm()

    return render(
        request,
        "core/student_form.html",
        {"form": form, "title": "Add Student"},
    )


def student_edit(request, student_id):
    student = get_object_or_404(Student, id=student_id)

    if request.method == "POST":
        form = StudentForm(request.POST, instance=student)
        if form.is_valid():
            form.save()
            messages.success(request, f"Student '{student.name}' updated successfully.")
            return redirect("student_list")
    else:
        form = StudentForm(instance=student)

    return render(
        request,
        "core/student_form.html",
        {"form": form, "title": "Edit Student"},
    )


def student_delete(request, student_id):
    student = get_object_or_404(Student, id=student_id)

    if request.method == "POST":
        name = student.name
        student.delete()
        messages.success(request, f"Student '{name}' deleted.")
        return redirect("student_list")

    return render(request, "core/student_confirm_delete.html", {"student": student})


# ---------------------------------------------------------------------------
# Class Management (CRUD)
# ---------------------------------------------------------------------------

def class_list(request):
    classes = SchoolClass.objects.annotate(
        student_count=Count("students")
    ).order_by("class_name", "section")
    return render(request, "core/class_list.html", {"classes": classes})


def class_add(request):
    if request.method == "POST":
        form = SchoolClassForm(request.POST)
        if form.is_valid():
            school_class = form.save()
            messages.success(request, f"Class '{school_class}' added successfully.")
            return redirect("class_list")
    else:
        form = SchoolClassForm()

    return render(
        request,
        "core/class_form.html",
        {"form": form, "title": "Add Class"},
    )


def class_edit(request, class_id):
    school_class = get_object_or_404(SchoolClass, id=class_id)

    if request.method == "POST":
        form = SchoolClassForm(request.POST, instance=school_class)
        if form.is_valid():
            school_class = form.save()
            messages.success(request, f"Class '{school_class}' updated successfully.")
            return redirect("class_list")
    else:
        form = SchoolClassForm(instance=school_class)

    return render(
        request,
        "core/class_form.html",
        {"form": form, "title": "Edit Class"},
    )


def class_delete(request, class_id):
    school_class = get_object_or_404(SchoolClass, id=class_id)

    if request.method == "POST":
        try:
            label = str(school_class)
            school_class.delete()
            messages.success(request, f"Class '{label}' deleted.")
        except ProtectedError:
            messages.error(
                request,
                f"Cannot delete Class '{school_class}' because students are still assigned to it. "
                "Reassign or delete those students first.",
            )
        return redirect("class_list")

    return render(
        request,
        "core/class_confirm_delete.html",
        {"school_class": school_class},
    )


# ---------------------------------------------------------------------------
# Room Management (CRUD)
# ---------------------------------------------------------------------------

def room_list(request):
    rooms = Room.objects.annotate(
        bench_count=Count("benches", distinct=True),
        total_capacity=Sum("benches__capacity"),
    ).order_by("room_name")
    return render(request, "core/room_list.html", {"rooms": rooms})


def room_add(request):
    if request.method == "POST":
        form = RoomForm(request.POST)
        if form.is_valid():
            room = form.save()
            messages.success(request, f"Room '{room.room_name}' added successfully.")
            return redirect("room_list")
    else:
        form = RoomForm()

    return render(
        request,
        "core/room_form.html",
        {"form": form, "title": "Add Room"},
    )


def room_edit(request, room_id):
    room = get_object_or_404(Room, id=room_id)

    if request.method == "POST":
        form = RoomForm(request.POST, instance=room)
        if form.is_valid():
            room = form.save()
            messages.success(request, f"Room '{room.room_name}' updated successfully.")
            return redirect("room_list")
    else:
        form = RoomForm(instance=room)

    return render(
        request,
        "core/room_form.html",
        {"form": form, "title": "Edit Room"},
    )


def room_delete(request, room_id):
    room = get_object_or_404(Room, id=room_id)

    if request.method == "POST":
        try:
            name = room.room_name
            room.delete()
            messages.success(request, f"Room '{name}' deleted.")
        except ProtectedError:
            messages.error(
                request,
                f"Cannot delete Room '{room.room_name}' because it still contains benches. "
                "Delete or move those benches first.",
            )
        return redirect("room_list")

    return render(request, "core/room_confirm_delete.html", {"room": room})


# ---------------------------------------------------------------------------
# Bench Management (CRUD)
# ---------------------------------------------------------------------------

def bench_list(request):
    room_id = request.GET.get("room_id", "").strip()
    benches = Bench.objects.select_related("room").order_by(
        "room__room_name", "bench_number"
    )
    if room_id.isdigit():
        benches = benches.filter(room_id=int(room_id))
    else:
        room_id = ""

    rooms = Room.objects.order_by("room_name")
    total_capacity = benches.aggregate(total=Sum("capacity"))["total"] or 0

    return render(
        request,
        "core/bench_list.html",
        {
            "benches": benches,
            "rooms": rooms,
            "selected_room_id": room_id,
            "total_capacity": total_capacity,
        },
    )


def bench_add(request):
    if request.method == "POST":
        form = BenchForm(request.POST)
        if form.is_valid():
            bench = form.save()
            messages.success(request, f"Bench '{bench}' added successfully.")
            return redirect("bench_list")
    else:
        form = BenchForm()

    return render(
        request,
        "core/bench_form.html",
        {"form": form, "title": "Add Bench"},
    )


def bench_edit(request, bench_id):
    bench = get_object_or_404(Bench, id=bench_id)

    if request.method == "POST":
        form = BenchForm(request.POST, instance=bench)
        if form.is_valid():
            bench = form.save()
            messages.success(request, f"Bench '{bench}' updated successfully.")
            return redirect("bench_list")
    else:
        form = BenchForm(instance=bench)

    return render(
        request,
        "core/bench_form.html",
        {"form": form, "title": "Edit Bench"},
    )


def bench_delete(request, bench_id):
    bench = get_object_or_404(Bench, id=bench_id)

    if request.method == "POST":
        try:
            label = str(bench)
            bench.delete()
            messages.success(request, f"Bench '{label}' deleted.")
        except ProtectedError:
            messages.error(
                request,
                f"Cannot delete Bench '{bench}' because it has existing exam seat allocations. "
                "Clear those allocations first.",
            )
        return redirect("bench_list")

    return render(request, "core/bench_confirm_delete.html", {"bench": bench})


# ---------------------------------------------------------------------------
# Exam Management (CRUD + Search/Filter)
# ---------------------------------------------------------------------------

def exam_list(request):
    query = request.GET.get("q", "").strip()
    exam_date = request.GET.get("date", "").strip()

    exams_qs = Exam.objects.annotate(
        registered_count=Count("registrations", distinct=True),
        allocated_count=Count("allocations", distinct=True),
    ).order_by("-exam_date", "start_time")

    if query:
        exams_qs = exams_qs.filter(subject__icontains=query)
    if exam_date:
        try:
            parsed_date = date.fromisoformat(exam_date)
        except ValueError:
            messages.warning(request, "Invalid date filter ignored. Please use YYYY-MM-DD format.")
            exam_date = ""
        else:
            exams_qs = exams_qs.filter(exam_date=parsed_date)

    return render(
        request,
        "core/exam_list.html",
        {
            "exams": exams_qs,
            "query": query,
            "selected_date": exam_date,
        },
    )


def exam_add(request):
    if request.method == "POST":
        form = ExamForm(request.POST)
        if form.is_valid():
            exam = form.save()
            messages.success(request, f"Exam '{exam.subject}' created successfully.")
            return redirect("exam_list")
    else:
        form = ExamForm()

    return render(
        request,
        "core/exam_form.html",
        {"form": form, "title": "Create Exam"},
    )


def exam_edit(request, exam_id):
    exam = get_object_or_404(Exam, id=exam_id)

    if request.method == "POST":
        form = ExamForm(request.POST, instance=exam)
        if form.is_valid():
            exam = form.save()
            messages.success(request, f"Exam '{exam.subject}' updated successfully.")
            return redirect("exam_list")
    else:
        form = ExamForm(instance=exam)

    return render(
        request,
        "core/exam_form.html",
        {"form": form, "title": "Edit Exam"},
    )


def exam_delete(request, exam_id):
    exam = get_object_or_404(Exam, id=exam_id)

    if request.method == "POST":
        subject = exam.subject
        exam.delete()
        messages.success(request, f"Exam '{subject}' deleted.")
        return redirect("exam_list")

    return render(request, "core/exam_confirm_delete.html", {"exam": exam})


# ---------------------------------------------------------------------------
# Exam Registration
# ---------------------------------------------------------------------------

def registration_index(request):
    exam_rows, total_capacity = _get_exam_overview_rows()
    return render(
        request,
        "core/registration_index.html",
        {
            "exam_rows": exam_rows,
            "total_capacity": total_capacity,
        },
    )


def registration_manage(request, exam_id):
    exam = get_object_or_404(Exam, id=exam_id)
    registered_ids = list(
        ExamRegistration.objects.filter(exam=exam).values_list("student_id", flat=True)
    )

    if request.method == "POST":
        form = ExamRegistrationForm(request.POST)
        if form.is_valid():
            selected_students = form.cleaned_data["students"]
            added_count = 0
            skipped_count = 0
            try:
                with transaction.atomic():
                    for student in selected_students:
                        _, created = ExamRegistration.objects.get_or_create(
                            exam=exam,
                            student=student,
                        )
                        if created:
                            added_count += 1
                        else:
                            skipped_count += 1
            except DatabaseError:
                messages.error(
                    request,
                    "A database error occurred while saving registrations. No changes were saved.",
                )
            else:
                if added_count:
                    messages.success(
                        request,
                        f"Registered {added_count} student(s) for {exam.subject}.",
                    )
                if skipped_count:
                    messages.info(
                        request,
                        f"{skipped_count} selected student(s) were already registered.",
                    )
                return redirect("registration_manage", exam_id=exam.id)
    else:
        form = ExamRegistrationForm(exclude_student_ids=registered_ids)

    registrations = (
        ExamRegistration.objects.filter(exam=exam)
        .select_related("student", "student__school_class")
        .order_by(
            "student__school_class__class_name",
            "student__school_class__section",
            "student__roll_number",
        )
    )

    total_capacity = Bench.objects.aggregate(total=Sum("capacity"))["total"] or 0
    unregistered_count = form.fields["students"].queryset.count()

    return render(
        request,
        "core/registration_manage.html",
        {
            "exam": exam,
            "form": form,
            "registrations": registrations,
            "total_capacity": total_capacity,
            "unregistered_count": unregistered_count,
        },
    )


def registration_remove(request, exam_id, registration_id):
    exam = get_object_or_404(Exam, id=exam_id)
    registration = get_object_or_404(
        ExamRegistration,
        id=registration_id,
        exam=exam,
    )

    if request.method == "POST":
        student_name = registration.student.name
        student_id = registration.student_id
        with transaction.atomic():
            # Keep allocation consistent: remove any seat assigned to this student for this exam.
            Allocation.objects.filter(exam=exam, student_id=student_id).delete()
            registration.delete()
        messages.success(
            request,
            f"Removed '{student_name}' from {exam.subject}.",
        )

    return redirect("registration_manage", exam_id=exam.id)


# ---------------------------------------------------------------------------
# Automatic Seating Allocation & Management
# ---------------------------------------------------------------------------

def allocation_index(request):
    exam_rows, total_capacity = _get_exam_overview_rows()
    return render(
        request,
        "core/allocation_index.html",
        {
            "exam_rows": exam_rows,
            "total_capacity": total_capacity,
        },
    )


def allocation_manage(request, exam_id):
    exam = get_object_or_404(Exam, id=exam_id)
    summary = get_exam_allocation_summary(exam)
    rooms = Room.objects.annotate(
        bench_count=Count("benches", distinct=True),
        room_capacity=Sum("benches__capacity"),
    ).order_by("room_name")

    return render(
        request,
        "core/allocation_manage.html",
        {
            "exam": exam,
            "summary": summary,
            "rooms": rooms,
        },
    )


@require_POST
def allocation_generate(request, exam_id):
    exam = get_object_or_404(Exam, id=exam_id)
    raw_room_ids = request.POST.getlist("room_ids")
    room_ids = [int(rid) for rid in raw_room_ids if rid.isdigit()] if raw_room_ids else None

    try:
        result = generate_allocations_for_exam(
            exam,
            replace_existing=False,
            room_ids=room_ids,
        )
    except AllocationError as exc:
        messages.error(request, str(exc))
    else:
        messages.success(
            request,
            f"Allocated {result['created_count']} student(s) across "
            f"{result['rooms_used']} room(s) and {result['benches_used']} bench(es). "
            f"{result['mixing_note']}",
        )

    return redirect("allocation_manage", exam_id=exam.id)


@require_POST
def allocation_regenerate(request, exam_id):
    exam = get_object_or_404(Exam, id=exam_id)
    raw_room_ids = request.POST.getlist("room_ids")
    room_ids = [int(rid) for rid in raw_room_ids if rid.isdigit()] if raw_room_ids else None

    try:
        result = generate_allocations_for_exam(
            exam,
            replace_existing=True,
            room_ids=room_ids,
        )
    except AllocationError as exc:
        messages.error(request, str(exc))
    else:
        messages.success(
            request,
            f"Regenerated allocations for {result['created_count']} student(s) across "
            f"{result['rooms_used']} room(s) and {result['benches_used']} bench(es). "
            f"{result['mixing_note']}",
        )

    return redirect("allocation_manage", exam_id=exam.id)


@require_POST
def allocation_clear(request, exam_id):
    exam = get_object_or_404(Exam, id=exam_id)
    deleted_count = clear_allocations_for_exam(exam)
    if deleted_count:
        messages.success(
            request,
            f"Cleared {deleted_count} seat allocation(s) for {exam.subject}.",
        )
    else:
        messages.info(request, "No allocations existed for this exam.")
    return redirect("allocation_manage", exam_id=exam.id)


# ---------------------------------------------------------------------------
# Room-Wise Seating Chart & Print / PDF Export
# ---------------------------------------------------------------------------

def seating_chart(request, exam_id):
    exam = get_object_or_404(Exam, id=exam_id)
    room_id_raw = request.GET.get("room_id", "").strip()
    class_id_raw = request.GET.get("class_id", "").strip()

    room_id = int(room_id_raw) if room_id_raw.isdigit() else None
    class_id = int(class_id_raw) if class_id_raw.isdigit() else None

    summary = get_exam_allocation_summary(exam)
    rooms_data = get_room_wise_chart_data(
        exam,
        room_id=room_id,
        class_id=class_id,
    )

    rooms = Room.objects.order_by("room_name")
    classes = SchoolClass.objects.order_by("class_name", "section")

    return render(
        request,
        "core/seating_chart.html",
        {
            "exam": exam,
            "summary": summary,
            "rooms_data": rooms_data,
            "rooms": rooms,
            "classes": classes,
            "selected_room_id": str(room_id) if room_id else "",
            "selected_class_id": str(class_id) if class_id else "",
        },
    )


def seating_chart_pdf(request, exam_id):
    exam = get_object_or_404(Exam, id=exam_id)
    room_id_raw = request.GET.get("room_id", "").strip()
    class_id_raw = request.GET.get("class_id", "").strip()

    room_id = int(room_id_raw) if room_id_raw.isdigit() else None
    class_id = int(class_id_raw) if class_id_raw.isdigit() else None

    summary = get_exam_allocation_summary(exam)
    rooms_data = get_room_wise_chart_data(exam, room_id=room_id, class_id=class_id)
    pdf_bytes = build_seating_chart_pdf(exam, rooms_data, summary)

    slug = slugify(f"{exam.subject}-{exam.exam_date}") or f"exam-{exam.id}"
    filename = f"seating-chart-{slug}.pdf"
    response = HttpResponse(pdf_bytes, content_type="application/pdf")
    response["Content-Disposition"] = f'inline; filename="{filename}"'
    return response


def allocation_student_list_pdf(request, exam_id):
    exam = get_object_or_404(Exam, id=exam_id)
    room_id_raw = request.GET.get("room_id", "").strip()
    class_id_raw = request.GET.get("class_id", "").strip()

    selected_room = None
    allocations_qs = Allocation.objects.filter(exam=exam).select_related(
        "student", "student__school_class", "bench", "bench__room"
    ).order_by("bench__room__room_name", "bench__bench_number", "seat_number")

    if room_id_raw.isdigit():
        selected_room = get_object_or_404(Room, id=int(room_id_raw))
        allocations_qs = allocations_qs.filter(bench__room=selected_room)

    if class_id_raw.isdigit():
        allocations_qs = allocations_qs.filter(student__school_class_id=int(class_id_raw))

    allocations = list(allocations_qs)
    pdf_bytes = build_student_allocation_list_pdf(exam, allocations, room=selected_room)

    suffix = slugify(selected_room.room_name) if selected_room else "all-rooms"
    slug = slugify(f"{exam.subject}-{exam.exam_date}-{suffix}") or f"exam-{exam.id}"
    filename = f"student-list-{slug}.pdf"
    response = HttpResponse(pdf_bytes, content_type="application/pdf")
    response["Content-Disposition"] = f'inline; filename="{filename}"'
    return response
