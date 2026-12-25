# Cổng Học Tập & Giảng Dạy CNTT

Website cá nhân phục vụ tự học và giảng dạy thực hành CNTT của **CN. Phạm Tiến Đông** (`https://phamtiendong.name.vn`), xây dựng trên **Astro 5 SSR + Tailwind CSS + Alpine.js + Cloudflare Workers & D1**.

## 1. Cấu trúc phân hệ chính

| Phân hệ | Đường dẫn | Mô tả |
| :--- | :--- | :--- |
| **Trang chủ** | `/` | Giới thiệu, tìm kiếm nhanh và 6 môn học cốt lõi (Prerender tĩnh `0ms` CPU) |
| **Danh mục khóa học** | `/courses` | Lộ trình 6 môn học (46 bài học) và 2 chuyên đề thực hành chuyên sâu |
| **Bài học chi tiết** | `/courses/[courseSlug]/[lessonSlug]` | Đọc tập trung 1 cột, hỗ trợ MDX, Lightbox, sao chép lệnh và kiểm tra nhanh |
| **Tra cứu nhanh** | `/tra-cuu` | 36 mục hàm Excel, phím tắt Windows 10 và lệnh Command Prompt (`cmd.exe`) |
| **Sát hạch năng lực** | `/assessment` | Đánh giá phần cứng 90 phút, tra cứu lỗi H510 & trắc nghiệm mạng, ôn thi HSG |
| **Bồi dưỡng HSG** | `/courses/hsg-phan-cung-mang` | Tính nhẩm Subnetting 30s, 4 trạm thực hành và Rubric 100 điểm |
| **Quản trị Giảng viên** | `/admin` | Quản lý lớp học, lớp ghép, mã PIN ca thi, sổ điểm D1 (bảo vệ bằng `HttpOnly` Cookie) |

## 2. Khởi chạy cục bộ (Local Development)

Yêu cầu: **Node.js >= 20** và **npm**.

```bash
npm install
npm run db:migrate:local
npm run dev
```

Mở trình duyệt tại `http://localhost:4321`.

## 3. Cấu hình Cloudflare Workers & D1

1. **Tạo và migrate cơ sở dữ liệu D1** (`giang-day-db`, cấu hình trong `wrangler.toml`):
   ```bash
   npm run db:list
   npm run db:migrate:local
   npm run db:migrate:remote
   ```
   Tệp lược đồ gốc nằm tại `schema.sql` và các bản migrate tăng dần nằm tại `migrations/0001_init.sql`, `migrations/0002_indexes.sql`.

2. **Đồng bộ kiểu TypeScript cho bindings Workers**:
   ```bash
   npx wrangler types
   ```

3. **Biến môi trường bí mật (Cloudflare Secrets)**:
   - `TEACHER_SECRET`: Mật khẩu quản trị Giảng viên (bắt buộc để mở khóa `/admin/*` và ký JWT `HMAC-SHA256`).
   - `GEMINI_API_KEY`: Khóa API Google Gemini cho Trợ lý AI và giải thích trắc nghiệm (tự động dự phòng bằng tri thức cục bộ nếu chưa cấu hình hoặc chạm giới hạn 429).
   - `EXAM_PIN` *(tùy chọn)*: Mã PIN ca thi toàn cục khi thu điểm chính thức.

## 4. Thêm bài giảng MDX mới

Tạo tệp `.mdx` tại `src/content/lessons/<courseSlug>/<lessonSlug>.mdx` với frontmatter hợp lệ theo `src/content.config.ts`. Hệ thống hỗ trợ sẵn 3 component bài giảng:
- `<PokaYokeStop>` (`src/components/mdx/PokaYokeStop.astro`)
- `<LabImage>` (`src/components/mdx/LabImage.astro`)
- `<StepChecklist>` (`src/components/mdx/StepChecklist.astro`)

## 5. Bộ lệnh kiểm thử bắt buộc trước khi bàn giao

```bash
npm run test:quick
npx astro check
npm run build
npm run audit:site
```

Tất cả 4 lệnh phải đạt `0 errors` / `0 FAIL`.
