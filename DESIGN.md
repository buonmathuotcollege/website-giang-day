---
name: Cổng Học Tập & Giảng Dạy CNTT
description: Hệ thống giao diện tối giản, dễ đọc trên điện thoại cho học sinh Trung cấp nghề 9+3.
colors:
  primary: "#1D4ED8"
  primary-hover: "#1E40AF"
  primary-soft: "#EFF6FF"
  accent: "#16A34A"
  accent-ink: "#15803D"
  accent-soft: "#F0FDF4"
  accent-border: "#BBF7D0"
  canvas: "#F8FAFC"
  surface: "#FFFFFF"
  surface-subtle: "#F1F5F9"
  border: "#E2E8F0"
  border-strong: "#CBD5E1"
  ink: "#0F172A"
  ink-secondary: "#475569"
  ink-muted: "#64748B"
  warning-bg: "#FEF3C7"
  warning-border: "#FDE68A"
  warning-ink: "#92400E"
  danger-bg: "#FEF2F2"
  danger-border: "#FECACA"
  danger-ink: "#B91C1C"
typography:
  display:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.3
  code:
    fontFamily: "JetBrains Mono Variable, JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.6
rounded:
  sm: "6px"
  md: "10px"
  lg: "12px"
  xl: "16px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  navbar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    height: "64px"
    padding: "0 24px"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.surface}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
    height: "44px"
  course-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "16px 20px"
  search-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
    height: "48px"
  level-badge:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
---

# Design System: Cổng Học Tập & Giảng Dạy CNTT

## Overview

**Creative North Star: "Sổ Tay Phòng Máy Sáng Rõ"**

Giao diện được thiết kế như một cuốn sổ tay thực hành CNTT sáng, thoáng và dễ quét mắt cho học sinh Trung cấp nghề 9+3 (15–18 tuổi) học chủ yếu trên màn hình điện thoại (`360px–390px`) và máy chiếu phòng lab Windows 10. Mọi màn hình ưu tiên tối đa sự rõ ràng: ít chữ, tương phản cao, 1 hành động chính nổi bật, không trang trí cầu vồng và không phô bày mã kỹ thuật nội bộ.

**Key Characteristics:**
- Nền xám sáng dịu, thẻ trắng phẳng có viền mảnh rõ ràng, không dùng gradient màu mè.
- Chỉ 2 màu nhấn có chức năng rõ rệt: xanh dương đậm cho hành động chính và xanh lá cho tiến độ / Excel.
- Ưu tiên tuyệt đối trải nghiệm chạm 1 tay trên điện thoại (`>= 44px` / CTA `>= 48px`, `0px` tràn ngang).
- Phân tầng rõ giữa tự học (hiển thị ngay) và tiện ích lớp học / quản trị (thu gọn hoặc tách riêng).

## Colors

Bảng màu sáng tối giản kiểu `shadcn/ui` kết hợp xanh dương hành động và xanh lá tiến độ, đảm bảo tỷ lệ tương phản WCAG AA (`>= 4.5:1`) trên màn hình điện thoại giá rẻ và máy chiếu.

### Primary
- **Cobalt Hành Động** (`primary`): Dùng cho nút CTA chính, liên kết điều hướng đang chọn, viền focus và tiêu đề thẻ khi hover.
- **Cobalt Sâu** (`primary-hover`): Trạng thái hover của nút CTA chính.
- **Cobalt Phấn** (`primary-soft`): Nền chọn văn bản (`::selection`) và trạng thái nhấn nhẹ.

### Secondary
- **Xanh Lá Thực Hành** (`accent` / `accent-ink`): Dành riêng cho trạng thái hoàn thành bài học, tiến độ khóa học và thẻ hàm Excel (`accent-ink` dùng cho chữ trên nền sáng để đạt tương phản `>= 5.0:1`).

### Neutral
- **Nền Giấy Sáng** (`canvas`): Nền mặc định toàn trang giúp giảm chói khi đọc lâu.
- **Mặt Thẻ Trắng** (`surface`): Nền Navbar, Hero, thẻ môn học và khung câu hỏi.
- **Nền Phẳng Nhẹ** (`surface-subtle`): Nền chip gợi ý, nhãn cấp độ và hộp ví von trong bài học.
- **Viền Mảnh** (`border` / `border-strong`): Ranh giới duy nhất của thẻ và ô nhập liệu (không chồng viền kèm bóng đổ).
- **Mực Đậm / Mực Phụ / Mực Dịu** (`ink`, `ink-secondary`, `ink-muted`): Phân cấp 3 tầng chữ rõ ràng; `ink-muted` là sàn tối thiểu cho placeholder (`>= 4.6:1` trên trắng).

### Semantic Alerts
- **Vàng Lưu Ý** (`warning-bg`, `warning-border`, `warning-ink`): Hộp "Lưu ý" gộp Mẹo + Tránh lỗi trong bài học.
- **Đỏ An Toàn Poka-Yoke** (`danger-bg`, `danger-border`, `danger-ink`): Chỉ dùng cho điểm dừng an toàn điện/dữ liệu bắt buộc và phản hồi đáp án sai.

### Named Rules
**The Two-Accent Rule.** Toàn bộ giao diện chỉ dùng tối đa 2 màu nhấn chức năng: xanh dương cho hành động/điều hướng và xanh lá cho hoàn thành/Excel. Mọi sắc màu khác ngoài trạng thái cảnh báo đều bị cấm.

## Typography

**Display & Body Font:** Inter Variable (fallback `Inter, system-ui, sans-serif`) — tự host qua `@fontsource-variable/inter`, hỗ trợ đầy đủ dấu tiếng Việt sắc nét.
**Code & Formula Font:** JetBrains Mono Variable (fallback `JetBrains Mono, ui-monospace, monospace`) — chỉ dùng cho công thức Excel, lệnh CMD/Linux, phím tắt `<kbd>` và số đếm tiến độ.

**Character:** Chữ không chân hiện đại, khoảng thở rộng, kích thước tối thiểu `12px` ở mọi nhãn UI và `16px` cho nội dung bài học.

### Hierarchy
- **Display** (`700`, `30px–44px`, `1.12`, `-0.03em`): Chỉ dùng cho `<h1>` Hero trang chủ, áp dụng `text-wrap: balance`.
- **Headline** (`700`, `20px–26px`, `1.25`, `-0.02em`): Tiêu đề mục lớn và tiêu đề bài học.
- **Title** (`700`, `14px–16px`, `1.35`): Tiêu đề thẻ môn học và tiêu đề hộp nội dung.
- **Body** (`400`, `16px`, `1.65`): Văn bản bài học, giới hạn độ rộng `640px` (~65–72 ký tự/dòng) và `text-wrap: pretty`.
- **Label** (`600`, `12px–14px`, `1.3`): Mục menu, chip gợi ý, nhãn cấp độ, số bài học. Không dùng cỡ chữ dưới `12px`.

### Named Rules
**The 12px Floor Rule.** Tuyệt đối không dùng chữ nhỏ hơn `12px` trên bất kỳ nhãn, badge hay chú thích nào để học sinh đọc rõ trên điện thoại 360px.

## Layout

- **Container chính:** Tối đa `1220px` (`max-w-[1220px]`), lề ngang `16px` trên mobile, `24px` trên tablet và `32px` trên desktop.
- **Khung đọc bài học:** 1 cột tập trung rộng tối đa `640px`, mục lục nằm trong thanh trượt (`Slide-over Drawer`).
- **Trang chủ:**
  1. Navbar cố định cao `64px`.
  2. Hero chia 2 cột trên desktop (`7/5`): trái gồm đúng 3 khối xếp dọc (Tiêu đề + 1 câu mô tả → Ô tìm kiếm + 3 gợi ý 1 dòng → 1 nút CTA chính), phải là ảnh thực tế Mainboard H510 phóng to bằng Lightbox.
  3. Lưới 6 môn học cốt lõi: mobile dạng danh sách hàng gọn (`~64px/hàng`), tablet 2 cột, desktop 3 cột.
  4. Khối `"Dành cho lớp đang học"` thu gọn mặc định.
  5. Footer 1 dòng gọn.
- **Chống tràn ngang:** `overflow-x: clip` trên `html`, `body`, `<main>` để giữ `position: sticky` hoạt động chính xác.

## Elevation & Depth

Hệ thống theo triết lý phẳng mặc định (**Flat by default**): cấu trúc bề mặt được phân tách bằng nền xám dịu (`canvas`) đặt dưới thẻ trắng (`surface`) kèm viền `1px` mảnh (`border`). Chỉ các lớp nổi thực sự (dropdown menu, bảng kết quả tìm kiếm, nút Trợ lý AI nổi, Lightbox) mới dùng bóng đổ mềm.

### Named Rules
**The Single-Boundary Rule.** Mỗi thẻ chỉ dùng 1 lớp viền `1px`; cấm lồng thẻ có viền bên trong thẻ có viền khác (`nested-cards`) và cấm dùng thanh viền màu một bên (`border-l-4`) trên hộp bo góc.

## Shapes

- **Nút bấm & Ô nhập liệu:** Bo góc trung bình (`10px`), chiều cao chạm `>= 44px` (CTA chính `>= 48px`).
- **Thẻ môn học & Hộp nội dung:** Bo góc `12px–16px`, đồng bộ trên toàn site.
- **Nhãn cấp độ & Phím tắt `<kbd>`:** Bo góc nhỏ (`6px`), gọn mắt, không dùng pill tròn tràn lan.

## Components

### Navigation (Navbar)
- Cao cố định `64px`, nền trắng, viền đáy `1px` (`border`), bám đỉnh (`sticky top-0`).
- Logo bên trái: ô vuông `32px` nền `primary` chứa chữ `IT` + tên ngắn `Phạm Tiến Đông` (không lặp chữ).
- Desktop: tối đa 5 mục văn bản sạch (`whitespace-nowrap`), 0 emoji, không rớt dòng (`Khám phá`, `Tra cứu`, `Phòng máy`, `Sát hạch`; nút `Bắt đầu học →` chỉ hiện ở các trang con, ẩn trên `/` để nhường spotlight cho CTA Hero).
- Mobile: nút hamburger `44×44px`, menu mở theo nhóm gọn, ẩn đường dẫn `/admin`.

### Buttons
- **Primary:** Nền `primary` (`#1D4ED8`), chữ trắng, bo `10px`, cao tối thiểu `48px` ở CTA chính (`44px` ở nút phụ), hover chuyển `primary-hover` (`#1E40AF`).
- **Secondary:** Nền trắng, viền `border-strong`, chữ `ink`, hover chuyển `surface-subtle`.

### Search Input & Suggestion Chips
- Ô nhập cao `48px`, viền `border-strong`, focus chuyển viền `primary` + vòng focus `primary/25`, placeholder `ink-muted`.
- Tối đa 3–4 chip gợi ý nằm trên đúng 1 hàng (`flex-nowrap overflow-x-auto`), mỗi chip cao `44px`, nền `surface-subtle`.
- Kết quả tìm kiếm hiển thị gọn 1 dòng mỗi mục kèm nút `Sao chép` cho công thức/lệnh.

### Course Cards
- Đúng 3 lớp thông tin: (1) Tên môn + 1 nhãn cấp độ nhỏ (`Cơ bản` / `Trung cấp` / `Nâng cao`), (2) 1 dòng mô tả ngắn (< 12 chữ), (3) Số bài học và tiến độ (`accent-ink` khi đã học > 0).
- Cấm hiển thị mã nội bộ (`OL-01_PHAN_CUNG`, `HSG-02…`) và cấm lặp nút `"Vào học →"`.

## Do's and Don'ts

### Do:
- **Do** giữ Navbar cố định `64px`, 1 hàng, 0 emoji, tối đa 5 mục.
- **Do** đặt thứ tự Hero đúng 3 khối: Tiêu đề + mô tả ngắn → Tìm kiếm + gợi ý 1 dòng → 1 CTA chính `#1D4ED8`.
- **Do** hiển thị đúng 3 lớp thông tin trên thẻ môn học (Tên + cấp độ, 1 dòng mô tả < 12 chữ, số bài/tiến độ).
- **Do** dùng `ImageLightboxModal` khi bấm phóng to ảnh và đặt chú thích bên dưới ảnh.

### Don't:
- **Don't** dùng gradient cầu vồng, chấm nhấp nháy trang trí (`animate-pulse`/`animate-ping`), hoặc thanh viền 1 bên (`border-l-4`).
- **Don't** đặt pill badge trang trí trên đầu H1 Hero hoặc hàng dấu tích dưới nút CTA.
- **Don't** dùng chữ nhỏ hơn `12px`, emoji trên menu, hoặc để lộ mã kỹ thuật / tên trường học lên giao diện học sinh.
