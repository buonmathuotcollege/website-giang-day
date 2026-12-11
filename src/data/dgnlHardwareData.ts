// ============================================================================
// DỮ LIỆU CHUẨN ĐÁNH GIÁ NĂNG LỰC NGHỀ — PHẦN CỨNG MÁY TÍNH (90 PHÚT)
// Đồng bộ 100% theo bộ hồ sơ chuẩn DGNL (7,0đ Thực hành + 3,0đ Vấn đáp = 10,0đ)
// Chủ sở hữu: CN. Phạm Tiến Đông — Cổng Học Tập & Giảng Dạy CNTT
// ============================================================================

export interface DgnlPracticalTask {
  id: string;
  number: number;
  title: string;
  duration: string;
  criteriaRef: string;
  steps: string[];
  safetyStop?: {
    title: string;
    detail: string;
  };
  tip?: string;
}

export interface DgnlThresholdItem {
  id: string;
  order: number;
  tool: string;
  metric: string;
  passRule: string;
  placeholder: string;
}

export interface DgnlDisqualificationRule {
  id: string;
  code: string;
  title: string;
  detail: string;
}

export interface DgnlRubricCriterion {
  id: 'safety' | 'assembly' | 'osInstall' | 'verification' | 'oral';
  order: number;
  title: string;
  scope: string;
  maxScore: number;
  levels: {
    good: string;
    fair: string;
    pass: string;
    fail: string;
  };
}

export interface DgnlOralQuestion {
  code: string;
  level: 'Đạt' | 'Khá' | 'Tốt';
  score: number;
  question: string;
  answerPoints: string[];
}

export interface DgnlOralTicket {
  id: string;
  code: string;
  label: string;
  questions: [DgnlOralQuestion, DgnlOralQuestion, DgnlOralQuestion];
}

export interface DgnlPartRow {
  id: string;
  order: number;
  name: string;
  specHint: string;
}

export interface DgnlSelfCheckRow {
  id: string;
  order: number;
  label: string;
  noteHint: string;
  needsJudgeSign?: boolean;
}

export const DGNL_META = {
  title: 'Đánh Giá Năng Lực Phần Cứng Máy Tính',
  subtitle: 'Lắp ráp PC, cài Windows 10 và nghiệm thu thông số theo chuẩn phòng máy thực hành.',
  durationMinutes: 90,
  practicalMaxScore: 7.0,
  oralMaxScore: 3.0,
  totalMaxScore: 10.0,
  passScore: 5.0,
  stepUnit: 0.25,
  stuckPenalty: 0.25,
  oralDurationMinutes: 15,
  labSpec: 'Mainboard Intel H510 · CPU LGA1200 · RAM 8GB DDR4 · SSD 128/256GB · VGA GT 730 · Windows 10',
  softwareRequired: ['UniKey', '7-Zip'],
  timezoneRequired: 'UTC+07:00',
  storageKey: 'dgnl_hw_90m_progress',
} as const;

export const DGNL_DISQUALIFICATION_RULES: DgnlDisqualificationRule[] = [
  {
    id: 'dq_electric',
    code: 'a',
    title: 'Mất an toàn điện',
    detail: 'Tháo lắp linh kiện khi chưa rút dây nguồn 220V hoặc tự ý bật nguồn trước Điểm dừng an toàn gây chập cháy.',
  },
  {
    id: 'dq_hardware',
    code: 'b',
    title: 'Làm cong gãy phần cứng',
    detail: 'Cố tình ép ngược làm cong gãy chân Socket CPU, gãy khe RAM hoặc làm rơi vỡ thiết bị.',
  },
  {
    id: 'dq_integrity',
    code: 'c',
    title: 'Cài phần mềm ngoài bộ cài hoặc gian lận số liệu',
    detail: 'Tự ý cài phần mềm ngoài bộ cài được cấp (không cài bản crack), hoặc cố tình khai khống / chép kết quả máy khác.',
  },
];

export const DGNL_STUCK_RULE =
  'Nếu kẹt ở bước kích nguồn/F-Panel hoặc Boot Menu USB tại Nhiệm vụ 2–3, thí sinh được xin Giám khảo hỗ trợ tối đa 01 lần và bị trừ cố định 0,25 điểm trực tiếp tại tiêu chí tương ứng (không hạ bậc thêm trong Rubric).';

export const DGNL_PRACTICAL_TASKS: DgnlPracticalTask[] = [
  {
    id: 'nv1',
    number: 1,
    title: 'Nhận diện linh kiện và kiểm tra tương thích',
    duration: '~10 phút',
    criteriaRef: 'Tiêu chí 2 (chung NV1–2 · 1,50đ)',
    steps: [
      'Sắp xếp linh kiện gọn gàng trên khay, quan sát tem nhãn và tình trạng vật lý bên ngoài (chân cắm, tụ điện, dây cáp).',
      'Ghi hãng sản xuất/mã hiệu và thông số đọc được trên tem (Socket CPU, chuẩn & dung lượng RAM, chuẩn ổ cứng, công suất PSU) vào Bảng 1 Phiếu nghiệm thu.',
      'Đối chiếu chéo giữa Mainboard, CPU, RAM và công suất nguồn PSU rồi ghi kết luận tương thích ở dòng cuối Bảng 1.',
    ],
  },
  {
    id: 'nv2',
    number: 2,
    title: 'Lắp ráp hoàn chỉnh máy tính và kiểm tra BIOS/UEFI',
    duration: '~25 phút',
    criteriaRef: 'Tiêu chí 1 & 2 (An toàn 1,50đ · Lắp ráp 1,50đ)',
    steps: [
      'Lắp CPU, quạt tản nhiệt và thanh RAM lên Mainboard đúng chiều, đúng ngàm khóa chắc chắn.',
      'Cố định Mainboard, bộ nguồn PSU và ổ cứng vào vỏ case đủ ốc vít cơ bản.',
      'Đấu nối đủ dây nguồn 24-pin, nguồn CPU 4/8-pin, dây nguồn & cáp dữ liệu ổ cứng, dây quạt CPU và cụm F-Panel (Power SW, Reset SW, đèn báo); đi dây gọn không chạm cánh quạt.',
      'Kết nối màn hình, bàn phím, chuột và dừng lại báo Giám khảo kiểm tra an toàn trước khi cắm điện 220V.',
      'Bật nguồn vào BIOS/UEFI, kiểm tra nhận đủ CPU, dung lượng RAM và ổ cứng; mời Giám khảo ký nháy trực tiếp.',
    ],
    safetyStop: {
      title: 'ĐIỂM DỪNG AN TOÀN BẮT BUỘC',
      detail: 'Trước khi cắm dây nguồn 220V và bật máy lần đầu, giơ tay báo Giám khảo kiểm tra nhanh giắc nguồn 24-pin, CPU 4/8-pin, ngàm RAM và F-Panel.',
    },
  },
  {
    id: 'nv3',
    number: 3,
    title: 'Cài đặt Windows 10, Driver và 02 phần mềm cơ bản',
    duration: '~40 phút',
    criteriaRef: 'Tiêu chí 3 (2,00đ)',
    steps: [
      'Khởi động từ USB cài đặt theo chế độ UEFI (chọn dòng có tiền tố UEFI: trong Boot Menu).',
      'Chia chuẩn GPT/UEFI tối thiểu 02 phân vùng: ổ C: (≥ 60 GB hoặc 50%–60% SSD) cài sạch Windows 10 64-bit và ổ D: (phần còn lại, định dạng NTFS). Nếu thiếu ổ D: thì vào Disk Management tạo lại.',
      'Cài đủ trình điều khiển (Driver) qua Windows Update hoặc thư mục Tools/DRIVER_CHUAN; kiểm tra Device Manager còn 0 dấu chấm than vàng (!).',
      'Cài đúng 02 phần mềm được cấp (UniKey và 7-Zip), tuyệt đối không cài phần mềm ngoài bộ cài; đặt múi giờ Việt Nam (UTC+07:00) và kiểm tra có mạng, âm thanh.',
    ],
    tip: 'Rút USB ngay sau lần máy khởi động lại đầu tiên. Thiếu ổ D: sẽ bị chặn tối đa 1,25đ ở Tiêu chí 3.',
  },
  {
    id: 'nv4',
    number: 4,
    title: 'Kiểm tra phần cứng theo ngưỡng và bàn giao 5S',
    duration: '~15 phút',
    criteriaRef: 'Tiêu chí 4 (2,00đ)',
    steps: [
      'Mở CPU-Z (tab CPU, Mainboard, Memory) đối chiếu khớp với Bảng 1.',
      'Mở CrystalDiskInfo kiểm tra 2 chỉ tiêu tách riêng: Health đạt Good và nhiệt độ SSD < 60°C (HDD < 50°C).',
      'Mở HWMonitor kiểm tra nhiệt độ CPU không tải (Idle): < 60°C đạt chuẩn; 60–<75°C đạt kèm ghi chú kiểm tra keo/quạt; ≥ 75°C là lỗi.',
      'Mở Device Manager (0 lỗi !), Task Manager (nhận ≥ 90% RAM lắp thực tế) và Disk Management / File Explorer (đủ ổ C: ≥ 60 GB và D: NTFS).',
      'Điền trung thực Bảng 2–3 Phiếu nghiệm thu, vặn đủ ốc đóng nắp case, dọn sạch bàn 5S và giữ màn hình kết quả mời Giám khảo nghiệm thu.',
    ],
  },
];

export const DGNL_HANDOVER_PARTS: DgnlPartRow[] = [
  { id: 'part_main', order: 1, name: 'Mainboard', specHint: 'VD: MSI / ASUS H510M, LGA1200' },
  { id: 'part_cpu', order: 2, name: 'CPU', specHint: 'VD: Intel Core i3/i5 Gen 10, LGA1200' },
  { id: 'part_ram', order: 3, name: 'RAM', specHint: 'VD: 8GB DDR4 Bus 2666/3200' },
  { id: 'part_disk', order: 4, name: 'Ổ cứng (SSD/HDD)', specHint: 'VD: SSD 128GB / 256GB SATA' },
  { id: 'part_psu', order: 5, name: 'Bộ nguồn (PSU)', specHint: 'VD: 400W / 450W ATX' },
  { id: 'part_case', order: 6, name: 'Tản nhiệt & Vỏ case', specHint: 'VD: Quạt stock Intel, vỏ mATX' },
];

export const DGNL_SELF_CHECK_ITEMS: DgnlSelfCheckRow[] = [
  {
    id: 'chk_stop',
    order: 1,
    label: 'Lắp ráp an toàn, Giám khảo đã kiểm tra trước khi cấp nguồn 220V (24-pin, CPU 4/8-pin, RAM, F-Panel)',
    noteHint: 'Ký nháy GK',
    needsJudgeSign: true,
  },
  {
    id: 'chk_bios',
    order: 2,
    label: 'Máy bật nguồn lên hình, vào BIOS/UEFI nhận đủ CPU, RAM, ổ cứng (Giám khảo đã xem)',
    noteHint: 'Ký nháy GK',
    needsJudgeSign: true,
  },
  {
    id: 'chk_win10',
    order: 3,
    label: 'Cài sạch Windows 10 chuẩn UEFI lên ổ C: (≥ 60 GB) và có đủ ổ D: (NTFS)',
    noteHint: 'VD: Win 10 Pro 64-bit',
  },
  {
    id: 'chk_driver',
    order: 4,
    label: 'Cài đủ Driver (Device Manager còn 0 thiết bị báo chấm than vàng !)',
    noteHint: '0 lỗi !',
  },
  {
    id: 'chk_apps',
    order: 5,
    label: 'Cài đủ 02 phần mềm được cấp (UniKey, 7-Zip), đúng múi giờ UTC+07:00, có mạng và âm thanh',
    noteHint: 'UniKey + 7-Zip',
  },
];

export const DGNL_VERIFICATION_THRESHOLDS: DgnlThresholdItem[] = [
  {
    id: 'th_cpuz_cpu',
    order: 1,
    tool: 'CPU-Z (Tab CPU)',
    metric: 'Tên CPU',
    passRule: 'Khớp đúng thông số Bảng 1',
    placeholder: 'VD: Intel Core i5-10400',
  },
  {
    id: 'th_cpuz_main',
    order: 2,
    tool: 'CPU-Z (Tab Mainboard)',
    metric: 'Hãng & Mã Mainboard',
    passRule: 'Khớp đúng thông số Bảng 1',
    placeholder: 'VD: ASUS PRIME H510M-K',
  },
  {
    id: 'th_cpuz_ram',
    order: 3,
    tool: 'CPU-Z (Tab Memory)',
    metric: 'Chuẩn DDR4 & Dung lượng RAM',
    passRule: 'Khớp đúng loại và tổng dung lượng lắp',
    placeholder: 'VD: DDR4 · 8 GBytes',
  },
  {
    id: 'th_cdi_model',
    order: 4,
    tool: 'CrystalDiskInfo',
    metric: 'Tên ổ cứng & Dung lượng',
    passRule: 'Khớp đúng ổ cứng Bảng 1',
    placeholder: 'VD: Kingston SA400 240GB',
  },
  {
    id: 'th_cdi_health',
    order: 5,
    tool: 'CrystalDiskInfo',
    metric: 'Sức khỏe (Health) & Nhiệt độ ổ',
    passRule: 'Health: Good · Nhiệt độ SSD < 60°C (HDD < 50°C)',
    placeholder: 'VD: Good 98% · 38°C',
  },
  {
    id: 'th_hwm_temp',
    order: 6,
    tool: 'HWMonitor',
    metric: 'Nhiệt độ CPU không tải (Idle)',
    passRule: '< 60°C Đạt chuẩn · 60–<75°C Đạt (ghi chú kiểm tra keo/quạt) · ≥ 75°C Lỗi',
    placeholder: 'VD: 42°C (Idle)',
  },
  {
    id: 'th_devmgr',
    order: 7,
    tool: 'Device Manager',
    metric: 'Số thiết bị báo dấu ! vàng',
    passRule: 'Đạt: 0 lỗi chấm than vàng',
    placeholder: 'VD: 0 lỗi',
  },
  {
    id: 'th_taskmgr',
    order: 8,
    tool: 'Task Manager',
    metric: 'Dung lượng RAM Windows nhận',
    passRule: 'Đạt ≥ 90% dung lượng lắp (VD: ≥ 7,5 GB / 8 GB)',
    placeholder: 'VD: 7,8 GB / 8,0 GB',
  },
  {
    id: 'th_diskmgr',
    order: 9,
    tool: 'Disk Management / File Explorer',
    metric: 'Phân vùng ổ đĩa C: và D:',
    passRule: 'Đủ 02 phân vùng: C: ≥ 60 GB và D: NTFS',
    placeholder: 'VD: C: 100 GB · D: 123 GB NTFS',
  },
];

export const DGNL_RUBRIC_CRITERIA: DgnlRubricCriterion[] = [
  {
    id: 'safety',
    order: 1,
    title: 'Quy trình tháo lắp và an toàn thiết bị',
    scope: 'Quan sát xuyên suốt',
    maxScore: 1.5,
    levels: {
      good: '1,30–1,50đ: Rút nguồn 220V khi tháo lắp, báo Điểm dừng an toàn trước khi bật máy; thao tác thuần thục, đi dây gọn, giữ bàn sạch 5S.',
      fair: '1,05–<1,30đ: Rút nguồn 220V và qua Điểm dừng an toàn; lắp chắc chắn, thao tác và bố trí dây hợp lý.',
      pass: '0,75–<1,05đ: Giữ an toàn điện cơ bản, vặn đủ ốc linh kiện đã lắp và dọn sạch bàn 5S; thao tác còn chậm nhưng an toàn.',
      fail: '< 0,75đ (hoặc Liệt): Vi phạm an toàn điện, tự bật nguồn trước Điểm dừng hoặc thao tác gây nguy cơ hỏng linh kiện.',
    },
  },
  {
    id: 'assembly',
    order: 2,
    title: 'Nhận diện linh kiện, lắp ráp và kiểm tra BIOS/UEFI',
    scope: 'Nhiệm vụ 1 & 2',
    maxScore: 1.5,
    levels: {
      good: '1,30–1,50đ: Nhận diện và kết luận tương thích đúng Bảng 1; lắp ráp chắc chắn, lên hình vào BIOS nhận đủ thiết bị.',
      fair: '1,05–<1,30đ: Nhận diện được các linh kiện chính; máy lên hình vào BIOS/UEFI nhận thiết bị (có thể tự chỉnh nhẹ cáp/RAM).',
      pass: '0,75–<1,05đ: Nhận diện phần lớn linh kiện cơ bản; lắp lên nguồn vào BIOS (xin gỡ kẹt 1 lần trừ cố định 0,25đ).',
      fail: '< 0,75đ: Không nhận diện được linh kiện chính; lắp sai chiều/lỏng dây dẫn đến máy không lên nguồn hoặc không vào BIOS.',
    },
  },
  {
    id: 'osInstall',
    order: 3,
    title: 'Cài đặt Windows 10, Driver và 02 phần mềm cơ bản',
    scope: 'Nhiệm vụ 3',
    maxScore: 2.0,
    levels: {
      good: '1,75–2,00đ: Boot USB UEFI, cài sạch Win 10 trên ổ C: (≥ 60 GB) và đủ ổ D: (NTFS); 0 lỗi ! driver, đủ UniKey & 7-Zip, đúng UTC+07:00.',
      fair: '1,40–<1,75đ: Boot UEFI, vào Desktop, đủ 2 ổ C:/D: (kể cả tự chia lại ổ D: qua Disk Management); đủ driver chính và 02 phần mềm.',
      pass: '1,00–<1,40đ: Cài được Win 10 vào Desktop VÀ cài tối thiểu 01 phần mềm được cấp cùng mạng/âm thanh/múi giờ cơ bản (thiếu ổ D: tối đa 1,25đ).',
      fail: '< 1,00đ (hoặc Liệt): Không cài được Windows 10 vào màn hình chính dù đã hỗ trợ, hoặc tự ý cài phần mềm ngoài bộ cài.',
    },
  },
  {
    id: 'verification',
    order: 4,
    title: 'Kiểm tra phần cứng theo ngưỡng và Phiếu bàn giao',
    scope: 'Nhiệm vụ 4',
    maxScore: 2.0,
    levels: {
      good: '1,75–2,00đ: Mở đúng công cụ (CPU-Z, CrystalDiskInfo, HWMonitor, Disk Management...); đối chiếu đủ ngưỡng và ghi đầy đủ Bảng 1–3.',
      fair: '1,40–<1,75đ: Mở được công cụ chính, xác nhận ngưỡng cơ bản (nhiệt độ, ổ cứng, C:/D:) và ghi tương đối đủ Phiếu nghiệm thu.',
      pass: '1,00–<1,40đ: Biết mở công cụ cơ bản, kiểm tra được 02 phân vùng C:/D: và điền các thông tin chính lên Phiếu.',
      fail: '< 1,00đ: Không biết mở công cụ kiểm tra, ghi nhầm phần lớn số liệu do thao tác yếu, hoặc không nộp Phiếu nghiệm thu.',
    },
  },
  {
    id: 'oral',
    order: 5,
    title: 'Vấn đáp tình huống thực tế (01 mã đề · 3 câu)',
    scope: 'Câu 1 Đạt · Câu 2 Khá · Câu 3 Tốt',
    maxScore: 3.0,
    levels: {
      good: '2,55–3,00đ: Trả lời đúng trọng tâm cả 3 câu (Đạt – Khá – Tốt); thể hiện rõ tư duy khoanh vùng kỹ thuật và an toàn nghề nghiệp.',
      fair: '2,10–<2,55đ: Trả lời trọn vẹn Câu 1 (1,0đ) và Câu 2 (1,0đ), nêu được hướng xử lý hợp lý ở Câu 3 (0,25–0,50đ).',
      pass: '1,50–<2,10đ: Trả lời đúng Câu 1 (1,0đ) và tối thiểu nửa ý Câu 2 hoặc Câu 3 (tổng ≥ 1,50đ); giữ vững nguyên tắc an toàn.',
      fail: '< 1,50đ: Tổng điểm 3 câu dưới 1,50đ hoặc đưa ra cách xử lý sai gây nguy cơ hỏng thiết bị / mất an toàn điện / xóa dữ liệu khách.',
    },
  },
];

export const DGNL_EDGE_CASE_NOTES: string[] = [
  'Chấm từng tiêu chí theo bước 0,25 điểm. Thí sinh ĐẠT khi tổng ≥ 5,00đ và không phạm Điểm liệt (Tốt: 8,50–10,00đ · Khá: 7,00–8,25đ · Đạt: 5,00–6,75đ).',
  'Xin hỗ trợ gỡ kẹt (tối đa 01 lần ở NV2 hoặc NV3): trừ cố định 0,25đ tại tiêu chí tương ứng, không hạ bậc thêm.',
  'Cài xong Win 10 nhưng thiếu ổ D: Tiêu chí 3 tối đa 1,25đ (khung Đạt), không xếp Khá/Tốt.',
  'Đủ C:/D: nhưng Device Manager còn 1–2 dấu ! phụ (vẫn có mạng, âm thanh, độ phân giải): Tiêu chí 3 chấm cận dưới Khá (1,50đ); thiếu driver chính chấm mức Đạt (1,00–1,25đ).',
];

export const DGNL_ORAL_TICKETS: DgnlOralTicket[] = [
  {
    id: 'de-01',
    code: '01',
    label: 'Mã đề 01',
    questions: [
      {
        code: 'D01',
        level: 'Đạt',
        score: 1.0,
        question: 'Trước khi mở nắp thùng máy để tháo lắp hoặc vệ sinh linh kiện, em phải làm thao tác an toàn điện và chống tĩnh điện nào đầu tiên?',
        answerPoints: [
          'Tắt hẳn máy tính và rút hoàn toàn dây nguồn 220V ra khỏi ổ cắm điện (an toàn điện — 0,5đ).',
          'Bấm giữ nút nguồn 3–5 giây để xả điện dư trong tụ; đeo vòng chống tĩnh điện (hoặc chạm tay vào phần vỏ kim loại tiếp địa / khung case để xả tĩnh điện — 0,5đ).',
        ],
      },
      {
        code: 'K01',
        level: 'Khá',
        score: 1.0,
        question: 'Lắp ráp xong máy tính, bấm nút nguồn thấy quạt nguồn và quạt CPU vẫn quay nhưng màn hình đen, báo "No Signal". Nêu các bước kiểm tra cơ bản đầu tiên em sẽ làm.',
        answerPoints: [
          'Kiểm tra dây tín hiệu màn hình (HDMI/VGA) đã cắm chặt và cắm đúng cổng xuất hình chưa (cổng Mainboard hay cổng card rời) (0,5đ).',
          'Tắt máy, rút điện 220V, tháo RAM dùng gôm trắng chà sạch nhẹ chân đồng rồi lắp lại thật chắc nghe tiếng "tách" ở hai đầu (0,5đ).',
        ],
      },
      {
        code: 'T01',
        level: 'Tốt',
        score: 1.0,
        question: 'Khách nhờ lắp bộ máy dùng CPU Intel Core i5-10400F trên Mainboard H510 nhưng không dùng card đồ họa rời. Máy có xuất được hình ra màn hình không, vì sao?',
        answerPoints: [
          'Máy không lên hình được vì CPU có chữ F ở cuối là dòng không có chip đồ họa tích hợp (iGPU) bên trong (0,5đ).',
          'Bắt buộc phải lắp thêm card đồ họa rời (VGA) và cắm dây tín hiệu màn hình vào cổng trên card rời mới lên hình (0,5đ).',
        ],
      },
    ],
  },
  {
    id: 'de-02',
    code: '02',
    label: 'Mã đề 02',
    questions: [
      {
        code: 'D02',
        level: 'Đạt',
        score: 1.0,
        question: 'Khi cầm thanh RAM hoặc Bo mạch chủ (Mainboard) trên tay để lắp vào máy, em nên cầm vào vị trí nào và tránh chạm vào đâu?',
        answerPoints: [
          'Cầm nhẹ nhàng vào hai cạnh bên hoặc viền mép của thanh RAM / bo mạch (0,5đ).',
          'Tránh chạm trực tiếp tay vào hàng chân đồng màu vàng hoặc các mạch, tụ điện nhỏ (0,5đ).',
        ],
      },
      {
        code: 'K02',
        level: 'Khá',
        score: 1.0,
        question: 'Máy tính vừa lắp xong, bấm nút nguồn nhưng máy hoàn toàn im lặng, không có đèn báo, quạt nguồn không quay. Em kiểm tra những gì theo thứ tự từ ngoài vào trong?',
        answerPoints: [
          'Bên ngoài: kiểm tra ổ điện, dây nguồn cắm chặt chưa và công tắc I/O phía sau bộ nguồn PSU đã bật sang vị trí I (On) chưa (0,5đ).',
          'Bên trong (sau khi rút điện): kiểm tra dây nút nguồn (Power SW) trên cụm F-Panel có cắm đúng chân không và dây nguồn 24-pin có lỏng không (0,5đ).',
        ],
      },
      {
        code: 'T02',
        level: 'Tốt',
        score: 1.0,
        question: 'Khách báo máy văn phòng đang dùng bỗng chạy rất chậm và hay bị treo đơ. Mở CrystalDiskInfo thấy ổ cứng báo màu vàng "Caution". Em kết luận gì và tư vấn khách ra sao?',
        answerPoints: [
          'Kết luận: ổ cứng đang có cảnh báo suy giảm sức khỏe (chỉ số SMART bất thường / có thể phát sinh bad sector), tiềm ẩn nguy cơ mất dữ liệu nếu tiếp tục dùng lâu dài (0,5đ).',
          'Tư vấn: ưu tiên sao lưu toàn bộ dữ liệu quan trọng ra nơi an toàn ngay, sau đó thay ổ cứng SSD mới để hệ thống ổn định lâu dài (0,5đ).',
        ],
      },
    ],
  },
  {
    id: 'de-03',
    code: '03',
    label: 'Mã đề 03',
    questions: [
      {
        code: 'D03',
        level: 'Đạt',
        score: 1.0,
        question: 'Khi đấu nối bộ nguồn (PSU) vào Mainboard máy tính để bàn, có 02 đầu dây nguồn chính bắt buộc phải cắm để máy chạy được. Đó là 2 đầu dây nào?',
        answerPoints: [
          'Đầu dây nguồn to 24-pin (ATX) cấp nguồn cho toàn bộ Mainboard (0,5đ).',
          'Đầu dây nguồn 4-pin hoặc 8-pin (CPU) nằm gần khu vực bộ vi xử lý để cấp điện cho CPU (0,5đ).',
        ],
      },
      {
        code: 'K03',
        level: 'Khá',
        score: 1.0,
        question: 'Khách hàng mang thanh RAM DDR3 đến yêu cầu lắp nâng cấp cho máy tính đang dùng Mainboard chỉ hỗ trợ DDR4. Em xử lý và giải thích với khách như thế nào?',
        answerPoints: [
          'Không cố ấn lắp vào khe vì khác chuẩn chân cắm và vị trí rãnh khuyết, cố ép sẽ làm gãy khe hoặc chập cháy (0,5đ).',
          'Giải thích rõ Mainboard chỉ dùng được RAM DDR4 và tư vấn khách đổi hoặc mua đúng thanh RAM chuẩn DDR4 (0,5đ).',
        ],
      },
      {
        code: 'T03',
        level: 'Tốt',
        score: 1.0,
        question: 'Khi cài Windows 10 trên máy tính đời mới (CPU Intel Gen 11 trở lên), trong BIOS vẫn thấy tên ổ SSD nhưng bước chọn ổ đĩa cài đặt lại trống trơn. Em kiểm tra mục quản lý ổ cứng trong BIOS (Storage / Intel VMD hoặc chế độ RAID/AHCI) như thế nào để bộ cài nhận lại ổ đĩa?',
        answerPoints: [
          'Nguyên nhân thường do bộ điều khiển lưu trữ mới trong BIOS (Intel VMD hoặc chế độ RAID) đang bật nên bộ cài Windows 10 mặc định chưa có driver đọc ổ cứng (0,5đ).',
          'Vào BIOS tìm mục Storage / VMD Controller tắt VMD (hoặc chuyển từ RAID sang AHCI), bấm F10 lưu khởi động lại để cài bình thường (hoặc nạp thêm driver Intel VMD từ USB) (0,5đ).',
        ],
      },
    ],
  },
  {
    id: 'de-04',
    code: '04',
    label: 'Mã đề 04',
    questions: [
      {
        code: 'D04',
        level: 'Đạt',
        score: 1.0,
        question: 'Khách muốn nâng cấp ổ cứng SSD cho máy chạy nhanh hơn. Em phân biệt nhanh điểm khác nhau bên ngoài và cách lắp giữa SSD SATA 2.5 inch và SSD M.2?',
        answerPoints: [
          'SSD SATA 2.5 inch: dạng hộp chữ nhật, bắt vào khay vỏ case và phải cắm 2 dây gồm dây nguồn và dây dữ liệu SATA (0,5đ).',
          'SSD M.2: dạng thanh nhỏ gọn, cắm thẳng vào khe M.2 trên Mainboard và bắt 1 ốc cố định, không cần đi dây (0,5đ).',
        ],
      },
      {
        code: 'K04',
        level: 'Khá',
        score: 1.0,
        question: 'Máy tính có 2 khe RAM, hiện đang lắp 1 thanh 8GB DDR4 bus 3200. Khách muốn lắp thêm 1 thanh 8GB nữa. Em cần lưu ý chọn thông số nào của thanh RAM mới để máy chạy ổn định?',
        answerPoints: [
          'Bắt buộc chọn đúng chuẩn DDR4 để lắp vừa khe trên Mainboard (0,5đ).',
          'Ưu tiên chọn cùng dung lượng (8GB) và cùng tốc độ bus (3200 MHz) để hệ thống chạy đồng bộ, ổn định (không bắt buộc đọc thuật ngữ Dual Channel) (0,5đ).',
        ],
      },
      {
        code: 'T04',
        level: 'Tốt',
        score: 1.0,
        question: 'Mỗi lần rút phích điện qua đêm rồi bật lại, đồng hồ Windows bị quay về năm cũ và máy dừng ở màn hình đen báo bấm phím F1 mới chạy tiếp. Nguyên nhân và cách khắc phục?',
        answerPoints: [
          'Nguyên nhân: hết pin CMOS (viên pin tròn CR2032 3V trên Mainboard) làm máy không lưu được ngày giờ và cài đặt BIOS khi mất điện (0,5đ).',
          'Khắc phục: tắt máy rút điện, thay viên pin CR2032 mới đúng chiều mặt chữ (+) ngửa lên trên, sau đó vào BIOS chỉnh lại ngày giờ và lưu F10 (0,5đ).',
        ],
      },
    ],
  },
  {
    id: 'de-05',
    code: '05',
    label: 'Mã đề 05',
    questions: [
      {
        code: 'D05',
        level: 'Đạt',
        score: 1.0,
        question: 'Khi ấn thanh RAM vào khe nhưng thấy cứng, lệch không vào hết ngàm, em có nên dùng lực mạnh ấn xuống không? Em cần kiểm tra lại gì?',
        answerPoints: [
          'Tuyệt đối không dùng lực mạnh ấn xuống vì dễ làm gãy khe cắm hoặc hỏng chân đồng (0,5đ).',
          'Kiểm tra xem 2 lẫy khóa hai đầu khe đã mở hết chưa và đối chiếu đúng chiều rãnh khuyết lệch của thanh RAM (0,5đ).',
        ],
      },
      {
        code: 'K05',
        level: 'Khá',
        score: 1.0,
        question: 'Khi thực tập viên được giao cài lại Windows cho một máy tính văn phòng có sẵn dữ liệu cũ trên ổ đĩa, em có tự ý xóa hết các ổ đĩa để cài luôn không? Cần làm gì trước?',
        answerPoints: [
          'Không tự ý xóa hay format ổ đĩa; phải hỏi xác nhận lại với kỹ thuật viên chính hoặc khách hàng xem trên máy có dữ liệu cần sao lưu trước không (0,5đ).',
          'Khi cài đặt Windows trên ổ C:, kiểm tra kỹ dung lượng và tên nhãn phân vùng (Label) để xác định đúng phân vùng C: cần format, tuyệt đối giữ nguyên ổ D: chứa dữ liệu (0,5đ).',
        ],
      },
      {
        code: 'T05',
        level: 'Tốt',
        score: 1.0,
        question: 'Khi cắm USB cài Windows 10 lên máy có ổ SSD định dạng chuẩn GPT (UEFI), nếu ở Boot Menu chọn nhầm dòng khởi động chế độ Legacy cũ thì bộ cài báo lỗi không cài được lên phân vùng GPT ("Windows cannot be installed to this disk... GPT partition style"). Giải thích nguyên nhân và cách chọn lại đúng chuẩn?',
        answerPoints: [
          'Nguyên nhân: ổ SSD đang dùng chuẩn phân vùng GPT (của UEFI), trong khi USB lại khởi động ở chế độ Legacy/MBR cũ (chọn nhầm dòng không có "UEFI:" trong Boot Menu hoặc USB tạo chưa hỗ trợ UEFI) (0,5đ).',
          'Cách xử lý: khởi động lại vào Boot Menu chọn đúng dòng khởi động USB có tiền tố "UEFI:", hoặc tạo lại USB chuẩn UEFI/GPT (không xóa chuyển ổ GPT sang MBR nếu ổ đang có dữ liệu cần giữ) (0,5đ).',
        ],
      },
    ],
  },
  {
    id: 'de-06',
    code: '06',
    label: 'Mã đề 06',
    questions: [
      {
        code: 'D06',
        level: 'Đạt',
        score: 1.0,
        question: 'Khi cắm USB cài Windows 10 vào máy, bật nguồn lên nhưng máy cứ chạy thẳng vào Windows cũ mà không vào bộ cài USB. Em xử lý thế nào?',
        answerPoints: [
          'Khởi động lại máy, bấm phím tắt gọi bảng chọn Boot Menu (F8, F9 cho máy HP, F11, F12 hoặc Esc tùy hãng máy) rồi chọn đúng tên USB (0,5đ).',
          'Đảm bảo USB đã được tạo đúng chuẩn UEFI; nếu chưa thấy hiện USB, thử cắm sang cổng USB phía sau thùng máy hoặc kiểm tra thứ tự Boot/UEFI trong BIOS (0,5đ).',
        ],
      },
      {
        code: 'K06',
        level: 'Khá',
        score: 1.0,
        question: 'Khi chọn mua CPU mới lắp cho một Mainboard có sẵn của khách, thông số đầu tiên cần kiểm tra để lắp vừa là gì? Nêu 01 ví dụ minh họa.',
        answerPoints: [
          'Kiểm tra chuẩn Socket (đế cắm) của CPU và Mainboard phải khớp giống nhau (0,5đ).',
          'Kiểm tra thêm thông tin hãng xem Mainboard có hỗ trợ đời CPU đó không; nêu được ví dụ như CPU Core i3/i5 Gen 10 và Mainboard H510 cùng dùng Socket LGA 1200 (0,5đ).',
        ],
      },
      {
        code: 'T06',
        level: 'Tốt',
        score: 1.0,
        question: 'Đang sử dụng máy hoặc chạy ứng dụng nặng thì máy tính sập nguồn tắt phụp đột ngột (không hiện màn hình xanh), sờ bộ nguồn PSU rất nóng hoặc phải rút điện chờ một lúc mới bật lại được. Em khoanh vùng nguyên nhân nào và giới hạn xử lý của thực tập viên tới đâu?',
        answerPoints: [
          'Nguyên nhân phần cứng phổ biến: bộ nguồn PSU yếu/sụt áp khi tải, quạt nguồn PSU kẹt bụi không quay, hoặc CPU quá nhiệt khiến hệ thống tự ngắt bảo vệ (0,5đ).',
          'Xử lý đúng vai trò tập sự: kiểm tra nhiệt độ CPU bằng HWMonitor, kiểm tra quạt tản nhiệt/quạt nguồn và vệ sinh bụi; tuyệt đối không tự mở vỏ hộp nguồn PSU để sửa mạch điện cao áp, báo kỹ thuật viên chính test thay thử nguồn mới (0,5đ).',
        ],
      },
    ],
  },
  {
    id: 'de-07',
    code: '07',
    label: 'Mã đề 07',
    questions: [
      {
        code: 'D07',
        level: 'Đạt',
        score: 1.0,
        question: 'Sau khi cài xong Windows, máy không vào được mạng và màn hình bị phóng to, mờ bất thường. Máy đang thiếu gì và em mở đâu để kiểm tra?',
        answerPoints: [
          'Nguyên nhân phổ biến là máy bị thiếu trình điều khiển (Driver) card mạng và card màn hình (0,5đ).',
          'Mở Device Manager kiểm tra mục có dấu chấm than màu vàng, rồi cập nhật qua Windows Update hoặc cài thêm đúng bộ Driver chuẩn của máy (0,5đ).',
        ],
      },
      {
        code: 'K07',
        level: 'Khá',
        score: 1.0,
        question: 'Khi bật thùng máy có gắn loa nhỏ (loa bíp), máy phát ra tiếng kêu "bíp" dài liên tục và màn hình không lên hình. Đó là dấu hiệu lỗi gì và em xử lý thế nào?',
        answerPoints: [
          'Thường là dấu hiệu lỗi nhận diện RAM (chân RAM bám bụi, ô-xi hóa hoặc cắm chưa chặt); tùy chuẩn BIOS (AMI/Award) tiếng bíp liên tục/dài cũng có thể liên quan đến card đồ họa (VGA) hoặc nguồn cấp (0,5đ).',
          'Tắt máy rút điện 220V, tháo RAM chà sạch nhẹ chân đồng bằng gôm trắng, quét bụi khe cắm rồi lắp chắc lại; nếu vẫn kêu thì kiểm tra tiếp từng khe RAM, dây nguồn hoặc VGA rời (0,5đ).',
        ],
      },
      {
        code: 'T07',
        level: 'Tốt',
        score: 1.0,
        question: 'Một bộ máy lắp sẵn 02 thanh RAM 4GB DDR4 giống nhau (tổng 8GB), nhưng khi mở Windows (Task Manager) chỉ thấy nhận 4GB (hoặc 3,9GB usable). Em nêu các nguyên nhân kỹ thuật thường gặp và cách kiểm tra từng bước?',
        answerPoints: [
          'Nguyên nhân: 01 thanh RAM cắm chưa vào hết ngàm, chân đồng hoặc khe RAM bị bụi bẩn, hỏng 01 thanh RAM hoặc lỗi khe RAM trên Mainboard (cũng có thể cài nhầm Windows 32-bit chỉ nhận dưới 4GB) (0,5đ).',
          'Cách kiểm tra: xem Windows là 64-bit hay 32-bit; sau đó tắt máy rút điện, vệ sinh chân RAM rồi thử cắm từng thanh vào từng khe riêng biệt để xác định lỗi do thanh RAM hay do khe Mainboard, đối chiếu lại trong BIOS/CPU-Z (0,5đ).',
        ],
      },
    ],
  },
  {
    id: 'de-08',
    code: '08',
    label: 'Mã đề 08',
    questions: [
      {
        code: 'D08',
        level: 'Đạt',
        score: 1.0,
        question: 'Sau khi lắp ráp và cài đặt xong, khách muốn xem lại tên CPU, Mainboard, dung lượng RAM trên máy có đúng như phiếu không. Em mở công cụ nào cho khách xem?',
        answerPoints: [
          'Mở phần mềm CPU-Z (trong thư mục Tools) kiểm tra đầy đủ 3 tab: CPU, Mainboard và Memory (nêu đúng đủ 3 tab CPU-Z vẫn đạt trọn 1,0đ) (0,5đ).',
          'Hoặc mở công cụ có sẵn của Windows như System Information (gõ lệnh msinfo32 — xem được CPU, Mainboard/BaseBoard và RAM) để đối chiếu công khai (0,5đ).',
        ],
      },
      {
        code: 'K08',
        level: 'Khá',
        score: 1.0,
        question: 'Khi lắp quạt tản nhiệt CPU, có bạn bôi keo tản nhiệt kín mặt CPU và tràn ra cả viền nhựa xung quanh. Cách làm đó đúng hay sai, và tra keo chuẩn như thế nào?',
        answerPoints: [
          'Cách làm đó là sai vì lớp keo quá dày làm giảm hiệu quả truyền nhiệt từ CPU sang đế tản nhiệt, đồng thời dễ tràn ra làm bẩn chân socket và khu vực mạch xung quanh (0,5đ).',
          'Cách chuẩn: lau sạch keo cũ, chỉ bơm 01 chấm nhỏ bằng hạt đậu xanh ở giữa lưng CPU rồi đặt tản nhiệt ép thẳng xuống, siết ốc đều tay (0,5đ).',
        ],
      },
      {
        code: 'T08',
        level: 'Tốt',
        score: 1.0,
        question: 'Máy tính bật nguồn vẫn hiện logo Mainboard bình thường nhưng đến bước vào Windows thì bị treo xoay vòng mãi hoặc báo lỗi màn hình xanh ("Inaccessible Boot Device" / không tìm thấy ổ khởi động). Em kiểm tra những gì trong BIOS và cáp kết nối trước khi cài lại Win?',
        answerPoints: [
          'Kiểm tra thứ tự ưu tiên khởi động (Boot Priority) trong BIOS xem đã chọn đúng ổ SSD chứa Windows lên đầu chưa; kiểm tra chuẩn Boot (UEFI/Legacy) và chế độ ổ cứng (AHCI / RAID / Intel VMD) có bị lệch không (0,5đ).',
          'Nếu BIOS không thấy tên SSD, tắt máy rút điện 220V kiểm tra lại cáp nguồn và cáp dữ liệu SATA (hoặc ốc giữ khe M.2) đã cắm chặt chưa trước khi kết luận lỗi hệ điều hành (0,5đ).',
        ],
      },
    ],
  },
  {
    id: 'de-09',
    code: '09',
    label: 'Mã đề 09',
    questions: [
      {
        code: 'D09',
        level: 'Đạt',
        score: 1.0,
        question: 'Trước khi đóng nắp thùng máy bàn giao cho khách, vì sao kỹ thuật viên phải vặn đủ ốc giữ linh kiện và dọn sạch bàn làm việc?',
        answerPoints: [
          'Vặn đủ ốc giúp bộ nguồn, ổ cứng, card màn hình chắc chắn, không bị rung lắc tuột khe khi vận chuyển máy (0,5đ).',
          'Dọn sạch bàn (nguyên tắc 5S) giúp tránh rơi sót ốc vít kim loại vào mainboard gây chập cháy và tạo tác phong gọn gàng (0,5đ).',
        ],
      },
      {
        code: 'K09',
        level: 'Khá',
        score: 1.0,
        question: 'Mở phần mềm HWMonitor kiểm tra máy vừa lắp ở trạng thái không tải (Idle), thấy nhiệt độ CPU vọt lên từ 75°C trở lên (ví dụ 80°C – 95°C) và quạt quay rất ồn. Em phán đoán nguyên nhân và cách xử lý?',
        answerPoints: [
          'Nguyên nhân: lắp quạt tản nhiệt bị kênh/lỏng chân, quên tra keo tản nhiệt hoặc quên bóc miếng nilon bảo vệ ở đáy tản nhiệt (0,5đ).',
          'Xử lý: tắt máy rút điện, tháo tản nhiệt kiểm tra mặt keo, bóc nilon nếu có và lắp lại chắc đều các chân/ngàm rồi đo lại nhiệt độ về mức bình thường (< 60°C) (0,5đ).',
        ],
      },
      {
        code: 'T09',
        level: 'Tốt',
        score: 1.0,
        question: 'Khách mang thùng máy cũ (Mainboard H81 hỗ trợ DDR3, ổ cứng cơ HDD 500GB, 1 thanh RAM 4GB) hỏi muốn nâng cấp tiết kiệm để chạy Windows 10 mượt hơn, nhưng lại định tự mua thanh RAM DDR4 8GB và ổ SSD M.2 NVMe về gắn thêm. Em kiểm tra tính tương thích giúp khách và tư vấn phương án nâng cấp đúng kỹ thuật là gì?',
        answerPoints: [
          'Giải thích rõ không tương thích: Mainboard H81 chỉ hỗ trợ RAM chuẩn DDR3 (không lắp vừa DDR4) và phổ biến không có khe cắm SSD M.2 NVMe tốc độ cao (0,5đ).',
          'Tư vấn nâng cấp đúng chuẩn và tiết kiệm: lắp thêm 01 ổ SSD chuẩn SATA 2.5 inch để cài Windows 10 (giữ HDD cũ chứa dữ liệu) và lắp thêm 01 thanh RAM DDR3 nâng lên tổng 8GB (0,5đ).',
        ],
      },
    ],
  },
  {
    id: 'de-10',
    code: '10',
    label: 'Mã đề 10',
    questions: [
      {
        code: 'D10',
        level: 'Đạt',
        score: 1.0,
        question: 'Bật máy tính thấy thùng máy sáng đèn chạy bình thường nhưng màn hình tối đen hoặc di chuột không nhận. Những bước kiểm tra bên ngoài đầu tiên em làm là gì?',
        answerPoints: [
          'Kiểm tra công tắc màn hình đã bật chưa, dây nguồn và dây cáp màn hình (HDMI/VGA) đã cắm chặt chưa (0,5đ).',
          'Kiểm tra đầu dây USB chuột/bàn phím xem có lỏng không hoặc đổi sang cắm thử cổng USB khác ở phía sau máy (0,5đ).',
        ],
      },
      {
        code: 'K10',
        level: 'Khá',
        score: 1.0,
        question: 'Sau khi hoàn thành lắp ráp và cài đặt máy tính, trước khi mời khách hoặc quản lý kiểm tra ký biên bản bàn giao, em cần tự kiểm tra nhanh những hạng mục cơ bản nào?',
        answerPoints: [
          'Gồm 06 hạng mục: (1) Vỏ máy lắp đủ ốc, dây gọn; (2) Vào Windows 10 ổn định, đủ 2 ổ C:/D:; (3) Có mạng và âm thanh; (4) Device Manager sạch lỗi chấm than vàng; (5) Đã kiểm tra thông số/nhiệt độ bằng CPU-Z, HWMonitor; (6) Đã dọn sạch bàn làm việc 5S.',
          'Quy định chấm: nêu đúng tối thiểu 04 trong 06 ý bất kỳ đạt trọn 1,0 điểm (mỗi ý đúng 0,25đ).',
        ],
      },
      {
        code: 'T10',
        level: 'Tốt',
        score: 1.0,
        question: 'Khi bật nguồn thấy quạt nguồn và quạt CPU quay nhưng màn hình tối đen báo "No Signal". Em kết hợp kiểm tra đèn CapsLock/NumLock trên bàn phím (hoặc tiếng loa bíp) như thế nào để phân biệt máy đã chạy qua khâu tự kiểm tra phần cứng (POST) chưa, và nêu hướng xử lý cho cả 2 trường hợp?',
        answerPoints: [
          'Bấm thử phím CapsLock hoặc NumLock trên bàn phím có dây (hoặc nghe tiếng bíp): nếu đèn bật tắt đổi trạng thái bình thường → máy đã qua POST và vào hệ thống, tập trung kiểm tra cáp HDMI/VGA, màn hình và cổng xuất hình trên VGA rời/Mainboard (0,5đ).',
          'Nếu đèn phím đứng im không phản hồi (hoặc bíp báo lỗi) → máy chưa qua POST; tắt máy rút nguồn 220V kiểm tra lại thanh RAM, đầu dây nguồn CPU 4/8-pin, nguồn 24-pin và Mainboard (0,5đ).',
        ],
      },
    ],
  },
];
