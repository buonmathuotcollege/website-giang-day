# Quy Chuẩn Ngắn Gọn Cho AI Agents (`AGENTS.md`)

> Website cá nhân **Cổng Học Tập & Giảng Dạy CNTT** (`https://phamtiendong.name.vn` · CN. Phạm Tiến Đông).

## 1. Stack & Kiểm thử bắt buộc
- Stack: Astro 5 SSR + Tailwind CSS + Alpine.js + Cloudflare Workers & D1 (`@google/genai`).
- Trước khi bàn giao, bắt buộc chạy lần lượt (đều `0 errors` / `0 FAIL`):
  `npm run test:quick` → `npx astro check` → `npm run build` → `npm run audit:site`.

## 2. Giới hạn Cloudflare Free Tier
- Workers CPU `<= 10ms`/request; D1 hạn mức `5M reads / 100k writes`/ngày (giữ chỉ mục `migrations/0002_indexes.sql`, batch import `<= 300`).
- Mọi cuộc gọi Gemini AI bắt buộc đi qua helper dùng chung trong `src/lib/apiCore.ts`: `callGeminiWithTimeout(..., 10_000)` (`AbortController` timeout 10s), circuit breaker 429 (`isGeminiCooldownActive` / `tripGeminiCooldown` / `isGeminiQuotaError`) và `maxOutputTokens <= 500`.
- Không lưu câu fallback vào cache AI; cache đọc tạm trong isolate (như `EXPLANATION_CACHE`) bắt buộc có TTL (`24h`).

## 3. Quy tắc bất biến
- **Nhận diện thương hiệu**: cho phép gắn logo & tên chính thức **Trường Cao đẳng Buôn Ma Thuột (BMTC)** tại khu vực thương hiệu (`Header.astro`, favicon/PWA); cấm lộ địa danh cơ sở phụ (`Ea H'leo`, `EHL`), tên trường khác (`Cao đẳng Đắk Lắk`) và mã lớp nội bộ (`04tha3`) trên toàn bộ UI, metadata, tài liệu và mã nguồn.
- **0 tiếng lóng dân dã**: chuẩn hóa thuật ngữ KTV (`Nhóm KTV`, `Bàn Kỹ Thuật`, `KTV 1/2/3`, `Quy trình tiêu chuẩn`).
- **Trợ lý AI**: xưng `mình` / `Trợ lý AI`, gọi `bạn`; tuyệt đối không xưng "Thầy Đông"; phạm vi lành mạnh mở, giữ nguyên guardrails trong `localChatKnowledge.ts`.
- **100% Windows 10 & phần cứng phòng lab**: `Intel H510 (LGA1200) · DDR4 8GB · SSD 128–256GB · NVIDIA GeForce GT 730 2GB GDDR5`; tuyệt đối không dùng hướng dẫn Windows 11 hay linh kiện lệch phân khúc.
- **D1 là Source of Truth**: giữ nguyên 8 API chấm điểm server-side, `/admin/*` và biến `TEACHER_SECRET`; không nhúng `correctIndex`/`explanation` vào DOM.
- **Chuẩn mã nguồn**: không cài thêm package npm nếu không cần; không dùng `target="_blank"` cho ảnh bài học (dùng `ImageLightboxModal`); mọi file lưu **UTF-8 không BOM, xuống dòng LF**.
- **An toàn script Windows**: nếu sửa `.bat`, chạy `verify_batch.ps1` đạt 100% PASS.

## 4. Dẫn chiếu chi tiết
- Định vị sản phẩm, đối tượng học sinh 9+3, cấu trúc dữ liệu `src/data/*` và quy trình lớp học: xem [`PRODUCT.md`](PRODUCT.md).
- Bảng màu tối giản, typography (sàn `12px`), Navbar `64px`, Hero 3 khối, thẻ môn học 3 lớp, mobile `>= 44px` và quy chuẩn Lightbox: xem [`DESIGN.md`](DESIGN.md).
