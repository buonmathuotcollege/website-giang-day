# Danh Mục Nhiệm Vụ Triển Khai (002)

- [x] **T01:** Khởi tạo hồ sơ đặc tả Spec-Kit `002-architecture-security-ui-upgrade`.
- [x] **T02:** Dọn dẹp thư mục di sản (`app/`, `legacy/`, `src/types/next.d.ts`, route trùng, 5 layout/component chết), đưa `mang-may-tinh/` vào `.gitignore` và hợp nhất Astro 5 `src/content.config.ts`.
- [x] **T03:** Xây dựng `src/lib/apiCore.ts`, nâng cấp `src/lib/auth.ts`, `src/pages/api/auth.ts`, `src/middleware.ts` và trang `src/pages/admin/login.astro` (`HttpOnly` cookie + Brute-force lockout + Strict CORS).
- [x] **T04:** Khóa lỗ hổng bơm điểm `src/pages/api/assessments.ts` (chấm điểm Server-side + xác thực `class_pin`/Giảng viên), hợp nhất `schema.sql` & `migrations/0001_init.sql`, chuẩn hóa Gemini `2.5-flash-lite` & `maxOutputTokens` tại `chat.ts`, `explain.ts`, `generate-ticket.ts`.
- [x] **T05:** Tự chủ hóa bundle `alpinejs`, `@alpinejs/collapse` và `@fontsource-variable/inter` trong `BaseLayout.astro` (loại bỏ phụ thuộc CDN bên thứ ba).
- [x] **T06:** Khắc phục DOM XSS, nâng cấp `dvh` mobile & vùng chạm trong `AiChatbot.astro` và áp dụng `safeJsonForHtml` cho toàn bộ JSON payload.
- [x] **T07:** Đồng bộ `Header.astro` (đối xứng Desktop/Mobile + `aria-current`), chuyển 11 khối gradient sang Minimalist Slate, chuẩn hóa vùng chạm `>= 44px`, chuẩn hóa Windows 10, bổ sung `width`/`height` chống CLS và dùng chung `ImageLightboxModal`.
- [x] **T08:** Kiểm định `npx astro check` (0 errors), `npm run build` (0 errors, 0 warnings) và kiểm thử thực tế các luồng bảo mật.
