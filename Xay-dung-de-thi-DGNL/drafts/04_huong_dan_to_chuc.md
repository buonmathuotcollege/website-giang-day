# TÀI LIỆU HƯỚNG DẪN TỔ CHỨC THI & THẨM ĐỊNH ĐỀ ĐÁNH GIÁ NĂNG LỰC

* **Đơn vị đề xuất:** Trường Trung cấp Buôn Ma Thuột
* **Giảng viên phụ trách:** Phạm Tiến Đồng
* **Môn học áp dụng:** Ôn luyện năng lực nghề - Phần cứng máy tính (`OL-01_PHAN_CUNG`)
* **Trình độ:** Trung cấp (Ngành Tin học ứng dụng) — Tổng thời lượng chương trình: 40 giờ (09 buổi cốt lõi + 01 buổi tăng cường).
* **Mục đích tài liệu:** Gửi Quý Doanh nghiệp đối tác thẩm định tính thực tiễn của bộ đề thi, Rubric chấm điểm và phối hợp tổ chức coi/chấm thi thực hành cuối chương trình (Buổi 09).

---

## I. MA TRẬN ĐỐI CHIẾU ĐỀ THI VỚI CHƯƠNG TRÌNH GỐC (`OL-01_PHAN_CUNG`)

Bộ đề thi tổng hợp (`7,0 điểm Thực hành + 3,0 điểm Vấn đáp`) được thiết kế phủ kín các năng lực cốt lõi đã huấn luyện từ Buổi 01 đến Buổi 08 trong chương trình gốc:

| Nội dung chương trình `OL-01_PHAN_CUNG` | Mục tiêu nghề nghiệp tương ứng | Vị trí đánh giá trong Bộ đề thi | Tỷ trọng điểm |
| :--- | :--- | :--- | :-: |
| **Buổi 01:** Nhận diện linh kiện, đọc thông số, kiểm tra tương thích | Nhận diện đúng CPU, Main, RAM, SSD; kiểm tra Socket/DDR4 | **Thực hành Phần 1** + **Vấn đáp Nhóm 1** | 1,0đ TH + ~1,0đ VĐ |
| **Buổi 02 & 03:** Tháo lắp PC an toàn, BIOS/UEFI; Nâng cấp RAM, SSD, nguồn | Thao tác đúng quy trình ESD, tra keo hạt đậu xanh, cắm đúng dây nguồn & F_PANEL, đọc BIOS | **Thực hành Phần 2** + **Vấn đáp Nhóm 1** | 2,0đ TH |
| **Buổi 04 & 05:** Cài đặt Windows, driver, phần mềm hợp lệ; Sao lưu & bảo vệ dữ liệu | Cài Win 10/11 chuẩn UEFI/GPT, cài đủ driver hợp lệ, giữ nguyên dữ liệu khách hàng | **Thực hành Phần 3** + **Vấn đáp Nhóm 3** | 2,0đ TH + ~1,0đ VĐ |
| **Buổi 06, 07 & 08:** Chẩn đoán lỗi khởi động, RAM, nhiệt độ, nguồn; Bảo trì & Bàn giao | Kiểm tra bằng CPU-Z, CrystalDiskInfo, HWMonitor (< 75°C), Device Manager, điền Phiếu nghiệm thu 5S | **Thực hành Phần 4** + **Vấn đáp Nhóm 2** | 2,0đ TH + ~1,0đ VĐ |

> **Cam kết sư phạm:** Đề thi **không đánh đố, không yêu cầu sửa chữa mạch điện tử (hàn khò)**, tập trung đánh giá đúng phạm vi công việc của **Kỹ thuật viên phần cứng tập sự** tại doanh nghiệp.

---

## II. DANH MỤC THIẾT BỊ, DỤNG CỤ & PHẦN MỀM PORTABLE CẦN CHUẨN BỊ

Mỗi bàn thi cá nhân (tối đa 01 thí sinh / bàn máy) cần chuẩn bị đồng bộ trước giờ thi 30 phút:

### 1. Phần cứng & Dụng cụ cơ khí tại mỗi bàn
- **01 bộ PC thực hành chuẩn:** Bo mạch chủ Intel H510 (hoặc tương đương hỗ trợ UEFI), CPU Intel Core i3/i5 Socket LGA1200, RAM 8GB DDR4, ổ cứng SSD 128GB/256GB (đã tạo sẵn phân vùng dữ liệu `D:\DU_LIEU_KHACH_HANG` chứa 2–3 file Word/Excel mẫu), Card VGA rời (GT 730 hoặc tương đương nếu CPU đuôi F).
- **Màn hình, bàn phím, chuột, dây nguồn 220V** (kiểm tra hoạt động tốt, aptomat bàn an toàn).
- **Dụng cụ kỹ thuật:** Tua-vít 4 cạnh có từ tính vừa phải, khay/hộp đựng ốc vít chống thất lạc, 01 cục gôm tẩy trắng học sinh, chổi cọ quét bụi mềm, 01 tuýp keo tản nhiệt.

### 2. Bộ cài đặt & Phần mềm Portable (chép sẵn trên USB Boot chuẩn UEFI)
- **USB Boot chuẩn UEFI/GPT** chứa bộ cài Windows 10/11 Pro 64-bit nguyên bản (hợp lệ).
- **Thư mục `DRIVER_CHUAN`** chứa sẵn bộ driver offline cho Mainboard H510 và Card VGA tại phòng máy (tránh tình trạng phòng thi mất Internet).
- **Thư mục `PORTABLE_TOOLS`** gồm các phần mềm kiểm tra không cần cài đặt:
  1. `CPU-Z` (phiên bản portable) — đọc thông số CPU, Socket, Mainboard, RAM.
  2. `CrystalDiskInfo` (portable) — kiểm tra sức khỏe ổ cứng (`Health Status`).
  3. `HWMonitor` (portable) — kiểm tra nhiệt độ CPU và hệ thống.
  4. Bộ cài **UniKey** chính chủ và **7-Zip** (hoặc trình đọc PDF).

---

## III. QUY TRÌNH TỔ CHỨC THI & PHỐI HỢP CHẤM ĐIỂM (BUỔI 09)

1. **Bước 1 — Chuẩn bị & Niêm phong dữ liệu mẫu (Trước giờ thi 30 phút):**
   - Kỹ thuật viên phòng máy và Giám khảo kiểm tra từng bàn máy, xác nhận thư mục `D:\DU_LIEU_KHACH_HANG` đã có sẵn tệp mẫu, tháo sẵn các linh kiện theo kịch bản Phần 1 & Phần 2 (hoặc đặt gọn trên khay chống tĩnh điện).
2. **Bước 2 — Phổ biến quy chế & An toàn điện (10 phút):**
   - Phát *Đề thi thực hành* (`01_de_thi_thuc_hanh`) kèm *Phiếu nghiệm thu*.
   - Nhấn mạnh **2 Điểm dừng an toàn** (không tự ý cắm điện khi chưa kiểm tra lắp ráp) và **quy định điểm liệt** nếu làm mất dữ liệu khách hàng hoặc vi phạm an toàn điện.
3. **Bước 3 — Thực hành độc lập tại bàn máy (90 phút):**
   - Giám khảo nhà trường và Đại diện doanh nghiệp quan sát thao tác xuyên suốt qua **Phiếu quan sát / Rubric Tiêu chí 1 & 3**.
   - Khi thí sinh giơ tay báo hoàn tất lắp ráp (cuối Phần 2), Giám khảo kiểm tra nhanh dây nguồn 24-pin, 8-pin CPU, ngàm RAM/VGA trước khi cho phép cắm điện bật máy.
4. **Bước 4 — Vấn đáp tình huống tại chỗ (5–7 phút / thí sinh):**
   - Khi thí sinh hoàn tất Phần 4 và nộp Phiếu nghiệm thu, thí sinh bốc thăm ngẫu nhiên **03 phiếu câu hỏi** trong Ngân hàng 18 câu (`02_ngan_hang_van_dap`) và trả lời trực tiếp trước Giám khảo.
5. **Bước 5 — Tổng hợp điểm, Ký biên bản & Phản hồi (Cuối buổi):**
   - Hoàn thiện *Phiếu chấm điểm cá nhân* (`03_rubric_phieu_cham`), thống nhất điểm giữa Giám khảo nhà trường và Đại diện doanh nghiệp, cùng ký tên xác nhận.
   - Ghi nhận các kỹ năng thí sinh còn yếu để Giảng viên tổ chức củng cố tại **Buổi 10 (Tăng cường)** nếu được phê duyệt *(lưu ý: không tổ chức kiểm tra lấy điểm lần hai)*.
