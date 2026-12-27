from django import forms
from .models import SchoolClass, Student, Room, Bench, Exam, ExamRegistration


class SchoolClassForm(forms.ModelForm):
    class Meta:
        model = SchoolClass
        fields = ["class_name", "section"]


class StudentForm(forms.ModelForm):
    class Meta:
        model = Student
        fields = ["name", "roll_number", "school_class"]

class RoomForm(forms.ModelForm):
    class Meta:
        model = Room
        fields = ["room_name"]

class BenchForm(forms.ModelForm):
    class Meta:
        model = Bench
        fields = ["room", "bench_number", "capacity"]

class ExamForm(forms.ModelForm):
    class Meta:
        model = Exam
        fields = ["subject", "exam_date", "start_time", "end_time"]

        widgets = {
            "exam_date": forms.DateInput(attrs={"type": "date"}),
            "start_time": forms.TimeInput(attrs={"type": "time"}),
            "end_time": forms.TimeInput(attrs={"type": "time"}),
        }

class ExamRegistrationForm(forms.Form):
    students = forms.ModelMultipleChoiceField(
        queryset=Student.objects.all().order_by(
            "school_class__class_name",
            "roll_number"
        ),
        widget=forms.CheckboxSelectMultiple,
        required=True
    )