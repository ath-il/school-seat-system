from django.shortcuts import render, redirect, get_object_or_404

# Create your views here.
from .models import SchoolClass, Student, Room, Bench, Exam, ExamRegistration
from .forms import StudentForm, SchoolClassForm, RoomForm, BenchForm, ExamForm, ExamRegistrationForm

def dashboard(request):
    context = {
        "total_classes": SchoolClass.objects.count(),
        "total_students": Student.objects.count(),
        "total_rooms": Room.objects.count(),
        "total_benches": Bench.objects.count(),
        "total_exams": Exam.objects.count(),
    }

    return render(request, "core/dashboard.html", context)
def student_list(request):
    students = Student.objects.select_related("school_class").all()

    return render(request, "core/student_list.html", {
        "students": students
    })


def student_add(request):
    if request.method == "POST":
        form = StudentForm(request.POST)

        if form.is_valid():
            form.save()
            return redirect("student_list")
    else:
        form = StudentForm()

    return render(request, "core/student_form.html", {
        "form": form,
        "title": "Add Student"
    })


def student_edit(request, student_id):
    student = get_object_or_404(Student, id=student_id)

    if request.method == "POST":
        form = StudentForm(request.POST, instance=student)

        if form.is_valid():
            form.save()
            return redirect("student_list")
    else:
        form = StudentForm(instance=student)

    return render(request, "core/student_form.html", {
        "form": form,
        "title": "Edit Student"
    })


def student_delete(request, student_id):
    student = get_object_or_404(Student, id=student_id)

    if request.method == "POST":
        student.delete()
        return redirect("student_list")

    return render(request, "core/student_confirm_delete.html", {
        "student": student
    })    
def class_list(request):
    classes = SchoolClass.objects.all()
    return render(request, "core/class_list.html", {"classes": classes})


def class_add(request):
    if request.method == "POST":
        form = SchoolClassForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect("class_list")
    else:
        form = SchoolClassForm()

    return render(request, "core/class_form.html", {
        "form": form,
        "title": "Add Class"
    })
def class_edit(request, class_id):
    school_class = get_object_or_404(SchoolClass, id=class_id)

    if request.method == "POST":
        form = SchoolClassForm(request.POST, instance=school_class)
        if form.is_valid():
            form.save()
            return redirect("class_list")
    else:
        form = SchoolClassForm(instance=school_class)

    return render(request, "core/class_form.html", {
        "form": form,
        "title": "Edit Class"
    })


def class_delete(request, class_id):
    school_class = get_object_or_404(SchoolClass, id=class_id)

    if request.method == "POST":
        school_class.delete()
        return redirect("class_list")

    return render(request, "core/class_confirm_delete.html", {
        "school_class": school_class
    })

def room_list(request):
    rooms = Room.objects.all()
    return render(request, "core/room_list.html", {
        "rooms": rooms
    })


def room_add(request):
    if request.method == "POST":
        form = RoomForm(request.POST)

        if form.is_valid():
            form.save()
            return redirect("room_list")
    else:
        form = RoomForm()

    return render(request, "core/room_form.html", {
        "form": form,
        "title": "Add Room"
    })
def room_edit(request, room_id):
    room = get_object_or_404(Room, id=room_id)

    if request.method == "POST":
        form = RoomForm(request.POST, instance=room)

        if form.is_valid():
            form.save()
            return redirect("room_list")
    else:
        form = RoomForm(instance=room)

    return render(request, "core/room_form.html", {
        "form": form,
        "title": "Edit Room"
    })


def room_delete(request, room_id):
    room = get_object_or_404(Room, id=room_id)

    if request.method == "POST":
        room.delete()
        return redirect("room_list")

    return render(request, "core/room_confirm_delete.html", {
        "room": room
    })

def bench_list(request):
    benches = Bench.objects.select_related("room").all()

    return render(request, "core/bench_list.html", {
        "benches": benches
    })


def bench_add(request):
    if request.method == "POST":
        form = BenchForm(request.POST)

        if form.is_valid():
            form.save()
            return redirect("bench_list")
    else:
        form = BenchForm()

    return render(request, "core/bench_form.html", {
        "form": form,
        "title": "Add Bench"
    })
def bench_edit(request, bench_id):
    bench = get_object_or_404(Bench, id=bench_id)

    if request.method == "POST":
        form = BenchForm(request.POST, instance=bench)

        if form.is_valid():
            form.save()
            return redirect("bench_list")
    else:
        form = BenchForm(instance=bench)

    return render(request, "core/bench_form.html", {
        "form": form,
        "title": "Edit Bench"
    })


def bench_delete(request, bench_id):
    bench = get_object_or_404(Bench, id=bench_id)

    if request.method == "POST":
        bench.delete()
        return redirect("bench_list")

    return render(request, "core/bench_confirm_delete.html", {
        "bench": bench
    })

def exam_list(request):
    exams = Exam.objects.all().order_by("-exam_date")

    return render(request, "core/exam_list.html", {
        "exams": exams
    })


def exam_add(request):
    if request.method == "POST":
        form = ExamForm(request.POST)

        if form.is_valid():
            form.save()
            return redirect("exam_list")
    else:
        form = ExamForm()

    return render(request, "core/exam_form.html", {
        "form": form,
        "title": "Create Exam"
    })

def exam_edit(request, exam_id):
    exam = get_object_or_404(Exam, id=exam_id)

    if request.method == "POST":
        form = ExamForm(request.POST, instance=exam)

        if form.is_valid():
            form.save()
            return redirect("exam_list")
    else:
        form = ExamForm(instance=exam)

    return render(request, "core/exam_form.html", {
        "form": form,
        "title": "Edit Exam"
    })


def exam_delete(request, exam_id):
    exam = get_object_or_404(Exam, id=exam_id)

    if request.method == "POST":
        exam.delete()
        return redirect("exam_list")

    return render(request, "core/exam_confirm_delete.html", {
        "exam": exam
    })

def registration_manage(request, exam_id):
    exam = get_object_or_404(Exam, id=exam_id)

    if request.method == "POST":
        form = ExamRegistrationForm(request.POST)

        if form.is_valid():
            selected_students = form.cleaned_data["students"]

            for student in selected_students:
                ExamRegistration.objects.get_or_create(
                    exam=exam,
                    student=student
                )

            return redirect(
                "registration_manage",
                exam_id=exam.id
            )
    else:
        form = ExamRegistrationForm()

    registrations = ExamRegistration.objects.filter(
        exam=exam
    ).select_related(
        "student",
        "student__school_class"
    )

    return render(request, "core/registration_manage.html", {
        "exam": exam,
        "form": form,
        "registrations": registrations
    })
def registration_remove(request, exam_id, registration_id):
    exam = get_object_or_404(Exam, id=exam_id)

    registration = get_object_or_404(
        ExamRegistration,
        id=registration_id,
        exam=exam
    )

    if request.method == "POST":
        registration.delete()

    return redirect(
        "registration_manage",
        exam_id=exam.id
    )