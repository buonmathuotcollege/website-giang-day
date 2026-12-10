// ============================================================================
// DỮ LIỆU BỔ TRỢ TỪNG BÀI HỌC (CODE COPY · PHÍM TẮT · TÀI NGUYÊN · ẢNH · QUIZ)
// Thiết kế tách biệt dữ liệu khỏi giao diện để dễ bổ sung từng chương mà không chạm UI.
// Mọi đường dẫn ảnh đều đối chiếu 100% với public/images/ và mọi file tải đều ở public/resources/.
// ============================================================================

import { MCQ_PRACTICAL_BANK } from './questionBank';
import { NETWORK_QUIZ_QUESTIONS } from './quickLookupNetworkData';

export interface LessonCodeBlock {
  title: string;
  badge: 'Excel' | 'CMD Win 10' | 'Cisco IOS' | 'Linux CLI' | 'Cấu hình';
  code: string;
  note?: string;
}

export interface LessonShortcutItem {
  keys: string[];
  label: string;
}

export interface LessonImageItem {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface LessonResourceItem {
  label: string;
  desc: string;
  href: string;
  type: 'download' | 'lab' | 'reference';
  badge: string;
}

export interface QuickQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonExtra {
  estimatedMinutes: number;
  codeBlocks?: LessonCodeBlock[];
  shortcuts?: LessonShortcutItem[];
  images?: LessonImageItem[];
  resources?: LessonResourceItem[];
  quickQuiz?: QuickQuizQuestion[];
}

export const LESSON_EXTRAS: Record<string, LessonExtra> = {
  // --------------------------------------------------------------------------
  // MÔN 1: NĂNG LỰC SỐ (6 CHƯƠNG)
  // --------------------------------------------------------------------------
  'nang-luc-so/chuong-1': {
    estimatedMinutes: 30,
    shortcuts: [
      { keys: ['Ctrl', 'F'], label: 'Tìm nhanh từ khóa trong trang web / tài liệu' },
      { keys: ['Ctrl', 'T'], label: 'Mở tab trình duyệt mới' },
    ],
    resources: [
      {
        label: 'Kho tra cứu Phím tắt & Công thức',
        desc: 'Tra cứu nhanh toàn bộ phím tắt Windows 10 và hàm Excel thông dụng.',
        href: '/tra-cuu',
        type: 'reference',
        badge: 'Tra cứu',
      },
    ],
    quickQuiz: [
      {
        id: 'nls1-q1',
        question: 'Khi tìm thông tin quy định pháp luật hoặc văn bản giáo dục chính thống trên Google, đuôi tên miền nào đáng tin cậy nhất?',
        options: ['.gov.vn hoặc .edu.vn', 'Mọi trang mạng xã hội chia sẻ lại', 'Trang rút gọn link không rõ tên miền', 'Tệp .exe gửi qua tin nhắn'],
        correctIndex: 0,
        explanation: 'Tên miền .gov.vn là cơ quan nhà nước, .edu.vn là cơ sở giáo dục được cấp phép chính thức.',
      },
      {
        id: 'nls1-q2',
        question: '"Dấu chân số" (Digital Footprint) của một người là gì?',
        options: ['Dấu vân tay mở khóa điện thoại', 'Toàn bộ dấu vết bình luận, hình ảnh, bài đăng lưu lại trên Internet', 'Số lần khởi động lại máy tính', 'Địa chỉ cửa hàng bán máy tính'],
        correctIndex: 1,
        explanation: 'Mọi bài đăng, bình luận, ảnh công khai đều lưu lại trên Internet và nhà tuyển dụng có thể tra cứu được.',
      },
      {
        id: 'nls1-q3',
        question: 'Hành động nào sau đây vi phạm an toàn thông tin cá nhân trên mạng xã hội?',
        options: ['Bật xác thực 2 lớp (2FA)', 'Đăng ảnh chụp rõ căn cước công dân hoặc bảng điểm công khai', 'Đặt mật khẩu mạnh kết hợp chữ hoa, số, ký tự đặc biệt', 'Kiểm tra nguồn tin trước khi chia sẻ'],
        correctIndex: 1,
        explanation: 'Ảnh CCCD, mã QR vé tàu xe hoặc thông tin cá nhân dễ bị kẻ xấu lợi dụng giả mạo danh tính.',
      },
    ],
  },

  'nang-luc-so/chuong-2': {
    estimatedMinutes: 35,
    shortcuts: [
      { keys: ['Win', 'D'], label: 'Thu gọn về màn hình Desktop' },
      { keys: ['Win', 'E'], label: 'Mở File Explorer (Windows 10)' },
      { keys: ['Ctrl', 'Shift', 'Esc'], label: 'Mở Task Manager tắt ứng dụng bị treo' },
      { keys: ['Win', 'Shift', 'S'], label: 'Chụp nhanh một vùng màn hình' },
      { keys: ['Alt', 'Tab'], label: 'Chuyển nhanh giữa các cửa sổ đang mở' },
    ],
    codeBlocks: [
      {
        title: 'Mở nhanh các công cụ quản lý hệ thống trên Windows 10 (Win + R)',
        badge: 'CMD Win 10',
        code: 'taskmgr          # Mở Task Manager kiểm tra CPU / RAM & tắt app treo\nexplorer         # Mở File Explorer\nwinver           # Xem phiên bản Windows 10 đang cài đặt',
        note: 'Bấm tổ hợp Win + R rồi gõ tên lệnh bên trên và nhấn Enter.',
      },
    ],
    quickQuiz: [
      {
        id: 'nls2-q1',
        question: 'Để mở trực tiếp Task Manager khi một phần mềm trên Windows 10 bị treo (Not Responding), em bấm tổ hợp phím nào?',
        options: ['Ctrl + Shift + Esc', 'Ctrl + P', 'Win + L', 'Alt + F4 rồi rút phích điện'],
        correctIndex: 0,
        explanation: 'Ctrl + Shift + Esc mở thẳng Task Manager ngay lập tức để chọn End Task ứng dụng bị treo.',
      },
      {
        id: 'nls2-q2',
        question: 'Tại sao bài tập và tài liệu quan trọng nên lưu ở ổ D: thay vì để ngoài màn hình Desktop?',
        options: ['Ổ D: chạy nhanh hơn ổ C: gấp 10 lần', 'Desktop thực chất nằm trên ổ C:; khi lỗi Windows phải cài lại thì ổ C: thường bị format', 'Desktop chỉ chứa tối đa 5 tệp', 'Ổ D: tự động dịch tiếng Anh'],
        correctIndex: 1,
        explanation: 'Desktop và Documents nằm trong phân vùng hệ điều hành (C:). Lưu ở ổ D: giúp an toàn dữ liệu khi cài lại Windows.',
      },
      {
        id: 'nls2-q3',
        question: 'Trên thanh Ribbon của File Explorer (Windows 10), tích vào mục nào ở tab View để thấy rõ đuôi tệp (.docx, .xlsx, .exe)?',
        options: ['File name extensions', 'Hidden items', 'Auto arrange', 'Dark mode'],
        correctIndex: 0,
        explanation: 'Bật "File name extensions" giúp phát hiện tệp giả mạo có đuôi kép nguy hiểm như tailieu.pdf.exe.',
      },
    ],
  },

  'nang-luc-so/chuong-3': {
    estimatedMinutes: 35,
    codeBlocks: [
      {
        title: 'Mẫu cú pháp tìm kiếm tài liệu chính xác trên Google Search',
        badge: 'Cấu hình',
        code: '"Bấm cáp mạng T568B" filetype:pdf\n"Giáo trình Năng lực số" site:edu.vn',
        note: 'Dùng dấu ngoặc kép "..." để khóa đúng cụm từ và filetype:pdf để lọc thẳng tài liệu PDF.',
      },
    ],
    shortcuts: [
      { keys: ['Ctrl', 'K'], label: 'Đặt con trỏ lên thanh địa chỉ / tìm kiếm trình duyệt' },
      { keys: ['Ctrl', 'Enter'], label: 'Gửi nhanh trong một số trình soạn Email' },
    ],
    quickQuiz: [
      {
        id: 'nls3-q1',
        question: 'Trong kiểu gõ tiếng Việt Telex chuẩn Unicode, để gõ chữ "Đ" hoặc "đ" và dấu huyền, ta gõ các phím nào?',
        options: ['dd và phím f', 'd1 và phím s', 'dw và phím r', 'dh và phím j'],
        correctIndex: 0,
        explanation: 'Trong Telex: dd -> đ, f -> dấu huyền, s -> dấu sắc, r -> hỏi, x -> ngã, j -> nặng.',
      },
      {
        id: 'nls3-q2',
        question: 'Khi chia sẻ link Google Drive bài thuyết trình chỉ để người xem đọc mà không sửa nhầm nội dung gốc, em chọn quyền gì?',
        options: ['Người xem (Viewer)', 'Người chỉnh sửa (Editor)', 'Chủ sở hữu (Owner)', 'Xóa chia sẻ'],
        correctIndex: 0,
        explanation: 'Phân quyền Viewer bảo vệ tệp gốc không bị người lạ chỉnh sửa hoặc xóa nhầm.',
      },
      {
        id: 'nls3-q3',
        question: 'Toán tử Google Search nào giúp chỉ tìm các tài liệu định dạng PDF?',
        options: ['filetype:pdf', 'image:pdf', 'pdf=only', 'site:pdf'],
        correctIndex: 0,
        explanation: 'Toán tử filetype:pdf lọc kết quả chỉ hiển thị tệp PDF.',
      },
    ],
  },

  'nang-luc-so/chuong-4': {
    estimatedMinutes: 30,
    shortcuts: [
      { keys: ['Win', 'L'], label: 'Khóa màn hình Windows 10 khi rời bàn máy' },
      { keys: ['Ctrl', 'Shift', 'N'], label: 'Mở cửa sổ trình duyệt ẩn danh trên máy công cộng' },
    ],
    quickQuiz: [
      {
        id: 'nls4-q1',
        question: 'Mật khẩu nào sau đây đạt tiêu chuẩn an toàn thông tin cao nhất?',
        options: ['12345678', 'ngaythangnamsinh', 'Ktv@2026#LabH510!', 'admin123'],
        correctIndex: 2,
        explanation: 'Mật khẩu mạnh có từ 12 ký tự trở lên, kết hợp chữ hoa, chữ thường, số và ký tự đặc biệt, không chứa thông tin dễ đoán.',
      },
      {
        id: 'nls4-q2',
        question: 'Khi nhận được tin nhắn lạ báo "Trúng thưởng iPhone, bấm vào link đăng nhập tài khoản ngân hàng để nhận", em xử lý thế nào?',
        options: ['Bấm vào điền thử xem có thật không', 'Tuyệt đối không bấm link, không nhập OTP và cảnh báo/chặn tài khoản gửi', 'Chuyển tiếp cho cả lớp cùng bấm', 'Gửi ảnh CCCD để xác minh'],
        correctIndex: 1,
        explanation: 'Đây là hình thức tấn công lừa đảo Phishing đánh cắp tài khoản và mã OTP.',
      },
      {
        id: 'nls4-q3',
        question: 'Xác thực 2 yếu tố (2FA) giúp bảo vệ tài khoản như thế nào?',
        options: ['Tăng tốc độ mạng Wi-Fi', 'Yêu cầu thêm mã xác nhận thứ 2 (SMS/App) ngay cả khi kẻ xấu lộ được mật khẩu', 'Tự động đổi hình nền', 'Xóa virus trong USB'],
        correctIndex: 1,
        explanation: '2FA dựng thêm lớp khóa thứ hai bảo vệ tài khoản khi mật khẩu vô tình bị rò rỉ.',
      },
    ],
  },

  'nang-luc-so/chuong-5': {
    estimatedMinutes: 45,
    codeBlocks: [
      {
        title: 'Bộ 5 công thức Excel nền tảng hay dùng nhất (nhớ dấu = ở đầu)',
        badge: 'Excel',
        code: '=SUM(C2:C10)                    // Tính tổng cột điểm từ C2 đến C10\n=AVERAGE(C2:C10)                // Tính trung bình cộng\n=MAX(C2:C10)                    // Tìm điểm cao nhất (ngược lại là MIN)\n=IF(C2>=5, "Đạt", "Chưa đạt")   // Xét kết quả Đạt / Chưa đạt\n=VLOOKUP(A2, $F$2:$H$10, 2, 0)  // Tra cứu bảng danh mục (F4 khóa bảng)',
        note: 'Lưu ý: Tùy cài đặt Region trên Windows 10, dấu ngăn cách giữa các tham số có thể là dấu phẩy (,) hoặc chấm phẩy (;).',
      },
    ],
    shortcuts: [
      { keys: ['Alt', '='], label: 'Tự động chèn hàm SUM (AutoSum)' },
      { keys: ['Ctrl', 'Shift', 'L'], label: 'Bật / Tắt bộ lọc Filter bảng dữ liệu' },
      { keys: ['F4'], label: 'Khóa cố định địa chỉ ô ($F$2:$H$10)' },
      { keys: ['F2'], label: 'Chỉnh sửa nhanh công thức trong ô' },
    ],
    resources: [
      {
        label: 'Tải File Bài Tập Thực Hành Excel (.CSV mở bằng Excel)',
        desc: 'Bảng điểm lớp Tin học & Bảng kê thiết bị thực hành hàm SUM, AVERAGE, MAX, IF, COUNTIF.',
        href: '/resources/bai-tap-excel-co-ban.csv',
        type: 'download',
        badge: 'Bài tập mẫu',
      },
      {
        label: 'Tải File Kết Quả & Công Thức Đối Chiếu (.CSV)',
        desc: 'Đáp án đối chiếu từng hàm để tự kiểm tra sau khi làm xong bài tập.',
        href: '/resources/ket-qua-excel-co-ban.csv',
        type: 'download',
        badge: 'File kết quả',
      },
      {
        label: 'Kho 12 Hàm Excel Thông Dụng (Tra cứu nhanh)',
        desc: 'Xem cú pháp + ví dụ VLOOKUP, SUMIF, COUNTIF, ROUND, RANK.',
        href: '/tra-cuu',
        type: 'reference',
        badge: 'Tra cứu',
      },
    ],
    quickQuiz: [
      {
        id: 'nls5-q1',
        question: 'Trong Excel, công thức nào đúng để xét học sinh ở ô C2 Đạt nếu điểm từ 5 trở lên?',
        options: ['IF(C2>=5, Đạt, Chưa đạt)', '=IF(C2>=5, "Đạt", "Chưa đạt")', '=SUM(C2>=5)', '=AVERAGE(C2, "Đạt")'],
        correctIndex: 1,
        explanation: 'Mọi công thức Excel bắt đầu bằng dấu = và văn bản kết quả phải nằm trong dấu nháy kép "...".',
      },
      {
        id: 'nls5-q2',
        question: 'Khi sử dụng hàm VLOOKUP rồi kéo công thức xuống các dòng dưới, phím nào giúp khóa cố định bảng dò ($F$2:$H$10)?',
        options: ['F4', 'F1', 'Tab', 'Esc'],
        correctIndex: 0,
        explanation: 'Phím F4 chèn dấu $ cố định hàng và cột, tránh bị trượt bảng dò khi sao chép công thức.',
      },
      {
        id: 'nls5-q3',
        question: 'Tổ hợp phím nào bật nhanh mũi tên lọc dữ liệu (Filter) cho tiêu đề bảng Excel?',
        options: ['Ctrl + Shift + L', 'Ctrl + B', 'Alt + F4', 'Win + L'],
        correctIndex: 0,
        explanation: 'Ctrl + Shift + L bật hoặc tắt ngay bộ lọc Filter cho bảng đang chọn.',
      },
    ],
  },

  'nang-luc-so/chuong-6': {
    estimatedMinutes: 30,
    codeBlocks: [
      {
        title: 'Công thức viết Prompt 4 phần gửi Trợ lý AI học tập hiệu quả',
        badge: 'Cấu hình',
        code: '1. Bối cảnh: Mình đang học bài Excel hàm VLOOKUP / sửa lỗi RAM DDR4.\n2. Câu hỏi cụ thể: Giải thích lỗi #N/A trong công thức của mình.\n3. Yêu cầu trình bày: Giải thích ngắn gọn 3 gạch đầu dòng, có ví dụ.\n4. Kiểm chứng: Đối chiếu lại kết quả thực tế trên file Excel của bạn.',
        note: 'Không đưa mật khẩu, số CCCD hoặc dữ liệu riêng tư vào khung chat AI.',
      },
    ],
    quickQuiz: [
      {
        id: 'nls6-q1',
        question: 'Nguyên tắc an toàn quan trọng nhất khi sử dụng công cụ AI hỗ trợ học tập và làm việc là gì?',
        options: ['Sao chép y nguyên 100% không cần đọc lại', 'Không nhập mật khẩu/CCCD và luôn kiểm chứng lại kiến thức AI trả lời', 'Dùng AI làm thay toàn bộ bài thi thực hành', 'Tắt phần mềm diệt virus khi mở AI'],
        correctIndex: 1,
        explanation: 'AI có thể nhầm số liệu hoặc giả định sai; học sinh cần hiểu bản chất, kiểm chứng lại và bảo mật thông tin cá nhân.',
      },
      {
        id: 'nls6-q2',
        question: 'Để AI giải thích một hàm Excel khó hiểu hiệu quả nhất cho người mới, câu lệnh (Prompt) nên bổ sung điều gì?',
        options: ['Chỉ gõ đúng 1 chữ "Excel"', 'Nêu rõ bảng dữ liệu mẫu, mục tiêu cần tính và yêu cầu giải thích từng bước', 'Yêu cầu viết 5000 chữ lý thuyết trừu tượng', 'Gửi mật khẩu máy tính'],
        correctIndex: 1,
        explanation: 'Cung cấp bối cảnh và ví dụ cụ thể giúp AI trả lời trúng trọng tâm và dễ áp dụng ngay.',
      },
      {
        id: 'nls6-q3',
        question: 'Khi cần hỏi nhanh lỗi phần cứng hoặc công thức Excel ngay trên website này, bạn dùng nút nào ở góc màn hình?',
        options: ['Trợ Lý AI Học Tập CNTT (góc dưới bên phải)', 'Nút tắt nguồn máy tính', 'Xóa lịch sử trình duyệt', 'Nút F12'],
        correctIndex: 0,
        explanation: 'Trợ Lý AI Học Tập CNTT tích hợp sẵn kiến thức bài giảng và ảnh linh kiện H510 hỗ trợ giải đáp tức thì.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // MÔN 2: KIẾN TRÚC MÁY TÍNH & HỆ ĐIỀU HÀNH (MẪU + FALLBACK)
  // --------------------------------------------------------------------------
  'kien-truc-may-tinh/chuong-2': {
    estimatedMinutes: 40,
    codeBlocks: [
      {
        title: 'Bảng quy đổi nhanh Hệ Nhị phân (Base 2) ↔ Thập phân (Base 10)',
        badge: 'Cấu hình',
        code: '128   64   32   16    8    4    2    1   (Trọng số 8 bit)\n  1    1    0    0    0    0    0    0   => 128 + 64 = 192\n  1    0    1    0    1    0    0    0   => 128 + 32 + 8 = 168\n  1    1    1    1    1    1    1    1   => 255 (Giá trị lớn nhất 1 Octet)',
        note: 'Nắm chắc 8 trọng số này là nền tảng để tính nhẩm địa chỉ IP và Subnet Mask trong 30 giây.',
      },
    ],
  },
  'kien-truc-may-tinh/chuong-4': {
    estimatedMinutes: 35,
    images: [
      {
        src: '/images/ol-01/ram-ddr4.webp',
        alt: 'Thanh RAM DDR4 dùng cho bo mạch chủ phòng máy H510',
        caption: 'Thanh RAM DDR4 (Bộ nhớ truy cập ngẫu nhiên — mất dữ liệu khi tắt nguồn, chân cắm khuyết lệch chống cắm ngược).',
        width: 800,
        height: 500,
      },
      {
        src: '/images/ol-01/ssd-sata.webp',
        alt: 'Ổ cứng SSD SATA III 2.5 inch lưu trữ dữ liệu lâu dài',
        caption: 'Ổ cứng SSD 2.5" SATA III — Bộ nhớ phụ lưu giữ Hệ điều hành Windows 10 và tệp tin ngay cả khi ngắt điện.',
        width: 800,
        height: 500,
      },
    ],
  },
  'kien-truc-may-tinh/chuong-8': {
    estimatedMinutes: 40,
    codeBlocks: [
      {
        title: 'Kiểm tra & sửa lỗi hệ thống tệp NTFS bằng Command Prompt (Windows 10)',
        badge: 'CMD Win 10',
        code: 'chkdsk D: /f        # Kiểm tra và sửa lỗi logic bảng phân bổ tệp ổ D\ndiskpart           # Vào tiện ích quản lý phân vùng nâng cao\nlist disk          # Liệt kê danh sách ổ cứng vật lý & kiểm tra cột GPT (*)',
        note: 'Trong môi trường Windows Setup cài Win 10, luôn ưu tiên chuẩn phân vùng GPT đi với BIOS UEFI.',
      },
    ],
    shortcuts: [
      { keys: ['Win', 'R'], label: 'Mở Run gõ diskmgmt.msc quản lý phân vùng' },
    ],
  },

  // --------------------------------------------------------------------------
  // MÔN 3: PHẦN CỨNG MÁY TÍNH OL-01 (8 CHƯƠNG — GẮN FULL ẢNH THẬT PHÒNG LAB H510)
  // --------------------------------------------------------------------------
  'phan-cung-may-tinh/chuong-1': {
    estimatedMinutes: 40,
    images: [
      {
        src: '/images/ol-01/step-1-kham-may.webp',
        alt: 'Bước 1 tiếp nhận và kiểm tra tổng quan thùng máy tính',
        caption: 'Khám vỏ ngoài thùng máy, kiểm tra nút nguồn, cổng kết nối trước khi mở nắp hông.',
        width: 800,
        height: 500,
      },
      {
        src: '/images/ol-01/main-asus-h510.webp',
        alt: 'Bo mạch chủ ASUS Prime H510M phòng máy thực hành',
        caption: 'Bo mạch chủ Intel H510 (Socket LGA1200, hỗ trợ RAM DDR4) tại phòng máy thực hành.',
        width: 800,
        height: 500,
      },
    ],
    codeBlocks: [
      {
        title: 'Lệnh đọc nhanh thông số Mainboard, CPU, RAM trong 10 giây (Win + R)',
        badge: 'CMD Win 10',
        code: 'msinfo32           # Xem tên Mainboard (System Model), chế độ BIOS UEFI/Legacy\ndxdiag             # Kiểm tra nhanh CPU, RAM, Card màn hình (Display)\ndevmgmt.msc        # Kiểm tra tình trạng Driver phần cứng',
        note: 'Không dùng lệnh wmic cũ; trên Windows 10 dùng msinfo32 hoặc PowerShell Get-CimInstance.',
      },
    ],
    shortcuts: [
      { keys: ['Win', 'R'], label: 'Mở hộp thoại Run gõ msinfo32' },
    ],
    resources: [
      {
        label: 'Tải Phiếu Kiểm Tra Bàn Máy KTV (.TXT)',
        desc: 'Checklist 3 điểm dừng an toàn và 7 bước nghiệm thu chuẩn Windows 10 / H510.',
        href: '/resources/phieu-kiem-tra-ban-may-ktv.txt',
        type: 'download',
        badge: 'Checklist KTV',
      },
      {
        label: 'Mở Chuyên Đề Hotspot Mainboard H510 (OL-01)',
        desc: 'Xem sơ đồ điểm nóng LGA1200, khe RAM DDR4, ATX 24-pin, F_PANEL.',
        href: '/courses/ol-01-phan-cung',
        type: 'lab',
        badge: 'Trực quan H510',
      },
    ],
  },

  'phan-cung-may-tinh/chuong-2': {
    estimatedMinutes: 35,
    images: [
      {
        src: '/images/ol-01/step-2-cuu-du-lieu-win10.webp',
        alt: 'Sao lưu dữ liệu Desktop Documents Downloads sang ổ D trên Windows 10',
        caption: 'Quy tắc Luật Giữ Nồi Cơm: Sao lưu (COPY, không CUT) toàn bộ Desktop, Documents, Downloads sang ổ D:.',
        width: 800,
        height: 500,
      },
    ],
    shortcuts: [
      { keys: ['Ctrl', 'C'], label: 'Sao chép (COPY) dữ liệu an toàn' },
      { keys: ['Alt', 'Enter'], label: 'Mở nhanh Properties để đối chiếu số File & dung lượng MB/GB' },
    ],
  },

  'phan-cung-may-tinh/chuong-3': {
    estimatedMinutes: 45,
    images: [
      {
        src: '/images/ol-01/step-3-cha-ram-cuc-tay.webp',
        alt: 'Vệ sinh chân tiếp xúc mạ vàng thanh RAM DDR4 bằng gôm tẩy học sinh',
        caption: 'Kỹ thuật dùng cục tẩy trắng lau sạch lớp oxit trên chân mạ vàng RAM DDR4 khi quạt quay nhưng màn hình đen.',
        width: 800,
        height: 500,
      },
      {
        src: '/images/ol-01/guide-clean-ram-slot.webp',
        alt: 'Chổi quét làm sạch khe cắm RAM DDR4 trên bo mạch chủ',
        caption: 'Quét sạch bụi trong khe RAM DDR4 trước khi ấn đều 2 đầu nghe 2 tiếng TÁCH sập ngàm.',
        width: 800,
        height: 500,
      },
    ],
    resources: [
      {
        label: 'Tra cứu nhanh 10+ ca bệnh phần cứng H510 / DDR4 / GT 730',
        desc: 'Bắt bệnh trong 60 giây theo triệu chứng (màn hình đen, bíp dài, No Bootable Device).',
        href: '/assessment/mang',
        type: 'reference',
        badge: 'Tra cứu lỗi',
      },
    ],
  },

  'phan-cung-may-tinh/chuong-4': {
    estimatedMinutes: 45,
    images: [
      {
        src: '/images/ol-01/step-4-tra-keo-hat-dau-xanh.webp',
        alt: 'Tra 1 giọt keo tản nhiệt kích thước hạt đậu xanh giữa lưng CPU',
        caption: 'Tra 1 giọt keo tản nhiệt cỡ hạt đậu xanh vào chính giữa lưng CPU LGA1200 — không bôi tràn mép socket.',
        width: 800,
        height: 500,
      },
      {
        src: '/images/ol-01/wire-fpanel-power-sw.webp',
        alt: 'Cụm dây F_PANEL POWER SW RESET SW trên bo mạch chủ H510',
        caption: 'Cắm cụm dây nút nguồn F_PANEL (POWER SW, RESET SW) đúng hàng chân quy định trên Mainboard.',
        width: 800,
        height: 500,
      },
    ],
    codeBlocks: [
      {
        title: 'Kích hoạt ổ cứng SSD mới gắn vào máy (Win + R)',
        badge: 'CMD Win 10',
        code: 'diskmgmt.msc\n# 1. Hộp thoại Initialize Disk hiện lên -> Chọn chuẩn GPT -> OK\n# 2. Nhấp chuột phải vùng đen (Unallocated) -> New Simple Volume -> Next -> NTFS -> Finish',
        note: 'Ổ cứng mới xuất xưởng chưa định dạng nên File Explorer chưa hiển thị cho đến khi tạo xong Volume.',
      },
    ],
  },

  'phan-cung-may-tinh/chuong-5': {
    estimatedMinutes: 50,
    images: [
      {
        src: '/images/ol-01/step-5-cai-win10-partition.webp',
        alt: 'Màn hình chọn phân vùng cài đặt Windows 10 chuẩn UEFI GPT',
        caption: 'Quan sát kỹ cột Total Size (GB) tại màn hình Windows 10 Setup để không format nhầm phân vùng dữ liệu D:.',
        width: 800,
        height: 500,
      },
    ],
    codeBlocks: [
      {
        title: 'Kiểm tra Driver & Hệ thống sau khi cài Windows 10 xong',
        badge: 'CMD Win 10',
        code: 'devmgmt.msc        # Đảm bảo 0 dấu chấm than vàng (!)\nsysdm.cpl          # Mở System Properties -> tab System Protection -> Tạo Restore Point\nwinver             # Xác nhận phiên bản Windows 10 Pro/Enterprise 64-bit',
        note: 'Cài đủ phần mềm cơ bản được cấp (UniKey, 7-Zip) và không cài công cụ ngoài bộ cài.',
      },
    ],
  },

  'phan-cung-may-tinh/chuong-6': {
    estimatedMinutes: 30,
    images: [
      {
        src: '/images/ol-01/step-6-may-in-test-page.webp',
        alt: 'Cài đặt và in trang thử nghiệm Print Test Page trên Windows 10',
        caption: 'Kiểm tra dấu tích xanh Set as default printer, xóa lệnh in kẹt và in trang Test Page kiểm tra.',
        width: 800,
        height: 500,
      },
    ],
  },

  'phan-cung-may-tinh/chuong-7': {
    estimatedMinutes: 35,
    images: [
      {
        src: '/images/ol-01/step-7-hwmonitor-nhiet-do.webp',
        alt: 'Kiểm tra nhiệt độ CPU và tình trạng sức khỏe linh kiện bằng HWMonitor',
        caption: 'Kiểm tra nhiệt độ CPU trạng thái nghỉ (< 60°C là đạt chuẩn tốt) và tình trạng ổ cứng SSD bằng CrystalDiskInfo.',
        width: 800,
        height: 500,
      },
    ],
    resources: [
      {
        label: 'Tải Phiếu Kiểm Tra Bàn Máy KTV (.TXT)',
        desc: 'Biểu mẫu checklist nghiệm thu 5 điểm cuối cùng trước khi bàn giao.',
        href: '/resources/phieu-kiem-tra-ban-may-ktv.txt',
        type: 'download',
        badge: 'Checklist KTV',
      },
    ],
  },

  'phan-cung-may-tinh/chuong-8': {
    estimatedMinutes: 60,
    resources: [
      {
        label: 'Mở Phòng Thi Mô Phỏng & Sát Hạch OL-01 (10.0 điểm)',
        desc: 'Làm bài sát hạch 7 bước KTV, bốc đề trắc nghiệm + vấn đáp và in Phiếu nghiệm thu A4.',
        href: '/assessment/phan-cung',
        type: 'lab',
        badge: 'Sát hạch OL-01',
      },
      {
        label: 'Tải Phiếu Kiểm Tra Bàn Máy KTV (.TXT)',
        desc: 'Ôn tập 3 Điểm dừng an toàn trước khi vào phòng máy.',
        href: '/resources/phieu-kiem-tra-ban-may-ktv.txt',
        type: 'download',
        badge: 'Tài liệu thi',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // MÔN 4: MẠNG CĂN BẢN (6 CHƯƠNG)
  // --------------------------------------------------------------------------
  'mang-can-ban/chuong-3': {
    estimatedMinutes: 40,
    images: [
      {
        src: '/images/hsg-02/cable-tia-568ab-standard.svg',
        alt: 'Sơ đồ thứ tự 8 lõi màu chuẩn bấm cáp mạng TIA-568A và TIA-568B',
        caption: 'Bảng màu 8 lõi cáp xoắn đôi chuẩn T568B thông dụng nhất: Trắng Cam - Cam - Trắng Xanh Lá - Xanh Dương - Trắng Xanh Dương - Xanh Lá - Trắng Nâu - Nâu.',
        width: 800,
        height: 450,
      },
      {
        src: '/images/hsg-02/cable-tester-gigabit.svg',
        alt: 'Kiểm tra thông mạch 8 đèn tín hiệu trên máy test cáp mạng RJ45',
        caption: 'Kiểm tra đèn máy Test cáp: Cáp thẳng chuẩn 1-1 đến 8-8 sáng lần lượt và đồng bộ cả 8 chân.',
        width: 800,
        height: 450,
      },
    ],
  },

  'mang-can-ban/chuong-4': {
    estimatedMinutes: 45,
    images: [
      {
        src: '/images/hsg-02/win10-static-ip-config.svg',
        alt: 'Thiết lập địa chỉ IPv4 tĩnh trên Windows 10 Network Connections',
        caption: 'Cấu hình IPv4 tĩnh (Static IP, Subnet Mask, Default Gateway, DNS) trong Control Panel Windows 10.',
        width: 800,
        height: 450,
      },
    ],
    codeBlocks: [
      {
        title: 'Lệnh kiểm tra IP & Subnet Mask thực tế trên Windows 10 CMD',
        badge: 'CMD Win 10',
        code: 'ipconfig /all\n# Kiểm tra IPv4 Address (vd 192.168.1.10), Subnet Mask (255.255.255.0) và Default Gateway',
      },
    ],
  },

  'mang-can-ban/chuong-5': {
    estimatedMinutes: 35,
    codeBlocks: [
      {
        title: 'Bộ lệnh kiểm tra thông mạng ICMP & phân tích đường đi gói tin',
        badge: 'CMD Win 10',
        code: 'ping 127.0.0.1        # Kiểm tra card mạng nội bộ máy tính (Loopback)\nping 192.168.1.1      # Kiểm tra kết nối tới Router/Default Gateway\nping 8.8.8.8 -t       # Kiểm tra kết nối Internet liên tục (Ctrl + C để dừng)\ntracert 8.8.8.8       # Theo dõi từng trạm Router đi ra Internet',
      },
    ],
  },

  'mang-can-ban/chuong-6': {
    estimatedMinutes: 40,
    images: [
      {
        src: '/images/chia-se-file/step-1-private-network.webp',
        alt: 'Bước 1 chuyển kết nối mạng Windows 10 sang chế độ Private Network',
        caption: 'Chia sẻ thư mục LAN trên Windows 10 — Bước 1: Chuyển Profile mạng sang Private Network.',
        width: 800,
        height: 500,
      },
      {
        src: '/images/chia-se-file/step-5-access-shared-folder.webp',
        alt: 'Truy cập thư mục chia sẻ nội bộ bằng hộp thoại Run Win + R gõ \\\\IP',
        caption: 'Dùng tổ hợp Win + R gõ \\\\192.168.1.x để truy cập nhanh thư mục chia sẻ trong phòng máy.',
        width: 800,
        height: 500,
      },
    ],
    codeBlocks: [
      {
        title: 'Xin cấp lại IP DHCP & Kiểm tra DNS trên Windows 10',
        badge: 'CMD Win 10',
        code: 'ipconfig /release\nipconfig /renew\nnslookup phamtiendong.name.vn',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // MÔN 5: THIẾT KẾ VÀ QUẢN TRỊ MẠNG LAN/WAN
  // --------------------------------------------------------------------------
  'thiet-ke-quan-tri-lan-wan/chuong-2': {
    estimatedMinutes: 45,
    codeBlocks: [
      {
        title: 'Cấu hình VLAN & cổng Trunk 802.1Q trên Switch Cisco IOS',
        badge: 'Cisco IOS',
        code: 'Switch(config)# vlan 10\nSwitch(config-vlan)# name PHONG_KETOAN\nSwitch(config)# interface range fa0/1 - 10\nSwitch(config-if-range)# switchport mode access\nSwitch(config-if-range)# switchport access vlan 10\nSwitch(config)# interface gi0/1\nSwitch(config-if)# switchport mode trunk',
        note: 'Cổng nối PC luôn đặt mode access; cổng nối giữa các Switch hoặc lên Router đặt mode trunk.',
      },
    ],
  },
  'thiet-ke-quan-tri-lan-wan/chuong-3': {
    estimatedMinutes: 45,
    images: [
      {
        src: '/images/hsg-02/topology-packet-tracer-vlsm.svg',
        alt: 'Sơ đồ mạng chia Subnet VLSM và định tuyến liên VLAN trên Packet Tracer',
        caption: 'Mô hình Router-on-a-Stick và chia dải mạng con VLSM theo từng phòng ban.',
        width: 800,
        height: 450,
      },
    ],
    codeBlocks: [
      {
        title: 'Cấu hình Sub-interface cho Router-on-a-Stick',
        badge: 'Cisco IOS',
        code: 'Router(config)# interface gi0/0\nRouter(config-if)# no shutdown\nRouter(config)# interface gi0/0.10\nRouter(config-subif)# encapsulation dot1Q 10\nRouter(config-subif)# ip address 192.168.10.1 255.255.255.0',
      },
    ],
  },
  'thiet-ke-quan-tri-lan-wan/chuong-5': {
    estimatedMinutes: 45,
    codeBlocks: [
      {
        title: 'Định tuyến Tĩnh (Static Route) & OSPF đơn vùng',
        badge: 'Cisco IOS',
        code: 'Router(config)# ip route 192.168.20.0 255.255.255.0 10.0.0.2\nRouter(config)# router ospf 1\nRouter(config-router)# network 192.168.10.0 0.0.0.255 area 0',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // MÔN 6: QUẢN TRỊ WINDOWS SERVER / LINUX & ẢO HÓA
  // --------------------------------------------------------------------------
  'quan-tri-windows-linux/chuong-3': {
    estimatedMinutes: 40,
    images: [
      {
        src: '/images/hsg-02/ntfs-security-matrix.svg',
        alt: 'Ma trận phân quyền truy cập thư mục NTFS và Share Permissions',
        caption: 'Nguyên tắc kết hợp phân quyền Share & NTFS: Quyền hiệu lực cuối cùng lấy giao điểm chặt hơn.',
        width: 800,
        height: 450,
      },
    ],
  },
  'quan-tri-windows-linux/chuong-6': {
    estimatedMinutes: 40,
    codeBlocks: [
      {
        title: 'Bộ lệnh quản trị tệp tin & quyền hạn cơ bản trên Ubuntu Linux CLI',
        badge: 'Linux CLI',
        code: 'ls -la                 # Liệt kê đầy đủ tệp ẩn & quyền truy cập\nmkdir -p /srv/share    # Tạo thư mục cha và con cùng lúc\nchmod 750 script.sh    # Cấp quyền rwx cho chủ sở hữu, r-x cho nhóm\nsystemctl status ssh   # Kiểm tra trạng thái dịch vụ SSH Server',
      },
    ],
  },
  'quan-tri-windows-linux/chuong-8': {
    estimatedMinutes: 40,
    codeBlocks: [
      {
        title: 'Cấu hình tường lửa UFW mở cổng dịch vụ an toàn trên Ubuntu Server',
        badge: 'Linux CLI',
        code: 'sudo ufw default deny incoming\nsudo ufw allow 22/tcp     # Mở cổng SSH quản trị từ xa\nsudo ufw allow 80/tcp     # Mở cổng HTTP Web Server\nsudo ufw enable\nsudo ufw status verbose',
      },
    ],
  },
};

function getCourseDefaultResources(courseSlug: string): LessonResourceItem[] {
  if (courseSlug === 'nang-luc-so') {
    return [
      {
        label: 'Tải File Bài Tập Thực Hành Excel (.CSV)',
        desc: 'Thực hành hàm SUM, AVERAGE, MAX, IF, COUNTIF trực tiếp trên Excel.',
        href: '/resources/bai-tap-excel-co-ban.csv',
        type: 'download',
        badge: 'Tài nguyên Excel',
      },
      {
        label: 'Kho Tra cứu Hàm Excel & Phím tắt Windows 10',
        desc: 'Tra nhanh cú pháp và sao chép 1 chạm các phím tắt thông dụng.',
        href: '/tra-cuu',
        type: 'reference',
        badge: 'Tra cứu',
      },
    ];
  }

  if (courseSlug === 'phan-cung-may-tinh' || courseSlug === 'kien-truc-may-tinh') {
    return [
      {
        label: 'Tải Phiếu Kiểm Tra Bàn Máy KTV (.TXT)',
        desc: 'Checklist 3 điểm dừng an toàn & 7 bước nghiệm thu phòng máy chuẩn H510.',
        href: '/resources/phieu-kiem-tra-ban-may-ktv.txt',
        type: 'download',
        badge: 'Checklist KTV',
      },
      {
        label: 'Mở Chuyên Đề OL-01 & Sơ đồ Mainboard H510',
        desc: 'Xem điểm nóng LGA1200, khe RAM DDR4 và mô phỏng đánh giá 10.0 điểm.',
        href: '/courses/ol-01-phan-cung',
        type: 'lab',
        badge: 'Phòng Lab OL-01',
      },
    ];
  }

  return [
    {
      label: 'Luyện Trắc Nghiệm Mạng & Tra Cứu Lỗi Nhanh',
      desc: 'Luyện 25+ câu trắc nghiệm bấm cáp, Subnetting, Windows 10 và tra cứu lỗi.',
      href: '/assessment/mang',
      type: 'lab',
      badge: 'Thực hành Mạng',
    },
    {
      label: 'Kho Lệnh CMD & Phím tắt Windows 10',
      desc: 'Tra cứu nhanh ipconfig, ping, tracert, nslookup và sao chép 1 chạm.',
      href: '/tra-cuu',
      type: 'reference',
      badge: 'Tra cứu',
    },
  ];
}

function getFallbackQuizForCourse(courseSlug: string, lessonSlug: string): QuickQuizQuestion[] {
  if (courseSlug === 'phan-cung-may-tinh' || courseSlug === 'kien-truc-may-tinh') {
    const chNum = Number(lessonSlug.replace(/\D+/g, '')) || 1;
    const start = ((chNum - 1) * 3) % Math.max(1, MCQ_PRACTICAL_BANK.length - 3);
    return MCQ_PRACTICAL_BANK.slice(start, start + 3).map((q) => ({
      id: `${courseSlug}-${lessonSlug}-${q.id}`,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    }));
  }

  if (courseSlug === 'mang-can-ban' || courseSlug === 'thiet-ke-quan-tri-lan-wan' || courseSlug === 'quan-tri-windows-linux') {
    const chNum = Number(lessonSlug.replace(/\D+/g, '')) || 1;
    const start = ((chNum - 1) * 3) % Math.max(1, NETWORK_QUIZ_QUESTIONS.length - 3);
    return NETWORK_QUIZ_QUESTIONS.slice(start, start + 3).map((q) => ({
      id: `${courseSlug}-${lessonSlug}-${q.id}`,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    }));
  }

  return [];
}

export function getLessonExtra(courseSlug: string, lessonSlug: string): LessonExtra {
  const key = `${courseSlug}/${lessonSlug}`;
  const custom = LESSON_EXTRAS[key];
  const defaultResources = getCourseDefaultResources(courseSlug);
  const fallbackQuiz = getFallbackQuizForCourse(courseSlug, lessonSlug);

  return {
    estimatedMinutes: custom?.estimatedMinutes ?? 35,
    codeBlocks: custom?.codeBlocks ?? [],
    shortcuts: custom?.shortcuts ?? [],
    images: custom?.images ?? [],
    resources: custom?.resources && custom.resources.length > 0 ? custom.resources : defaultResources,
    quickQuiz: custom?.quickQuiz && custom.quickQuiz.length > 0 ? custom.quickQuiz : fallbackQuiz,
  };
}
