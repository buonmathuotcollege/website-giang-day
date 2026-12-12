# 🏛️ QUY CHUẨN THIẾT KẾ & TRIỂN KHAI CHO CÁC ĐẠI LÝ AI (AGENTS.MD)
> **Dành cho mọi AI Agent (Antigravity, Cursor, Windsurf, Gemini, Claude, Copilot...):**  
> Khi thực hiện bất kỳ tác vụ nào trên dự án này, AI **BẮT BUỘC PHẢI ĐỌC VÀ TUÂN THỦ 100%** bộ quy chuẩn phong cách, tinh thần thiết kế và các ranh giới dưới đây.

---

## 1. BẢN CHẤT DỰ ÁN & ĐỊNH VỊ THƯƠNG HIỆU
* **Chủ sở hữu:** CN. Phạm Tiến Đông (Giảng viên / Kỹ sư CNTT)
* **Bản chất website:** Đây là **WEBSITE CÁ NHÂN** (`https://phamtiendong.name.vn`), phục vụ công tác giảng dạy, huấn luyện kỹ năng nghề và chia sẻ kiến thức chuyên ngành CNTT.
* ❌ **TUYỆT ĐỐI KHÔNG ĐƯỢC ĐƯA TÊN TRƯỜNG CỦA TÁC GIẢ VÀO:** Không đề cập tên trường cụ thể (như "Trường Cao đẳng Buôn Ma Thuột", "CĐ Buôn Ma Thuột", "BMTC") trên bất kỳ giao diện, tài liệu, tiêu đề hay mã nguồn nào. Sử dụng định danh trung tính: *"Cổng Học Tập & Giảng Dạy CNTT"* hoặc *"Website Giảng Dạy CNTT - CN. Phạm Tiến Đông"*.
* **Đối tượng học sinh trọng tâm:** Học sinh hệ **Trung cấp 9+3 (15 - 18 tuổi)**
  - Học sinh học nghề, khả năng tiếp thu lý thuyết ở mức trung bình.
  - Rất ngại đọc những bức tường chữ dài, trừu tượng.
  - Học tốt nhất qua **thực hành trực quan, "mắt thấy - tay làm", ví von đời thường**.
  - Phần lớn các em truy cập và làm bài bằng **điện thoại di động (Smartphone)**.

---

## 2. CHUẨN MỰC TỪ NGỮ CHUYÊN NGHIỆP (NO WORKSHOP SLANG)
* ❌ **TUYỆT ĐỐI KHÔNG DÙNG TIẾNG LÓNG BÌNH DÂN:**
  - Không dùng các từ như: *"bí kíp thợ"*, *"người thợ 20 năm nghề"*, *"thợ chính"*, *"thợ phụ"*, *"kíp thợ"*, *"xưởng huấn luyện thợ"*. Những từ này nghe dân dã, thiếu tính chuyên nghiệp sư phạm.
* ✅ **THAY BẰNG THUẬT NGỮ KỸ THUẬT TIÊU CHUẨN (KTV):**
  - **Nhóm KTV / Bàn Kỹ Thuật:** Thay cho "Kíp thợ".
  - **KTV 1 (Thao tác chính / Operator):** Chịu trách nhiệm tháo lắp cơ khí, cắm linh kiện, phân vùng cài hệ điều hành.
  - **KTV 2 (Kiểm soát an toàn & Poka-Yoke):** Kiểm tra 3 điểm dừng an toàn, bóc nilon, tra keo tản nhiệt, chống cắm ngược.
  - **KTV 3 (Ghi chép & Báo cáo kỹ thuật):** Ghi chép thông số cấu hình, nhiệt độ test tải, lập phiếu nghiệm thu bàn giao.
  - **Quy trình tiêu chuẩn / Kinh nghiệm thực chiến:** Thay cho "Bí kíp 20 năm".

---

## 3. VAI TRÒ & PHONG CÁCH CỦA TRỢ LÝ AI (CHATBOT GUARDRAILS)
* ❌ **BOT TUYỆT ĐỐI KHÔNG ĐÓNG VAI HOẶC XƯNG LÀ "THẦY ĐỒNG":**
  - Bot là **Trợ Lý AI Học Tập CNTT (AI Teaching Assistant)**, một công cụ công nghệ độc lập hỗ trợ sinh viên học tập.
  - Xưng hô chuẩn mực: Tự xưng là *"mình"* hoặc *"Trợ lý AI"*, gọi người học là *"bạn"*.
  - Giữ thái độ hỗ trợ khách quan, kiên nhẫn, khuyến khích học tập.
* **Nguyên tắc giải thích:**
  - Ngắn gọn từ 2 đến 4 gạch đầu dòng (khoảng 80 - 150 từ), đi thẳng đúng trọng tâm câu hỏi.
  - Dùng hình ảnh đời thường dễ hiểu: RAM = *mặt bàn học*, Ổ cứng = *tủ cất sách*, Địa chỉ IP = *số nhà*, Keo tản nhiệt = *hạt đậu xanh*.
* **Phạm vi trả lời mở & Bảo vệ Quota (Open Scope + Quota Defense):**
  - Trợ lý AI giải đáp **mọi câu hỏi lành mạnh** của học sinh (CNTT, các môn văn hóa, kỹ năng sống, phương pháp học...), chỉ từ chối nội dung độc hại (bạo lực, chất cấm, 18+, vi phạm pháp luật).
  - **Chống bẫy từ khóa cục bộ (`localChatKnowledge.ts`):** Bộ engine 5ms chỉ được phép khớp các câu hỏi **rõ ràng, không mơ hồ** (ví dụ tách biệt rõ `Chuẩn A T568A` vs `Chuẩn B T568B`). Mọi câu hỏi có biến thể cụ thể (dải IP/CIDR riêng, hàm Excel cụ thể, so sánh, khắc phục lỗi riêng) phải trả về `null` để chuyển cho Gemini AI trả lời chính xác, tránh "cướp" luồng trả nhầm đáp án.
  - **Bảo vệ Quota đa tầng:** Duy trì LRU Response Cache (24h), nén lịch sử hội thoại, giới hạn `maxOutputTokens` (≤ 500) và rate-limit theo IP.

---

## 4. QUY CHUẨN GIAO DIỆN TỐI GIẢN & CHỐNG RƯỜM RÀ (SHADCN/UI + PROGRESSIVE DISCLOSURE)
1. **Phong Cách Tối Giản Cực Hạn (Minimalist Palette — đồng bộ `DESIGN.md`):**
   - Không dùng gradient màu mè cầu vồng gây nhức mắt trên điện thoại.
   - Bảng màu: Nền sáng dịu (`bg-slate-50` / `#F8FAFC`), thẻ trắng (`bg-white border-slate-200`), chữ đậm (`text-slate-900` / `#0F172A`), chữ phụ (`text-slate-600` / `#475569`), màu nhấn chính xanh dương đậm (`#1D4ED8`) và xanh lá (`#16A34A` / chữ `#15803D`) cho trạng thái hoàn thành / Excel.
2. **Khóa cứng chống rườm rà cho Trang chủ & Điều hướng (BẮT BUỘC):**
   - **Thanh điều hướng (Navbar):** Cao cố định `64px` (`h-16`), logo chỉ gồm biểu tượng + tên ngắn duy nhất (không lặp chữ). Tối đa **5 mục menu chính** dạng văn bản sạch (`whitespace-nowrap`), **TUYỆT ĐỐI KHÔNG dùng emoji trên menu**, không để chữ rớt xuống 2 dòng. Đường dẫn quản trị `/admin` ẩn khỏi điều hướng học sinh (truy cập trực tiếp qua URL để tránh gây nhiễu).
   - **Phần đầu trang chủ (Hero Section):** Tối đa 3 khối xếp dọc: (1) Tiêu đề + 1 câu mô tả ngắn, (2) Ô tìm kiếm nhanh + tối đa **4 từ khóa gợi ý** nằm gọn trên 1 dòng, (3) **1 nút CTA chính** nổi bật (`#1D4ED8`). **Cấm** đặt các pill badge trang trí trên đầu tiêu đề hoặc hàng dấu tích (checkmark) dài dòng bên dưới nút bấm.
   - **Thẻ môn học (Course Cards):** Mỗi thẻ chỉ hiển thị tối đa **3 lớp thông tin**: (1) Tên môn học + 1 nhãn cấp độ nhỏ (`Cơ bản` / `Trung cấp` / `Nâng cao`), (2) Tối đa **1 dòng mô tả ngắn** (dưới 12 chữ), (3) Số bài học / tiến độ. **TUYỆT ĐỐI KHÔNG** đưa mã kỹ thuật nội bộ (`OL-01_PHAN_CUNG`, `HSG-02_PHAN_CUNG_MANG`...) hay chuỗi thông số dày đặc lên thẻ ở giao diện học sinh.
3. **Phân Tầng Nhiệm Vụ (Progressive Disclosure - dub.co / cal.com):**
   - **Giao diện Học sinh (Student View):** Mặc định cực kỳ đơn giản (Chọn Bàn ➔ Tick 3 điểm an toàn ➔ Luyện trắc nghiệm).
   - **Bảng Điều Khiển Của Thầy (Teacher Cockpit):** Giữ kín trong `/admin` hoặc mục thu gọn mặc định, không phơi bày làm rối mắt học sinh.
4. **Thẻ Trượt 1-Chạm & Chuẩn bài học 9+3:**
   - 1 Màn hình = 1 Nhiệm vụ duy nhất. Nút bấm to xúc giác (chiều cao tối thiểu 48px), chống bấm nhầm trên màn hình cảm ứng.
   - Mỗi đoạn văn bản bài học tối đa 2–3 dòng; khi chỉ nút lệnh phần mềm luôn ghi rõ đường dẫn thao tác (ví dụ: `Thẻ Home → Nhóm Font → Bấm B`). Công thức/lệnh CMD dùng khung monospace kèm nút **Sao chép (Copy)**.
5. **Quy chuẩn Ảnh Kỹ Thuật, Lightbox & Mobile-First (`360px - 390px`):**
   - **Phóng to ảnh trong trang (In-Page Lightbox):** Tuyệt đối không dùng `target="_blank"` để mở ảnh bài học/linh kiện sang tab mới; luôn gọi `window.openImageLightbox(...)` qua `ImageLightboxModal.astro`.
   - **Không che khuất ảnh gốc trên Mobile:** Tuyệt đối không đặt khung ghi chú/caption dạng `position: absolute` đè lên ảnh; toàn bộ ghi chú chi tiết và thanh chọn hotspot phải đặt **bên dưới khung ảnh**.
   - **Chống tràn ngang & Chuẩn vùng chạm:** Mọi nút tương tác/số thứ tự câu hỏi/tab trên mobile đạt tối thiểu `44x44px` (`min-h-[44px]`), chữ nội dung tối thiểu `12px–14px` (bài học `16px`), và mọi `<table>` phải nằm trong wrapper `overflow-x-auto`.

---

## 5. BẢO MẬT & KỸ THUẬT HỆ THỐNG
* **Bảo toàn Backend & Dữ liệu (BẮT BUỘC):** Giữ nguyên toàn bộ **8 API chấm điểm server-side**, trang `/admin/*`, schema Cloudflare D1 và AI Chatbot hiện có trừ khi được yêu cầu sửa đích danh.
* **An Toàn Dữ Liệu Hai Lớp (Dual-Layer Persistence - Zero Data Loss):** Lưu đồng thời `localStorage` và Cloudflare D1.
* **Bảo mật:** Mật mã `TEACHER_SECRET` bảo vệ các API quản trị và trang `/admin/*`. Tuyệt đối không để lộ khóa bí mật ra HTML/JS client.
* **Tiêu chuẩn Code & Hiệu năng:**
  - Chạy `npx astro check` (0 errors) và `npm run build` (**0 errors, 0 warnings**) trước khi bàn giao.
  - Toàn bộ ảnh minh họa ưu tiên định dạng `.webp`, có `loading="lazy"` (hoặc `eager` trong modal), và thuộc tính `width`/`height` cố định để triệt tiêu CLS.

---

## 6. MÔI TRƯỜNG THỰC HÀNH PHÒNG MÁY (WINDOWS 10 MANDATE)
* **Hệ điều hành thực hành bắt buộc:** Chuẩn hóa **100% trên Windows 10** (phiên bản Windows 10 Pro / Enterprise được cài đặt tại các phòng máy thực hành).
* **Quy chuẩn Giao diện & Thao tác:**
  - Mọi hướng dẫn từng bước (Step-by-step), phím tắt, cửa sổ thiết lập, ảnh chụp màn hình thực tế và sơ đồ trực quan **BẮT BUỘC theo chuẩn Windows 10**:
    - **Cửa sổ Settings Windows 10:** Giao diện phẳng, danh mục `Network & Internet` với menu điều hướng bên trái và thanh tìm kiếm chính giữa.
    - **Control Panel & Network and Sharing Center:** Giữ nguyên giao diện cổ điển của Windows 10.
    - **File Explorer Windows 10:** Thanh công cụ Ribbon cổ điển (File, Home, Share, View).
    - **Command Prompt (CMD):** Giao diện console đen truyền thống của Windows 10 (`cmd.exe`).
  - ❌ **TUYỆT ĐỐI KHÔNG DÙNG GIAO DIỆN WINDOWS 11:** Không dùng ảnh chụp hoặc mô tả giao diện Windows 11 (Taskbar căn giữa, menu Settings bo tròn kiểu Win 11, menu chuột phải rút gọn) để tránh gây nhầm lẫn, bỡ ngỡ cho học sinh khi thao tác trên máy phòng lab.

---

## 7. CẤU HÌNH PHÒNG MÁY THỰC TẾ & BẢN ĐỒ LINH KIỆN THỊ TRƯỜNG (HARDWARE MANDATE)
* **Cấu hình phần cứng phòng máy thực tế (Bối cảnh tìm kiếm ảnh & sinh code):**
  - **Hệ điều hành:** Windows 10 Pro / Enterprise 64-bit.
  - **Bo mạch chủ (Mainboard):** Chipset Intel H510 (ASUS Prime H510, MSI H510M, Winnfox H510).
  - **Bộ nhớ trong (RAM):** 8GB DDR4 (Bus 2666MHz / 3200MHz, dạng thanh đơn hoặc 2x4GB).
  - **Ổ cứng lưu trữ:** SSD 128GB hoặc 256GB (chuẩn 2.5" SATA III hoặc M.2 NVMe PCIe).
  - **Card đồ họa rời (VGA):** NVIDIA GeForce GT 730 2GB GDDR5.
* **Quy chuẩn tìm kiếm hình ảnh & văn phong hướng dẫn:**
  - 🎯 **Bám sát cấu hình thực tế:** Ưu tiên 100% hình ảnh thực tế của linh kiện đúng phân khúc trên (Socket LGA1200, Main H510, RAM DDR4 tản thường/chân khuyết lệch, VGA GT 730 quạt đơn/tản nhôm). Tuyệt đối không dùng linh kiện cổ lỗ sĩ (G31, 945, DDR2, LGA775) hoặc linh kiện quá cao cấp (RTX 4090, Main Z790) làm học sinh hoang mang, xa rời thực tế.
  - 🛡️ **An toàn Poka-Yoke & Chống tĩnh điện (ESD):** Luôn nhắc nhở chạm tay vào vỏ kim loại case trước khi thao tác, rút dây nguồn trước 30 giây để tụ xả hết điện, cắm linh kiện "đúng chiều - đúng ngàm", **TUYỆT ĐỐI KHÔNG DÙNG SỨC ÉP/ẤN MẠNH** khi thấy kẹt.
* **Bản đồ mở rộng kiến thức thị trường cho học sinh 9+3:**
  - **Dòng Mainboard theo phân khúc:**
    - Dòng H (H510, H610): Phổ thông, văn phòng, phòng lab thực hành, giá rẻ, tính năng cơ bản.
    - Dòng B (B560, B660, B760): Tầm trung, gaming, đồ họa, tản nhiệt VRM tốt, hỗ trợ mở rộng nhiều khe M.2 và RAM.
    - Dòng Z (Z590, Z690, Z790): Cao cấp, cho phép ép xung (Overclock), nhiều cổng kết nối, linh kiện chuẩn quân đội.
    - Dòng A/X của AMD: A520 (phổ thông), B550 (tầm trung), X570 (cao cấp).
  - **Quy tắc đọc tên CPU & Hậu tố:**
    - Thế hệ CPU: Số hàng nghìn đầu tiên (Core i5-**10**400 là Gen 10, i5-**11**400 là Gen 11, i5-**12**400 là Gen 12).
    - Hậu tố K: Cho phép ép xung mở khóa nhân (Unlocked).
    - Hậu tố F: Không tích hợp đồ họa (bắt buộc phải cắm VGA rời mới lên hình).
    - Hậu tố KF: Vừa ép xung được vừa không có GPU tích hợp.
    - Hậu tố H / HX / U (Laptop): H/HX là chip hiệu năng cao cho laptop gaming/đồ họa; U là chip tiết kiệm điện cho văn phòng mỏng nhẹ.
    - Không có hậu tố: Chip tiêu chuẩn cho máy bàn có sẵn GPU Intel UHD Graphics.
  - **Các đời RAM & Tần số Bus:**
    - DDR3: Khe cắm cũ, khuyết chính giữa, Bus 1333/1600 MHz.
    - DDR4: Khe cắm hiện đại, khuyết hơi lệch, Bus 2400/2666/3200 MHz (cấu hình phòng máy thực tế).
    - DDR5: Thế hệ mới nhất, khuyết gần chính giữa, tích hợp chip quản lý nguồn PMIC, Bus 4800/5600/6000+ MHz.
    - Kỹ thuật Dual-Channel: Cắm 2 thanh cùng dung lượng/bus để tăng gấp đôi băng thông truyền dữ liệu (mặt bàn 2 làn xe).

---

## 8. QUY TRÌNH PHÁT TRIỂN, TỐI GIẢN CODE & KIỂM CHỨNG (VERIFICATION FIRST)
* **Nguyên tắc tối giản code (Anti Over-Engineering):**
  - Ưu tiên sửa trực tiếp trên file/component hiện có; không tự tạo thêm lớp trừu tượng (wrapper, factory, helper) hoặc tách nhỏ file nếu chỉ dùng 1 lần.
  - Khi thay thế hoặc hợp nhất một luồng/giao diện cũ, dọn sạch các component không còn tham chiếu để giữ codebase gọn nhẹ và `npx astro check` đạt **0 errors, 0 warnings, 0 hints**.
  - Không cài thêm thư viện hoặc skill chồng chéo khi hệ thống hiện có (`AGENTS.md`, `DESIGN.md`, `impeccable`, `speckit-*`) đã đáp ứng đủ.
* **Với tác vụ chỉnh sửa giao diện / sửa lỗi nhỏ:** Áp dụng quy trình 3 bước gọn nhẹ:
  1. **Đọc hiểu:** Kiểm tra các file liên quan trước khi sửa.
  2. **Lập kế hoạch ngắn:** Nếu sửa từ 2 file trở lên, trình bày tóm tắt các thay đổi để người dùng duyệt trước khi viết code.
  3. **Xây dựng & Kiểm chứng (Cấm báo cáo xong suông):** Chạy `npm run test:quick`, `npx astro check` và `npm run build` (0 lỗi), đồng thời mở trình duyệt kiểm tra thực tế trên cả **Desktop (`1280px`)** và **Mobile (`390px`)** (0 lỗi console, không vỡ layout, không tràn ngang) trước khi báo hoàn thành.
* **Với tính năng mới quy mô lớn (từ 1 module/học phần mới trở lên):** Áp dụng quy trình Spec-Driven Development lưu đặc tả tại `/specs/[###-ten-tinh-nang]/` (đối chiếu `.specify/memory/constitution.md`, lập `spec.md` → `plan.md` → `tasks.md` → thực thi và kiểm chứng).
* **Với script Windows Batch (`.bat`):** Sau khi sửa, bắt buộc chạy kiểm thử tự động `powershell -NoProfile -ExecutionPolicy Bypass -File ".agents\skills\test-batch-script\verify_batch.ps1" -TargetPath "TOOL_IT_HELPDESK_PRO_V3.5_CLEAN_LTS.bat"` đạt 100% PASS trước khi bàn giao.
