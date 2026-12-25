from django.urls import path
from . import views

urlpatterns = [
    path("", views.dashboard, name="dashboard"),
    path("students/", views.student_list, name="student_list"),
    path("students/add/", views.student_add, name="student_add"),
    path("students/edit/<int:student_id>/", views.student_edit, name="student_edit"),
    path("students/delete/<int:student_id>/", views.student_delete, name="student_delete"),
]