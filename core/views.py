from django.shortcuts import render, redirect, get_object_or_404

# Create your views here.
from .models import SchoolClass, Student, Room, Bench, Exam
from .forms import StudentForm, SchoolClassForm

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