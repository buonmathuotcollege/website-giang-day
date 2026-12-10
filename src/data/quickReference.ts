// ============================================================================
// KHO TRA CỨU NHANH: HÀM EXCEL · PHÍM TẮT WINDOWS 10 · LỆNH CMD / KTV
// Phục vụ học sinh Trung cấp 9+3 tra cứu trong 3 giây & sao chép 1 chạm
// ============================================================================

export interface ExcelFormulaRef {
  id: string;
  name: string;
  category: 'Thống kê' | 'Điều kiện' | 'Tra cứu' | 'Văn bản & Số';
  syntax: string;
  example: string;
  description: string;
  tip: string;
  lessonUrl: string;
}

export interface WindowsShortcutRef {
  id: string;
  keys: string[];
  action: string;
  context: 'Windows 10' | 'Excel' | 'Văn phòng';
  detail: string;
  lessonUrl: string;
}

export interface CmdCommandRef {
  id: string;
  command: string;
  category: 'Mạng LAN' | 'Kiểm tra Phần cứng' | 'Sửa lỗi Windows 10';
  description: string;
  exampleUse: string;
  lessonUrl: string;
}

export const EXCEL_FORMULAS: ExcelFormulaRef[] = [
  {
    id: 'xl-sum',
    name: 'SUM',
    category: 'Thống kê',
    syntax: '=SUM(number1, [number2], ...)',
    example: '=SUM(C2:C10)',
    description: 'Tính tổng các giá trị số trong vùng ô được chọn.',
    tip: 'Đứng ở ô cuối cột và nhấn Alt + = để Excel tự động điền hàm SUM cực nhanh.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-average',
    name: 'AVERAGE',
    category: 'Thống kê',
    syntax: '=AVERAGE(number1, [number2], ...)',
    example: '=AVERAGE(C2:C10)',
    description: 'Tính giá trị trung bình cộng của dải ô chứa số (bỏ qua ô chữ và ô trống).',
    tip: 'Cẩn thận ô chứa số 0 vẫn được tính vào mẫu số trung bình cộng, khác với ô trống.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-max-min',
    name: 'MAX / MIN',
    category: 'Thống kê',
    syntax: '=MAX(C2:C10)  |  =MIN(C2:C10)',
    example: '=MAX(C2:C10)',
    description: 'Tìm điểm số/giá trị lớn nhất (MAX) hoặc nhỏ nhất (MIN) trong danh sách.',
    tip: 'Dùng nhanh để lọc điểm cao nhất lớp hoặc giá nhập linh kiện thấp nhất.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-if',
    name: 'IF',
    category: 'Điều kiện',
    syntax: '=IF(điều_kiện, giá_trị_đúng, giá_trị_sai)',
    example: '=IF(C2>=5, "Đạt", "Chưa đạt")',
    description: 'Kiểm tra một điều kiện logic và trả về kết quả tương ứng khi Đúng hoặc Sai.',
    tip: 'Chuỗi chữ (như "Đạt") luôn phải đặt trong cặp dấu nháy kép "...".',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-countif',
    name: 'COUNTIF',
    category: 'Điều kiện',
    syntax: '=COUNTIF(vùng_đếm, "điều_kiện")',
    example: '=COUNTIF(D2:D30, ">=5")',
    description: 'Đếm số ô thỏa mãn đúng một điều kiện cho trước (ví dụ đếm số học sinh Đạt).',
    tip: 'Phép so sánh như >=5 hay "Đạt" trong COUNTIF cần đặt trong dấu ngoặc kép.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-sumif',
    name: 'SUMIF',
    category: 'Điều kiện',
    syntax: '=SUMIF(vùng_điều_kiện, điều_kiện, vùng_cần_tổng)',
    example: '=SUMIF(B2:B20, "RAM DDR4", D2:D20)',
    description: 'Tính tổng có điều kiện (ví dụ cộng thành tiền chỉ riêng mặt hàng RAM DDR4).',
    tip: 'Vùng điều kiện và vùng tính tổng phải có cùng số dòng tương ứng.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-vlookup',
    name: 'VLOOKUP',
    category: 'Tra cứu',
    syntax: '=VLOOKUP(giá_trị_tìm, bảng_dò, số_thứ_tự_cột, 0)',
    example: '=VLOOKUP(A2, $F$2:$H$10, 2, 0)',
    description: 'Tìm kiếm theo cột dọc từ bảng danh mục (tìm mã sản phẩm lấy ra đơn giá/tên).',
    tip: 'Luôn bấm F4 để cố định bảng dò ($F$2:$H$10) và nhập số 0 ở cuối để tìm chính xác tuyệt đối.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-round',
    name: 'ROUND',
    category: 'Văn bản & Số',
    syntax: '=ROUND(số_cần_làm_tròn, số_chữ_số_thập_phân)',
    example: '=ROUND(AVERAGE(C2:E2), 1)',
    description: 'Làm tròn giá trị thực sự (khác với chỉ ẩn số lẻ bằng Format Cell).',
    tip: 'Nhập 0 để làm tròn đến hàng đơn vị; nhập 1 hoặc 2 cho điểm trung bình.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-rank',
    name: 'RANK',
    category: 'Thống kê',
    syntax: '=RANK(ô_điểm, vùng_so_sánh, 0)',
    example: '=RANK(E2, $E$2:$E$30, 0)',
    description: 'Xếp thứ hạng của một giá trị trong danh sách (0 = lớn nhất hạng 1).',
    tip: 'Nhớ khóa vùng so sánh bằng $ ($E$2:$E$30) trước khi kéo công thức xuống dưới.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-left-right',
    name: 'LEFT / RIGHT / MID',
    category: 'Văn bản & Số',
    syntax: '=LEFT(chuỗi, số_ký_tự)  |  =MID(chuỗi, vị_trí, số_ký_tự)',
    example: '=LEFT(A2, 3)',
    description: 'Tách chuỗi ký tự ở bên trái, bên phải hoặc ở giữa từ mã lớp / mã sinh viên.',
    tip: 'Kết quả của LEFT/RIGHT/MID là dạng chữ; nếu muốn so sánh số, hãy bọc thêm VALUE(...).',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-counta',
    name: 'COUNTA',
    category: 'Thống kê',
    syntax: '=COUNTA(value1, [value2], ...)',
    example: '=COUNTA(A2:A40)',
    description: 'Đếm tất cả các ô không bị bỏ trống (bao gồm cả chữ lẫn số, khác với COUNT chỉ đếm số).',
    tip: 'Rất hữu ích để đếm sĩ số học sinh trong cột Họ và tên.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-textjoin',
    name: 'CONCAT / &',
    category: 'Văn bản & Số',
    syntax: '=A2 & " " & B2  hoặc  =CONCAT(A2, " ", B2)',
    example: '=B2 & " " & C2',
    description: 'Ghép Họ đệm và Tên từ 2 cột rời nhau thành một cột Họ và tên hoàn chỉnh.',
    tip: 'Nhớ chèn khoảng trắng " " ở giữa để hai chữ không bị dính liền vào nhau.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
];

export const WINDOWS_SHORTCUTS: WindowsShortcutRef[] = [
  {
    id: 'win-desktop',
    keys: ['Win', 'D'],
    action: 'Thu gọn tất cả cửa sổ về màn hình Desktop',
    context: 'Windows 10',
    detail: 'Bấm lần nữa để khôi phục lại toàn bộ cửa sổ như cũ.',
    lessonUrl: '/courses/nang-luc-so/chuong-2',
  },
  {
    id: 'win-snip',
    keys: ['Win', 'Shift', 'S'],
    action: 'Chụp ảnh một vùng màn hình nhanh (Snip & Sketch)',
    context: 'Windows 10',
    detail: 'Khoanh vùng muốn chụp rồi nhấn Ctrl + V dán thẳng vào Word hoặc Zalo.',
    lessonUrl: '/courses/nang-luc-so/chuong-2',
  },
  {
    id: 'win-taskmgr',
    keys: ['Ctrl', 'Shift', 'Esc'],
    action: 'Mở trực tiếp Task Manager (Tắt app bị đơ)',
    context: 'Windows 10',
    detail: 'Chọn ứng dụng Not Responding và bấm End Task mà không cần rút điện.',
    lessonUrl: '/courses/nang-luc-so/chuong-2',
  },
  {
    id: 'win-run',
    keys: ['Win', 'R'],
    action: 'Mở hộp thoại Run (Chạy cmd, msinfo32, diskmgmt.msc)',
    context: 'Windows 10',
    detail: 'Phím tắt cửa miệng của Kỹ thuật viên để mở nhanh công cụ quản trị Windows 10.',
    lessonUrl: '/courses/phan-cung-may-tinh/chuong-1',
  },
  {
    id: 'win-explorer',
    keys: ['Win', 'E'],
    action: 'Mở File Explorer (Quản lý ổ C, ổ D)',
    context: 'Windows 10',
    detail: 'Truy cập nhanh This PC để kiểm tra dung lượng trống ổ C và dữ liệu ổ D.',
    lessonUrl: '/courses/nang-luc-so/chuong-2',
  },
  {
    id: 'win-lock',
    keys: ['Win', 'L'],
    action: 'Khóa màn hình máy tính ngay lập tức',
    context: 'Windows 10',
    detail: 'Bắt buộc bấm khi rời khỏi bàn máy phòng lab hoặc văn phòng để bảo vệ dữ liệu.',
    lessonUrl: '/courses/nang-luc-so/chuong-4',
  },
  {
    id: 'win-alttab',
    keys: ['Alt', 'Tab'],
    action: 'Chuyển nhanh giữa các cửa sổ đang mở',
    context: 'Windows 10',
    detail: 'Giữ phím Alt và bấm Tab liên tục để chuyển qua lại giữa bài học và bài thực hành.',
    lessonUrl: '/courses/nang-luc-so/chuong-2',
  },
  {
    id: 'xl-autosum',
    keys: ['Alt', '='],
    action: 'Tự động chèn hàm SUM trong Excel',
    context: 'Excel',
    detail: 'Chọn ô trống ngay dưới cột số hoặc bên phải hàng số rồi bấm Alt + =.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-filter',
    keys: ['Ctrl', 'Shift', 'L'],
    action: 'Bật / Tắt bộ lọc dữ liệu (Filter) trong Excel',
    context: 'Excel',
    detail: 'Đặt chuột vào dòng tiêu đề bảng và bấm tổ hợp phím để tạo mũi tên lọc nhanh.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-f4',
    keys: ['F4'],
    action: 'Khóa địa chỉ tuyệt đối ($A$1) khi gõ công thức Excel',
    context: 'Excel',
    detail: 'Bôi đen vùng ô trong công thức (như bảng dò VLOOKUP) rồi nhấn F4.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'xl-f2',
    keys: ['F2'],
    action: 'Sửa trực tiếp công thức hoặc đổi tên tệp nhanh',
    context: 'Excel',
    detail: 'Trong Excel là sửa nội dung ô đang chọn; ngoài File Explorer là đổi tên file.',
    lessonUrl: '/courses/nang-luc-so/chuong-5',
  },
  {
    id: 'office-copy',
    keys: ['Ctrl', 'C'],
    action: 'Sao chép (Copy) — Giữ nguyên dữ liệu gốc',
    context: 'Văn phòng',
    detail: 'Trong quy trình KTV cứu dữ liệu: Luôn dùng Ctrl + C (Copy), hạn chế Ctrl + X (Cut).',
    lessonUrl: '/courses/phan-cung-may-tinh/chuong-2',
  },
  {
    id: 'office-undo',
    keys: ['Ctrl', 'Z'],
    action: 'Hoàn tác thao tác vừa làm nhầm (Undo)',
    context: 'Văn phòng',
    detail: 'Cứu nguy tức thì khi lỡ xóa nhầm đoạn văn bản, file hoặc công thức.',
    lessonUrl: '/courses/nang-luc-so/chuong-2',
  },
  {
    id: 'office-print',
    keys: ['Ctrl', 'P'],
    action: 'Mở hộp thoại In ấn / Xuất file PDF',
    context: 'Văn phòng',
    detail: 'Dùng khi in Test Page máy in hoặc xuất Phiếu nghiệm thu A4 ra PDF.',
    lessonUrl: '/courses/phan-cung-may-tinh/chuong-6',
  },
];

export const CMD_COMMANDS: CmdCommandRef[] = [
  {
    id: 'cmd-ipconfig',
    command: 'ipconfig /all',
    category: 'Mạng LAN',
    description: 'Xem đầy đủ địa chỉ IP, Subnet Mask, Default Gateway, DNS và địa chỉ MAC card mạng trên Windows 10.',
    exampleUse: 'Mở Win + R -> cmd -> ipconfig /all để kiểm tra máy đã nhận IP từ Router chưa.',
    lessonUrl: '/courses/mang-can-ban/chuong-4',
  },
  {
    id: 'cmd-ping',
    command: 'ping 8.8.8.8 -t',
    category: 'Mạng LAN',
    description: 'Kiểm tra kết nối Internet liên tục (nhấn Ctrl + C để dừng thống kê tỷ lệ rớt gói).',
    exampleUse: 'Dùng sau khi bấm cáp mạng RJ45 hoặc nối dây LAN để đo độ ổn định đường truyền.',
    lessonUrl: '/courses/mang-can-ban/chuong-5',
  },
  {
    id: 'cmd-dhcp-renew',
    command: 'ipconfig /release && ipconfig /renew',
    category: 'Mạng LAN',
    description: 'Trả địa chỉ IP cũ và xin cấp mới lại từ máy chủ DHCP (khi máy dính IP ảo 169.254.x.x).',
    exampleUse: 'Khắc phục nhanh lỗi chấm than vàng mất mạng trong phòng lab.',
    lessonUrl: '/courses/mang-can-ban/chuong-6',
  },
  {
    id: 'cmd-tracert',
    command: 'tracert 8.8.8.8',
    category: 'Mạng LAN',
    description: 'Dò từng chặng Router mà gói tin đi qua để biết mạng đang tắc tại điểm nào.',
    exampleUse: 'Kiểm tra xem mạng ngắt từ Router nội bộ hay từ đường truyền nhà mạng bên ngoài.',
    lessonUrl: '/courses/thiet-ke-quan-tri-lan-wan/chuong-5',
  },
  {
    id: 'cmd-nslookup',
    command: 'nslookup phamtiendong.name.vn',
    category: 'Mạng LAN',
    description: 'Kiểm tra máy chủ DNS có phân giải tên miền sang địa chỉ IP chính xác hay không.',
    exampleUse: 'Chẩn đoán lỗi: Ping 8.8.8.8 thông nhưng mở trình duyệt không vào được trang web.',
    lessonUrl: '/courses/mang-can-ban/chuong-6',
  },
  {
    id: 'cmd-msinfo32',
    command: 'msinfo32',
    category: 'Kiểm tra Phần cứng',
    description: 'Mở System Information xem chính xác tên Mainboard H510, BIOS UEFI/Legacy, CPU và dung lượng RAM.',
    exampleUse: 'Bước đầu tiên trong 3 phút đọc cấu hình máy tính trước khi tải driver hoặc cài Win.',
    lessonUrl: '/courses/phan-cung-may-tinh/chuong-1',
  },
  {
    id: 'cmd-devmgmt',
    command: 'devmgmt.msc',
    category: 'Kiểm tra Phần cứng',
    description: 'Mở thẳng Device Manager để rà soát xem còn thiết bị nào báo dấu chấm than vàng (!) thiếu driver.',
    exampleUse: 'Bắt buộc kiểm tra sau khi cài Windows 10 và trước khi ký Phiếu nghiệm thu.',
    lessonUrl: '/courses/phan-cung-may-tinh/chuong-5',
  },
  {
    id: 'cmd-diskmgmt',
    command: 'diskmgmt.msc',
    category: 'Kiểm tra Phần cứng',
    description: 'Mở Disk Management để khởi tạo SSD mới gắn (GPT), chia ổ C:/D: và gán ký tự ổ đĩa.',
    exampleUse: 'Xử lý tình huống vừa lắp thêm SSD mới nhưng mở File Explorer không thấy hiện ổ.',
    lessonUrl: '/courses/phan-cung-may-tinh/chuong-4',
  },
  {
    id: 'cmd-sfc',
    command: 'sfc /scannow',
    category: 'Sửa lỗi Windows 10',
    description: 'Quét và tự động sửa chữa các tệp tin hệ thống Windows 10 bị hỏng hoặc thiếu (chạy CMD với quyền Admin).',
    exampleUse: 'Chạy khi Windows 10 bị lỗi Start Menu, lỗi file hệ thống sau cúp điện đột ngột.',
    lessonUrl: '/courses/phan-cung-may-tinh/chuong-5',
  },
  {
    id: 'cmd-chkdsk',
    command: 'chkdsk D: /f',
    category: 'Sửa lỗi Windows 10',
    description: 'Kiểm tra và sửa lỗi logic bảng phân bổ tệp trên phân vùng ổ đĩa (ví dụ ổ D hoặc USB).',
    exampleUse: 'Khắc phục lỗi USB hoặc ổ D báo lỗi không mở được thư mục do rút nóng.',
    lessonUrl: '/courses/kien-truc-may-tinh/chuong-8',
  },
];
