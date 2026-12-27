"""PDF export utilities for SeatWise using ReportLab."""

from io import BytesIO
from datetime import datetime
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

from core.services.allocation import SEAT_LABELS


HEADER_BG = colors.HexColor("#172554")
SUBHEADER_BG = colors.HexColor("#e2e8f0")
EMPTY_BG = colors.HexColor("#f8fafc")
UNAVAIL_BG = colors.HexColor("#f1f5f9")
BORDER_COLOR = colors.HexColor("#94a3b8")
TEXT_MUTED = colors.HexColor("#64748b")


def _draw_page_footer(canvas, doc):
    canvas.saveState()
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(TEXT_MUTED)
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M")
    canvas.drawString(15 * mm, 8 * mm, f"SeatWise — Generated on {timestamp}")
    canvas.drawRightString(
        doc.pagesize[0] - 15 * mm,
        8 * mm,
        f"Page {canvas.getPageNumber()}",
    )
    canvas.restoreState()


def build_seating_chart_pdf(exam, rooms_data, summary):
    """Generate a printable landscape A4 PDF of the room-wise seating chart."""
    buffer = BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=landscape(A4),
        leftMargin=14 * mm,
        rightMargin=14 * mm,
        topMargin=14 * mm,
        bottomMargin=16 * mm,
        title=f"Seating Chart - {exam.subject}",
    )

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        "SeatWiseTitle",
        parent=styles["Heading1"],
        fontSize=16,
        textColor=HEADER_BG,
        spaceAfter=2,
    )
    subtitle_style = ParagraphStyle(
        "SeatWiseSubtitle",
        parent=styles["Normal"],
        fontSize=10,
        textColor=colors.HexColor("#334155"),
        spaceAfter=8,
    )
    room_style = ParagraphStyle(
        "RoomHeading",
        parent=styles["Heading2"],
        fontSize=13,
        textColor=HEADER_BG,
        spaceBefore=4,
        spaceAfter=4,
    )
    cell_style = ParagraphStyle(
        "SeatCell",
        parent=styles["Normal"],
        fontSize=8.5,
        leading=11,
    )
    muted_cell = ParagraphStyle(
        "MutedCell",
        parent=styles["Normal"],
        fontSize=8.5,
        leading=11,
        textColor=TEXT_MUTED,
        alignment=1,
    )

    elements = []

    if not rooms_data:
        elements.append(Paragraph("SeatWise — Examination Seating Chart", title_style))
        elements.append(
            Paragraph(
                f"Subject: <b>{escape(exam.subject)}</b> | Date: <b>{exam.exam_date}</b> | "
                f"Time: <b>{exam.start_time.strftime('%H:%M')} - {exam.end_time.strftime('%H:%M')}</b>",
                subtitle_style,
            )
        )
        elements.append(Spacer(1, 10))
        elements.append(Paragraph("No room allocations found for the selected filter.", styles["Normal"]))
    else:
        for idx, room_data in enumerate(rooms_data):
            if idx > 0:
                elements.append(PageBreak())

            room = room_data["room"]
            elements.append(Paragraph("SeatWise — School Examination Seating Chart", title_style))
            elements.append(
                Paragraph(
                    f"Subject: <b>{escape(exam.subject)}</b> &nbsp;|&nbsp; "
                    f"Date: <b>{exam.exam_date}</b> &nbsp;|&nbsp; "
                    f"Time: <b>{exam.start_time.strftime('%H:%M')} – {exam.end_time.strftime('%H:%M')}</b> &nbsp;|&nbsp; "
                    f"Total Allocated: <b>{summary['total_allocated']} / {summary['total_registered']}</b>",
                    subtitle_style,
                )
            )
            elements.append(
                Paragraph(
                    f"Room: {escape(room.room_name)} &nbsp;&nbsp;(Occupied: {room_data['occupied_count']} / "
                    f"Capacity: {room_data['total_capacity']} | Empty Seats: {room_data['empty_count']})",
                    room_style,
                )
            )

            table_rows = [
                [
                    Paragraph("<b>Bench</b>", cell_style),
                    Paragraph("<b>Seat 1 — Left</b>", cell_style),
                    Paragraph("<b>Seat 2 — Middle</b>", cell_style),
                    Paragraph("<b>Seat 3 — Right</b>", cell_style),
                ]
            ]

            extra_styles = []
            for row_idx, bench_data in enumerate(room_data["benches"], start=1):
                bench = bench_data["bench"]
                row = [
                    Paragraph(
                        f"<b>Bench {bench.bench_number}</b><br/>"
                        f"<font size=7 color='#64748b'>Cap: {bench.capacity}</font>",
                        cell_style,
                    )
                ]
                for col_idx, seat in enumerate(bench_data["seats"], start=1):
                    if seat["state"] == "unavailable":
                        row.append(Paragraph("— (N/A)", muted_cell))
                        extra_styles.append(
                            ("BACKGROUND", (col_idx, row_idx), (col_idx, row_idx), UNAVAIL_BG)
                        )
                    elif seat["state"] == "empty" or seat["allocation"] is None:
                        row.append(Paragraph("Empty", muted_cell))
                        extra_styles.append(
                            ("BACKGROUND", (col_idx, row_idx), (col_idx, row_idx), EMPTY_BG)
                        )
                    elif seat["state"] == "filtered_out":
                        row.append(Paragraph("(Other Class)", muted_cell))
                        extra_styles.append(
                            ("BACKGROUND", (col_idx, row_idx), (col_idx, row_idx), EMPTY_BG)
                        )
                    else:
                        student = seat["allocation"].student
                        row.append(
                            Paragraph(
                                f"<b>{escape(str(student.roll_number))} — {escape(student.name)}</b><br/>"
                                f"<font size=7.5 color='#334155'>Class {escape(str(student.school_class))}</font>",
                                cell_style,
                            )
                        )
                table_rows.append(row)

            table = Table(
                table_rows,
                colWidths=[30 * mm, 79 * mm, 79 * mm, 79 * mm],
                repeatRows=1,
            )
            style_cmds = [
                ("BACKGROUND", (0, 0), (-1, 0), SUBHEADER_BG),
                ("TEXTCOLOR", (0, 0), (-1, 0), HEADER_BG),
                ("GRID", (0, 0), (-1, -1), 0.5, BORDER_COLOR),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                ("TOPPADDING", (0, 0), (-1, -1), 6),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("RIGHTPADDING", (0, 0), (-1, -1), 6),
            ]
            style_cmds.extend(extra_styles)
            table.setStyle(TableStyle(style_cmds))
            elements.append(table)

    doc.build(elements, onFirstPage=_draw_page_footer, onLaterPages=_draw_page_footer)
    return buffer.getvalue()


def build_student_allocation_list_pdf(exam, allocations, room=None):
    """Generate a printable portrait A4 PDF student allocation list (full or room-wise)."""
    buffer = BytesIO()
    heading = (
        f"Room-wise Student Allocation List — {room.room_name}"
        if room
        else "Examination Student Allocation List"
    )
    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        leftMargin=14 * mm,
        rightMargin=14 * mm,
        topMargin=14 * mm,
        bottomMargin=16 * mm,
        title=f"{heading} - {exam.subject}",
    )

    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        "ListTitle",
        parent=styles["Heading1"],
        fontSize=15,
        textColor=HEADER_BG,
        spaceAfter=2,
    )
    subtitle_style = ParagraphStyle(
        "ListSubtitle",
        parent=styles["Normal"],
        fontSize=9.5,
        textColor=colors.HexColor("#334155"),
        spaceAfter=10,
    )
    cell_style = ParagraphStyle(
        "ListCell",
        parent=styles["Normal"],
        fontSize=8.5,
        leading=11,
    )

    elements = [
        Paragraph(f"SeatWise — {escape(heading)}", title_style),
        Paragraph(
            f"Subject: <b>{escape(exam.subject)}</b> &nbsp;|&nbsp; "
            f"Date: <b>{exam.exam_date}</b> &nbsp;|&nbsp; "
            f"Time: <b>{exam.start_time.strftime('%H:%M')} – {exam.end_time.strftime('%H:%M')}</b> &nbsp;|&nbsp; "
            f"Students Listed: <b>{len(allocations)}</b>",
            subtitle_style,
        ),
    ]

    if not allocations:
        elements.append(Paragraph("No students are allocated for the selected scope.", styles["Normal"]))
    else:
        rows = [
            [
                Paragraph("<b>Room</b>", cell_style),
                Paragraph("<b>Bench</b>", cell_style),
                Paragraph("<b>Seat</b>", cell_style),
                Paragraph("<b>Roll No.</b>", cell_style),
                Paragraph("<b>Student Name</b>", cell_style),
                Paragraph("<b>Class</b>", cell_style),
            ]
        ]

        for alloc in allocations:
            seat_label = SEAT_LABELS.get(alloc.seat_number, str(alloc.seat_number))
            rows.append(
                [
                    Paragraph(escape(str(alloc.bench.room.room_name)), cell_style),
                    Paragraph(f"Bench {alloc.bench.bench_number}", cell_style),
                    Paragraph(f"{alloc.seat_number} ({seat_label})", cell_style),
                    Paragraph(escape(str(alloc.student.roll_number)), cell_style),
                    Paragraph(escape(str(alloc.student.name)), cell_style),
                    Paragraph(escape(str(alloc.student.school_class)), cell_style),
                ]
            )

        table = Table(
            rows,
            colWidths=[32 * mm, 22 * mm, 26 * mm, 24 * mm, 50 * mm, 28 * mm],
            repeatRows=1,
        )
        table.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, 0), SUBHEADER_BG),
                    ("TEXTCOLOR", (0, 0), (-1, 0), HEADER_BG),
                    ("GRID", (0, 0), (-1, -1), 0.5, BORDER_COLOR),
                    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                    ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, EMPTY_BG]),
                    ("TOPPADDING", (0, 0), (-1, -1), 5),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                    ("LEFTPADDING", (0, 0), (-1, -1), 5),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 5),
                ]
            )
        )
        elements.append(table)

    doc.build(elements, onFirstPage=_draw_page_footer, onLaterPages=_draw_page_footer)
    return buffer.getvalue()
