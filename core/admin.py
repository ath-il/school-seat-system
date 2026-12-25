from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import (
    SchoolClass,
    Student,
    Room,
    Bench,
    Exam,
    ExamRegistration,
    Allocation
)

admin.site.register(SchoolClass)
admin.site.register(Student)
admin.site.register(Room)
admin.site.register(Bench)
admin.site.register(Exam)
admin.site.register(ExamRegistration)
admin.site.register(Allocation)