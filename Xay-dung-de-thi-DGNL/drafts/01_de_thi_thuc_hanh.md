# ĐỀ THI ĐÁNH GIÁ NĂNG LỰC THỰC HÀNH NGHỀ (PHẦN THỰC HÀNH)

* **Đơn vị tổ chức:** Trường Trung cấp Buôn Ma Thuột
* **Giảng viên phụ trách:** Phạm Tiến Đồng
* **Mã môn học đối chiếu:** `OL-01_PHAN_CUNG` (Ôn luyện năng lực nghề - Phần cứng máy tính)
* **Trình độ:** Trung cấp (Ngành Tin học ứng dụng)
* **Thời gian làm bài:** 90 phút (không kể thời gian phát đề và bốc thăm vấn đáp)
* **Thang điểm phần thực hành:** **7,0 điểm** *(kết hợp 3,0 điểm vấn đáp ở phiếu riêng = Tổng 10,0 điểm)*

---

## QUY ĐỊNH AN TOÀN BẮT BUỘC TRƯỚC KHI LÀM BÀI
1. Thí sinh **phải rút hoàn toàn dây nguồn 220V** khỏi thùng máy, bấm giữ nút nguồn **10 giây** để xả tụ điện và chạm tay vào vỏ kim loại thùng máy (khử tĩnh điện ESD) trước khi chạm vào linh kiện.
2. Tuyệt đối **không dùng sức ép mạnh** khi lắp RAM, Card đồ họa (VGA) hoặc cáp nguồn. Nếu thấy vướng, phải kiểm tra lại chiều rãnh khuyết.
3. Trong ổ cứng máy thi có sẵn thư mục **`D:\DU_LIEU_KHACH_HANG`**. Thí sinh **bắt buộc phải bảo toàn nguyên vẹn 100%** dữ liệu này trong suốt quá trình cài đặt Windows.
4. Thí sinh phải **giơ tay báo Giám khảo kiểm tra** tại 2 thời điểm: *(1) Sau khi lắp xong phần cứng, trước khi cắm điện bật nguồn* và *(2) Sau khi hoàn tất Phiếu nghiệm thu*.

---

## NỘI DUNG ĐỀ THI THỰC HÀNH (7,0 ĐIỂM)

### PHẦN 1: Nhận diện linh kiện & Kiểm tra khả năng tương thích (1,0 điểm)
*(Thời gian gợi ý: 10 phút)*

Trên bàn kỹ thuật đã bày sẵn bộ linh kiện tháo rời (hoặc bên trong thùng máy mở nắp). Thí sinh quan sát thực tế và thực hiện các yêu cầu sau:
1. **Nhận diện đúng tên và thông số cơ bản** của 4 linh kiện chính trên bàn: Bo mạch chủ (Mainboard), Vi xử lý (CPU), Bộ nhớ trong (RAM) và Ổ cứng lưu trữ (SSD/HDD).
2. **Kiểm tra khả năng tương thích trước khi lắp:**
   - Đối chiếu chuẩn Socket của CPU với Socket trên Mainboard (ví dụ: `LGA1200` trên Mainboard H510).
   - Đối chiếu chuẩn khe cắm RAM (ví dụ: `DDR4` rãnh khuyết lệch) và chuẩn kết nối ổ cứng (`SATA III` hoặc `M.2`).
3. **Điền đầy đủ thông tin nhận diện** vào **Mục 1** trong *Phiếu nghiệm thu* ở cuối đề.

---

### PHẦN 2: Lắp ráp PC an toàn & Kiểm tra BIOS/UEFI (2,0 điểm)
*(Thời gian gợi ý: 25 phút)*

Thí sinh thực hiện lắp ráp hoàn chỉnh bộ máy tính từ các linh kiện đã nhận diện theo đúng trình tự an toàn:
1. **Lắp CPU, keo tản nhiệt & quạt CPU:** Đặt CPU đúng chiều ký hiệu tam giác/khuyết, khóa cần gạt; tra **01 chấm keo tản nhiệt bằng hạt đậu xanh** vào giữa lưng CPU; gắn quạt tản nhiệt chắc chắn và cắm dây vào chân **`CPU_FAN`**.
2. **Lắp RAM & Card VGA rời (nếu có):** Mở ngàm khóa khe RAM, căn đúng rãnh khuyết lệch, ấn đều hai đầu nghe tiếng **"tách"** sập khóa. Lắp Card VGA vào khe PCIe x16, khóa lẫy đuôi khe và vặn ốc cố định.
3. **Đấu nối nguồn & Cụm dây nút nguồn (`F_PANEL`):**
   - Cắm chặt giắc nguồn **24-pin ATX** (vào mainboard) và **4/8-pin CPU** (góc trên gần CPU).
   - Cắm đúng dây **`POWER SW`** và **`RESET SW`** vào cụm 9 chân `F_PANEL`.
   - Cắm đủ dây nguồn SATA và dây dữ liệu SATA cho ổ cứng SSD/HDD.
4. **Kiểm tra an toàn trước khi bật máy:** **Giơ tay báo Giám khảo kiểm tra (Điểm dừng an toàn)** rồi mới cắm dây nguồn 220V và dây màn hình (cắm vào cổng VGA rời nếu máy dùng CPU không có đồ họa tích hợp).
5. **Kiểm tra BIOS/UEFI:** Bật máy, bấm phím vào BIOS/UEFI (`Del` hoặc `F2`), kiểm tra và xác nhận máy nhận đủ: tên CPU, dung lượng RAM và tên ổ cứng SSD/HDD.

---

### PHẦN 3: Cài đặt Windows 10/11, Driver & Phần mềm cơ bản (2,0 điểm)
*(Thời gian gợi ý: 35 phút)*

Sử dụng USB Boot chuẩn UEFI đã được cấp sẵn tại bàn máy, thí sinh thực hiện:
1. **Khởi động vào bộ cài Windows:** Bấm phím Boot Menu (`F8` cho ASUS, `F11` cho MSI/WINNFOX, `F12` cho Gigabyte/Dell) và chọn dòng **`UEFI: Tên USB`**.
2. **Phân vùng & bảo toàn dữ liệu khách hàng:**
   - Tại bước chọn ổ đĩa cài đặt, chỉ xóa/format đúng phân vùng hệ điều hành cũ (ổ C).
   - **Tuyệt đối không format/xóa** phân vùng chứa thư mục `D:\DU_LIEU_KHACH_HANG`.
3. **Hoàn tất cài đặt Windows 10/11 Pro 64-bit:** Tạo tài khoản người dùng cục bộ không đặt mật khẩu phức tạp (đặt tên theo số bàn máy, ví dụ: `MAY01`).
4. **Cài đặt Driver & Phần mềm cơ bản:**
   - Cài đặt đầy đủ Driver (Chipset, VGA, LAN, Audio) từ gói cài đặt hợp lệ trên USB/ổ đĩa quy định.
   - Cài đặt bộ gõ tiếng Việt **UniKey** (chọn bảng mã `Unicode`, kiểu gõ `Telex`) và trình đọc PDF / giải nén (`7-Zip` hoặc tương đương).

---

### PHẦN 4: Kiểm tra phần cứng bằng phần mềm & Điền Phiếu nghiệm thu (2,0 điểm)
*(Thời gian gợi ý: 20 phút)*

Thí sinh chạy bộ công cụ **Portable** trong thư mục quy định trên USB/Desktop (không cần cài đặt phức tạp) để kiểm tra thông số thực tế và hoàn thiện **Phiếu nghiệm thu** bên dưới:
1. Mở **CPU-Z**: Ghi lại chính xác tên CPU, Socket, Mainboard và tổng dung lượng RAM.
2. Mở **CrystalDiskInfo**: Kiểm tra tình trạng sức khỏe ổ cứng (`Health Status`: Good/Caution/Bad và nhiệt độ ổ).
3. Mở **HWMonitor**: Quan sát và ghi nhận nhiệt độ CPU ở trạng thái hiện tại / khi mở ứng dụng (yêu cầu an toàn **dưới 75°C**).
4. Mở **Device Manager** (`Windows + X` ➔ `Device Manager`): Kiểm tra bảo đảm **không còn dấu chấm than màu vàng (`!`)** ở các mục Display adapters, Network adapters, Sound.
5. Mở kiểm tra lại thư mục **`D:\DU_LIEU_KHACH_HANG`**: Xác nhận dữ liệu còn nguyên vẹn, mở được tệp tin mẫu bên trong.
6. Đóng nắp thùng máy vặn đủ ốc, thu dọn gọn gàng bàn thi theo chuẩn **5S** và nộp **Phiếu nghiệm thu** cho Giám khảo.

---

## MẪU PHIẾU NGHIỆM THU BÀN GIAO THIẾT BỊ (THÍ SINH ĐIỀN TRỰC TIẾP)

* **Họ và tên thí sinh:** ...................................................... **Số báo danh / Bàn máy:** ....................
* **Ngày thi:** ....../....../2026 | **Đơn vị:** Trường Trung cấp Buôn Ma Thuột

### 1. Bảng ghi nhận kết quả kiểm tra linh kiện & thông số thực tế

| STT | Hạng mục kiểm tra | Công cụ kiểm tra | Thông số thực tế đo được trên máy | Kết luận đạt / chưa đạt |
| :-: | :--- | :--- | :--- | :-: |
| 1 | **Vi xử lý (CPU) & Socket** | Quan sát + CPU-Z | Tên CPU: .............................................<br>Socket: ............................................... | `[ ] Đạt` `[ ] Chưa đạt` |
| 2 | **Bo mạch chủ (Mainboard)** | Quan sát + CPU-Z | Hãng / Mã main: ................................... | `[ ] Đạt` `[ ] Chưa đạt` |
| 3 | **Bộ nhớ trong (RAM)** | BIOS + CPU-Z | Chuẩn: `DDR.....` | Dung lượng: .......... GB | `[ ] Đạt` `[ ] Chưa đạt` |
| 4 | **Ổ cứng lưu trữ (SSD/HDD)** | CrystalDiskInfo | Dung lượng: ........ GB | Sức khỏe: .............. | `[ ] Đạt` `[ ] Chưa đạt` |
| 5 | **Nhiệt độ CPU khi hoạt động** | HWMonitor | Nhiệt độ hiện tại: ......... °C *(Chuẩn < 75°C)* | `[ ] Đạt` `[ ] Chưa đạt` |
| 6 | **Trạng thái Driver hệ thống** | Device Manager | Còn dấu chấm than vàng (`!`) không? `[ ] Không` `[ ] Có` | `[ ] Đạt` `[ ] Chưa đạt` |
| 7 | **Dữ liệu khách hàng (`D:\DU_LIEU_KHACH_HANG`)** | File Explorer | Còn nguyên vẹn và mở được tệp mẫu không? `[ ] Có` `[ ] Không` | `[ ] Đạt` `[ ] Chưa đạt` |

### 2. Xác nhận hoàn thành bàn giao
* Tôi xác nhận đã thực hiện đúng quy trình an toàn điện, lắp đủ ốc vỏ máy và thu dọn dụng cụ gọn gàng theo nguyên tắc 5S.

**Thí sinh ký tên**  
*(Ký và ghi rõ họ tên)*

......................................................
