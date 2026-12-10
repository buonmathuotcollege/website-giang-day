# NGÂN HÀNG CÂU HỎI VẤN ĐÁP TÌNH HUỐNG THỰC TẾ (18 CÂU)

* **Đơn vị:** Trường Trung cấp Buôn Ma Thuột
* **Giảng viên phụ trách:** Phạm Tiến Đồng
* **Mã môn học đối chiếu:** `OL-01_PHAN_CUNG`
* **Hình thức thi:** Thí sinh bốc thăm ngẫu nhiên **03 câu** (mỗi nhóm bốc 01 câu hoặc bốc ngẫu nhiên 3 phiếu).
* **Thời gian trả lời:** 5–7 phút / thí sinh | **Thang điểm:** **3,0 điểm** (`1,0 điểm / câu`: Ý chính 1 = `0,5đ`, Ý chính 2 = `0,5đ`).

---

## NHÓM 1: LINH KIỆN & KHẢ NĂNG TƯƠNG THÍCH (CÂU 01 – CÂU 06)

### Câu 01: Phân biệt nhanh RAM DDR3 và DDR4 khi lắp thực tế
* **Tình huống:** Trên bàn có hai thanh RAM (một thanh DDR3 và một thanh DDR4). Làm sao em nhận biết nhanh bằng mắt thường và có cắm lẫn vào nhau được không?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* Quan sát **vị trí rãnh khuyết** ở hàng chân đồng: rãnh khuyết của **DDR4 nằm lệch hẳn sang một bên** (và mép chân hơi cong nhẹ), khác vị trí rãnh khuyết của DDR3.
  - *(0,5đ)* **Không thể cắm lẫn** vì khác vị trí rãnh khuyết và điện áp hoạt động; nếu cố ép mạnh sẽ làm gãy khe RAM hoặc hỏng chân đồng.

### Câu 02: Ý nghĩa chữ "F" ở cuối tên CPU Intel (ví dụ: Core i5-10400F)
* **Tình huống:** Khi lắp một máy tính dùng CPU `Intel Core i5-10400F` trên mainboard H510, em cần lưu ý điều gì để máy xuất được hình ảnh ra màn hình?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* CPU có hậu tố **F** là dòng **không có chip đồ họa tích hợp (iGPU)** bên trong.
  - *(0,5đ)* Bắt buộc phải lắp thêm **Card đồ họa rời (VGA)** và **cắm dây màn hình vào cổng của Card rời** (cắm vào cổng trên mainboard sẽ không lên hình).

### Câu 03: Khác nhau cơ bản giữa ổ cứng SSD và HDD trong sử dụng thực tế
* **Tình huống:** Khách hàng muốn máy khởi động Windows 10 nhanh hơn nhưng vẫn cần chỗ lưu nhiều phim, tài liệu dung lượng lớn. Em tư vấn nâng cấp như thế nào?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* **SSD** dùng chip nhớ flash nên tốc độ đọc/ghi rất nhanh, chống sốc tốt ➔ dùng để **cài hệ điều hành Windows và phần mềm**.
  - *(0,5đ)* **HDD** dùng đĩa từ quay cơ học, giá thành mỗi GB rẻ hơn ➔ phù hợp để **lưu trữ dữ liệu dung lượng lớn** (phim, ảnh, file sao lưu).

### Câu 04: Kiểm tra tương thích trước khi mua CPU và Mainboard mới
* **Tình huống:** Khách hàng mang một con chip Intel thế hệ 10 (Socket `LGA1200`) nhờ em chọn mua bo mạch chủ mới phù hợp. Em cần kiểm tra thông số nào trên hộp Mainboard?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* Kiểm tra chuẩn **Socket phải trùng khớp (`LGA1200`)** để lắp vừa chân CPU.
  - *(0,5đ)* Kiểm tra **Chipset hỗ trợ** thế hệ CPU đó (ví dụ: dòng phổ thông `H510`, `B560` hỗ trợ Intel Gen 10/11) và chuẩn RAM hỗ trợ (`DDR4`).

### Câu 05: Định lượng keo tản nhiệt khi lắp quạt CPU
* **Tình huống:** Khi lắp lại quạt CPU sau khi vệ sinh, một bạn học sinh bôi keo tản nhiệt kín cả mặt CPU và tràn ra cả viền nhựa xung quanh. Cách làm đó đúng hay sai, vì sao?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* **Sai.** Bôi quá nhiều làm keo bị tràn ra viền socket, dễ gây bẩn mạch hoặc cản trở tiếp xúc chân CPU.
  - *(0,5đ)* **Cách làm đúng:** Lau sạch keo cũ, chỉ bơm **01 chấm nhỏ bằng hạt đậu xanh** vào chính giữa lưng CPU rồi đặt tản nhiệt ép thẳng xuống, siết ốc đều tay.

### Câu 06: Vai trò của hai giắc nguồn 24-pin và 4/8-pin CPU trên Mainboard
* **Tình huống:** Sau khi lắp xong thùng máy, em chỉ cắm dây nguồn to **24-pin** vào mainboard mà quên cắm dây **4/8-pin CPU** ở góc trên. Khi bấm nút nguồn thì hiện tượng gì sẽ xảy ra?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* Quạt nguồn và quạt vỏ có thể quay, đèn mainboard có thể sáng nhưng **máy không thể lên hình** (do CPU không có điện hoạt động).
  - *(0,5đ)* Cần tắt nguồn, rút phích điện 220V và cắm chặt đúng dây ghi chữ **`CPU`** (4/8-pin) vào góc trên bo mạch chủ (không cắm nhầm sang dây `PCI-E` của card màn hình).

---

## NHÓM 2: CHẨN ĐOÁN SỰ CỐ CƠ BẢN (CÂU 07 – CÂU 12)

### Câu 07: Máy tính bấm nút nguồn, quạt quay bình thường nhưng màn hình đen không lên hình
* **Tình huống:** Em tiếp nhận một PC phòng lab bật lên thấy quạt CPU quay đều nhưng màn hình không có tín hiệu. Em kiểm tra theo những bước cơ bản nào đầu tiên?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* Kiểm tra bên ngoài: dây nguồn màn hình đã bật chưa, dây tín hiệu (HDMI/VGA) có cắm lỏng hoặc **cắm nhầm lên mainboard** thay vì card VGA rời không.
  - *(0,5đ)* Kiểm tra bên trong (sau khi rút điện 220V): **tháo thanh RAM, dùng gôm trắng chà sạch chân đồng**, quét sạch mạt gôm rồi lắp lại chắc chắn nghe tiếng "tách" ở hai đầu.

### Câu 08: Máy tính bật lên cứ kêu tiếng "bíp" dài liên tục và không xuất hình
* **Tình huống:** Khi bật thùng máy có gắn loa Buzzer, máy phát ra tiếng bíp kéo dài liên tục và màn hình tối đen. Đó là dấu hiệu thường gặp của lỗi gì và xử lý ra sao?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* Đây là dấu hiệu phổ biến của **lỗi nhận diện RAM** (chân RAM bị bụi/ô-xi hóa, cắm lỏng ngàm hoặc hỏng thanh RAM).
  - *(0,5đ)* **Cách xử lý:** Rút điện 220V xả tụ, tháo RAM ra vệ sinh chân đồng bằng gôm trắng, thổi bụi khe RAM và lắp lại đúng ngàm (hoặc thử từng thanh/từng khe).

### Câu 09: Máy tính liên tục bị sai ngày giờ và yêu cầu bấm F1/F2 khi khởi động
* **Tình huống:** Mỗi lần rút phích cắm điện qua đêm rồi bật lại, đồng hồ Windows bị quay về năm cũ và màn hình đen báo lỗi BIOS bắt nhấn `F1` để tiếp tục. Nguyên nhân là gì?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* **Pin CMOS (`CR2032` 3V)** trên bo mạch chủ đã bị hết điện hoặc tiếp xúc kém, làm mất cấu hình giờ hệ thống và thiết lập BIOS.
  - *(0,5đ)* **Cách xử lý:** Thay viên pin `CR2032` mới đúng chiều mặt chữ dấu **`(+)` ngửa lên trên**, sau đó vào BIOS chỉnh lại ngày giờ và lưu (`F10`).

### Câu 10: Vào bộ cài Windows 10/11 nhưng không thấy ổ cứng (báo lỗi "We couldn't find any drives")
* **Tình huống:** Khi cắm USB cài Windows 10 trên máy tính Intel đời mới (Gen 11 trở lên), tới bước chọn ổ đĩa cài đặt thì trống trơn, không thấy ổ SSD NVMe đâu cả. Em xử lý thế nào?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* Nguyên nhân thường do tính năng **Intel VMD Controller** (hoặc chế độ `RAID`) trong BIOS đang bật khiến bộ cài Windows chưa nhận ra ổ cứng.
  - *(0,5đ)* **Cách xử lý:** Vào BIOS, tìm mục **VMD Setup Menu** chuyển sang **`Disabled`** (hoặc đổi Storage từ `RAID` sang **`AHCI/NVMe`**), bấm `F10` lưu lại rồi vào cài Win lại (hoặc nạp driver IRST).

### Câu 11: Máy tính chạy nặng khoảng 5 phút thì quạt kêu to rồi tự sập nguồn
* **Tình huống:** Khách hàng mang máy tới báo cứ mở ứng dụng nặng vài phút là máy tự tắt phụp. Kiểm tra bằng HWMonitor thấy nhiệt độ CPU vọt lên `90°C–95°C`. Nguyên nhân và cách khắc phục là gì?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* **Nguyên nhân:** CPU bị **quá nhiệt** (do keo tản nhiệt khô, quạt CPU bám đầy bụi, quạt không quay hoặc lắp chân quạt bị kênh không áp sát mặt CPU), nên máy tự ngắt để bảo vệ chip.
  - *(0,5đ)* **Cách xử lý:** Tháo vệ sinh sạch bụi cánh quạt/lá nhôm, lau keo cũ, tra keo tản nhiệt mới bằng hạt đậu xanh và gắn lại quạt thật chặt.

### Câu 12: Cài xong Windows nhưng không kết nối được mạng hoặc mất âm thanh
* **Tình huống:** Sau khi cài xong Windows 10, em mở `Device Manager` thấy mục `Network Controller` hoặc `Audio` có **dấu chấm than màu vàng (`!`)**. Điều đó có nghĩa là gì và xử lý thế nào?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* Dấu chấm than màu vàng nghĩa là thiết bị đó **đang thiếu Driver** (hoặc Driver bị lỗi) nên hệ điều hành chưa điều khiển được phần cứng.
  - *(0,5đ)* **Cách xử lý:** Cài đặt lại đúng Driver của thiết bị đó (từ gói driver chuẩn của hãng Mainboard/VGA hoặc bộ driver ngoại tuyến hợp lệ), sau đó kiểm tra lại trong `Device Manager` hết dấu `!`.

---

## NHÓM 3: AN TOÀN & ĐẠO ĐỨC NGHỀ NGHIỆP (CÂU 13 – CÂU 18)

### Câu 13: Vì sao phải rút dây nguồn 220V và bấm giữ nút nguồn 10 giây trước khi tháo lắp?
* **Tình huống:** Một bạn nói "Chỉ cần nhấn Shut down trên Windows là mở thùng máy rút RAM ra được rồi, không cần rút dây nguồn". Em có đồng ý không, vì sao?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* **Không đồng ý.** Khi chỉ Shut down mà vẫn cắm dây nguồn 220V, nguồn chờ (`5VSB`) và các tụ điện trên mainboard vẫn còn tích điện.
  - *(0,5đ)* Thao tác rút/cắm linh kiện khi còn điện rất dễ gây **chập cháy linh kiện (hỏng khe RAM/mainboard)** và mất an toàn điện cho kỹ thuật viên. Phải rút dây 220V, bấm nút nguồn xả tụ và chạm vỏ case khử tĩnh điện ESD.

### Câu 14: Nguyên tắc bảo toàn dữ liệu khách hàng khi cài lại Windows
* **Tình huống:** Khách hàng đem máy đến cài lại Windows và dặn "Trong máy có dữ liệu kế toán rất quan trọng". Khi tới màn hình chia ổ đĩa cài Win, em phải làm gì để không làm mất dữ liệu?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* Trước khi cài đặt phải kiểm tra và **sao lưu (backup)** dữ liệu ở Desktop, Documents, Downloads sang phân vùng khác (ổ `D:`/`E:`) hoặc ổ lưu trữ ngoài.
  - *(0,5đ)* Khi chọn phân vùng cài Windows, phải nhìn đúng dung lượng/tên nhãn để **chỉ Format đúng phân vùng hệ điều hành (ổ C)**, tuyệt đối không bấm Delete/Format nhầm vào ổ chứa dữ liệu khách hàng.

### Câu 15: Tuân thủ bản quyền phần mềm trong công việc kỹ thuật viên
* **Tình huống:** Khách hàng yêu cầu em cài đặt một phần mềm đồ họa có bản quyền bằng công cụ bẻ khóa (crack) tải từ trang web lạ trên mạng. Em xử lý yêu cầu này như thế nào?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* **Từ chối cài đặt phần mềm crack/lậu** vì vi phạm bản quyền và tiềm ẩn nguy cơ nhiễm mã độc, virus, đánh cắp dữ liệu máy khách hàng.
  - *(0,5đ)* Giải thích lịch sự cho khách hàng và tư vấn phương án hợp lệ: sử dụng bản dùng thử chính hãng, phần mềm mã nguồn mở/miễn phí hợp pháp hoặc mua giấy phép bản quyền.

### Câu 16: Giới hạn thẩm quyền của kỹ thuật viên tập sự (không tự ý sửa mạch)
* **Tình huống:** Sau khi kiểm tra đúng quy trình, em phát hiện bo mạch chủ bị cháy nổ một tụ điện nhỏ hoặc đứt đường mạch trên mainboard. Em có tự ý lấy mỏ hàn ra sửa không?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* **Tuyệt đối không tự ý hàn khò hay sửa chữa mạch điện tử** vì vượt quá phạm vi an toàn và thẩm quyền của kỹ thuật viên phần cứng tập sự.
  - *(0,5đ)* Ngắt điện, ghi nhận rõ hiện tượng vào phiếu kiểm tra và **báo cáo ngay cho Giảng viên / Kỹ thuật viên trưởng / Khách hàng** để có phương án thay thế linh kiện hoặc chuyển bộ phận sửa chữa chuyên sâu.

### Câu 17: Ý nghĩa của việc giữ vệ sinh 5S và vặn đủ ốc khi bàn giao máy
* **Tình huống:** Có bạn cài đặt và sửa máy xong chạy rất tốt nhưng quên vặn lại ốc giữ nguồn/nắp thùng máy và để tua-vít, mạt gôm vương vãi trên bàn. Tác phong đó gây hậu quả gì?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* Thiếu ốc cố định làm linh kiện (như Card VGA, ổ cứng, bộ nguồn) dễ bị **rung lắc, tuột khe hoặc chạm chập** khi khách hàng di chuyển máy.
  - *(0,5đ)* Bàn làm việc bừa bộn dễ làm **thất lạc ốc vít hoặc rơi vật kim loại vào trong case** gây chập mạch; thực hiện tốt **5S** thể hiện tác phong chuyên nghiệp và tạo niềm tin cho doanh nghiệp/khách hàng.

### Câu 18: Thái độ trung thực khi vô tình làm rơi hoặc phát sinh sự cố trong quá trình thực hành
* **Tình huống:** Trong lúc tháo lắp, một thí sinh vô tình làm rơi ốc vít vào khe bo mạch hoặc làm gãy chốt nhựa khóa khe PCIe. Theo chuẩn đạo đức nghề nghiệp, em cần xử lý thế nào?
* **Đáp án chấm (1,0 điểm):**
  - *(0,5đ)* **Dừng ngay thao tác và tuyệt đối không giấu giếm hoặc cố cắm điện thử liều** (vì có thể làm cháy nổ nặng thêm).
  - *(0,5đ)* **Báo cáo trung thực ngay lập tức** cho Giảng viên / Giám khảo hoặc quản lý trực tiếp để cùng kiểm tra, lấy ốc ra an toàn và xử lý khắc phục đúng quy trình.
