# Đặc Tả Nâng Cấp Kiến Trúc, Bảo Mật & Giao Diện Mobile-First (002)

## 1. Bối cảnh & Mục tiêu
Nâng cấp toàn diện hệ thống `https://phamtiendong.name.vn` theo chuẩn sản xuất hiện đại (Production-Ready), khắc phục các lỗ hổng bảo mật P0, chuẩn hóa Astro 5 Content Layer, tự chủ hóa tài nguyên Frontend (không phụ thuộc CDN bên thứ ba) và đồng bộ giao diện tối giản Minimalist Slate (`AGENTS.md`).

## 2. Kịch bản Người dùng (User Stories)
### P1 (Ưu tiên Cao — Bảo mật, Toàn vẹn Dữ liệu & AI)
- **US-01 (Bảo vệ sổ điểm chính thức):** Học sinh có thể tự luyện sát hạch thoải mái mọi lúc; tuy nhiên điểm chỉ được ghi vào sổ điểm chính thức (`submissions`) khi nhập đúng **Mã PIN Ca Thi (`class_pin`)** của lớp hoặc có phiên xác thực của Giảng viên. Mọi điểm số đều được tính lại 100% trên Server.
- **US-02 (Xác thực Quản trị chuẩn Edge Server):** Giảng viên đăng nhập qua `/admin/login`, nhận `HttpOnly; SameSite=Strict` cookie được kiểm tra ngay tại `src/middleware.ts` kèm cơ chế khóa chống dò mật khẩu (Brute-force lockout).
- **US-03 (An toàn XSS & Hiệu năng AI):** Trợ lý AI phản hồi nhanh với mã model chuẩn `gemini-2.5-flash-lite` / `gemini-2.5-flash`, giới hạn `maxOutputTokens <= 500`, CORS giới hạn đúng tên miền `phamtiendong.name.vn`, và khung chat an toàn tuyệt đối trước DOM XSS.
- **US-04 (Chuẩn hóa CSDL Cloudflare D1):** Sử dụng 1 nguồn schema/migration chuẩn duy nhất (`migrations/0001_init.sql` & `schema.sql`), khóa chính UUID chống xung đột khi cả phòng máy nộp bài đồng thời.

### P2 (Ưu tiên Trung bình — Hiệu năng Offline, Content Layer & UI/UX Mobile)
- **US-05 (Tự chủ Bundle Frontend):** Alpine.js và phông chữ Inter (hỗ trợ tiếng Việt) được đóng gói nội bộ, giúp website hoạt động mượt mà ngay cả khi mạng 3G/4G hoặc Wi-Fi phòng máy chập chờn/mất kết nối quốc tế.
- **US-06 (Khôi phục Astro 5 Content Layer):** Hợp nhất `src/content.config.ts` theo chuẩn `glob()` cho `schedules`, `announcements`, `ecosystem`; loại bỏ thư mục di sản (`app/`, `legacy/`, 12 tệp `.md` môn học mồ côi).
- **US-07 (Chuẩn hóa UI/UX Minimalist Slate & CLS = 0):** Thanh điều hướng đối xứng có `aria-current="page"`, bảng màu phẳng Slate/Navy (loại bỏ các khối gradient màu mè), vùng chạm `>= 44px`, khung chat `dvh` trên di động `360px–390px`, toàn bộ ảnh `.webp` có `width`/`height` cố định.

## 3. Tiêu chí Nghiệm thu (Acceptance Criteria)
1. `npx astro check` đạt **0 errors**.
2. `npm run build` đạt **0 errors, 0 warnings**.
3. Kiểm thử API `/api/auth`, `/api/assessments`, `/api/chat` và middleware `/admin/*` hoạt động đúng thiết kế bảo mật.
