export interface Chapter {
  slug: string;
  title: string;
  description: string;
}

export type CourseCategory = 'tin-hoc-so' | 'phan-cung' | 'mang' | 'he-thong';
export type CourseLevel = 'Cơ bản' | 'Trung cấp' | 'Nâng cao';

export interface Course {
  slug: string;
  code: string;
  name: string;
  icon: string;
  desc: string;
  subdomain: string;
  category: CourseCategory;
  categoryLabel: string;
  level: CourseLevel;
  estimatedHours: string;
  badgeColor: string;
  chapters: Chapter[];
}

export interface SpecializedTrack {
  slug: string;
  url: string;
  code: string;
  name: string;
  icon: string;
  desc: string;
  category: 'luyen-thi';
  categoryLabel: string;
  level: CourseLevel;
  estimatedHours: string;
  lessonLabel: string;
  ctaLabel: string;
}

export interface UpcomingCurriculumSubject {
  code: string;
  name: string;
  credits: number;
  hours: number;
  categoryLabel: string;
  desc: string;
}

export const COURSES: Course[] = [
  {
    slug: 'nang-luc-so',
    code: 'TCMH02',
    name: 'Năng lực số',
    icon: '💻',
    desc: 'Kỹ năng sử dụng công nghệ số trong học tập, an toàn thông tin và giải quyết công việc',
    subdomain: 'nanglucso',
    category: 'tin-hoc-so',
    categoryLabel: 'Tin học & Năng lực số',
    level: 'Cơ bản',
    estimatedHours: '6 giờ',
    badgeColor: 'bg-accent-50 text-accent-700 border-accent-200',
    chapters: [
      { slug: 'chuong-1', title: 'Chương 1: Tổng quan về Năng lực số', description: 'Khái niệm, các khung năng lực số chuẩn và vai trò trong kỷ nguyên số' },
      { slug: 'chuong-2', title: 'Chương 2: Sử dụng máy tính & Hệ điều hành', description: 'Quản lý tệp tin, phím tắt và tối ưu môi trường làm việc' },
      { slug: 'chuong-3', title: 'Chương 3: Khai thác Internet & Thư điện tử an toàn', description: 'Tìm kiếm nâng cao, gửi nhận email và cộng tác trực tuyến' },
      { slug: 'chuong-4', title: 'Chương 4: An toàn thông tin cá nhân & Đạo đức số', description: 'Mật khẩu mạnh, 2FA, nhận diện lừa đảo mạng và bản quyền' },
      { slug: 'chuong-5', title: 'Chương 5: Bảng tính & Xử lý dữ liệu', description: 'Lập bảng tính, định dạng và các hàm tính toán cơ bản' },
      { slug: 'chuong-6', title: 'Chương 6: Ứng dụng AI trong học tập', description: 'Sử dụng công cụ AI hỗ trợ tìm kiếm tài liệu và tối ưu học tập' },
    ],
  },
  {
    slug: 'kien-truc-may-tinh',
    code: 'TCTH07',
    name: 'Kiến trúc máy tính và Hệ điều hành',
    icon: '🖥️',
    desc: 'Cấu trúc hệ thống phần cứng, bộ vi xử lý và nguyên lý vận hành của hệ điều hành',
    subdomain: 'kientruc',
    category: 'phan-cung',
    categoryLabel: 'Phần cứng & Kiến trúc',
    level: 'Cơ bản',
    estimatedHours: '10 giờ',
    badgeColor: 'bg-primary-50 text-primary-700 border-primary-200',
    chapters: [
      { slug: 'chuong-1', title: 'Chương 1: Lịch sử & Phân loại máy tính', description: 'Các thế hệ máy tính và kiến trúc Von Neumann kinh điển' },
      { slug: 'chuong-2', title: 'Chương 2: Hệ thống số & Mã hóa dữ liệu', description: 'Hệ nhị phân, thập lục phân, mã ASCII và Unicode' },
      { slug: 'chuong-3', title: 'Chương 3: Bộ vi xử lý (CPU) & Chu kỳ lệnh', description: 'Kiến trúc ALU, CU, thanh ghi và chu kỳ Fetch-Decode-Execute' },
      { slug: 'chuong-4', title: 'Chương 4: Hệ thống phân cấp bộ nhớ', description: 'RAM, ROM, Cache L1/L2/L3 và bộ nhớ ảo' },
      { slug: 'chuong-5', title: 'Chương 5: Hệ thống Bus & Giao tiếp I/O', description: 'Bus dữ liệu, địa chỉ, điều khiển và thiết bị ngoại vi' },
      { slug: 'chuong-6', title: 'Chương 6: Tổng quan Hệ điều hành', description: 'Chức năng, kiến trúc nhân Kernel và phân loại HĐH' },
      { slug: 'chuong-7', title: 'Chương 7: Quản lý Tiến trình & Đa nhiệm', description: 'Tiến trình, luồng, thuật toán lập lịch CPU và đồng bộ' },
      { slug: 'chuong-8', title: 'Chương 8: Quản lý Bộ nhớ & Hệ thống tệp', description: 'Phân trang, phân đoạn, cấu trúc NTFS, ext4, FAT32' },
    ],
  },
  {
    slug: 'phan-cung-may-tinh',
    code: 'OL-01',
    name: 'Ôn luyện Nghề: Phần cứng máy tính (OL-01)',
    icon: '🔧',
    desc: 'Quy trình Kỹ thuật viên chuẩn hóa: Cầm tay chỉ việc từ số 0, quy trình 7 bước Nhận - Cứu - Bắt - Sạch - Cài - Thử - Giao',
    subdomain: 'phancung',
    category: 'phan-cung',
    categoryLabel: 'Phần cứng & Thực hành KTV',
    level: 'Trung cấp',
    estimatedHours: '12 giờ',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    chapters: [
      { slug: 'chuong-1', title: 'Bước 1: Tiếp nhận máy & Đọc cấu hình trong 3 phút', description: 'Khám vỏ ngoài, phân loại 4 trạng thái khởi động A/B/C/D và kiểm tra tương thích linh kiện' },
      { slug: 'chuong-2', title: 'Bước 2: Luật Giữ Nồi Cơm — Cứu dữ liệu trước khi đụng vào máy', description: 'Kiểm kê Desktop/Documents, quy tắc COPY không CUT, tuyệt chiêu dùng USB WinPE khi hỏng Win' },
      { slug: 'chuong-3', title: 'Bước 3: Tuyệt chiêu Bắt bệnh 60 giây (5 ca bệnh chiếm 85% thực tế)', description: 'Chữa máy im re, màn hình đen dùng cục tẩy chà chân RAM, lỗi No Bootable Device và quá nhiệt' },
      { slug: 'chuong-4', title: 'Bước 4: Vệ sinh thổi bụi, Tra keo Hạt Đậu Xanh & Lắp đồ nâng cấp', description: 'Giữ cánh quạt khi thổi, tra 1 giọt keo tản nhiệt, 4 cú nhấp chuột Disk Management kích hoạt SSD mới' },
      { slug: 'chuong-5', title: 'Bước 5: Cài Windows đúng ổ C & Sạch bóng chấm than vàng Driver', description: 'Quy tắc nhìn số GB không format nhầm ổ D, kiểm tra Device Manager sạch chấm than, tạo System Restore' },
      { slug: 'chuong-6', title: 'Bước 6: Mẹo sửa máy in 3 cú click & Kiểm tra ngoại vi', description: 'Kiểm tra cáp/giấy, dấu tích xanh Set as default, xóa lệnh kẹt Cancel All Documents, in Test Page' },
      { slug: 'chuong-7', title: 'Bước 7: Nghiệm thu 5 điểm cuối cùng & Lập phiếu bàn giao', description: 'Nhiệt độ CPU < 75°C, dữ liệu nguyên vẹn 100%, Device Manager sạch, dọn bàn sạch và ký phiếu' },
      { slug: 'chuong-8', title: 'Sát hạch Tay nghề: 3 Đề thi thực hành tổng hợp & Rubric 10 điểm', description: 'Thang điểm 10 chuẩn kỹ thuật viên tập sự, 3 Điểm dừng an toàn và mẫu phiếu 10 gạch đầu dòng' },
    ],
  },
  {
    slug: 'mang-can-ban',
    code: 'TCTH08',
    name: 'Mạng căn bản',
    icon: '🌐',
    desc: 'Nền tảng mạng máy tính, mô hình OSI/TCP-IP, địa chỉ IPv4/IPv6 và chia mạng con',
    subdomain: 'mang',
    category: 'mang',
    categoryLabel: 'Mạng máy tính',
    level: 'Cơ bản',
    estimatedHours: '8 giờ',
    badgeColor: 'bg-sky-50 text-sky-800 border-sky-200',
    chapters: [
      { slug: 'chuong-1', title: 'Chương 1: Tổng quan về Mạng máy tính', description: 'Khái niệm, mạng LAN/MAN/WAN và các cấu trúc Topology' },
      { slug: 'chuong-2', title: 'Chương 2: Mô hình tham chiếu OSI & TCP/IP', description: '7 tầng OSI, 4 tầng TCP/IP và quá trình đóng gói dữ liệu' },
      { slug: 'chuong-3', title: 'Chương 3: Cáp mạng & Kỹ thuật bấm cáp', description: 'Cáp xoắn đôi UTP/STP, chuẩn T568A/B và cáp quang' },
      { slug: 'chuong-4', title: 'Chương 4: Địa chỉ IPv4 & Chia mạng con Subnetting', description: 'Các lớp địa chỉ IP A/B/C, Subnet Mask và kỹ thuật chia FLSM' },
      { slug: 'chuong-5', title: 'Chương 5: Thiết bị mạng & Giao thức cơ bản', description: 'Hub, Switch, Router và các giao thức ARP, ICMP (Ping)' },
      { slug: 'chuong-6', title: 'Chương 6: Các dịch vụ mạng nền tảng', description: 'Cấu hình và nguyên lý hoạt động của DHCP, DNS' },
    ],
  },
  {
    slug: 'thiet-ke-quan-tri-lan-wan',
    code: 'TCTH17',
    name: 'Thiết kế và Quản trị mạng LAN/WAN',
    icon: '🏗️',
    desc: 'Mô hình phân cấp 3 tầng Cisco, Switch VLAN, Trunking, VTP, STP, Router on a stick, NAT và VPN',
    subdomain: 'lanwan',
    category: 'mang',
    categoryLabel: 'Mạng máy tính',
    level: 'Nâng cao',
    estimatedHours: '14 giờ',
    badgeColor: 'bg-primary-50 text-primary-700 border-primary-200',
    chapters: [
      { slug: 'chuong-1', title: 'Chương 1: Mô hình thiết kế mạng phân cấp 3 lớp', description: 'Thiết kế lớp Core, Distribution, Access chuẩn Cisco' },
      { slug: 'chuong-2', title: 'Chương 2: Cấu hình Switch, VLAN & Trunking', description: 'Tạo VLAN, gán port Access, chuẩn đóng gói 802.1Q' },
      { slug: 'chuong-3', title: 'Chương 3: Định tuyến liên VLAN (Inter-VLAN)', description: 'Mô hình Router-on-a-Stick và Switch Layer 3' },
      { slug: 'chuong-4', title: 'Chương 4: Chống lặp vòng Spanning Tree (STP)', description: 'Nguyên lý Spanning Tree Protocol, bầu chọn Root Bridge' },
      { slug: 'chuong-5', title: 'Chương 5: Cấu hình Định tuyến Tĩnh & Động OSPF', description: 'Static Route, Default Route và định tuyến động OSPF đơn vùng' },
      { slug: 'chuong-6', title: 'Chương 6: Danh sách kiểm soát truy cập (ACL)', description: 'Standard ACL và Extended ACL kiểm soát bảo mật lưu lượng' },
      { slug: 'chuong-7', title: 'Chương 7: Biên dịch địa chỉ mạng (NAT / PAT)', description: 'Static NAT, Dynamic NAT và Port Address Translation' },
      { slug: 'chuong-8', title: 'Chương 8: Kỹ thuật kết nối WAN & Đường hầm VPN', description: 'Đường truyền diện rộng leased-line và VPN Site-to-Site' },
    ],
  },
  {
    slug: 'quan-tri-windows-linux',
    code: 'TCTH18',
    name: 'Quản trị Windows Server/Linux và Ảo hóa',
    icon: '🖧',
    desc: 'Quản trị dịch vụ mạng AD DS, DNS, DHCP trên Windows Server, máy chủ Linux và nền tảng ảo hóa',
    subdomain: 'winlinux',
    category: 'he-thong',
    categoryLabel: 'Quản trị Hệ thống',
    level: 'Nâng cao',
    estimatedHours: '16 giờ',
    badgeColor: 'bg-slate-100 text-slate-800 border-slate-300',
    chapters: [
      { slug: 'chuong-1', title: 'Chương 1: Tổng quan Hệ điều hành Server', description: 'So sánh Client OS và Server OS, cài đặt Windows Server' },
      { slug: 'chuong-2', title: 'Chương 2: Dịch vụ thư mục Active Directory (AD DS)', description: 'Nâng cấp Domain Controller, tạo Domain Forest' },
      { slug: 'chuong-3', title: 'Chương 3: Quản trị User, Nhóm và Đơn vị OU', description: 'Phân quyền, quản lý tài khoản người dùng và máy tính' },
      { slug: 'chuong-4', title: 'Chương 4: Chính sách nhóm Group Policy (GPO)', description: 'Thiết lập chính sách bảo mật, khóa USB, đặt hình nền tập trung' },
      { slug: 'chuong-5', title: 'Chương 5: Quản trị Dịch vụ mạng DHCP & DNS Server', description: 'Phạm vi cấp phát Scope, Reservation và phân giải tên miền' },
      { slug: 'chuong-6', title: 'Chương 6: Quản trị hệ điều hành Linux CLI', description: 'Lệnh quản lý tập tin, thư mục, tiến trình và người dùng trên Ubuntu' },
      { slug: 'chuong-7', title: 'Chương 7: Triển khai Dịch vụ mạng trên Linux', description: 'Cài đặt SSH, Web Server Nginx/Apache và phân quyền tập tin' },
      { slug: 'chuong-8', title: 'Chương 8: Tường lửa & Bảo mật hệ thống Linux', description: 'Cấu hình UFW / Iptables và giám sát bảo mật hệ thống' },
      { slug: 'chuong-9', title: 'Chương 9: Công nghệ Ảo hóa VMware / Hyper-V', description: 'Khái niệm Hypervisor Type 1, Type 2 và quản lý máy ảo VM' },
      { slug: 'chuong-10', title: 'Chương 10: Sao lưu & Phục hồi thảm họa', description: 'Chiến lược sao lưu 3-2-1, tạo bản chụp Snapshot và Disaster Recovery' },
    ],
  },
];

export const SPECIALIZED_TRACKS: SpecializedTrack[] = [
  {
    slug: 'ol-01-phan-cung',
    url: '/courses/ol-01-phan-cung',
    code: 'OL-01_PHAN_CUNG',
    name: 'Đánh Giá Năng Lực Phần Cứng Máy Tính',
    icon: '🛠️',
    desc: 'Mô phỏng bàn kỹ thuật 7 bước chuẩn Poka-Yoke, 100 câu trắc nghiệm tình huống, 20 câu vấn đáp tại bàn máy, sơ đồ điểm nóng Mainboard H510 và in phiếu nghiệm thu chuẩn A4.',
    category: 'luyen-thi',
    categoryLabel: 'Luyện thi Tay nghề',
    level: 'Trung cấp',
    estimatedHours: '15–180 phút/ca',
    lessonLabel: '7 bước KTV · 100 MCQ · H510 Hotspot',
    ctaLabel: 'Mở Chuyên Đề OL-01 →',
  },
  {
    slug: 'hsg-phan-cung-mang',
    url: '/courses/hsg-phan-cung-mang',
    code: 'HSG-02_PHAN_CUNG_MANG',
    name: 'Ôn Thi Học Sinh Giỏi Phần Cứng & Mạng',
    icon: '🏆',
    desc: 'Bồi dưỡng đội tuyển 04THA3: Tính nhẩm Subnetting IPv4 & VLSM trong 30 giây, phân tích bo mạch H510 & CPU, sa bàn 5 chặng thi công (180–240 phút) và Rubric 100 điểm.',
    category: 'luyen-thi',
    categoryLabel: 'Bồi dưỡng Đội tuyển',
    level: 'Nâng cao',
    estimatedHours: '180–240 phút/sa bàn',
    lessonLabel: 'Subnetting 30s · Sa bàn 5 chặng · 82 câu hỏi',
    ctaLabel: 'Mở Chuyên Đề HSG →',
  },
];

export const THONG_TU_55_ROADMAP: UpcomingCurriculumSubject[] = [
  {
    code: 'TCTH09',
    name: 'Lập trình cơ bản',
    credits: 2,
    hours: 90,
    categoryLabel: 'Lập trình & Thuật toán',
    desc: 'Tư duy thuật toán, biến, câu lệnh điều kiện, vòng lặp và hàm căn bản.',
  },
  {
    code: 'TCTH10',
    name: 'Cơ sở dữ liệu Web',
    credits: 2,
    hours: 90,
    categoryLabel: 'Dữ liệu & SQL',
    desc: 'Thiết kế bảng quan hệ, khóa chính/khóa ngoại và truy vấn SQL thực hành.',
  },
  {
    code: 'TCTH12',
    name: 'Nguyên lý thiết kế',
    credits: 2,
    hours: 90,
    categoryLabel: 'Thiết kế Đồ họa',
    desc: 'Bố cục thị giác, phối màu, typography và tư duy dàn trang truyền thông.',
  },
  {
    code: 'TCTH13',
    name: 'Thiết kế đồ họa với Adobe Photoshop',
    credits: 2,
    hours: 90,
    categoryLabel: 'Thiết kế Đồ họa',
    desc: 'Xử lý ảnh bitmap, tách nền, layer mask, chỉnh màu và ấn phẩm truyền thông.',
  },
  {
    code: 'TCTH14',
    name: 'Thiết kế đồ họa vector với Illustrator',
    credits: 2,
    hours: 90,
    categoryLabel: 'Thiết kế Đồ họa',
    desc: 'Vẽ vector bằng Pen Tool, thiết kế logo, biểu tượng và bộ nhận diện.',
  },
  {
    code: 'TCTH15',
    name: 'Lập trình Web Front-end',
    credits: 2,
    hours: 90,
    categoryLabel: 'Lập trình Web',
    desc: 'Xây dựng giao diện đáp ứng đa thiết bị với HTML5, CSS3 và JavaScript.',
  },
  {
    code: 'TCTH16',
    name: 'Lập trình Web Back-end',
    credits: 2,
    hours: 90,
    categoryLabel: 'Lập trình Web',
    desc: 'Xây dựng API xử lý nghiệp vụ, xác thực người dùng và kết nối cơ sở dữ liệu.',
  },
];
