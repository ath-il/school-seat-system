from django.db import models
from django.core.exceptions import ValidationError
from django.core.validators import MinValueValidator, MaxValueValidator
from django.db.models import Q

# 1. School Class
class SchoolClass(models.Model):
    class_name = models.CharField(max_length=20)
    section = models.CharField(max_length=10)

    def clean(self):
        super().clean()
        if self.class_name and self.section:
            duplicate = SchoolClass.objects.filter(
                class_name__iexact=self.class_name.strip(),
                section__iexact=self.section.strip(),
            )
            if self.pk:
                duplicate = duplicate.exclude(pk=self.pk)
            if duplicate.exists():
                raise ValidationError(
                    f"Class {self.class_name.strip()} {self.section.strip()} already exists."
                )

    def __str__(self):
        return f"{self.class_name} {self.section}"


# 2. Student
class Student(models.Model):
    name = models.CharField(max_length=100)
    roll_number = models.CharField(max_length=20)

    school_class = models.ForeignKey(
        SchoolClass,
        on_delete=models.PROTECT,
        related_name="students"
    )

    def __str__(self):
        return f"{self.roll_number} - {self.name}"

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["school_class", "roll_number"],
                name="unique_roll_number_per_class"
            )
        ]


class Room(models.Model):
    room_name = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.room_name

class Bench(models.Model):
    room = models.ForeignKey(
        Room,
        on_delete=models.PROTECT,
        related_name="benches"
    )
    bench_number = models.PositiveIntegerField()
    capacity = models.PositiveSmallIntegerField(
        default=2,
        validators=[
            MinValueValidator(1),
            MaxValueValidator(3)
        ]
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["room", "bench_number"],
                name="unique_bench_per_room"
            ),
            models.CheckConstraint(
                condition=Q(capacity__gte=1) & Q(capacity__lte=3),
                name="bench_capacity_1_to_3"
            )
        ]

    def clean(self):
        super().clean()
        if self.bench_number is not None and self.bench_number < 1:
            raise ValidationError({"bench_number": "Bench number must be at least 1."})
        if self.capacity is not None and not (1 <= self.capacity <= 3):
            raise ValidationError({"capacity": "Bench capacity must be between 1 and 3."})

    def __str__(self):
        return f"{self.room.room_name} - Bench {self.bench_number}"

class Exam(models.Model):
    subject = models.CharField(max_length=100)
    exam_date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()

    def clean(self):
        super().clean()
        if self.start_time and self.end_time and self.start_time >= self.end_time:
            raise ValidationError({"end_time": "End time must be later than start time."})

    def __str__(self):
        return f"{self.subject} - {self.exam_date}"


class ExamRegistration(models.Model):
    exam = models.ForeignKey(
        Exam,
        on_delete=models.CASCADE,
        related_name="registrations"
    )

    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE,
        related_name="exam_registrations"
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["exam", "student"],
                name="unique_student_exam_registration"
            )
        ]

    def __str__(self):
        return f"{self.student} - {self.exam}"

class Allocation(models.Model):
    exam = models.ForeignKey(
        Exam,
        on_delete=models.CASCADE,
        related_name="allocations"
    )

    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE,
        related_name="allocations"
    )

    bench = models.ForeignKey(
        Bench,
        on_delete=models.PROTECT,
        related_name="allocations"
    )

    seat_number = models.PositiveSmallIntegerField(
        choices=[
            (1, "Left"),
            (2, "Middle"),
            (3, "Right"),
        ]
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["exam", "student"],
                name="unique_student_allocation_per_exam"
            ),
            models.UniqueConstraint(
                fields=["exam", "bench", "seat_number"],
                name="unique_seat_per_exam"
            )
        ]

    def clean(self):
        super().clean()
        if self.bench_id and self.seat_number is not None:
            if self.seat_number < 1 or self.seat_number > self.bench.capacity:
                raise ValidationError(
                    {
                        "seat_number": (
                            f"Seat {self.seat_number} is invalid for {self.bench} "
                            f"(capacity {self.bench.capacity})."
                        )
                    }
                )
        if self.exam_id and self.student_id:
            if not ExamRegistration.objects.filter(
                exam_id=self.exam_id,
                student_id=self.student_id,
            ).exists():
                raise ValidationError(
                    "Only students registered for this exam can be allocated a seat."
                )

    def __str__(self):
        return f"{self.student} - {self.bench}"


