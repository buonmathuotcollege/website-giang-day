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

## 4. QUY CHUẨN GIAO DIỆN TỐI GIẢN (SHADCN/UI & PROGRESSIVE DISCLOSURE)
1. **Phong Cách Tối Giản Cực Hạn (Minimalist Slate/Zinc Palette - shadcn/ui):**
   - Không dùng gradient màu mè cầu vồng gây nhức mắt trên điện thoại.
   - Bảng màu: Nền xám nhạt (`bg-slate-50`), thẻ trắng (`bg-white border-slate-200`), chữ đậm (`text-slate-900`), màu nhấn xanh navy / đen sâu.
2. **Phân Tầng Nhiệm Vụ (Progressive Disclosure - dub.co / cal.com):**
   - **Giao diện Học sinh (Student View):** Mặc định cực kỳ đơn giản (Chọn Bàn ➔ Tick 3 điểm an toàn ➔ Luyện trắc nghiệm).
   - **Bảng Điều Khiển Của Thầy (Teacher Cockpit):** Gom gọn gàng trong nút **[ 🔐 Bảng Của Thầy ]** (Modal/Drawer), không phơi bày làm rối mắt học sinh.
3. **Thẻ Trượt 1-Chạm (Card Wizard / Duolingo style):**
   - 1 Màn hình = 1 Nhiệm vụ duy nhất.
   - Nút bấm to xúc giác (chiều cao tối thiểu 48px), chống bấm nhầm trên màn hình cảm ứng.
4. **Quy chuẩn Ảnh Kỹ Thuật, Lightbox & Mobile-First (`360px - 390px`):**
   - **Phóng to ảnh trong trang (In-Page Lightbox):** Tuyệt đối không dùng `target="_blank"` để mở ảnh bài học/linh kiện sang tab mới; luôn gọi `window.openImageLightbox(...)` qua `ImageLightboxModal.astro`.
   - **Không che khuất ảnh gốc trên Mobile:** Tuyệt đối không đặt khung ghi chú/caption dạng `position: absolute` đè lên ảnh; toàn bộ ghi chú chi tiết và thanh chọn hotspot phải đặt **bên dưới khung ảnh**.
   - **Chống tràn ngang & Chuẩn vùng chạm:** Mọi nút tương tác/số thứ tự câu hỏi/tab trên mobile đạt tối thiểu `44x44px` (`min-h-[44px]`), chữ nội dung tối thiểu `11px–12px`, và mọi `<table>` phải nằm trong wrapper `overflow-x-auto`.

---

## 5. BẢO MẬT & KỸ THUẬT HỆ THỐNG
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

## 8. QUY TRÌNH PHÁT TRIỂN HƯỚNG ĐẶC TẢ (SPEC-DRIVEN DEVELOPMENT - SPEC-KIT MANDATE)
* **Khung chuẩn áp dụng:** Dự án chính thức chuẩn hóa theo quy trình **Spec-Driven Development** của **GitHub Spec Kit** (`github/spec-kit`).
* **Nguồn chân lý tối cao:** Hiến chương dự án được lưu tại `.specify/memory/constitution.md` (đồng bộ 100% với `AGENTS.md`).
* **Chu trình triển khai tính năng:** Mọi AI Agent khi thực hiện công việc lập trình hoặc bổ sung giáo trình/học liệu BẮT BUỘC tuân theo các bước:
  1. `/speckit-constitution`: Kiểm tra và đối chiếu các nguyên tắc của Hiến chương.
  2. `/speckit-specify`: Soạn thảo đặc tả tính năng (`specs/[###-ten-tinh-nang]/spec.md`) với các User Story ưu tiên P1 (MVP).
  3. `/speckit-clarify`: Đặt câu hỏi phỏng vấn để làm rõ các điểm mơ hồ, giả định ngầm.
  4. `/speckit-plan`: Lập kế hoạch kỹ thuật (`plan.md`, `data-model.md`, `contracts/`), kiểm tra cổng Hiến chương.
  5. `/speckit-tasks`: Phân rã danh sách nhiệm vụ nguyên tử (`tasks.md`).
  6. `/speckit-implement` & `/speckit-converge`: Thực thi từng nhiệm vụ và kiểm định chất lượng (`npm run build` 0 lỗi, kiểm thử di động).
* **Vị trí lưu trữ tài liệu đặc tả:** Toàn bộ các bản đặc tả được lưu tập trung trong thư mục `/specs/[###-ten-tinh-nang]/`.

---

## 9. QUY CHUẨN VẬN HÀNH AI AGENT (CHUẨN LAUREN TAN - VERIFICATION FIRST & WINDOWS SYSTEM ENGINEERING)
* **Mô hình phân tầng Kim tự tháp Lauren Tan (Harness Engineering):**
  1. **Codebase (Mã nguồn):** Thiết kế API tốt, kiến trúc rõ ràng, module hóa, phân tách Menu UI và các hàm `:API_*`. Quản lý biến với `setlocal`/`endlocal`.
  2. **Phân tích tĩnh (Static Analysis):** Linter tự động, cấm 100% `wmic`, cấm tiếng Việt có dấu trong các dòng `echo` (chỉ dùng ASCII), kiểm tra cân bằng cặp ngoặc `()`, kiểm tra toàn vẹn nhãn `goto`/`call`.
  3. **Xác minh (Verification):** Kiểm thử thực nghiệm tự động qua dry-run và kiểm tra CMD parser, tương thích CIM/PowerShell engine. Cấm chạy lệnh phá hủy hệ thống khi test.
  4. **Hướng dẫn & quy tắc (Prose):** Quy định trong `AGENTS.md`, `GEMINI.md`, `.agents/rules/` và `.agents/skills/`.
  5. **Con người kiểm duyệt (Human Review):** Báo cáo minh bạch, bắt buộc đính kèm log kiểm thử thực tế trước khi bàn giao.
* **Quy trình 3 bước bắt buộc trong mọi phiên làm việc (3-Step Discipline):**
  - **Bước 1 (UNDERSTAND):** Đọc kỹ toàn bộ file trước khi sửa, tra cứu tài liệu lệnh Windows nếu chưa chắc chắn 100%.
  - **Bước 2 (PLAN):** Lập kế hoạch ngắn gọn nêu rõ khối lệnh sẽ thêm/sửa, tác động hệ thống và cách kiểm chứng.
  - **Bước 3 (BUILD & VERIFY):** Cấm báo cáo xong suông. Sau khi sửa file `.bat`, bắt buộc phải tự kiểm tra cú pháp và chạy thử an toàn qua Terminal bằng lệnh:
    ```powershell
    powershell -NoProfile -ExecutionPolicy Bypass -File ".agents\skills\test-batch-script\verify_batch.ps1" -TargetPath "TOOL_IT_HELPDESK_PRO_V3.5_CLEAN_LTS.bat"
    ```
    Chỉ khi kết quả đạt **100% PASS** mới được đính kèm log thực tế khi bàn giao cho Human Review.


