# 04 — Project Structure

```text
school-seat-system/
├── config/
│   ├── __init__.py
│   ├── asgi.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
│
├── core/
│   ├── migrations/
│   │   ├── __init__.py
│   │   ├── 0001_initial.py
│   │   ├── 0002_exam_room_bench_allocation_examregistration_and_more.py
│   │   └── 0003_bench_capacity_alter_allocation_seat_number_and_more.py
│   │
│   ├── services/                          # Business logic layer (NEW)
│   │   ├── __init__.py
│   │   ├── allocation.py                  # Class-mixing allocation engine, summary & chart data
│   │   └── pdf_export.py                  # ReportLab seating chart & student list PDF builders
│   │
│   ├── templates/core/
│   │   ├── base.html                      # Dynamic sidebar, messages, print CSS, Bootstrap 5.3.3
│   │   ├── dashboard.html                 # 8 stat cards + exam allocation overview table
│   │   ├── class_list.html                # Class table with student counts
│   │   ├── class_form.html                # Add/Edit class
│   │   ├── class_confirm_delete.html
│   │   ├── student_list.html              # Search/filter student table
│   │   ├── student_form.html              # Add/Edit student (renders non_field_errors)
│   │   ├── student_confirm_delete.html
│   │   ├── room_list.html                 # Room table with bench counts & total capacity
│   │   ├── room_form.html
│   │   ├── room_confirm_delete.html
│   │   ├── bench_list.html                # Bench table with room filter & seat position column
│   │   ├── bench_form.html
│   │   ├── bench_confirm_delete.html
│   │   ├── exam_list.html                 # Subject/date search + registration/allocation badges
│   │   ├── exam_form.html
│   │   ├── exam_confirm_delete.html
│   │   ├── registration_index.html        # Sidebar index for Exam Registrations (NEW)
│   │   ├── registration_manage.html       # Bulk registration + Select All/Clear + error display
│   │   ├── allocation_index.html          # Sidebar index for Seat Allocation (NEW)
│   │   ├── allocation_manage.html         # Generate/Regenerate/Clear + room filter + utilization (NEW)
│   │   └── seating_chart.html             # Room-wise visual seating chart + print/PDF links (NEW)
│   │
│   ├── admin.py                           # Customized ModelAdmin for all 7 models
│   ├── apps.py
│   ├── forms.py                           # Bootstrap widget helper + 6 forms
│   ├── models.py                          # 7 models + clean() validation methods
│   ├── tests.py                           # Automated unit, integration & PDF tests
│   ├── urls.py                            # 32 URL routes
│   └── views.py                           # Views for CRUD, registration, allocation, chart, PDF
│
├── docs/                                  # 12 Markdown documentation files
├── .gitignore
├── db.sqlite3                             # Gitignored local SQLite DB
├── manage.py
├── README.md
└── requirements.txt
```
