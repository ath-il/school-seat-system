from django.contrib import admin
from .models import (
    SchoolClass,
    Student,
    Room,
    Bench,
    Exam,
    ExamRegistration,
    Allocation,
)


@admin.register(SchoolClass)
class SchoolClassAdmin(admin.ModelAdmin):
    list_display = ("class_name", "section")
    search_fields = ("class_name", "section")
    ordering = ("class_name", "section")


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ("roll_number", "name", "school_class")
    list_filter = ("school_class",)
    search_fields = ("roll_number", "name")
    ordering = ("school_class__class_name", "school_class__section", "roll_number")


@admin.register(Room)
class RoomAdmin(admin.ModelAdmin):
    list_display = ("room_name",)
    search_fields = ("room_name",)
    ordering = ("room_name",)


@admin.register(Bench)
class BenchAdmin(admin.ModelAdmin):
    list_display = ("room", "bench_number", "capacity")
    list_filter = ("room", "capacity")
    ordering = ("room__room_name", "bench_number")


@admin.register(Exam)
class ExamAdmin(admin.ModelAdmin):
    list_display = ("subject", "exam_date", "start_time", "end_time")
    list_filter = ("exam_date",)
    search_fields = ("subject",)
    ordering = ("-exam_date", "start_time")


@admin.register(ExamRegistration)
class ExamRegistrationAdmin(admin.ModelAdmin):
    list_display = ("exam", "student")
    list_filter = ("exam", "student__school_class")
    search_fields = ("student__name", "student__roll_number", "exam__subject")


@admin.register(Allocation)
class AllocationAdmin(admin.ModelAdmin):
    list_display = ("exam", "bench", "seat_number", "student")
    list_filter = ("exam", "bench__room", "student__school_class")
    search_fields = ("student__name", "student__roll_number", "bench__room__room_name")
