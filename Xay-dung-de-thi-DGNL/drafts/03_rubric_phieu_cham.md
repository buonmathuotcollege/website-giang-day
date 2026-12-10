# RUBRIC CHẤM ĐIỂM CHI TIẾT & PHIẾU CHẤM CÁ NHÂN (THANG 10,0)

* **Đơn vị:** Trường Trung cấp Buôn Ma Thuột
* **Giảng viên phụ trách:** Phạm Tiến Đồng
* **Mã môn học đối chiếu:** `OL-01_PHAN_CUNG` (Ôn luyện năng lực nghề - Phần cứng máy tính)
* **Cơ cấu điểm:** Phần Thực hành (`7,0 điểm`) + Phần Vấn đáp tình huống (`3,0 điểm`) = **10,0 điểm**

---

## I. QUY ĐỊNH ĐIỂM LIỆT AN TOÀN ĐIỆN & DỮ LIỆU (BẮT BUỘC ÁP DỤNG)
Thí sinh bị **0 điểm Tiêu chí 1** (hoặc **đình chỉ bài thi — Xếp loại Không đạt** theo quyết định của Hội đồng coi thi) nếu vi phạm một trong các lỗi nghiêm trọng sau:
1. Tháo/lắp linh kiện bên trong thùng máy khi **chưa rút dây nguồn 220V** (nguy cơ điện giật và chập cháy thiết bị).
2. Tự ý cắm điện bật máy khi **chưa được Giám khảo kiểm tra ở Điểm dừng an toàn** (nếu việc cắm sai gây chập/bốc khói/hỏng linh kiện).
3. Dùng lực ép mạnh làm **cong chân Socket CPU, gãy khe RAM hoặc gãy khe PCIe** trên Mainboard.
4. Cố ý hoặc bất cẩn **xóa/format nhầm phân vùng `D:\DU_LIEU_KHACH_HANG`** làm mất dữ liệu mẫu của đề thi.

---

## II. RUBRIC ĐÁNH GIÁ CHI TIẾT THEO 5 TIÊU CHÍ (THANG 10,0 ĐIỂM)

*(Ghi chú phân bổ: 5 tiêu chí dưới đây bám sát 100% khung Rubric Phụ lục của chương trình `OL-01_PHAN_CUNG`, tích hợp đồng thời kết quả quan sát thực hành và câu trả lời vấn đáp của thí sinh).*

| Tiêu chí | Trọng số | Không đạt (< 50% điểm tiêu chí) | Đạt (50% – 69%) | Khá (70% – 84%) | Tốt (85% – 100%) |
| :--- | :-: | :--- | :--- | :--- | :--- |
| **1. Quy trình và an toàn** *(An toàn điện, ESD, Poka-Yoke, câu hỏi Nhóm 3)* | **2,0 đ** | Vi phạm lỗi an toàn điện (chưa rút nguồn 220V/chưa xả tụ), dùng lực ép làm cấn linh kiện hoặc trả lời sai hoàn toàn câu hỏi an toàn/đạo đức nghề. | Thực hiện được rút nguồn, xả tụ và khử tĩnh điện khi được nhắc; thao tác lắp còn lúng túng nhưng không làm hỏng thiết bị; trả lời được ý cơ bản câu hỏi Nhóm 3. | Chủ động rút nguồn 220V, xả tụ, khử tĩnh điện ESD; giữ bàn làm việc tương đối gọn; trả lời đúng câu hỏi an toàn & đạo đức nghề. | Tuân thủ nghiêm ngặt 100% an toàn điện, ESD và báo cáo đúng Điểm dừng an toàn; thao tác chuẩn Poka-Yoke; trả lời rõ, thuyết phục câu hỏi Nhóm 3. |
| **2. Chẩn đoán nguyên nhân & Nhận diện** *(Phần 1 thực hành + câu hỏi Nhóm 1 & 2)* | **2,5 đ** | Không nhận diện được linh kiện cơ bản hoặc xác định sai chuẩn tương thích (Socket/RAM); không trả lời được nguyên nhân sự cố vấn đáp. | Nhận diện đúng 3–4 linh kiện chính nhưng còn nhầm thông số chi tiết; giải thích được nguyên nhân sự cố cơ bản khi Giám khảo gợi ý. | Nhận diện đúng 4 linh kiện và chuẩn tương thích cơ bản; giải thích được nguyên nhân và hướng xử lý 2 câu hỏi vấn đáp Nhóm 1–2. | Nhận diện chính xác tuyệt đối tên, thông số, tương thích Socket/DDR4/SSD; chẩn đoán nhanh, trả lời mạch lạc, đầy đủ ý ở các câu vấn đáp. |
| **3. Thao tác xử lý** *(Phần 2 & Phần 3: Lắp ráp PC, BIOS, Cài Win 10/11, Driver)* | **3,0 đ** | Lắp sai chiều/lỏng cáp làm máy không lên hình; hoặc không cài được Windows; hoặc xóa nhầm phân vùng dữ liệu khách hàng. | Máy lắp lên hình vào được BIOS nhưng còn thiếu cáp phụ/lỏng ốc; cài được Windows nhưng còn thiếu driver hoặc chưa cài phần mềm cơ bản. | Lắp đúng kỹ thuật, keo tản nhiệt vừa đủ, máy vào BIOS nhận đủ linh kiện; cài Windows 10/11 UEFI, bảo toàn ổ D và cài đủ driver cơ bản. | Thao tác gọn, tra keo hạt đậu xanh chuẩn, đi dây sạch sẽ; cài Windows UEFI nhanh, đầy đủ driver sạch dấu `!`, UniKey đúng chuẩn và bảo toàn 100% dữ liệu. |
| **4. Kiểm tra và xác nhận** *(Phần 4: CPU-Z, CrystalDiskInfo, HWMonitor, Device Manager)* | **1,5 đ** | Không biết sử dụng công cụ kiểm tra hoặc bỏ trống số liệu thực tế trên Phiếu nghiệm thu; nhiệt độ CPU > 85°C do lắp sai quạt. | Mở được công cụ nhưng ghi thiếu hoặc sai một số thông số trên Phiếu nghiệm thu; còn 1–2 lỗi nhỏ ở Device Manager. | Sử dụng đúng cả 4 công cụ; ghi nhận đúng thông số CPU, RAM, sức khỏe SSD, nhiệt độ < 75°C và xác nhận mở lại được dữ liệu khách hàng. | Kiểm thử đầy đủ, đối chiếu số liệu chính xác 100% giữa thực tế và Phiếu nghiệm thu; kiểm tra kỹ tải nhiệt độ < 75°C, Device Manager sạch lỗi và mở tệp dữ liệu mẫu ngay. |
| **5. Bàn giao và hồ sơ** *(Hoàn thiện vỏ máy, 5S, Phiếu nghiệm thu)* | **1,0 đ** | Không đóng nắp thùng máy/thiếu nhiều ốc; để dụng cụ bừa bãi; không nộp Phiếu nghiệm thu hoặc trình bày cẩu thả. | Đóng được thùng máy (còn thiếu 1–2 ốc phụ), thu dọn bàn cơ bản, có nộp Phiếu nghiệm thu nhưng ghi chép sơ sài. | Lắp đủ ốc vỏ máy, thu dọn dụng cụ gọn gàng theo 5S, Phiếu nghiệm thu sạch sẽ, rõ ràng. | Đóng case chắc chắn đủ 100% ốc, bàn thi sạch sẽ chuẩn 5S, Phiếu nghiệm thu đầy đủ số liệu rõ nét và tác phong bàn giao chuyên nghiệp. |

---

## III. MẪU PHIẾU CHẤM ĐIỂM CÁ NHÂN (DÀNH CHO GIÁM KHẢO & DOANH NGHIỆP)

* **Đơn vị tổ chức:** Trường Trung cấp Buôn Ma Thuột
* **Giảng viên hướng dẫn:** Phạm Tiến Đồng
* **Môn đánh giá:** Ôn luyện năng lực nghề - Phần cứng máy tính (`OL-01_PHAN_CUNG`)
* **Họ và tên thí sinh:** ...................................................... **SBD / Bàn máy:** ....................
* **Ngày thi:** ....../....../2026 | **Thời gian thực hiện:** từ .......h....... đến .......h.......

### A. Bảng tổng hợp điểm từng phần thi

| Phần thi | Nội dung đánh giá | Điểm tối đa | Điểm đạt | Ghi chú của Giám khảo |
| :--- | :--- | :-: | :-: | :--- |
| **Thực hành 1** | Nhận diện linh kiện & kiểm tra tương thích | **1,0** | | |
| **Thực hành 2** | Lắp ráp PC an toàn, tra keo, đấu dây & kiểm tra BIOS/UEFI | **2,0** | | |
| **Thực hành 3** | Cài đặt Windows 10/11 UEFI, bảo toàn ổ D, cài Driver & UniKey | **2,0** | | |
| **Thực hành 4** | Kiểm tra bằng CPU-Z, CrystalDiskInfo, HWMonitor, Device Manager & Phiếu nghiệm thu | **2,0** | | |
| **Vấn đáp** | Bốc thăm 3 câu: Mã câu số ...... (`.../1đ`), số ...... (`.../1đ`), số ...... (`.../1đ`) | **3,0** | | |
| **Vi phạm an toàn** | Kiểm tra lỗi điểm liệt an toàn điện / gãy ngàm / mất dữ liệu khách hàng | | | `[ ] Không vi phạm` `[ ] Vi phạm` |
| **TỔNG ĐIỂM** | *(Làm tròn 01 chữ số thập phân)* | **10,0** | | |

### B. Kết luận xếp loại & Nhận xét
* **Xếp loại:** `[ ] Tốt (8,5 – 10,0)`   `[ ] Khá (7,0 – 8,4)`   `[ ] Đạt (5,0 – 6,9)`   `[ ] Không đạt (< 5,0 hoặc vi phạm điểm liệt)`
* **Nhận xét chuyên môn (kỹ năng nổi bật / nội dung cần củng cố ở Buổi 10):**
  ................................................................................................................................................
  ................................................................................................................................................

| **GIÁM KHẢO NHÀ TRƯỜNG** | **ĐẠI DIỆN DOANH NGHIỆP THẨM ĐỊNH / CHẤM THI** |
| :---: | :---: |
| *(Ký và ghi rõ họ tên)* | *(Ký và ghi rõ họ tên, chức vụ)* |
| <br><br><br> | <br><br><br> |
| ...................................................... | ...................................................... |
