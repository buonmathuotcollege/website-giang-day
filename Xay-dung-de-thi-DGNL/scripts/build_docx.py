#!/usr/bin/env python3
"""
Script chuyển đổi 4 bản nháp Markdown trong Xay-dung-de-thi-DGNL/drafts/
thành 4 tệp Word (.docx) trong Xay-dung-de-thi-DGNL/output/
tuân thủ nghiêm ngặt thể thức văn bản hành chính Nghị định 30/2020/NĐ-CP.

Chạy script:
    python Xay-dung-de-thi-DGNL/scripts/build_docx.py
"""

from pathlib import Path
import re
import sys

try:
    from docx import Document
    from docx.enum.section import WD_ORIENT, WD_SECTION
    from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
    from docx.shared import Mm, Pt, RGBColor
except ImportError:
    print("[LOI] Chua cai dat thu vien 'python-docx'. Hay chay: pip install python-docx")
    sys.exit(1)

BASE_DIR = Path(__file__).resolve().parent.parent
DRAFTS_DIR = BASE_DIR / "drafts"
OUTPUT_DIR = BASE_DIR / "output"
BLACK = RGBColor(0x00, 0x00, 0x00)


def set_run_font(run, size_pt: float, bold: bool = False, italic: bool = False) -> None:
    """Ép font Times New Roman và màu đen #000000 tuyệt đối cho run."""
    run.font.name = "Times New Roman"
    run.font.size = Pt(size_pt)
    run.font.color.rgb = BLACK
    run.bold = bold
    run.italic = italic
    rPr = run._r.get_or_add_rPr()
    rFonts = rPr.find(qn("w:rFonts"))
    if rFonts is None:
        rFonts = OxmlElement("w:rFonts")
        rPr.insert(0, rFonts)
    for attr in ("w:ascii", "w:hAnsi", "w:eastAsia", "w:cs"):
        rFonts.set(qn(attr), "Times New Roman")


def configure_section_nd30(section, landscape: bool = False, is_first_section: bool = False) -> None:
    """Cấu hình khổ giấy A4, lề Nghị định 30/2020/NĐ-CP và Header đánh số trang."""
    if landscape:
        section.orientation = WD_ORIENT.LANDSCAPE
        section.page_width = Mm(297)
        section.page_height = Mm(210)
    else:
        section.orientation = WD_ORIENT.PORTRAIT
        section.page_width = Mm(210)
        section.page_height = Mm(297)

    section.top_margin = Mm(20)
    section.bottom_margin = Mm(20)
    section.left_margin = Mm(30)
    section.right_margin = Mm(15)
    section.header_distance = Mm(10)
    section.footer_distance = Mm(10)

    if is_first_section:
        section.different_first_page_header_footer = True
        add_page_number_header(section.header)
    else:
        section.different_first_page_header_footer = False
        section.header.is_linked_to_previous = False
        add_page_number_header(section.header)


def add_page_number_header(header) -> None:
    """Thêm số trang căn giữa ở Header (12pt, Times New Roman, màu đen)."""
    for p in list(header.paragraphs):
        p.text = ""
    p = header.paragraphs[0] if header.paragraphs else header.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(0)

    run = p.add_run()
    set_run_font(run, 12)

    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = " PAGE "
    fld_sep = OxmlElement("w:fldChar")
    fld_sep.set(qn("w:fldCharType"), "separate")
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")

    run._r.append(fld_begin)
    run._r.append(instr)
    run._r.append(fld_sep)
    run._r.append(fld_end)


def configure_doc_defaults(doc: Document) -> None:
    """Thiết lập style Normal chuẩn Nghị định 30."""
    normal = doc.styles["Normal"]
    normal.font.name = "Times New Roman"
    normal.font.size = Pt(13)
    normal.font.color.rgb = BLACK
    rPr = normal.element.get_or_add_rPr()
    rFonts = rPr.find(qn("w:rFonts"))
    if rFonts is None:
        rFonts = OxmlElement("w:rFonts")
        rPr.insert(0, rFonts)
    for attr in ("w:ascii", "w:hAnsi", "w:eastAsia", "w:cs"):
        rFonts.set(qn(attr), "Times New Roman")
    normal.paragraph_format.line_spacing = 1.15
    normal.paragraph_format.space_after = Pt(6)
    normal.paragraph_format.space_before = Pt(0)


def set_table_borders_nd30(table, visible: bool = True) -> None:
    """Thiết lập viền đơn màu đen 0.5pt (sz=4) hoặc ẩn toàn bộ viền cho bảng tiêu đề."""
    tblPr = table._tbl.tblPr
    tblBorders = tblPr.find(qn("w:tblBorders"))
    if tblBorders is not None:
        tblPr.remove(tblBorders)

    borders = OxmlElement("w:tblBorders")
    val = "single" if visible else "none"
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        el = OxmlElement(f"w:{edge}")
        el.set(qn("w:val"), val)
        if visible:
            el.set(qn("w:sz"), "4")  # 4 * 1/8 pt = 0.5pt
            el.set(qn("w:space"), "0")
            el.set(qn("w:color"), "000000")
        borders.append(el)
    tblPr.append(borders)


def set_row_repeat_and_cant_split(row, is_header: bool = False) -> None:
    """Tự động lặp dòng tiêu đề (tblHeader) và chống cắt ngang dòng (cantSplit)."""
    trPr = row._tr.get_or_add_trPr()
    if trPr.find(qn("w:cantSplit")) is None:
        trPr.append(OxmlElement("w:cantSplit"))
    if is_header and trPr.find(qn("w:tblHeader")) is None:
        trPr.append(OxmlElement("w:tblHeader"))


def set_cell_margins(cell, top_dxa: int = 80, bottom_dxa: int = 80, left_dxa: int = 110, right_dxa: int = 110) -> None:
    """Canh lề bên trong ô bảng gọn gàng, dễ đọc."""
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = tcPr.find(qn("w:tcMar"))
    if tcMar is not None:
        tcPr.remove(tcMar)
    tcMar = OxmlElement("w:tcMar")
    for side, val in (("top", top_dxa), ("bottom", bottom_dxa), ("left", left_dxa), ("right", right_dxa)):
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def add_admin_header_block(doc: Document) -> None:
    """Chèn khối Tên cơ quan/Khoa (trái) và Quốc hiệu/Tiêu ngữ (phải) chuẩn Nghị định 30."""
    table = doc.add_table(rows=1, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    set_table_borders_nd30(table, visible=False)
    set_row_repeat_and_cant_split(table.rows[0], is_header=False)

    left_cell = table.cell(0, 0)
    right_cell = table.cell(0, 1)
    left_cell.width = Mm(75)
    right_cell.width = Mm(90)

    # Cột trái: Tên cơ quan / Khoa (12pt, căn giữa, gạch ngang ngắn bên dưới)
    p_org = left_cell.paragraphs[0]
    p_org.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_org.paragraph_format.space_after = Pt(2)
    p_org.paragraph_format.line_spacing = 1.15
    r_org = p_org.add_run("TRƯỜNG TRUNG CẤP BUÔN MA THUỘT\n")
    set_run_font(r_org, 12, bold=False)
    r_dept = p_org.add_run("KHOA CÔNG NGHỆ THÔNG TIN")
    set_run_font(r_dept, 12, bold=True)

    p_line_l = left_cell.add_paragraph()
    p_line_l.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_line_l.paragraph_format.space_before = Pt(0)
    p_line_l.paragraph_format.space_after = Pt(4)
    r_ll = p_line_l.add_run("________________")
    set_run_font(r_ll, 11, bold=True)

    # Cột phải: Quốc hiệu (12pt, in hoa, đậm) + Tiêu ngữ (13pt, đậm) + gạch ngang ngắn
    p_nat = right_cell.paragraphs[0]
    p_nat.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_nat.paragraph_format.space_after = Pt(2)
    p_nat.paragraph_format.line_spacing = 1.15
    r_nat = p_nat.add_run("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM")
    set_run_font(r_nat, 12, bold=True)

    p_motto = right_cell.add_paragraph()
    p_motto.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_motto.paragraph_format.space_before = Pt(0)
    p_motto.paragraph_format.space_after = Pt(0)
    p_motto.paragraph_format.line_spacing = 1.15
    r_motto = p_motto.add_run("Độc lập - Tự do - Hạnh phúc")
    set_run_font(r_motto, 13, bold=True)

    p_line_r = right_cell.add_paragraph()
    p_line_r.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_line_r.paragraph_format.space_before = Pt(0)
    p_line_r.paragraph_format.space_after = Pt(4)
    r_lr = p_line_r.add_run("_________________________")
    set_run_font(r_lr, 11, bold=True)

    sp = doc.add_paragraph()
    sp.paragraph_format.space_after = Pt(4)


def clean_markdown_text(text: str) -> str:
    """Làm sạch ký tự HTML phụ (&nbsp;, <br>) thành ký tự thuần cho Word."""
    text = text.replace("<br>", "\n").replace("<br/>", "\n")
    text = text.replace("&nbsp;", " ")
    return text


def add_formatted_runs(
    paragraph,
    text: str,
    size_pt: float = 13,
    force_bold: bool = False,
    force_italic: bool = False,
) -> None:
    """Chuyển **bold**, *italic*, `code` sang runs Times New Roman #000000."""
    text = clean_markdown_text(text)
    tokens = re.split(r"(\*\*.*?\*\*|`[^`]+`|\*[^*\n]+\*)", text)
    for tok in tokens:
        if not tok:
            continue
        run = paragraph.add_run()
        if tok.startswith("**") and tok.endswith("**"):
            run.text = tok[2:-2]
            set_run_font(run, size_pt, bold=True, italic=force_italic)
        elif tok.startswith("`") and tok.endswith("`"):
            run.text = tok[1:-1]
            set_run_font(run, size_pt, bold=force_bold, italic=force_italic)
        elif tok.startswith("*") and tok.endswith("*"):
            run.text = tok[1:-1]
            set_run_font(run, size_pt, bold=force_bold, italic=True)
        else:
            run.text = tok
            set_run_font(run, size_pt, bold=force_bold, italic=force_italic)


def is_rubric_wide_table(table_rows: list[list[str]]) -> bool:
    """Kiểm tra bảng có phải bảng Rubric 6 cột rộng cần trang A4 ngang không."""
    return len(table_rows) > 0 and len(table_rows[0]) >= 6 and any("Không đạt" in c for c in table_rows[0])


def render_table(doc: Document, table_rows: list[list[str]], use_landscape: bool = False) -> None:
    """Vẽ bảng chuẩn Nghị định 30: viền đen 0.5pt, không tô nền, lặp header, không cắt dòng."""
    if not table_rows:
        return
    cols = max(len(r) for r in table_rows)
    table = doc.add_table(rows=len(table_rows), cols=cols)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    set_table_borders_nd30(table, visible=True)

    # Tính độ rộng cột hợp lý theo A4 đứng (165mm) hoặc A4 ngang (252mm)
    usable_mm = 252.0 if use_landscape else 165.0
    col_widths_mm = None
    if cols == 6 and use_landscape:
        col_widths_mm = [34, 18, 50, 50, 50, 50]
    elif cols == 5:
        col_widths_mm = [13, 38, 28, 54, 32]
    elif cols == 4:
        col_widths_mm = [52, 65, 22, 26]
    elif cols == 2:
        col_widths_mm = [usable_mm / 2, usable_mm / 2]

    font_size = 11.5 if cols >= 5 else 12.0

    for r_idx, row_cells in enumerate(table_rows):
        row = table.rows[r_idx]
        is_hdr = r_idx == 0
        set_row_repeat_and_cant_split(row, is_header=is_hdr)

        for c_idx in range(cols):
            cell = row.cells[c_idx]
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            set_cell_margins(cell, top_dxa=70, bottom_dxa=70, left_dxa=95, right_dxa=95)
            if col_widths_mm and c_idx < len(col_widths_mm):
                cell.width = Mm(col_widths_mm[c_idx])

            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(2)
            p.paragraph_format.space_after = Pt(2)
            p.paragraph_format.line_spacing = 1.15

            val = row_cells[c_idx] if c_idx < len(row_cells) else ""
            if is_hdr:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            elif val.strip().startswith("**") and len(val.strip()) <= 8:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            elif re.match(r"^\d+([.,]\d+)?(\s*đ)?$", val.strip()):
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            else:
                p.alignment = WD_ALIGN_PARAGRAPH.LEFT

            add_formatted_runs(p, val, size_pt=font_size, force_bold=is_hdr)

    sp = doc.add_paragraph()
    sp.paragraph_format.space_after = Pt(4)


def render_signature_table(doc: Document, table_rows: list[list[str]]) -> None:
    """Vẽ bảng ký tên cuối phiếu (không viền, căn giữa)."""
    cols = max(len(r) for r in table_rows)
    table = doc.add_table(rows=len(table_rows), cols=cols)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    set_table_borders_nd30(table, visible=False)
    for r_idx, row_cells in enumerate(table_rows):
        row = table.rows[r_idx]
        set_row_repeat_and_cant_split(row, is_header=False)
        for c_idx in range(cols):
            cell = row.cells[c_idx]
            cell.width = Mm(82)
            p = cell.paragraphs[0]
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.space_before = Pt(2)
            p.paragraph_format.space_after = Pt(2)
            val = row_cells[c_idx] if c_idx < len(row_cells) else ""
            add_formatted_runs(p, val, size_pt=12.5, force_bold=(r_idx == 0))


def convert_markdown_to_docx(md_path: Path, out_path: Path) -> None:
    doc = Document()
    configure_doc_defaults(doc)
    configure_section_nd30(doc.sections[0], landscape=False, is_first_section=True)
    add_admin_header_block(doc)

    lines = md_path.read_text(encoding="utf-8").splitlines()
    i = 0
    in_landscape = False

    while i < len(lines):
        stripped = lines[i].strip()

        if not stripped or stripped == "---":
            i += 1
            continue

        # Bảng Markdown
        if stripped.startswith("|") and "|" in stripped[1:]:
            table_rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                row_text = lines[i].strip()
                cells = [c.strip() for c in row_text.strip("|").split("|")]
                if not all(re.match(r"^:?-{2,}:?$", c.replace(" ", "")) for c in cells):
                    table_rows.append(cells)
                i += 1

            if not table_rows:
                continue

            # Bảng chữ ký cuối trang (không kẻ viền)
            is_sign_table = len(table_rows[0]) == 2 and any("GIÁM KHẢO" in c.upper() for c in table_rows[0])
            if is_sign_table:
                render_signature_table(doc, table_rows)
                continue

            # Nếu là bảng Rubric 6 cột rộng -> chuyển sang trang A4 ngang riêng biệt
            need_landscape = is_rubric_wide_table(table_rows)
            if need_landscape and not in_landscape:
                new_sec = doc.add_section(WD_SECTION.NEW_PAGE)
                configure_section_nd30(new_sec, landscape=True, is_first_section=False)
                in_landscape = True

            render_table(doc, table_rows, use_landscape=in_landscape)

            if in_landscape:
                back_sec = doc.add_section(WD_SECTION.NEW_PAGE)
                configure_section_nd30(back_sec, landscape=False, is_first_section=False)
                in_landscape = False
            continue

        # Tiêu đề chính văn bản (H1 -> 14pt, in hoa, đậm, căn giữa)
        if stripped.startswith("# "):
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.space_before = Pt(4)
            p.paragraph_format.space_after = Pt(8)
            p.paragraph_format.line_spacing = 1.15
            add_formatted_runs(p, stripped[2:].strip().upper(), size_pt=14, force_bold=True)
            i += 1
            continue

        # Tiêu đề mục lớn (H2 -> 13pt, đậm, căn trái)
        if stripped.startswith("## "):
            content = stripped[3:].strip()
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.space_before = Pt(10)
            p.paragraph_format.space_after = Pt(4)
            p.paragraph_format.keep_with_next = True
            add_formatted_runs(p, content, size_pt=13, force_bold=True)
            i += 1
            continue

        # Tiêu đề mục nhỏ (H3 -> 13pt, đậm, căn trái)
        if stripped.startswith("### "):
            content = stripped[4:].strip()
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.space_before = Pt(8)
            p.paragraph_format.space_after = Pt(3)
            p.paragraph_format.keep_with_next = True
            add_formatted_runs(p, content, size_pt=13, force_bold=True)
            i += 1
            continue

        # Blockquote (> ...)
        if stripped.startswith("> "):
            content = stripped[2:].strip()
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            p.paragraph_format.left_indent = Mm(8)
            p.paragraph_format.space_after = Pt(6)
            add_formatted_runs(p, content, size_pt=13, force_italic=True)
            i += 1
            continue

        # Gạch đầu dòng cấp 2 ("  - ...")
        raw_line = lines[i].rstrip()
        if re.match(r"^\s{2,}[-*]\s+", raw_line):
            content = re.sub(r"^\s{2,}[-*]\s+", "+ ", raw_line)
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            p.paragraph_format.left_indent = Mm(12)
            p.paragraph_format.space_after = Pt(4)
            add_formatted_runs(p, content, size_pt=13)
            i += 1
            continue

        # Gạch đầu dòng cấp 1 ("* ..." hoặc "- ...") hoặc đánh số ("1. ...")
        if re.match(r"^(\*|-|\d+\.)\s+", stripped):
            clean_line = re.sub(r"^\*\s+", "- ", stripped)
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
            p.paragraph_format.left_indent = Mm(6)
            p.paragraph_format.space_after = Pt(4)
            add_formatted_runs(p, clean_line, size_pt=13)
            i += 1
            continue

        # Khối chữ ký cuối đề thực hành
        if stripped.startswith("**Thí sinh ký tên**"):
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
            p.paragraph_format.space_before = Pt(10)
            p.paragraph_format.space_after = Pt(2)
            add_formatted_runs(p, stripped, size_pt=13, force_bold=True)
            i += 1
            continue

        if stripped.startswith("*(Ký và ghi rõ họ tên)*") or stripped.startswith("........"):
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
            p.paragraph_format.space_after = Pt(6)
            add_formatted_runs(p, stripped, size_pt=12.5)
            i += 1
            continue

        # Đoạn văn bình thường (13pt, giãn dòng 1.15, space_after 6pt, căn đều 2 bên)
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.space_after = Pt(6)
        add_formatted_runs(p, stripped, size_pt=13)
        i += 1

    out_path.parent.mkdir(parents=True, exist_ok=True)
    doc.save(str(out_path))
    print(f"[OK] Da xuat: {out_path.relative_to(BASE_DIR)} ({out_path.stat().st_size} bytes)")


def main() -> None:
    if not DRAFTS_DIR.exists():
        print(f"[LOI] Khong tim thay thu muc: {DRAFTS_DIR}")
        sys.exit(1)

    md_files = sorted(DRAFTS_DIR.glob("*.md"))
    if not md_files:
        print("[CANH BAO] Khong co file .md nao trong drafts/")
        sys.exit(1)

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for md_file in md_files:
        out_file = OUTPUT_DIR / f"{md_file.stem}.docx"
        convert_markdown_to_docx(md_file, out_file)

    print(f"\nHoan tat! Da xuat {len(md_files)} tep Word chuan Nghi dinh 30 vao {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
