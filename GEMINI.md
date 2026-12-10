# 🏛️ QUY CHUẨN VẬN HÀNH CHO GEMINI & AI AGENTS (GEMINI.MD)
> **Dự án:** Cổng Học Tập & Giảng Dạy CNTT (`https://phamtiendong.name.vn`)  
> **Tech Stack:** Astro 5 SSR + Tailwind CSS + Alpine.js + Cloudflare Workers / D1

## 1. Nguồn quy chuẩn bắt buộc
Trước khi đọc code hay chỉnh sửa bất kỳ file nào, bắt buộc tuân thủ 100% hai tài liệu gốc trong dự án:
1. **`AGENTS.md`**: Quy chuẩn đối tượng học sinh 9+3, thuật ngữ KTV, Chatbot Guardrails, Windows 10 & phần cứng H510/DDR4/GT 730, khóa cứng chống rườm rà cho Navbar / Hero / Thẻ môn học.
2. **`PRODUCT.md`**: Định vị sản phẩm, cấu trúc dữ liệu (`src/data/*`), tài sản ảnh (`public/images/*`) và nguyên tắc ưu tiên trải nghiệm tự học trên điện thoại.

## 2. Ranh giới an toàn hệ thống
- **KHÔNG** sửa đổi hoặc làm hỏng 8 API chấm điểm server-side, trang quản trị `/admin/*`, schema Cloudflare D1, logic `localChatKnowledge.ts` và biến `TEACHER_SECRET` trừ khi được yêu cầu đích danh.
- **KHÔNG** dùng tài nguyên CDN ngoài, không dùng `target="_blank"` cho ảnh minh họa (luôn dùng `ImageLightboxModal.astro`), và không để lộ tên trường học cụ thể.

## 3. Quy trình 3 bước bắt buộc (Verification-First)
1. **READ:** Đọc kỹ file giao diện/dữ liệu liên quan trước khi đề xuất thay đổi.
2. **PLAN:** Nếu sửa từ 2 file trở lên hoặc đổi bố cục, trình bày tóm tắt kế hoạch ngắn gọn bằng tiếng Việt để người dùng duyệt trước khi viết code.
3. **BUILD & VERIFY:** Tuyệt đối không báo hoàn thành khi chưa tự kiểm chứng. Sau mọi thay đổi, bắt buộc chạy lần lượt:
   ```bash
   npx astro check
   npm run build