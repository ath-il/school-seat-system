from django.urls import path
from . import views

urlpatterns = [
    path("", views.dashboard, name="dashboard"),
    path("students/", views.student_list, name="student_list"),
    path("students/add/", views.student_add, name="student_add"),
    path("students/edit/<int:student_id>/", views.student_edit, name="student_edit"),
    path("students/delete/<int:student_id>/", views.student_delete, name="student_delete"),
    path("classes/", views.class_list, name="class_list"),
    path("classes/add/", views.class_add, name="class_add"),
    path("classes/edit/<int:class_id>/", views.class_edit, name="class_edit"),
    path("classes/delete/<int:class_id>/", views.class_delete, name="class_delete"),
    path("rooms/", views.room_list, name="room_list"),
    path("rooms/add/", views.room_add, name="room_add"),
    path("rooms/edit/<int:room_id>/", views.room_edit, name="room_edit"),
    path("rooms/delete/<int:room_id>/", views.room_delete, name="room_delete"),
    path("benches/", views.bench_list, name="bench_list"),
    path("benches/add/", views.bench_add, name="bench_add"),
    path("benches/edit/<int:bench_id>/", views.bench_edit, name="bench_edit"),
    path("benches/delete/<int:bench_id>/", views.bench_delete, name="bench_delete"),
    path("exams/", views.exam_list, name="exam_list"),
    path("exams/add/", views.exam_add, name="exam_add"),
    path("exams/edit/<int:exam_id>/", views.exam_edit, name="exam_edit"),
    path("exams/delete/<int:exam_id>/", views.exam_delete, name="exam_delete"),
    path("exams/<int:exam_id>/registrations/",views.registration_manage,name="registration_manage"),
    path("exams/<int:exam_id>/registrations/remove/<int:registration_id>/",views.registration_remove,name="registration_remove"),
]