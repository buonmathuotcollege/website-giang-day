# Kế Hoạch Kỹ Thuật — Nâng Cấp Kiến Trúc, Bảo Mật & UI/UX (002)

## 1. Kiểm tra Cổng Hiến Chương (`AGENTS.md` Compliance)
- **Định vị thương hiệu:** Website cá nhân CN. Phạm Tiến Đông (`phamtiendong.name.vn`), 0 tên trường.
- **Thuật ngữ chuẩn KTV:** 100% dùng Nhóm KTV, Bàn Kỹ Thuật, Quy trình tiêu chuẩn; 0 tiếng lóng bình dân.
- **Môi trường thực hành:** 100% chuẩn hóa Windows 10 Pro & cấu hình phòng máy H510 / DDR4 8GB / SSD / GT 730.
- **Giao diện tối giản:** Minimalist Slate/Zinc (`shadcn/ui`), vùng chạm `>= 44px`, in-page Lightbox, bảng bọc `overflow-x-auto`.

## 2. Kiến trúc Thành phần Nâng cấp
1. **`src/lib/apiCore.ts`**: Tầng dùng chung cho toàn bộ API (kiểm tra Origin CORS, lấy IP client chuẩn Cloudflare, Bounded LRU Rate-Limiter tự thu hồi key hết hạn, phản hồi JSON an toàn không lộ lỗi SQL thô, ghi `audit_logs`, escape JSON nhúng HTML `safeJsonForHtml`).
2. **`src/lib/auth.ts` & `src/pages/api/auth.ts`**: So sánh bí mật constant-time qua HMAC SHA-256, cấp/hủy cookie `cntt_teacher_session` (`HttpOnly; SameSite=Strict; Path=/`), khóa IP 15 phút sau 5 lần nhập sai liên tiếp, loại bỏ token Base64 legacy.
3. **`src/middleware.ts` & `src/pages/admin/login.astro`**: Bảo vệ toàn bộ `/admin/*` từ phía Server, chuyển hướng `301` các URL cũ (`/app/courses/*`, `/hsg`), kiểm soát CORS `/api/*` và gắn Security Headers.
4. **`src/pages/api/assessments.ts`**: Chấm điểm 100% trên Server cho cả mô phỏng 7 bước và trắc nghiệm 100 câu (`MCQ_PRACTICAL_BANK`); chỉ ghi vào bảng `submissions` chính thức khi có `classPin` hợp lệ hoặc phiên Giảng viên; dùng `crypto.randomUUID()` và ánh xạ đúng khóa ngoại `assessments(id)`.
5. **Frontend Bundle & UI/UX**: Cài đặt `alpinejs`, `@alpinejs/collapse`, `@fontsource-variable/inter`; sửa DOM XSS trong `AiChatbot.astro` bằng `data-zoom-src`; đồng bộ `Header.astro`, bảng màu phẳng Slate, vùng chạm `>= 44px`, và `width`/`height` cho 22 thẻ `<img>`.
