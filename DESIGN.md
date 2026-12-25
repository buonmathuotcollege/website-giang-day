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

<!-- impeccable:design-map -->
Name: Cổng Học Tập & Giảng Dạy CNTT
Colors: primary: primary #1D4ED8; secondary: accent #16A34A; neutral: canvas #F8FAFC
Fonts: Inter Variable (display, headline, title, body, label); JetBrains Mono Variable (code)
Type sizes: display 2.75rem, headline 1.625rem, title 1rem, body 1rem, label 0.75rem, code 0.875rem
Spacing: xs 4px, sm 8px, md 16px, lg 24px, xl 40px
Radius: sm 6px, md 10px, lg 12px, xl 16px
North Star: "Sổ Tay Phòng Máy Sáng Rõ"
Rules:
- The Two-Accent Rule. Toàn bộ giao diện chỉ dùng tối đa 2 màu nhấn chức năng: xanh dương cho hành động/điều hướng và xanh lá cho hoàn thành/Excel.
- The 12px Floor Rule. Tuyệt đối không dùng chữ nhỏ hơn `12px` trên bất kỳ nhãn, badge hay chú thích nào để học sinh đọc rõ trên điện thoại 360px.
- The Single-Boundary Rule. Mỗi thẻ chỉ dùng 1 lớp viền `1px`; cấm lồng thẻ có viền bên trong thẻ có viền khác (`nested-cards`) và cấm dùng thanh viền màu một bên (`border-l-4`) trên hộp bo góc.
Don't:
- Don't dùng gradient cầu vồng, chấm nhấp nháy trang trí (`animate-pulse`/`animate-ping`), hoặc thanh viền 1 bên (`border-l-4`).
- Don't đặt pill badge trang trí trên đầu H1 Hero hoặc hàng dấu tích dưới nút CTA.
- Don't dùng chữ nhỏ hơn `12px`, emoji trên menu, hoặc để lộ mã kỹ thuật / tên trường học lên giao diện học sinh.
Do:
- Do giữ Navbar cố định `64px`, 1 hàng, 0 emoji, tối đa 5 mục.
- Do đặt thứ tự Hero đúng 3 khối: Tiêu đề + mô tả ngắn → Tìm kiếm + gợi ý 1 dòng → 1 CTA chính `#1D4ED8`.
- Do hiển thị đúng 3 lớp thông tin trên thẻ môn học (Tên + cấp độ, 1 dòng mô tả < 12 chữ, số bài/tiến độ).
- Do dùng `ImageLightboxModal` khi bấm phóng to ảnh và đặt chú thích bên dưới ảnh.
Components (9): Navigation (Navbar), Buttons, Course Cards, Navbar, Primary Button, Secondary Button, Course Card, Quick Search Input, Level Badge
Full: .impeccable/design-full.md (read a section when you need its detail)
