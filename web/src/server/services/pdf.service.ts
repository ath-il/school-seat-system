import PDFDocument from "pdfkit";
import { SEAT_LABELS } from "@/lib/serialize";
import type {
  ExamAllocationSummaryDTO,
  ExamDTO,
  RoomChartDTO,
} from "@/types/dto";

const HEADER_BG = "#13204a";
const SUBHEADER_BG = "#e2e8f0";
const EMPTY_BG = "#f8fafc";
const UNAVAIL_BG = "#f1f5f9";
const BORDER_COLOR = "#94a3b8";
const TEXT_DARK = "#0f172a";
const TEXT_MUTED = "#64748b";

function collectPdfBuffer(doc: PDFKit.PDFDocument): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
    doc.end();
  });
}

function drawFooter(doc: PDFKit.PDFDocument, pageNumber: number) {
  const timestamp = new Date().toISOString().replace("T", " ").slice(0, 16);
  const y = doc.page.height - 26;
  doc.save();
  doc.font("Helvetica").fontSize(8).fillColor(TEXT_MUTED);
  doc.text(`SeatWise — Generated on ${timestamp} UTC`, 40, y, {
    lineBreak: false,
  });
  doc.text(`Page ${pageNumber}`, 40, y, {
    width: doc.page.width - 80,
    align: "right",
    lineBreak: false,
  });
  doc.restore();
}

export async function buildSeatingChartPdf(
  exam: ExamDTO,
  roomsData: RoomChartDTO[],
  summary: ExamAllocationSummaryDTO
): Promise<Buffer> {
  const doc = new PDFDocument({
    size: "A4",
    layout: "landscape",
    margin: 40,
    bufferPages: true,
    info: { Title: `Seating Chart - ${exam.subject}` },
  });

  const bufferPromise = collectPdfBuffer(doc);
  const usableWidth = doc.page.width - 80;
  const colWidths = [
    90,
    (usableWidth - 90) / 3,
    (usableWidth - 90) / 3,
    (usableWidth - 90) / 3,
  ];
  const headerHeight = 26;
  const rowHeight = 44;

  const drawTableHeader = (y: number) => {
    let x = 40;
    const headers = [
      "Bench",
      "Seat 1 — Left",
      "Seat 2 — Middle",
      "Seat 3 — Right",
    ];
    headers.forEach((label, idx) => {
      doc
        .rect(x, y, colWidths[idx], headerHeight)
        .fillAndStroke(SUBHEADER_BG, BORDER_COLOR);
      doc
        .font("Helvetica-Bold")
        .fontSize(9)
        .fillColor(HEADER_BG)
        .text(label, x + 6, y + 8, { width: colWidths[idx] - 12 });
      x += colWidths[idx];
    });
    return y + headerHeight;
  };

  if (roomsData.length === 0) {
    doc
      .font("Helvetica-Bold")
      .fontSize(16)
      .fillColor(HEADER_BG)
      .text("SeatWise — Examination Seating Chart", 40, 40);
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor(TEXT_DARK)
      .text(
        `Subject: ${exam.subject}  |  Date: ${exam.examDate}  |  Time: ${exam.startTime} - ${exam.endTime}`,
        40,
        64
      );
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor(TEXT_MUTED)
      .text("No room allocations found for the selected filter.", 40, 96);
  } else {
    roomsData.forEach((roomData, roomIndex) => {
      if (roomIndex > 0) doc.addPage();

      doc
        .font("Helvetica-Bold")
        .fontSize(15)
        .fillColor(HEADER_BG)
        .text("SeatWise — School Examination Seating Chart", 40, 36);
      doc
        .font("Helvetica")
        .fontSize(9.5)
        .fillColor("#334155")
        .text(
          `Subject: ${exam.subject}  |  Date: ${exam.examDate}  |  Time: ${exam.startTime} – ${exam.endTime}  |  Total Allocated: ${summary.totalAllocated} / ${summary.totalRegistered}`,
          40,
          56
        );
      doc
        .font("Helvetica-Bold")
        .fontSize(12)
        .fillColor(HEADER_BG)
        .text(
          `Room: ${roomData.room.roomName}   (Occupied: ${roomData.occupiedCount} / Capacity: ${roomData.totalCapacity} | Empty: ${roomData.emptyCount})`,
          40,
          76
        );

      let y = drawTableHeader(98);

      for (const benchData of roomData.benches) {
        if (y + rowHeight > doc.page.height - 46) {
          doc.addPage();
          y = drawTableHeader(40);
        }

        let x = 40;
        doc
          .rect(x, y, colWidths[0], rowHeight)
          .fillAndStroke("#ffffff", BORDER_COLOR);
        doc
          .font("Helvetica-Bold")
          .fontSize(9)
          .fillColor(TEXT_DARK)
          .text(`Bench ${benchData.bench.benchNumber}`, x + 6, y + 10, {
            width: colWidths[0] - 12,
          });
        doc
          .font("Helvetica")
          .fontSize(7.5)
          .fillColor(TEXT_MUTED)
          .text(
            benchData.bench.hasOverride
              ? `Cap: ${benchData.bench.capacity} (N:${benchData.bench.normalCapacity})`
              : `Cap: ${benchData.bench.capacity}`,
            x + 6,
            y + 24,
            {
              width: colWidths[0] - 12,
            }
          );
        x += colWidths[0];

        for (let i = 0; i < 3; i++) {
          const seat = benchData.seats[i];
          const w = colWidths[i + 1];

          if (seat.state === "unavailable") {
            doc.rect(x, y, w, rowHeight).fillAndStroke(UNAVAIL_BG, BORDER_COLOR);
            doc
              .font("Helvetica")
              .fontSize(8.5)
              .fillColor(TEXT_MUTED)
              .text("— (N/A)", x + 6, y + 16, { width: w - 12, align: "center" });
          } else if (seat.state === "empty" || !seat.allocation) {
            doc.rect(x, y, w, rowHeight).fillAndStroke(EMPTY_BG, BORDER_COLOR);
            doc
              .font("Helvetica")
              .fontSize(8.5)
              .fillColor(TEXT_MUTED)
              .text("Empty", x + 6, y + 16, { width: w - 12, align: "center" });
          } else if (seat.state === "filtered_out") {
            doc.rect(x, y, w, rowHeight).fillAndStroke(EMPTY_BG, BORDER_COLOR);
            doc
              .font("Helvetica")
              .fontSize(8.5)
              .fillColor(TEXT_MUTED)
              .text("(Other Class)", x + 6, y + 16, {
                width: w - 12,
                align: "center",
              });
          } else {
            doc.rect(x, y, w, rowHeight).fillAndStroke("#ffffff", BORDER_COLOR);
            doc
              .font("Helvetica-Bold")
              .fontSize(8.5)
              .fillColor(TEXT_DARK)
              .text(
                `${seat.allocation.classLabel} / ${seat.allocation.rollNumber}`,
                x + 6,
                y + 9,
                { width: w - 12, ellipsis: true, height: 14 }
              );
            doc
              .font("Helvetica")
              .fontSize(7.5)
              .fillColor("#334155")
              .text(seat.allocation.studentName, x + 6, y + 25, {
                width: w - 12,
                ellipsis: true,
              });
          }
          x += w;
        }
        y += rowHeight;
      }
    });
  }

  const pageRange = doc.bufferedPageRange();
  for (let i = 0; i < pageRange.count; i++) {
    doc.switchToPage(pageRange.start + i);
    drawFooter(doc, i + 1);
  }

  return bufferPromise;
}

export interface StudentAllocationPdfRow {
  roomName: string;
  benchNumber: number;
  seatNumber: number;
  rollNumber: string;
  studentName: string;
  classLabel: string;
}

export async function buildStudentAllocationListPdf(
  exam: ExamDTO,
  rows: StudentAllocationPdfRow[],
  roomName?: string
): Promise<Buffer> {
  const doc = new PDFDocument({
    size: "A4",
    layout: "portrait",
    margin: 40,
    bufferPages: true,
    info: { Title: `Student Allocation List - ${exam.subject}` },
  });

  const bufferPromise = collectPdfBuffer(doc);
  const heading = roomName
    ? `Room-wise Student Allocation List — ${roomName}`
    : "Examination Student Allocation List";

  const colWidths = [92, 58, 72, 68, 145, 80]; // Sum = 515 (A4 width 595 - 80)
  const headerHeight = 24;
  const rowHeight = 22;

  const drawHeader = (y: number) => {
    let x = 40;
    const labels = [
      "Room",
      "Bench",
      "Seat",
      "Roll No.",
      "Student Name",
      "Class",
    ];
    labels.forEach((label, idx) => {
      doc
        .rect(x, y, colWidths[idx], headerHeight)
        .fillAndStroke(SUBHEADER_BG, BORDER_COLOR);
      doc
        .font("Helvetica-Bold")
        .fontSize(8.5)
        .fillColor(HEADER_BG)
        .text(label, x + 5, y + 7, { width: colWidths[idx] - 10 });
      x += colWidths[idx];
    });
    return y + headerHeight;
  };

  doc
    .font("Helvetica-Bold")
    .fontSize(14)
    .fillColor(HEADER_BG)
    .text(`SeatWise — ${heading}`, 40, 38);
  doc
    .font("Helvetica")
    .fontSize(9.5)
    .fillColor("#334155")
    .text(
      `Subject: ${exam.subject}  |  Date: ${exam.examDate}  |  Time: ${exam.startTime} – ${exam.endTime}  |  Students Listed: ${rows.length}`,
      40,
      60
    );

  if (rows.length === 0) {
    doc
      .font("Helvetica")
      .fontSize(10)
      .fillColor(TEXT_MUTED)
      .text("No students are allocated for the selected scope.", 40, 92);
  } else {
    let y = drawHeader(86);

    rows.forEach((r, idx) => {
      if (y + rowHeight > doc.page.height - 46) {
        doc.addPage();
        y = drawHeader(40);
      }

      const bg = idx % 2 === 1 ? EMPTY_BG : "#ffffff";
      const seatLabel = SEAT_LABELS[r.seatNumber] ?? String(r.seatNumber);
      const values = [
        r.roomName,
        `Bench ${r.benchNumber}`,
        `${r.seatNumber} (${seatLabel})`,
        r.rollNumber,
        r.studentName,
        r.classLabel,
      ];

      let x = 40;
      values.forEach((val, colIdx) => {
        doc.rect(x, y, colWidths[colIdx], rowHeight).fillAndStroke(bg, BORDER_COLOR);
        doc
          .font("Helvetica")
          .fontSize(8)
          .fillColor(TEXT_DARK)
          .text(val, x + 5, y + 6, {
            width: colWidths[colIdx] - 10,
            ellipsis: true,
            height: 12,
          });
        x += colWidths[colIdx];
      });
      y += rowHeight;
    });
  }

  const pageRange = doc.bufferedPageRange();
  for (let i = 0; i < pageRange.count; i++) {
    doc.switchToPage(pageRange.start + i);
    drawFooter(doc, i + 1);
  }

  return bufferPromise;
}
