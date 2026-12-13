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
    images: [
      {
        src: '/images/lessons/win10-file-explorer-extensions.svg',
        alt: 'Bật File name extensions trong File Explorer Windows 10 để thấy rõ đuôi tệp tin',
        caption: 'Mở File Explorer Windows 10 → tab View → tích "File name extensions" để nhận diện tệp thật và phát hiện tệp đuôi kép giả mạo (.pdf.exe).',
        width: 880,
        height: 480,
      },
      {
        src: '/images/lessons/win10-task-manager-end-task.svg',
        alt: 'Mở Task Manager Windows 10 bằng Ctrl + Shift + Esc và bấm End task tắt ứng dụng treo',
        caption: 'Khi ứng dụng bị đơ (Not responding), bấm Ctrl + Shift + Esc mở Task Manager → chọn ứng dụng → bấm End task thay vì tắt ngang nút nguồn.',
        width: 880,
        height: 460,
      },
    ],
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
    images: [
      {
        src: '/images/lessons/phishing-url-check.svg',
        alt: 'Cách phân biệt tên miền chính chủ facebook.com và tên miền giả mạo lừa đảo Phishing',
        caption: 'Luôn đọc phần tên miền gốc ngay trước dấu gạch chéo đầu tiên (/) để tránh bấm vào đường link giả mạo đánh cắp tài khoản.',
        width: 880,
        height: 420,
      },
      {
        src: '/images/lessons/security-2fa-key.webp',
        alt: 'Khóa bảo mật xác thực 2 yếu tố 2FA bảo vệ tài khoản trực tuyến',
        caption: 'Thiết bị và ứng dụng xác thực 2 bước (2FA) giúp chặn kẻ xấu đăng nhập ngay cả khi bị lộ mật khẩu.',
        width: 960,
        height: 625,
      },
    ],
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
    images: [
      {
        src: '/images/lessons/excel-formulas-practice.webp',
        alt: 'Bảng điểm thực hành trên Microsoft Excel Windows 10 với các hàm SUM, AVERAGE và IF',
        caption: 'Minh họa nhập công thức trên Microsoft Excel (Windows 10): thanh công thức hiển thị =SUM(C2:C4), kết hợp hàm AVERAGE và IF xét Đậu/Rớt.',
        width: 1200,
        height: 675,
      },
    ],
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
        label: 'Bài tập Excel (.csv)',
        desc: 'Bảng điểm và bảng kê thiết bị thực hành hàm SUM, AVERAGE, MAX, IF.',
        href: '/resources/bai-tap-excel-co-ban.csv',
        type: 'download',
        badge: 'Bài tập',
      },
      {
        label: 'Đáp án Excel (.csv)',
        desc: 'Đáp án đối chiếu từng hàm để tự kiểm tra.',
        href: '/resources/ket-qua-excel-co-ban.csv',
        type: 'download',
        badge: 'Đáp án',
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
  // MÔN 2: KIẾN TRÚC MÁY TÍNH & HỆ ĐIỀU HÀNH
  // --------------------------------------------------------------------------
  'kien-truc-may-tinh/chuong-1': {
    estimatedMinutes: 35,
    images: [
      {
        src: '/images/ol-01/main-h510.webp',
        alt: 'Bo mạch chủ thực tế Intel H510 kết nối CPU, RAM, ổ cứng và các cổng vào ra',
        caption: 'Bo mạch chủ Intel H510 — nơi kết nối toàn bộ khối xử lý (CPU), bộ nhớ (RAM) và thiết bị vào/ra theo kiến trúc máy tính hiện đại.',
        width: 800,
        height: 500,
      },
    ],
  },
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
  'kien-truc-may-tinh/chuong-3': {
    estimatedMinutes: 40,
    images: [
      {
        src: '/images/lessons/cpu-intel-core-lga.webp',
        alt: 'Bộ vi xử lý Intel Core i5 đặt cạnh đế cắm Socket LGA trên bo mạch chủ',
        caption: 'Bộ vi xử lý Intel Core i5 và đế cắm Socket LGA (chú ý dấu tam giác định vị ở góc dưới bên trái CPU để lắp đúng chiều, không làm cong chân socket).',
        width: 960,
        height: 550,
      },
      {
        src: '/images/ol-01/intel-cooler.webp',
        alt: 'Quạt tản nhiệt Intel tiêu chuẩn làm mát cho bộ vi xử lý CPU',
        caption: 'Quạt tản nhiệt Intel (Stock Cooler) gắn trực tiếp lên lưng CPU để duy trì nhiệt độ ổn định khi xử lý lệnh.',
        width: 800,
        height: 500,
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
  'kien-truc-may-tinh/chuong-5': {
    estimatedMinutes: 35,
    images: [
      {
        src: '/images/ol-01/vga-gt730.webp',
        alt: 'Card đồ họa rời NVIDIA GeForce GT 730 giao tiếp qua khe PCIe x16',
        caption: 'Card đồ họa NVIDIA GeForce GT 730 giao tiếp với CPU qua tuyến Bus tốc độ cao PCI Express (PCIe x16).',
        width: 800,
        height: 500,
      },
      {
        src: '/images/ol-01/sata-cable.webp',
        alt: 'Cáp tín hiệu SATA III kết nối dữ liệu giữa ổ cứng SSD và bo mạch chủ',
        caption: 'Cáp dữ liệu SATA III (đầu chữ L chống cắm ngược) truyền dữ liệu giữa ổ cứng SSD và bo mạch chủ.',
        width: 800,
        height: 500,
      },
    ],
  },
  'kien-truc-may-tinh/chuong-6': {
    estimatedMinutes: 35,
    images: [
      {
        src: '/images/lessons/win10-task-manager-end-task.svg',
        alt: 'Giao diện Task Manager Windows 10 minh họa cách hệ điều hành giám sát CPU, RAM và ứng dụng',
        caption: 'Hệ điều hành Windows 10 phân bổ CPU, RAM và ổ đĩa cho từng ứng dụng — theo dõi trực tiếp trong Task Manager.',
        width: 880,
        height: 460,
      },
    ],
  },
  'kien-truc-may-tinh/chuong-8': {
    estimatedMinutes: 40,
    images: [
      {
        src: '/images/ol-01/step-5-cai-win10-partition.webp',
        alt: 'Quản lý phân vùng ổ cứng NTFS và chuẩn GPT khi cài đặt Windows 10',
        caption: 'Chia và định dạng phân vùng NTFS trên chuẩn ổ đĩa GPT trong màn hình thiết lập Windows 10.',
        width: 800,
        height: 500,
      },
    ],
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
        label: 'Phiếu kiểm tra bàn máy KTV (.txt)',
        desc: 'Checklist 3 điểm dừng an toàn và 7 bước nghiệm thu chuẩn H510.',
        href: '/resources/phieu-kiem-tra-ban-may-ktv.txt',
        type: 'download',
        badge: 'Checklist',
      },
      {
        label: 'Sơ đồ điểm nóng Mainboard H510',
        desc: 'Xem điểm nóng LGA1200, khe RAM DDR4, ATX 24-pin, F_PANEL.',
        href: '/assessment/phan-cung',
        type: 'lab',
        badge: 'H510',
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
      {
        src: '/images/ol-01/vga-gt730.webp',
        alt: 'Card đồ họa NVIDIA GeForce GT 730 kiểm tra tín hiệu xuất hình',
        caption: 'Kiểm tra dây màn hình đã cắm đúng cổng card rời GT 730 (tránh cắm nhầm lên cổng bo mạch chủ).',
        width: 800,
        height: 500,
      },
      {
        src: '/images/ol-01/pin-cmos.webp',
        alt: 'Viên pin CMOS CR2032 lưu thiết lập ngày giờ và BIOS trên bo mạch chủ',
        caption: 'Pin CMOS CR2032: thay pin mới khi máy liên tục bị sai ngày giờ hoặc reset thiết lập BIOS sau khi rút điện.',
        width: 800,
        height: 500,
      },
    ],
    resources: [
      {
        label: 'Tra cứu lỗi phần cứng H510 & DDR4',
        desc: 'Bắt bệnh nhanh theo triệu chứng.',
        href: '/assessment/mang',
        type: 'reference',
        badge: 'Tra cứu',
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
      {
        src: '/images/ol-01/wire-24pin-atx.webp',
        alt: 'Đầu dây nguồn chính ATX 24-pin cấp điện cho bo mạch chủ',
        caption: 'Cắm chặt đầu nguồn chính ATX 24-pin cho tới khi ngàm khóa khớp vào khe trên bo mạch chủ.',
        width: 800,
        height: 500,
      },
      {
        src: '/images/ol-01/wire-8pin-cpu.webp',
        alt: 'Đầu dây nguồn phụ CPU 4+4 pin (8-pin ATX12V) cấp điện cho bộ vi xử lý',
        caption: 'Không quên cắm đầu dây nguồn phụ CPU (4+4 pin) ở góc trên bo mạch chủ — thiếu dây này quạt quay nhưng máy không lên hình.',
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
        label: 'Phiếu kiểm tra bàn máy KTV (.txt)',
        desc: 'Biểu mẫu nghiệm thu 5 điểm trước khi bàn giao.',
        href: '/resources/phieu-kiem-tra-ban-may-ktv.txt',
        type: 'download',
        badge: 'Checklist',
      },
    ],
  },

  'phan-cung-may-tinh/chuong-8': {
    estimatedMinutes: 60,
    images: [
      {
        src: '/images/ol-01/workflow-thao-may.webp',
        alt: 'Quy trình tháo máy tính theo thứ tự an toàn kỹ thuật',
        caption: 'Sơ đồ thứ tự tháo linh kiện an toàn trước khi vệ sinh và kiểm tra phần cứng.',
        width: 800,
        height: 500,
      },
      {
        src: '/images/ol-01/workflow-lap-may.webp',
        alt: 'Quy trình lắp ráp hoàn chỉnh thùng máy tính chuẩn kỹ thuật viên',
        caption: 'Sơ đồ thứ tự lắp ráp thùng máy hoàn chỉnh trước khi kiểm tra 3 điểm dừng an toàn.',
        width: 800,
        height: 500,
      },
    ],
    resources: [
      {
        label: 'Mở phòng thi mô phỏng phần cứng',
        desc: 'Làm bài sát hạch 7 bước KTV và in phiếu A4.',
        href: '/assessment/phan-cung',
        type: 'lab',
        badge: 'Sát hạch',
      },
      {
        label: 'Phiếu kiểm tra bàn máy KTV (.txt)',
        desc: 'Ôn tập 3 điểm dừng an toàn trước khi vào phòng máy.',
        href: '/resources/phieu-kiem-tra-ban-may-ktv.txt',
        type: 'download',
        badge: 'Tài liệu',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // MÔN 4: MẠNG CĂN BẢN (6 CHƯƠNG)
  // --------------------------------------------------------------------------
  'mang-can-ban/chuong-1': {
    estimatedMinutes: 35,
    images: [
      {
        src: '/images/lessons/rack-switch-patch-panel.webp',
        alt: 'Tủ mạng thực tế gồm Patch Panel, Switch Ethernet và Router kết nối mạng LAN',
        caption: 'Hệ thống tủ mạng LAN thực tế với bảng đấu nối (Patch Panel), Switch chia cổng và Router kết nối ra ngoài Internet.',
        width: 960,
        height: 720,
      },
    ],
  },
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
        src: '/images/lessons/rj45-crimping-kit.webp',
        alt: 'Bộ dụng cụ bấm cáp mạng thực tế gồm kìm bấm RJ45, dao tuốt vỏ và máy test cáp NS-468',
        caption: 'Bộ dụng cụ thi công cáp mạng thực tế: kìm bấm hạt RJ45, dụng cụ tuốt vỏ cáp và máy test đèn thông mạch 8 lõi.',
        width: 960,
        height: 720,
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
    images: [
      {
        src: '/images/lessons/cisco-switch-28port.webp',
        alt: 'Thiết bị chuyển mạch Cisco Switch 28 cổng Gigabit dùng trong mạng nội bộ LAN',
        caption: 'Switch 28 cổng Gigabit Ethernet kết nối các máy tính trong cùng mạng nội bộ (LAN).',
        width: 960,
        height: 720,
      },
      {
        src: '/images/hsg-02/system-full-acceptance-ping.svg',
        alt: 'Minh họa lệnh ping kiểm tra thông mạng và độ trễ gói tin ICMP trên Windows 10 CMD',
        caption: 'Kiểm tra thông mạng bằng lệnh ping trên Windows 10 CMD: nhận phản hồi Reply from... kèm TTL là kết nối thành công.',
        width: 800,
        height: 450,
      },
    ],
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
        src: '/images/chia-se-file/step-2-advanced-sharing.webp',
        alt: 'Bật Network Discovery và File and Printer Sharing trên Windows 10',
        caption: 'Bước 2: Bật Turn on network discovery và File and printer sharing trong Advanced sharing settings.',
        width: 800,
        height: 500,
      },
      {
        src: '/images/chia-se-file/step-5-access-shared-folder.webp',
        alt: 'Truy cập thư mục chia sẻ nội bộ bằng hộp thoại Run Win + R gõ \\\\IP',
        caption: 'Dùng tổ hợp Win + R gõ \\\\192.168.1.x để truy cập nhanh thư mục chia sẻ trong mạng nội bộ.',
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
  'thiet-ke-quan-tri-lan-wan/chuong-1': {
    estimatedMinutes: 40,
    images: [
      {
        src: '/images/lessons/rack-switch-patch-panel.webp',
        alt: 'Tủ Rack đấu nối Switch và Router trong hạ tầng mạng doanh nghiệp',
        caption: 'Hạ tầng tủ mạng thực tế tổ chức gọn gàng theo lớp Access (Switch/Patch Panel) và lớp định tuyến (Router).',
        width: 960,
        height: 720,
      },
    ],
  },
  'thiet-ke-quan-tri-lan-wan/chuong-2': {
    estimatedMinutes: 45,
    images: [
      {
        src: '/images/lessons/cisco-switch-28port.webp',
        alt: 'Switch Cisco Managed 28 cổng hỗ trợ cấu hình VLAN và cổng Trunk 802.1Q',
        caption: 'Switch Managed hỗ trợ chia VLAN theo phòng ban (cổng Access) và gộp nhiều VLAN qua cổng Trunk.',
        width: 960,
        height: 720,
      },
    ],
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
      {
        src: '/images/chia-se-file/step-4-security-tab-ntfs.webp',
        alt: 'Cửa sổ tab Security phân quyền NTFS trên Windows 10',
        caption: 'Thiết lập quyền đọc/ghi chi tiết cho từng nhóm người dùng tại tab Security (NTFS Permissions).',
        width: 800,
        height: 500,
      },
    ],
  },
  'quan-tri-windows-linux/chuong-6': {
    estimatedMinutes: 40,
    images: [
      {
        src: '/images/lessons/linux-bash-terminal.webp',
        alt: 'Giao diện cửa sổ dòng lệnh Linux Bash Terminal thực thi lệnh cat và chmod',
        caption: 'Thao tác trực tiếp trên cửa sổ dòng lệnh Linux Terminal (xem tệp với cat, cấp quyền thực thi bằng chmod).',
        width: 667,
        height: 464,
      },
    ],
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
  'quan-tri-windows-linux/chuong-9': {
    estimatedMinutes: 40,
    images: [
      {
        src: '/images/lessons/virtualbox-ubuntu-vm.webp',
        alt: 'Phần mềm ảo hóa VirtualBox đang chạy máy ảo Ubuntu Linux song song với cấu hình RAM và CPU ảo',
        caption: 'Giao diện quản trị máy ảo VirtualBox: cấp phát CPU, RAM, ổ đĩa ảo để chạy song song nhiều hệ điều hành (Windows Server, Ubuntu Linux) trên 1 máy thật.',
        width: 960,
        height: 540,
      },
    ],
  },
};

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
  const fallbackQuiz = getFallbackQuizForCourse(courseSlug, lessonSlug);

  return {
    estimatedMinutes: custom?.estimatedMinutes ?? 35,
    codeBlocks: custom?.codeBlocks ?? [],
    shortcuts: custom?.shortcuts ?? [],
    images: custom?.images ?? [],
    resources: custom?.resources ?? [],
    quickQuiz: custom?.quickQuiz && custom.quickQuiz.length > 0 ? custom.quickQuiz : fallbackQuiz,
  };
}
