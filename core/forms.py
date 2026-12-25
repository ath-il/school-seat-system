from django import forms
from .models import SchoolClass, Student


class SchoolClassForm(forms.ModelForm):
    class Meta:
        model = SchoolClass
        fields = ["class_name", "section"]


class StudentForm(forms.ModelForm):
    class Meta:
        model = Student
        fields = ["name", "roll_number", "school_class"]