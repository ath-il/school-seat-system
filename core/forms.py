from django import forms
from .models import SchoolClass, Student, Room, Bench, Exam


def _apply_bootstrap_classes(form):
    """Apply Bootstrap 5 classes to standard form widgets."""
    for field in form.fields.values():
        widget = field.widget
        if isinstance(widget, forms.CheckboxSelectMultiple):
            continue
        if isinstance(widget, forms.Select):
            css_class = "form-select"
        elif isinstance(widget, forms.CheckboxInput):
            css_class = "form-check-input"
        else:
            css_class = "form-control"
        existing = widget.attrs.get("class", "")
        widget.attrs["class"] = f"{existing} {css_class}".strip()


class SchoolClassForm(forms.ModelForm):
    class Meta:
        model = SchoolClass
        fields = ["class_name", "section"]

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        _apply_bootstrap_classes(self)

    def clean_class_name(self):
        return self.cleaned_data["class_name"].strip()

    def clean_section(self):
        return self.cleaned_data["section"].strip()


class StudentForm(forms.ModelForm):
    class Meta:
        model = Student
        fields = ["name", "roll_number", "school_class"]

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["school_class"].queryset = SchoolClass.objects.order_by(
            "class_name", "section"
        )
        _apply_bootstrap_classes(self)

    def clean_name(self):
        return self.cleaned_data["name"].strip()

    def clean_roll_number(self):
        return self.cleaned_data["roll_number"].strip()


class RoomForm(forms.ModelForm):
    class Meta:
        model = Room
        fields = ["room_name"]

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        _apply_bootstrap_classes(self)

    def clean_room_name(self):
        return self.cleaned_data["room_name"].strip()


class BenchForm(forms.ModelForm):
    class Meta:
        model = Bench
        fields = ["room", "bench_number", "capacity"]
        widgets = {
            "bench_number": forms.NumberInput(attrs={"min": 1}),
            "capacity": forms.NumberInput(attrs={"min": 1, "max": 3}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["room"].queryset = Room.objects.order_by("room_name")
        _apply_bootstrap_classes(self)


class ExamForm(forms.ModelForm):
    class Meta:
        model = Exam
        fields = ["subject", "exam_date", "start_time", "end_time"]
        widgets = {
            "exam_date": forms.DateInput(attrs={"type": "date"}),
            "start_time": forms.TimeInput(attrs={"type": "time"}),
            "end_time": forms.TimeInput(attrs={"type": "time"}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        _apply_bootstrap_classes(self)

    def clean_subject(self):
        return self.cleaned_data["subject"].strip()


class ExamRegistrationForm(forms.Form):
    students = forms.ModelMultipleChoiceField(
        queryset=Student.objects.select_related("school_class").order_by(
            "school_class__class_name",
            "school_class__section",
            "roll_number",
        ),
        widget=forms.CheckboxSelectMultiple,
        required=True,
        error_messages={"required": "Please select at least one student to register."},
    )

    def __init__(self, *args, exclude_student_ids=None, **kwargs):
        super().__init__(*args, **kwargs)
        qs = Student.objects.select_related("school_class").order_by(
            "school_class__class_name",
            "school_class__section",
            "roll_number",
        )
        if exclude_student_ids:
            qs = qs.exclude(id__in=exclude_student_ids)
        self.fields["students"].queryset = qs
