from io import BytesIO
from django.http import FileResponse, Http404
from .models import School, Slot
from openpyxl import Workbook
from openpyxl.styles import PatternFill, Font, Alignment
from docx import Document
from docx.enum.section import WD_ORIENT
from docx.shared import Inches, Pt
from reportlab.platypus import (
    SimpleDocTemplate,
    Table,
    TableStyle,
    PageBreak,
    Paragraph,
    Spacer,
)
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from xml.sax.saxutils import escape


def export(fmt, v, blocks, periods, mode):
    from openpyxl.utils import get_column_letter
    width = 1 + len(periods)
    school = School.objects.first()
    info = (
        f"{school.name if school else 'School'} | Week of {v.monday} | Version {v.pk}"
    )
    footer = "   /   ".join(str(s) for s in Slot.objects.filter(period=None))
    sheets = []
    for heading, grid in blocks:
        data = [
            ["Day"] + [(f"P{p.period}" if p.period else p.title) + f"\n{p.start:%H:%M}-{p.end:%H:%M}" for p in periods]
        ]
        for day, row in grid:
            data.append(
                [day]
                + [
                    (
                        x.title if isinstance(x, Slot) else f"{x.subject}\n{x.room if mode=='teacher' else x.staff.name}"
                        if x
                        else "Free"
                    )
                    for x in row
                ]
                if row
                else [day] + ["Holiday"] * len(periods)
            )
        sheets.append((heading, data))
    out = BytesIO()
    if fmt == "xlsx":
        book = Workbook()
        book.remove(book.active)
        for i, (title, rows) in enumerate(sheets, 1):
            ws = book.create_sheet(f"Schedule {i}")
            for row in [[title + "   |   " + info], *rows, [footer]]:
                ws.append(row)
            ws.merge_cells(f"A1:{get_column_letter(width)}1")
            ws.merge_cells(f"A9:{get_column_letter(width)}9")
            for row in ws.rows:
                for cell in row:
                    if cell.value is None:
                        continue
                    cell.data_type = "s"
                    cell.alignment = Alignment(
                        vertical="center", horizontal="center", wrap_text=True
                    )
                    cell.font = Font(
                        name="Calibri",
                        bold=cell.row <= 2,
                        color="FFFFFF" if cell.row <= 2 else "143C46",
                    )
                    cell.fill = PatternFill(
                        "solid",
                        fgColor=(
                            "186C69"
                            if cell.row <= 2
                            else "E9F6F3" if cell.row % 2 else "F5F7FA"
                        ),
                    )
                    ws.row_dimensions[cell.row].height = 44
            for c in map(get_column_letter, range(1, width+1)):
                ws.column_dimensions[c].width = 19
            ws.freeze_panes = "B3"
            ws.page_setup.orientation = "landscape"
            ws.sheet_properties.pageSetUpPr.fitToPage = True
            ws.page_setup.fitToWidth = 1
            ws.page_setup.fitToHeight = 1
        book.save(out)
    elif fmt == "docx":
        doc = Document()
        section = doc.sections[0]
        section.orientation = WD_ORIENT.LANDSCAPE
        section.page_width, section.page_height = Inches(11.7), Inches(8.3)
        section.left_margin = section.right_margin = section.top_margin = (
            section.bottom_margin
        ) = Inches(0.45)
        doc.styles["Normal"].font.size = Pt(8)
        for i, (title, rows) in enumerate(sheets):
            if i:
                doc.add_page_break()
            doc.add_heading(title, 1)
            doc.add_paragraph(info)
            table = doc.add_table(rows=0, cols=width)
            table.style = "Light Shading Accent 1"
            for row in rows:
                cells = table.add_row().cells
                for cell, value in zip(cells, row):
                    cell.text = value
            doc.add_paragraph(footer)
        doc.save(out)
    elif fmt == "pdf":
        doc = SimpleDocTemplate(
            out,
            pagesize=landscape(A4),
            leftMargin=30,
            rightMargin=30,
            topMargin=30,
            bottomMargin=30,
        )
        styles = getSampleStyleSheet()
        story = []
        for i, (title, rows) in enumerate(sheets):
            if i:
                story.append(PageBreak())
            story.extend(
                [
                    Paragraph(escape(title), styles["Heading1"]),
                    Paragraph(escape(info), styles["Normal"]),
                    Spacer(1, 18),
                ]
            )
            for j, row in enumerate(rows):
                style = ParagraphStyle(
                    "cell",
                    fontName="Helvetica-Bold" if j == 0 else "Helvetica",
                    fontSize=8,
                    leading=10,
                    alignment=1,
                    textColor="#FFFFFF" if j == 0 else "#163956",
                )
                rows[j] = [
                    Paragraph(escape(value).replace("\n", "<br/>"), style)
                    for value in row
                ]
            grid = Table(rows, colWidths=[770 / width] * width, repeatRows=1)
            grid.setStyle(
                TableStyle(
                    [
                        ("BACKGROUND", (0, 0), (-1, 0), "#126963"),
                        ("ROWBACKGROUNDS", (0, 1), (-1, -1), ["#E6F7F1", "#F1F5F9"]),
                        ("GRID", (0, 0), (-1, -1), 0.6, "#FFFFFF"),
                        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                        ("TOPPADDING", (0, 0), (-1, -1), 9),
                        ("BOTTOMPADDING", (0, 0), (-1, -1), 9),
                    ]
                )
            )
            story.extend(
                [grid, Spacer(1, 14), Paragraph(escape(footer), styles["Normal"])]
            )
        doc.build(story)
    else:
        raise Http404
    out.seek(0)
    return FileResponse(
        out, as_attachment=True, filename=f"{mode}-{v.monday}-v{v.pk}.{fmt}"
    )
