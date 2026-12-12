/**
 * BỘ ENGINE TRI THỨC CỤC BỘ & PHÒNG THỦ GEOLOCATION CHO CHATBOT CNTT
 * Website: phamtiendong.name.vn - CN. Phạm Tiến Đông
 * 
 * Mục tiêu:
 * 1. Phản hồi tức thì (5ms) cho các câu hỏi thực hành nghề phổ biến nhất của học sinh 9+3.
 * 2. Triệt tiêu hoàn toàn lỗi 400 "User location is not supported" của Google Gemini khi
 *    Cloudflare Worker chạy tại các node quốc tế (Hong Kong, roaming, private DNS).
 * 3. Chuẩn hóa 100% phong cách sư phạm AGENTS.md (ngắn gọn, ví von đời thường, KTV chuẩn mực).
 */

function removeAccents(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase();
}

export function matchKnowledge(rawQuery: string, history: any[] = []): string | null {
  if (!rawQuery || typeof rawQuery !== 'string') return null;
  let q = rawQuery.trim().toLowerCase();
  let qNoAccent = removeAccents(q);

  // Câu yêu cầu giải thích lại / đào sâu nối tiếp hội thoại -> luôn chuyển Gemini AI xử lý theo ngữ cảnh
  if (
    /^(giai thich de|noi de hieu|vi du cu the|cho vi du|giai thich lai|noi ngan gon hon|chi tiet hon)/i.test(
      qNoAccent
    )
  ) {
    return null;
  }

  // KẾ THỪA NGỮ CẢNH TỪ LỊCH SỬ HỘI THOẠI TRONG PHIÊN (SESSION MEMORY)
  // Chỉ ghép ngữ cảnh khi câu hỏi thực sự là câu hỏi nối tiếp mơ hồ (không có chủ ngữ/chủ đề riêng)
  if (Array.isArray(history) && history.length > 0) {
    const recentText = history.slice(-2).map((h: any) => String(h.text || h.content || '')).join(' ').toLowerCase();
    const recentNoAccent = removeAccents(recentText);

    const isVagueFollowUp = /\b(con|vay con|the con|o dau|phim gi|phim nao|nut nao|nut gi)\b/.test(qNoAccent) && qNoAccent.length < 30;
    const hasOwnTopic = /chuan a|chuan b|568|ram|ssd|hdd|ip|mang|win|excel|word|cpu|vga|pin|keo|fpanel|bios|boot|router|switch/i.test(qNoAccent);

    if (isVagueFollowUp && !hasOwnTopic) {
      if (recentNoAccent.includes('asus') && !qNoAccent.includes('msi') && !qNoAccent.includes('winnfox')) {
        qNoAccent += ' asus';
      } else if (recentNoAccent.includes('msi') && !qNoAccent.includes('asus') && !qNoAccent.includes('winnfox')) {
        qNoAccent += ' msi';
      } else if ((recentNoAccent.includes('winnfox') || recentNoAccent.includes('winfox')) && !qNoAccent.includes('asus')) {
        qNoAccent += ' winnfox';
      }
    }
  }

  // =========================================================================
  // 0. QUY CHUẨN ĐÁNH GIÁ NĂNG LỰC PHẦN CỨNG 90 PHÚT (0 QUOTA GEMINI)
  // =========================================================================

  // 9 NGƯỠNG NGHIỆM THU PHẦN CỨNG (NHIỆM VỤ 4)
  if (
    qNoAccent.includes('9 nguong') ||
    qNoAccent.includes('nguong nghiem thu') ||
    qNoAccent.includes('nguong nhiet do') ||
    qNoAccent.includes('nhiet do cpu idle') ||
    qNoAccent.includes('nguong dat phan cung')
  ) {
    return [
      'Tóm tắt 9 ngưỡng nghiệm thu phần cứng chuẩn phòng máy (Nhiệm vụ 4):',
      '• **CPU-Z (3 tab CPU / Mainboard / Memory):** Đọc tên CPU, mã Mainboard, chuẩn DDR4 & dung lượng RAM khớp đúng Bảng 1.',
      '• **CrystalDiskInfo (tách 2 chỉ tiêu):** Sức khỏe (Health) đạt **Good** và nhiệt độ **SSD < 60°C** (ổ cơ HDD **< 50°C**).',
      '• **HWMonitor (CPU Idle):** **< 60°C** đạt chuẩn · **60–<75°C** vẫn tick Đạt nhưng ghi chú kiểm tra keo/quạt · **≥ 75°C** là Lỗi.',
      '• **Windows:** `Device Manager` còn **0 lỗi ! vàng**, `Task Manager` nhận **≥ 90% RAM** (VD ≥ 7,5 GB/8 GB), đủ 2 ổ **C: ≥ 60 GB** và **D: NTFS**.'
    ].join('\n');
  }

  // 3 LỖI ĐIỂM LIỆT
  if (
    qNoAccent.includes('diem liet') ||
    qNoAccent.includes('loi liet') ||
    qNoAccent.includes('0 diem thuc hanh')
  ) {
    return [
      '3 lỗi Điểm liệt trong bài đánh giá năng lực phần cứng (0 điểm Thực hành → KHÔNG ĐẠT):',
      '• **(a) Mất an toàn điện:** Tháo lắp linh kiện khi chưa rút dây nguồn 220V hoặc tự ý bật nguồn trước **Điểm dừng an toàn** gây chập cháy.',
      '• **(b) Hỏng thiết bị do ép lực:** Cố tình ép ngược làm cong gãy chân Socket CPU, gãy khe RAM hoặc làm rơi vỡ linh kiện.',
      '• **(c) Phần mềm ngoài & Gian lận:** Tự ý cài phần mềm ngoài bộ cài được cấp (không cài bản crack), hoặc khai khống / chép số liệu máy khác.'
    ].join('\n');
  }

  // QUY ĐỊNH GỠ KẸT TRỪ 0,25Đ
  if (
    qNoAccent.includes('go ket') ||
    qNoAccent.includes('tru 0,25') ||
    qNoAccent.includes('tru 0.25') ||
    (qNoAccent.includes('ho tro') && (qNoAccent.includes('nv2') || qNoAccent.includes('nv3') || qNoAccent.includes('tru may diem') || qNoAccent.includes('tru diem')))
  ) {
    return [
      'Quy định xin hỗ trợ gỡ kẹt khi thực hành (Nhiệm vụ 2–3):',
      '• Nếu bị kẹt ở bước **kích nguồn / F-Panel** (NV2) hoặc **Boot Menu USB** (NV3), bạn được xin Giám khảo hỗ trợ tối đa **01 lần**.',
      '• Mức trừ cố định là **0,25 điểm** trừ trực tiếp tại tiêu chí tương ứng trên Phiếu chấm, **không bị hạ bậc thêm** trong Rubric.'
    ].join('\n');
  }

  // CẤU TRÚC ĐỀ DGNL 90 PHÚT & 2 PHẦN MỀM HỢP LỆ
  if (
    qNoAccent.includes('dgnl') ||
    qNoAccent.includes('cau truc de phan cung') ||
    qNoAccent.includes('thang diem phan cung') ||
    qNoAccent.includes('phan mem duoc cap') ||
    qNoAccent.includes('90 phut')
  ) {
    return [
      'Cấu trúc bài Đánh giá năng lực Phần cứng Máy tính (90 phút · Thang 10,0):',
      '• **Thực hành trực tiếp (7,0đ):** An toàn tháo lắp (1,5đ) · Nhận diện, lắp ráp & BIOS (1,5đ) · Cài Windows 10 UEFI (`C: ≥ 60 GB`, `D: NTFS`), Driver & đúng 02 phần mềm **UniKey, 7-Zip**, múi giờ `UTC+07:00` (2,0đ) · Đo 9 ngưỡng & Phiếu bàn giao (2,0đ).',
      '• **Vấn đáp (3,0đ · tối đa 15 phút):** Bốc ngẫu nhiên 1 trong 10 mã đề (có hoàn lại), gồm 3 câu phân hóa **Đạt – Khá – Tốt** (1,0đ/câu).',
      '• **Ngưỡng xếp loại:** ĐẠT khi tổng **≥ 5,00đ** và không phạm Điểm liệt (Tốt: 8,5–10 · Khá: 7,0–8,25 · Đạt: 5,0–6,75).'
    ].join('\n');
  }

  // =========================================================================
  // 1. PHÍM BOOT USB & PHÍM VÀO BIOS CÁC DÒNG BO MẠCH & MÁY TÍNH
  // =========================================================================

  // SO SÁNH 3 DÒNG MAINBOARD
  if (qNoAccent.includes('so sanh main') || (qNoAccent.includes('asus') && qNoAccent.includes('msi') && qNoAccent.includes('winnfox'))) {
    return [
      'So sánh nhanh 3 bo mạch chủ Intel H510 phòng máy:',
      '• **ASUS H510M-K:** Phím boot **F8**, chất lượng linh kiện bền bỉ, BIOS tiếng Việt trực quan.',
      '• **MSI H510M-A PRO:** Phím boot **F11**, có 4 đèn **EZ Debug LED** báo lỗi thông minh (CPU-DRAM-VGA-BOOT).',
      '• **WINNFOX H510G:** Phím boot **F11**, bo mạch tối giản, bắt buộc cắm loa Buzzer bíp để chẩn đoán sự cố.',
      '\n![Bảng so sánh 3 dòng bo mạch chủ ASUS - MSI - WINNFOX H510](/images/ol-01/main-h510-compare.webp)'
    ].join('\n');
  }

  // ASUS
  if ((qNoAccent.includes('boot') || qNoAccent.includes('usb') || qNoAccent.includes('bios') || qNoAccent.includes('main')) && qNoAccent.includes('asus')) {
    return [
      'Phím tắt Boot USB và BIOS của bo mạch chủ **ASUS** (chuẩn H510M-K):',
      '• **Phím Boot Menu (chọn USB Boot):** Bấm phím **F8** liên tục ngay khi vừa bật nguồn.',
      '• **Phím vào BIOS:** Bấm phím **Delete (Del)** hoặc **F2**.',
      '⚠️ *Lưu ý KTV phòng thực hành:* Tuyệt đối không bấm phím F11 (F11 là của MSI, bấm trên main ASUS sẽ không lên Boot Menu).',
      '\n![Bo mạch chủ ASUS Prime H510M-K phòng máy](/images/ol-01/main-asus-h510.webp)'
    ].join('\n');
  }

  // MSI
  if ((qNoAccent.includes('boot') || qNoAccent.includes('usb') || qNoAccent.includes('bios') || qNoAccent.includes('main')) && qNoAccent.includes('msi')) {
    return [
      'Phím tắt Boot USB và BIOS của bo mạch chủ **MSI** (chuẩn H510M-A PRO):',
      '• **Phím Boot Menu (chọn USB Boot):** Bấm phím **F11** liên tục ngay khi vừa bật nguồn.',
      '• **Phím vào BIOS:** Bấm phím **Delete (Del)**.',
      '💡 *Mẹo KTV:* Khi máy không lên hình, nhìn ngay cụm 4 đèn **EZ Debug LED** ở góc trên bo mạch (CPU - DRAM - VGA - BOOT) để khoanh vùng bệnh ngay.',
      '\n![Bo mạch chủ MSI H510M-A PRO với 4 đèn EZ Debug](/images/ol-01/main-h510.webp)'
    ].join('\n');
  }

  // WINNFOX
  if ((qNoAccent.includes('boot') || qNoAccent.includes('usb') || qNoAccent.includes('bios') || qNoAccent.includes('main')) && (qNoAccent.includes('winnfox') || qNoAccent.includes('winfox'))) {
    return [
      'Phím tắt Boot USB và BIOS của bo mạch chủ **WINNFOX** (chuẩn H510G):',
      '• **Phím Boot Menu (chọn USB Boot):** Bấm phím **F11** (hoặc **F7** ở một số bản AMI BIOS).',
      '• **Phím vào BIOS:** Bấm phím **Delete (Del)**.',
      '⚠️ *Lưu ý KTV:* Bo mạch Winnfox không có đèn debug, bắt buộc phải cắm **Loa Buzzer (Loa bíp)** vào chân J_SPEAKER để nghe mã tiếng bíp chẩn đoán lỗi.',
      '\n![Bo mạch chủ WINNFOX H510G phòng thực hành](/images/ol-01/main-winnfox-h510.webp)'
    ].join('\n');
  }

  // GIGABYTE
  if ((qNoAccent.includes('boot') || qNoAccent.includes('usb') || qNoAccent.includes('bios')) && (qNoAccent.includes('gigabyte') || qNoAccent.includes('giga'))) {
    return [
      'Phím tắt Boot USB và BIOS của bo mạch chủ **GIGABYTE**:',
      '• **Phím Boot Menu (chọn USB Boot):** Bấm phím **F12** liên tục khi bật máy.',
      '• **Phím vào BIOS:** Bấm phím **Delete (Del)**.'
    ].join('\n');
  }

  // DELL
  if ((qNoAccent.includes('boot') || qNoAccent.includes('usb') || qNoAccent.includes('bios')) && qNoAccent.includes('dell')) {
    return [
      'Phím tắt máy bộ và laptop **DELL**:',
      '• **Phím Boot Menu:** Bấm phím **F12** liên tục khi bật máy.',
      '• **Phím vào BIOS:** Bấm phím **F2**.'
    ].join('\n');
  }

  // HP
  if ((qNoAccent.includes('boot') || qNoAccent.includes('usb') || qNoAccent.includes('bios')) && qNoAccent.includes('hp')) {
    return [
      'Phím tắt máy bộ và laptop **HP**:',
      '• **Phím Boot Menu:** Bấm phím **F9** liên tục khi vừa bật nguồn.',
      '• **Phím vào BIOS:** Bấm phím **F10** (hoặc bấm phím **Esc** trước để vào menu tổng).'
    ].join('\n');
  }

  // LENOVO
  if ((qNoAccent.includes('boot') || qNoAccent.includes('usb') || qNoAccent.includes('bios')) && qNoAccent.includes('lenovo')) {
    return [
      'Phím tắt máy tính **LENOVO**:',
      '• **Phím Boot Menu:** Bấm phím **F12** (hoặc **Fn + F12** trên laptop).',
      '• **Phím vào BIOS:** Bấm phím **F2** (hoặc nút **Novo Button** bên cạnh máy).'
    ].join('\n');
  }

  // ASROCK
  if ((qNoAccent.includes('boot') || qNoAccent.includes('usb') || qNoAccent.includes('bios') || qNoAccent.includes('main')) && qNoAccent.includes('asrock')) {
    return [
      'Phím tắt Boot USB và BIOS của bo mạch chủ **ASROCK** (chuẩn H510M-HDV / B660M):',
      '• **Phím Boot Menu (chọn USB Boot):** Bấm phím **F11** liên tục ngay khi bật máy.',
      '• **Phím vào BIOS:** Bấm phím **Delete (Del)** hoặc **F2**.',
      '⚠️ *Lưu ý KTV:* Trong tab Boot tắt Fast Boot và CSM (Disabled) để chạy thuần chuẩn UEFI GPT.'
    ].join('\n');
  }

  // HƯỚNG DẪN CÀI WIN CÁC DÒNG MAIN & BẢNG PHÍM BOOT TỔNG HỢP
  if ((qNoAccent.includes('cai win') || qNoAccent.includes('cai dat win') || qNoAccent.includes('cai windows')) && (qNoAccent.includes('main') || qNoAccent.includes('dong main') || qNoAccent.includes('cac dong') || qNoAccent.includes('boot') || qNoAccent.includes('huong dan') || qNoAccent.includes('phim'))) {
    return [
      'Khẩu quyết phím Boot cài Win 10 cho các dòng Mainboard phổ biến:',
      '• **ASUS:** Cắm USB vào cổng sau ➔ Bật nguồn nhấp nhả phím **F8** (vào BIOS bấm Del/F2).',
      '• **MSI:** Bật nguồn nhấp nhả phím **F11** (vào BIOS bấm Del). Có 4 đèn EZ Debug LED báo lỗi.',
      '• **WINNFOX / HUANANZHI:** Bật nguồn nhấp nhả phím **F11** (hoặc F7). Bắt buộc cắm loa bíp J_SPEAKER.',
      '• **GIGABYTE:** Bật nguồn nhấp nhả phím **F12** (vào BIOS bấm Del).',
      '• **ASROCK:** Bật nguồn nhấp nhả phím **F11** (vào BIOS bấm Del/F2).',
      '• **DELL / LENOVO:** Bấm **F12**  •  **HP:** Bấm **F9** (vào BIOS bấm F10).',
      '👉 *Nguyên tắc KTV:* Luôn chọn dòng có chữ **[UEFI: USB_Name]** và phân vùng chuẩn GPT để cài đặt siêu tốc.'
    ].join('\n');
  }

  // LỖI KHÔNG THẤY Ổ CỨNG KHI CÀI WIN / INTEL VMD CONTROLLER
  if (qNoAccent.includes('vmd') || (qNoAccent.includes('khong thay o cung') && (qNoAccent.includes('cai win') || qNoAccent.includes('ssd') || qNoAccent.includes('nvme'))) || qNoAccent.includes('we couldnt find any drives')) {
    return [
      'Khắc phục lỗi "We couldn\'t find any drives" (Không thấy ổ cứng khi cài Win 10):',
      '• **Nguyên nhân chính (Main ASUS/Giga Intel Gen 11 trở lên):** Tính năng **Intel VMD Controller** đang Bật làm ẩn ổ cứng NVMe.',
      '• **Cách sửa trên ASUS:** Vào BIOS (Del/F2) ➔ Bấm **F7** sang Advanced Mode ➔ Vào **Advanced** ➔ **VMD Setup Menu** ➔ Đổi **Enable VMD Controller** thành **Disabled** ➔ Bấm **F10** lưu lại.',
      '• **Cách sửa trên máy DELL:** Vào BIOS (F2) ➔ **Storage** ➔ Đổi từ **RAID On** sang **AHCI/NVMe** ➔ Bấm Apply.',
      '👉 Sau khi chỉnh xong, khởi động lại vào bộ cài Windows 10 sẽ nhìn thấy ngay ổ SSD!'
    ].join('\n');
  }

  // TỔNG HỢP CÂU HỎI VỀ PHÍM BOOT CHUNG
  if ((qNoAccent.includes('phim boot') || qNoAccent.includes('boot usb') || qNoAccent.includes('chon boot') || qNoAccent.includes('menu boot')) && !qNoAccent.includes('cai win')) {
    return [
      'Bảng phím tắt Boot USB nhanh của các dòng máy phổ biến:',
      '• **ASUS:** Bấm **F8** (vào BIOS bấm Del/F2)',
      '• **MSI / WINNFOX:** Bấm **F11** (vào BIOS bấm Del)',
      '• **GIGABYTE / DELL / LENOVO:** Bấm **F12**',
      '• **HP:** Bấm **F9** (vào BIOS bấm F10)',
      '👉 *Cách bấm:* Bật nút nguồn và nhấp nhả phím liên tục ngay lập tức.'
    ].join('\n');
  }

  // TỔNG HỢP CÂU HỎI VÀO BIOS CHUNG
  if (qNoAccent.includes('phim vao bios') || qNoAccent.includes('cach vao bios') || qNoAccent.includes('phim bios')) {
    return [
      'Phím tắt vào cài đặt BIOS của máy tính:',
      '• **Máy bàn (PC ráp):** Bấm phím **Delete (Del)** liên tục ngay khi bật máy.',
      '• **Laptop & máy bộ (ASUS, Dell, Lenovo, Acer):** Bấm phím **F2**.',
      '• **HP:** Bấm phím **F10**.',
      '👉 *Lưu ý:* Bấm nhấp nhả phím ngay khi đèn bàn phím vừa sáng lên nhé!'
    ].join('\n');
  }

  // =========================================================================
  // 2. PHẦN CỨNG MÁY TÍNH & BẮT BỆNH PHÒNG THỰC HÀNH
  // =========================================================================

  // RAM KHÁC Ổ CỨNG / SSD
  if ((qNoAccent.includes('ram') && (qNoAccent.includes('o cung') || qNoAccent.includes('ssd') || qNoAccent.includes('khac nhau'))) || qNoAccent.includes('mat ban hoc')) {
    return [
      'Sự khác nhau cơ bản giữa RAM và Ổ cứng (SSD):',
      '• **RAM = Mặt bàn học làm việc:** Nơi bày sách vở ra thao tác tạm thời. Tắt máy rút điện là mặt bàn sạch trơn (mất hết dữ liệu).',
      '• **Ổ cứng (SSD) = Tủ cất sách:** Nơi lưu giữ hệ điều hành Windows và dữ liệu lâu dài. Tắt máy dữ liệu vẫn còn nguyên vẹn trong tủ.',
      '• **Quy tắc KTV:** Máy đơ giật khi mở nhiều tab ➔ Nâng cấp RAM. Máy khởi động Win chậm ➔ Nâng cấp lên ổ SSD.'
    ].join('\n');
  }

  // KEO TẢN NHIỆT
  if (qNoAccent.includes('keo tan nhiet') || qNoAccent.includes('hat dau xanh') || qNoAccent.includes('tra keo')) {
    return [
      'Quy chuẩn tra keo tản nhiệt CPU chuẩn Poka-Yoke:',
      '• **Định lượng chuẩn:** Chỉ bơm **1 chấm nhỏ bằng hạt đậu xanh** vào chính giữa mặt lưng CPU.',
      '• **Cách tản keo:** Đặt đế nhôm quạt tản nhiệt thẳng đứng xuống và siết ốc đều tay (lực nén cơ học sẽ tự ép keo dàn đều mặt tiếp xúc).',
      '🔴 **Tuyệt đối cấm:** Không lấy tay bôi quệt lem nhem, không bơm quá nhiều làm keo tràn ra viền socket chập chân vi mạch.',
      '\n![Kỹ thuật tra keo tản nhiệt hạt đậu xanh](/images/ol-01/step-4-tra-keo-hat-dau-xanh.webp)'
    ].join('\n');
  }

  // CỤM CHÂN KIM F_PANEL (FRONT PANEL)
  if (
    qNoAccent.includes('fpanel') ||
    qNoAccent.includes('f-panel') ||
    qNoAccent.includes('f_panel') ||
    qNoAccent.includes('front panel') ||
    qNoAccent.includes('power sw') ||
    qNoAccent.includes('reset sw') ||
    qNoAccent.includes('jfp1')
  ) {
    return [
      'Bản đồ 9 chân kim Front Panel (F_PANEL) chuẩn quốc tế:',
      '• **Điểm mốc:** Tìm vị trí chân số 9 bị khuyết (ở hàng dưới cùng bên phải).',
      '• **HÀNG TRÊN:** 2 chân bên phải (ngay sát cạnh chân khuyết) là **POWER SW** (nút bật nguồn). 2 chân bên trái là **POWER LED**.',
      '• **HÀNG DƯỚI:** 2 chân đối diện với POWER SW là **RESET SW** (nút khởi động lại). 2 chân bên trái là **HDD LED**.',
      '💡 **Khẩu quyết:** Nút POWER SW và RESET SW là công tắc đóng ngắt tiếp điểm, cắm chiều nào cũng chạy bình thường (không phân biệt âm dương)!',
      '\n![Sơ đồ chi tiết cụm 9 chân F_PANEL chuẩn quốc tế](/images/ol-01/guide-fpanel-diagram.webp)'
    ].join('\n');
  }

  // THÁO PIN CMOS & CLEAR CMOS
  if (qNoAccent.includes('pin cmos') || qNoAccent.includes('clear cmos') || qNoAccent.includes('cr2032') || qNoAccent.includes('jbat1') || qNoAccent.includes('sai gio')) {
    return [
      'Kỹ thuật tháo pin CR2032 và Clear CMOS (xả BIOS gốc):',
      '• **Tháo pin:** Rút điện 220V, bấm nút nguồn 3 lần xả tụ, lấy đầu que nhựa ấn nhẹ lẫy vành để pin nảy 45 độ lên.',
      '• **Clear CMOS nhanh:** Dùng đầu tua vít chập 2 chân kim **JBAT1 / CLR_CMOS** trong 10 giây để xả sạch thiết lập BIOS cũ (sửa lỗi treo logo, quên pass BIOS).',
      '• **Lắp lại:** Mặt chữ in dấu **(+)** và tên **CR2032** luôn ngửa lên trên nhìn thấy.',
      '⚠️ Nếu máy bật lên liên tục bị sai ngày giờ hoặc bắt nhấn F1/F2 ➔ Thay ngay pin CMOS mới (chuẩn 3V).',
      '\n![Kỹ thuật tháo pin CMOS và vị trí chân cắm JBAT1](/images/ol-01/guide-clear-cmos-pin.webp)'
    ].join('\n');
  }

  // MÁY TÍNH QUẠT QUAY KHÔNG LÊN HÌNH / MÀN HÌNH ĐEN (tránh cướp câu hỏi lỗi boot / POST / CapsLock chuyên sâu)
  const isSpecificBootOrPostIssue =
    qNoAccent.includes('inaccessible') ||
    qNoAccent.includes('boot device') ||
    qNoAccent.includes('press f1') ||
    qNoAccent.includes('capslock') ||
    qNoAccent.includes('numlock') ||
    qNoAccent.includes('man hinh xanh') ||
    qNoAccent.includes('bsod');
  if (
    !isSpecificBootOrPostIssue &&
    (qNoAccent.includes('quat quay') ||
      qNoAccent.includes('khong len hinh') ||
      qNoAccent.includes('man hinh den') ||
      qNoAccent.includes('khong xuat hinh'))
  ) {
    return [
      'Các bước xử lý lỗi máy tính quạt quay nhưng không lên hình:',
      '1. **90% do chân RAM bám bụi:** Tháo thanh RAM, dùng gôm trắng học sinh chà sạch 2 mặt chân mạ vàng, quét sạch mạt gôm rồi cắm lại nghe 2 tiếng "tách".',
      '2. **Dây màn hình cắm nhầm:** Nếu máy có Card rời (GT 730), BẮT BUỘC cắm dây màn hình vào cổng của Card rời phía dưới (CPU đuôi F không có chip đồ họa tích hợp).',
      '3. **Quên cắm nguồn CPU:** Kiểm tra giắc 4-pin hoặc 8-pin màu vàng đen ở góc trên bo mạch đã cắm chặt chưa.',
      '4. **Xả BIOS:** Tháo pin CMOS ra 3 phút rồi cắm lại.'
    ].join('\n');
  }

  // MÁY TÍNH BỊ ĐƠ, GIẬT LAG
  if (qNoAccent.includes('bi do') || qNoAccent.includes('giat lag') || qNoAccent.includes('may cham') || qNoAccent.includes('chay cham') || qNoAccent.includes('treo may')) {
    return [
      '3 nguyên nhân chính khiến máy tính chạy chậm, đơ lag:',
      '• **Nhiệt độ CPU quá cao (>85°C):** Keo tản nhiệt bị khô hoặc quạt đóng bụi, CPU tự hạ xung để chống cháy ➔ Vệ sinh và tra keo mới.',
      '• **Ổ C bị đầy hoặc bad sector:** Mở This PC xem ổ C có bị vạch đỏ không. Mở CrystalDiskInfo kiểm tra sức khỏe ổ cứng.',
      '• **Tràn bộ nhớ RAM:** Mở Task Manager (`Ctrl + Shift + Esc`) xem tab Memory có vượt 90% không ➔ Đóng bớt tab web hoặc nâng cấp RAM.'
    ].join('\n');
  }

  // DUAL CHANNEL RAM
  if (qNoAccent.includes('dual channel') || qNoAccent.includes('2 thanh ram') || qNoAccent.includes('hai thanh ram')) {
    return [
      'Kỹ thuật chạy RAM Kênh đôi (Dual-Channel):',
      '• **Nguyên lý:** Cắm 2 thanh RAM cùng dung lượng và tần số Bus (ví dụ 2 thanh 4GB hoặc 2 thanh 8GB DDR4).',
      '• **Hiệu quả:** Tăng gấp đôi băng thông truyền dữ liệu giữa RAM và CPU (như mở rộng đường 1 làn thành đường 2 làn xe chạy song song).',
      '• **Quy tắc cắm:** Với mainboard 4 khe, cắm so le vào khe 2 và 4 (tính từ chân CPU ra ngoài).'
    ].join('\n');
  }

  // HẬU TỐ CPU INTEL (K, F, KF, H, U)
  if (qNoAccent.includes('hau to cpu') || qNoAccent.includes('chip f') || qNoAccent.includes('chip k') || qNoAccent.includes('i5-10400f')) {
    return [
      'Ý nghĩa các hậu tố trong tên chip CPU Intel:',
      '• **Hậu tố F (i5-10400F):** **Không có chip đồ họa tích hợp**, bắt buộc phải cắm Card màn hình rời (GT 730) mới xuất hình được!',
      '• **Hậu tố K (i7-10700K):** Cho phép ép xung mở khóa nhân.',
      '• **Hậu tố KF:** Vừa ép xung được vừa không có GPU tích hợp.',
      '• **Hậu tố H / HX:** Chip hiệu năng cao chuyên dùng cho Laptop Gaming và Đồ họa.',
      '• **Hậu tố U:** Chip tiết kiệm điện dành cho Laptop văn phòng mỏng nhẹ.'
    ].join('\n');
  }

  // =========================================================================
  // 3. MẠNG MÁY TÍNH & BẤM CÁP MẠNG
  // =========================================================================

  // CÔNG THỨC TÍNH NHẨM SUBNETTING 30S CHO ĐỘI TUYỂN HSG
  // Nếu học sinh hỏi một IP hoặc CIDR cụ thể (vd: /27, 192.168.1.50/28) -> trả null để Gemini AI tính chính xác bài đó!
  const hasSpecificSubnetExample = /\/\d{1,2}|\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(qNoAccent);
  if (!hasSpecificSubnetExample && (qNoAccent.includes('cong thuc subnet') || qNoAccent.includes('magic number') || qNoAccent.includes('chia mang con nhanh') || qNoAccent.includes('subnet 30s'))) {
    return [
      'Bí quyết tính nhẩm Subnetting IPv4 trong 30 giây (Quy tắc Magic Number):',
      '• **Bước 1:** Xác định Octet thay đổi từ Prefix /n (ví dụ: /26 có Subnet Mask 255.255.255.192).',
      '• **Bước 2 (Magic Number):** Lấy `256 - Octet = 256 - 192 = 64`. Mỗi mạng con cách nhau đúng 64 IP.',
      '• **Bước 3:** Dải mạng: Mạng 1 [0..63], Mạng 2 [64..127]. IP mạng là số đầu, Broadcast là số cuối.',
      '• **Số Host dùng được:** Công thức `2^h - 2` (ví dụ `/26` mượn 2 bit, còn 6 bit host: `2^6 - 2 = 62` máy).'
    ].join('\n');
  }

  // 4 BƯỚC DHCP DORA
  if (qNoAccent.includes('dora') || qNoAccent.includes('dhcp') || qNoAccent.includes('cap ip tu dong')) {
    return [
      'Quy trình cấp phát IP tự động DHCP 4 bước (D-O-R-A):',
      '1. **Discover (Khám phá):** Client phát gói tin quảng bá Broadcast tìm kiếm DHCP Server.',
      '2. **Offer (Đề xuất):** DHCP Server gửi lại gói tin đề xuất địa chỉ IP kèm cấu hình mạng.',
      '3. **Request (Yêu cầu):** Client chấp nhận và xin thuê chính thức địa chỉ IP đó.',
      '4. **Acknowledge (Xác nhận - ACK):** DHCP Server đóng dấu xác nhận cho thuê và cấp IP thành công.'
    ].join('\n');
  }

  // CÁP THẲNG VS CÁP CHÉO
  if (qNoAccent.includes('cap cheo') || qNoAccent.includes('cap thang') || qNoAccent.includes('crossover')) {
    return [
      'Phân biệt Cáp Thẳng (Straight-Through) và Cáp Chéo (Crossover):',
      '• **Cáp Thẳng (2 đầu T568B):** Nối 2 thiết bị KHÁC LOẠI (PC nối vào Switch, Switch nối vào Router).',
      '• **Cáp Chéo (1 đầu T568A, 1 đầu T568B):** Nối 2 thiết bị CÙNG LOẠI (PC nối PC, Switch nối Switch, Router nối Router).',
      '• **Chân truyền 100Mbps:** Chỉ dùng 4 chân kim 1, 2 (TX truyền) và 3, 6 (RX nhận).'
    ].join('\n');
  }

  // SO SÁNH CHUẨN A VÀ CHUẨN B
  if ((qNoAccent.includes('chuan a') || qNoAccent.includes('568a')) && (qNoAccent.includes('chuan b') || qNoAccent.includes('568b'))) {
    return [
      'So sánh nhanh 2 chuẩn bấm cáp mạng **T568A** và **T568B**:',
      '• **Điểm khác duy nhất:** Đổi chỗ 2 cặp dây **Cam** (chân 1-2) và **Xanh lá** (chân 3-6); các cặp Xanh dương (4-5) và Nâu (7-8) giữ nguyên.',
      '• **Chuẩn A (T568A):** 1.Trắng xanh lá - 2.Xanh lá - 3.Trắng cam - 4.Xanh dương - 5.Trắng xanh dương - 6.Cam - 7.Trắng nâu - 8.Nâu.',
      '• **Chuẩn B (T568B - phổ biến nhất):** 1.Trắng cam - 2.Cam - 3.Trắng xanh lá - 4.Xanh dương - 5.Trắng xanh dương - 6.Xanh lá - 7.Trắng nâu - 8.Nâu.',
      '💡 **Ứng dụng:** 2 đầu giống nhau = **Cáp thẳng**; 1 đầu A + 1 đầu B = **Cáp chéo**.'
    ].join('\n');
  }

  // BẤM DÂY MẠNG CHUẨN A (T568A)
  if (qNoAccent.includes('chuan a') || qNoAccent.includes('568a')) {
    return [
      'Thứ tự 8 sợi màu bấm cáp mạng **Chuẩn A (T568A)** từ trái qua phải:',
      '1. **Trắng xanh lá**  2. **Xanh lá**',
      '3. **Trắng cam**  4. **Xanh dương**',
      '5. **Trắng xanh dương**  6. **Cam**',
      '7. **Trắng nâu**  8. **Nâu**',
      '💡 *Quy tắc KTV:* Để ngửa mặt chân đồng lên trên, mặt lẫy nhựa úp xuống dưới, cắt bằng đầu dây và đút lút đáy hạt mạng trước khi bóp kìm.'
    ].join('\n');
  }

  // BẤM DÂY MẠNG CHUẨN B (T568B)
  if (qNoAccent.includes('chuan b') || qNoAccent.includes('568b') || ((qNoAccent.includes('bam day mang') || qNoAccent.includes('bam cap') || qNoAccent.includes('mau mang')) && !qNoAccent.includes('chuan a') && !qNoAccent.includes('568a'))) {
    return [
      'Thứ tự 8 sợi màu bấm cáp mạng Chuẩn B (T568B) từ trái qua phải:',
      '1. **Trắng cam**  2. **Cam**',
      '3. **Trắng xanh lá**  4. **Xanh dương**',
      '5. **Trắng xanh dương**  6. **Xanh lá**',
      '7. **Trắng nâu**  8. **Nâu**',
      '💡 *Quy tắc KTV:* Để ngửa mặt chân đồng lên trên, mặt lẫy nhựa úp xuống dưới, cắt bằng đầu dây và đút lút đáy hạt mạng trước khi bóp kìm.'
    ].join('\n');
  }

  // ĐỊA CHỈ IP LÀ GÌ
  if (qNoAccent.includes('dia chi ip') || qNoAccent.includes('ip la gi') || qNoAccent.includes('so nha')) {
    return [
      'Bản chất của Địa chỉ IP:',
      '• **Địa chỉ IP = Số nhà trên mạng:** Giống như mỗi ngôi nhà cần có một số nhà duy nhất để người đưa thư chuyển phát đúng bưu phẩm, mỗi máy tính cần có một IP để gửi và nhận dữ liệu.',
      '• **Ví dụ:** `192.168.1.15` (3 cụm đầu là tên ngõ xóm/Network ID, số 15 cuối là số nhà riêng của máy tính/Host ID).',
      '• Không được để 2 máy tính trong cùng phòng có trùng địa chỉ IP (sẽ bị lỗi xung đột IP Conflict).'
    ].join('\n');
  }

  // MÔ HÌNH OSI 7 TẦNG
  if (qNoAccent.includes('osi') || qNoAccent.includes('7 tang')) {
    return [
      'Mô hình mạng OSI 7 tầng (từ tầng 7 xuống tầng 1):',
      '7. **Application** (Ứng dụng)  •  6. **Presentation** (Trình diễn)',
      '5. **Session** (Phiên)  •  4. **Transport** (Giao vận - TCP/UDP)',
      '3. **Network** (Mạng - Router/IP)  •  2. **Data Link** (Liên kết - Switch/MAC)',
      '1. **Physical** (Vật lý - Cáp mạng, Hub, Sóng Wifi)',
      '💡 *Khẩu quyết dễ nhớ:* **A**nh **Đ**i **Q**ua **N**hà **Ă**n **T**hịt **B**ò.'
    ].join('\n');
  }

  // LỆNH MẠNG HAY DÙNG
  if (qNoAccent.includes('lenh mang') || qNoAccent.includes('cmd mang') || qNoAccent.includes('ipconfig') || qNoAccent.includes('lenh ping')) {
    return [
      '4 câu lệnh kiểm tra mạng CMD thông dụng nhất trên Windows 10:',
      '• `ipconfig /all`: Xem toàn bộ địa chỉ IP, Subnet Mask, Gateway và địa chỉ MAC máy.',
      '• `ping 8.8.8.8`: Kiểm tra máy tính có kết nối được Internet ra ngoài không.',
      '• `ping 192.168.1.1`: Kiểm tra đường dây từ máy tính đến Router có thông không.',
      '• `tracert <tên miền>`: Dò tìm đường đi qua các trạm mạng đến máy chủ.'
    ].join('\n');
  }

  // VỆ SINH CHÂN RAM, KHE CẮM, CARD ĐỒ HỌA (chỉ khớp khi hỏi về chân RAM/khe cắm/gôm, không cướp câu vệ sinh laptop/nguồn)
  if (
    qNoAccent.includes('cha gom') ||
    qNoAccent.includes('lau chan') ||
    (qNoAccent.includes('ve sinh') &&
      (qNoAccent.includes('ram') || qNoAccent.includes('khe cam') || qNoAccent.includes('chan dong') || qNoAccent.includes('vga')))
  ) {
    return [
      'Quy chuẩn vệ sinh chân RAM và khe cắm linh kiện:',
      '• **Chân đồng mạ vàng (RAM, VGA):** Dùng cục gôm tẩy trắng học sinh chà nhẹ nhàng đều 2 mặt chân tiếp xúc đến khi sáng bóng, dùng chổi cọ quét sạch mạt gôm vụn.',
      '• **Khe cắm trên bo mạch (Slot RAM, PCIe):** Dùng bình xịt khí nén hoặc bóng bóp cao su thổi bay bụi bẩn trong rãnh. Tuyệt đối không dùng tua vít sắt cào làm cong gãy chân đồng.',
      '⚠️ *Quy tắc an toàn Poka-Yoke:* Luôn rút phích cắm 220V và bấm giữ nút nguồn 10 giây để tụ điện xả sạch trước khi thao tác.',
      '\n![Kỹ thuật chà sạch chân đồng RAM bằng gôm tẩy học sinh](/images/ol-01/step-3-cha-ram-cuc-tay.webp)'
    ].join('\n');
  }

  // TẠO USB BOOT & CÀI ĐẶT WINDOWS 10
  if (qNoAccent.includes('rufus') || qNoAccent.includes('tao usb boot') || qNoAccent.includes('cai win 10') || qNoAccent.includes('cai windows')) {
    return [
      'Quy chuẩn tạo USB Boot và cài đặt Windows 10 phòng máy:',
      '• **Tạo USB Boot (Rufus):** Chọn chuẩn **GPT** và hệ thống đích **UEFI (non CSM)**; khi cài chọn dòng khởi động có tiền tố `UEFI:`.',
      '• **Phân vùng chuẩn:** Chia đủ 02 ổ gồm **C: ≥ 60 GB** (cài Win 10 64-bit) và **D: định dạng NTFS** (nếu thiếu ổ D: vào `diskmgmt.msc` tạo lại).',
      '• **Hoàn thiện:** Mở `devmgmt.msc` đảm bảo **0 lỗi ! vàng**, cài đúng 02 phần mềm **UniKey** & **7-Zip**, đặt múi giờ **UTC+07:00**.',
      '\n![Phân vùng cài đặt hệ điều hành Windows 10](/images/ol-01/step-5-cai-win10-partition.webp)'
    ].join('\n');
  }

  // QUY TRÌNH THÁO MÁY
  if (qNoAccent.includes('thao may') || qNoAccent.includes('quy trinh thao')) {
    return [
      'Quy trình 5 bước tháo máy tính an toàn chuẩn KTV:',
      '1. **Rút nguồn 220V & Xả tụ:** Bấm giữ nút nguồn 10 giây để bo mạch xả hết điện tích.',
      '2. **Tháo dây kết nối ngoại vi:** Dây nguồn, dây màn hình, cáp mạng, chuột phím.',
      '3. **Tháo Card đồ họa rời (VGA):** Mở ốc cố định đuôi case, gạt chốt lẫy PCIe trước khi rút thẳng đứng.',
      '4. **Tháo ổ cứng & RAM:** Rút cáp SATA, mở 2 lẫy ngàm RAM.',
      '5. **Tháo tản nhiệt CPU & bo mạch chủ:** Tháo 4 chốt tản nhiệt chéo đối xứng, mở 6 ốc bắt main.',
      '\n![Sơ đồ quy trình tháo máy chuẩn KTV](/images/ol-01/workflow-thao-may.webp)'
    ].join('\n');
  }

  // QUY TRÌNH LẮP MÁY
  if (qNoAccent.includes('lap may') || qNoAccent.includes('rap may') || qNoAccent.includes('quy trinh lap')) {
    return [
      'Quy trình 6 bước lắp ráp máy tính chuẩn KTV:',
      '1. **Lắp ngoại vi lên mainboard trước:** Đặt main lên hộp carton, lắp CPU (căn 2 vết khuyết), khóa cần gạt, tra 1 hạt đậu xanh keo tản nhiệt và gắn quạt CPU_FAN.',
      '2. **Lắp RAM:** Căn đúng rãnh khuyết lệch DDR4, ấn đều 2 đầu nghe 2 tiếng "tách" đanh gọn.',
      '3. **Lắp chặn main (I/O Shield) & Đặt main vào thùng:** Siết đủ ốc đệm cách điện.',
      '4. **Lắp nguồn (PSU) & Cắm dây nguồn:** Cắm dây 24-pin bo mạch và 4/8-pin CPU.',
      '5. **Cắm cụm F_PANEL:** POWER SW, RESET SW, HDD LED, POWER LED.',
      '6. **Cắm Card đồ họa (VGA) & Ổ cứng SSD/HDD:** Khóa chốt PCIe, cắm cáp SATA.',
      '\n![Sơ đồ quy trình lắp máy chuẩn KTV](/images/ol-01/workflow-lap-may.webp)'
    ].join('\n');
  }

  // THANH RAM DDR4
  if (qNoAccent.includes('ram ddr4') || qNoAccent.includes('ranh khuyet') || qNoAccent.includes('chan ram')) {
    return [
      'Đặc điểm nhận diện thanh RAM DDR4 phòng máy:',
      '• **Rãnh khuyết chân cắm:** Thiết kế lệch hẳn sang một bên (khác DDR3 ở giữa), giúp chống cắm ngược chiều.',
      '• **Chân mạ vàng cong nhẹ:** Các chân pin ở giữa hơi dài hơn 2 bên mép để giảm lực cắm.',
      '• **Tần số Bus phổ biến:** 2666 MHz hoặc 3200 MHz.',
      '\n![Thanh RAM DDR4 với rãnh khuyết lệch chống cắm ngược](/images/ol-01/ram-ddr4.webp)'
    ].join('\n');
  }

  // CARD ĐỒ HỌA GT 730
  if (qNoAccent.includes('gt 730') || qNoAccent.includes('gt730') || qNoAccent.includes('card roi') || qNoAccent.includes('vga roi')) {
    return [
      'Card đồ họa rời NVIDIA GeForce GT 730 phòng máy:',
      '• **Chân cắm:** Chuẩn khe cắm PCIe x16 (có chốt lẫy khóa ở đuôi khe).',
      '• **Xuất hình:** Có cổng HDMI, DVI và VGA (D-Sub). Luôn cắm dây màn hình vào card này khi máy dùng CPU đuôi F!',
      '• **Nguồn:** Không cần nguồn phụ, lấy trực tiếp 75W từ khe PCIe.',
      '\n![Card đồ họa rời NVIDIA GeForce GT 730 2GB GDDR5](/images/ol-01/vga-gt730.webp)'
    ].join('\n');
  }

  // =========================================================================
  // 4. QUẢN TRỊ WINDOWS 10, MẠNG LAN & CHIA SẺ DỮ LIỆU THỰC HÀNH
  // =========================================================================

  // BẬT CHIA SẺ FILE & THƯ MỤC QUA MẠNG LAN (WINDOWS 10)
  if ((qNoAccent.includes('chia se') || qNoAccent.includes('share')) && (qNoAccent.includes('file') || qNoAccent.includes('thu muc') || qNoAccent.includes('du lieu') || qNoAccent.includes('may tinh') || qNoAccent.includes('o dia') || qNoAccent.includes('folder'))) {
    return [
      'Quy trình 3 bước bật chia sẻ file/thư mục qua mạng LAN trên Windows 10:',
      '• **Bước 1 (Bật tính năng chia sẻ mạng):** Vào **Control Panel** ➔ **Network and Sharing Center** ➔ **Change advanced sharing settings** ➔ Tích chọn: **Turn on network discovery**, **Turn on file and printer sharing**; tại mục All Networks tích chọn **Turn off password protected sharing** ➔ Bấm **Save changes**.',
      '• **Bước 2 (Cấp quyền thư mục):** Nhấp chuột phải vào thư mục cần chia sẻ ➔ Chọn **Properties** ➔ Chuyển sang tab **Sharing** ➔ Bấm nút **Advanced Sharing** ➔ Tích chọn **Share this folder**.',
      '• **Bước 3 (Phân quyền truy cập):** Trong bảng Advanced Sharing bấm nút **Permissions** ➔ Chọn nhóm **Everyone** ➔ Tích vào ô **Full Control** (cho phép đọc và chép file) ➔ Bấm **OK**.',
      '👉 *Cách máy khác truy cập:* Trên máy tính kia bấm tổ hợp phím **Windows + R**, gõ `\\\\<Địa_chỉ_IP_máy_chia_sẻ>` (ví dụ: `\\\\192.168.1.15`) rồi nhấn Enter.'
    ].join('\n');
  }

  // CHIA SẺ MÁY IN TRONG MẠNG LAN (PRINTER SHARING)
  if ((qNoAccent.includes('chia se') || qNoAccent.includes('share') || qNoAccent.includes('ket noi')) && qNoAccent.includes('may in')) {
    return [
      'Cách chia sẻ máy in qua mạng LAN trên Windows 10:',
      '• **Bước 1 (Tại máy cắm máy in):** Vào **Control Panel** ➔ **Devices and Printers** ➔ Chuột phải vào máy in đang dùng ➔ Chọn **Printer properties**.',
      '• **Bước 2 (Bật chia sẻ):** Chuyển sang tab **Sharing** ➔ Tích chọn **Share this printer** và đặt tên chia sẻ ➔ Nhấn **Apply** ➔ **OK**.',
      '• **Bước 3 (Kết nối từ máy khác):** Bấm **Windows + R**, gõ `\\\\<Địa_chỉ_IP_máy_chủ>` (ví dụ `\\\\192.168.1.10`) ➔ Chuột phải vào máy in hiện ra và chọn **Connect**.'
    ].join('\n');
  }

  // CÀI ĐẶT ĐỊA CHỈ IP TĨNH (STATIC IP)
  if ((qNoAccent.includes('dat ip') || qNoAccent.includes('cai ip') || qNoAccent.includes('set ip') || qNoAccent.includes('doi ip') || qNoAccent.includes('ip tinh')) && (qNoAccent.includes('tinh') || qNoAccent.includes('ipv4') || qNoAccent.includes('mang') || qNoAccent.includes('ip'))) {
    return [
      'Các bước cài đặt địa chỉ IP tĩnh trên Windows 10:',
      '• **Bước 1:** Bấm **Windows + R**, gõ `ncpa.cpl` rồi nhấn Enter để mở Network Connections.',
      '• **Bước 2:** Nhấp chuột phải vào card mạng **Ethernet** (hoặc Wi-Fi) ➔ Chọn **Properties**.',
      '• **Bước 3:** Nhấp đúp chuột vào dòng **Internet Protocol Version 4 (TCP/IPv4)**.',
      '• **Bước 4:** Tích chọn **Use the following IP address** và thiết lập:',
      '  - **IP address:** ví dụ `192.168.1.15` (chọn số đuôi không trùng máy khác).',
      '  - **Subnet mask:** `255.255.255.0`.',
      '  - **Default gateway:** `192.168.1.1` (địa chỉ Router chính).',
      '  - **DNS Server:** `8.8.8.8` và `8.8.4.4` (DNS Google).'
    ].join('\n');
  }

  // TẮT TƯỜNG LỬA WINDOWS DEFENDER FIREWALL
  if ((qNoAccent.includes('tat tuong lua') || qNoAccent.includes('mo tuong lua') || qNoAccent.includes('firewall') || qNoAccent.includes('chan ping')) && (qNoAccent.includes('tat') || qNoAccent.includes('bat') || qNoAccent.includes('ping') || qNoAccent.includes('mang') || qNoAccent.includes('firewall'))) {
    return [
      'Cách tắt tường lửa Windows Defender Firewall để kiểm tra thông mạng:',
      '• **Bước 1:** Bấm tổ hợp phím **Windows + R**, gõ `firewall.cpl` rồi nhấn Enter.',
      '• **Bước 2:** Ở cột bên trái, bấm chọn **Turn Windows Defender Firewall on or off**.',
      '• **Bước 3:** Tích chọn cả 2 mục: **Turn off Windows Defender Firewall (not recommended)** tại Private network và Public network.',
      '• **Bước 4:** Bấm **OK** để lưu lại. Thử lệnh `ping <IP_máy_khác>` trong CMD sẽ thông ngay.'
    ].join('\n');
  }

  // ĐỔI TÊN MÁY TÍNH & WORKGROUP
  if (qNoAccent.includes('doi ten may') || qNoAccent.includes('rename pc') || qNoAccent.includes('workgroup') || qNoAccent.includes('nhom lam viec')) {
    return [
      'Cách đổi tên máy tính và gia nhập Workgroup trên Windows 10:',
      '• **Bước 1:** Bấm **Windows + R**, gõ `sysdm.cpl` rồi nhấn Enter (mở System Properties).',
      '• **Bước 2:** Tại tab **Computer Name**, bấm vào nút **Change...** ở phía dưới.',
      '• **Bước 3:** Nhập tên máy mới tại ô **Computer name** (viết liền không dấu, ví dụ: `MAY-01`, `KTV-BAN01`).',
      '• **Bước 4:** Tại ô **Workgroup**, đảm bảo các máy trong phòng dùng chung 1 tên (mặc định: `WORKGROUP`).',
      '• **Bước 5:** Bấm **OK** và bấm **Restart Now** khởi động lại máy tính để nhận diện.'
    ].join('\n');
  }

  // MÁY TÍNH KHÔNG THẤY NHAU TRONG MẠNG LAN
  if ((qNoAccent.includes('khong thay') || qNoAccent.includes('khong tim thay') || qNoAccent.includes('khong vao duoc')) && (qNoAccent.includes('mang lan') || qNoAccent.includes('may khac') || qNoAccent.includes('share') || qNoAccent.includes('chia se') || qNoAccent.includes('mang'))) {
    return [
      'Khắc phục lỗi không thấy máy tính khác trong mạng LAN trên Windows 10:',
      '• **1. Kiểm tra dải IP:** Đảm bảo 2 máy cùng cắm chung Switch và cùng lớp mạng (`192.168.1.x`). Dùng `ping <IP_máy_khác>` kiểm tra.',
      '• **2. Tắt tường lửa:** Tắt Windows Defender Firewall (`firewall.cpl`) trên cả máy phát và máy nhận.',
      '• **3. Bật dịch vụ dò tìm:** Bấm **Windows + R**, gõ `services.msc` ➔ Tìm dịch vụ **Function Discovery Resource Publication** ➔ Đổi Startup type thành **Automatic** và bấm **Start**.',
      '• **4. Mẹo vào trực tiếp:** Bấm **Windows + R**, gõ `\\\\<Địa_chỉ_IP_máy_đích>` (không cần đợi Windows quét trong mục Network).'
    ].join('\n');
  }

  // PHÍM TẮT WINDOWS 10 CHO KTV (không cướp câu hỏi phím tắt Word / Excel / PowerPoint / phần mềm khác)
  const mentionsOtherAppShortcut =
    qNoAccent.includes('word') ||
    qNoAccent.includes('excel') ||
    qNoAccent.includes('powerpoint') ||
    qNoAccent.includes('ppt') ||
    qNoAccent.includes('chrome') ||
    qNoAccent.includes('photoshop') ||
    qNoAccent.includes('canva') ||
    qNoAccent.includes('tron o') ||
    qNoAccent.includes('in dam') ||
    qNoAccent.includes('can giua');
  if (!mentionsOtherAppShortcut && (qNoAccent.includes('phim tat') || qNoAccent.includes('shortcut'))) {
    return [
      'Các phím tắt Windows 10 quan trọng nhất cho KTV thực hành:',
      '• **Windows + R:** Mở hộp thoại Run (để gõ lệnh nhanh `cmd`, `ncpa.cpl`, `sysdm.cpl`, `diskmgmt.msc`).',
      '• **Windows + E:** Mở nhanh trình quản lý tệp tin File Explorer (This PC).',
      '• **Ctrl + Shift + Esc:** Mở trực tiếp trình quản lý tác vụ Task Manager.',
      '• **Windows + X:** Mở menu thao tác nhanh hệ thống (Device Manager, Disk Management, Command Prompt/PowerShell).',
      '• **Windows + Shift + S:** Chụp ảnh màn hình nhanh khoanh vùng.'
    ].join('\n');
  }

  // QUẢN LÝ PHÂN VÙNG Ổ ĐĨA (DISK MANAGEMENT)
  if (qNoAccent.includes('chia o') || qNoAccent.includes('diskmgmt') || qNoAccent.includes('gop o') || qNoAccent.includes('format o') || qNoAccent.includes('phan vung') || qNoAccent.includes('o c day')) {
    return [
      'Cách mở và quản lý phân vùng ổ đĩa trên Windows 10:',
      '• **Cách mở nhanh:** Bấm tổ hợp phím **Windows + X**, chọn **Disk Management** (hoặc bấm **Windows + R**, gõ `diskmgmt.msc`).',
      '• **Thu nhỏ để tạo ổ mới (Shrink):** Nhấp chuột phải vào ổ có dung lượng trống ➔ Chọn **Shrink Volume...** ➔ Nhập dung lượng cần cắt ➔ Bấm **Shrink**.',
      '• **Tạo phân vùng mới:** Nhấp chuột phải vào vùng đen *Unallocated* ➔ Chọn **New Simple Volume** ➔ Bấm Next và định dạng NTFS.',
      '⚠️ *Quy tắc an toàn Poka-Yoke:* Tuyệt đối không bấm Delete vào các phân vùng chứa dữ liệu quan trọng hoặc phân vùng EFI/Recovery của hệ thống.'
    ].join('\n');
  }

  // ĐIỀU KHIỂN TỪ XA BẰNG REMOTE DESKTOP (RDP / MSTSC)
  if (qNoAccent.includes('remote desktop') || qNoAccent.includes('rdp') || qNoAccent.includes('dieu khien tu xa') || qNoAccent.includes('mstsc')) {
    return [
      'Cách bật và kết nối Remote Desktop trên Windows 10 Pro:',
      '• **Bước 1 (Bật trên máy cần điều khiển):** Bấm **Windows + R**, gõ `sysdm.cpl` ➔ Chuyển sang tab **Remote** ➔ Tích chọn **Allow remote connections to this computer** ➔ Nhấn OK.',
      '• **Bước 2 (Đặt mật khẩu máy):** Tài khoản Windows bắt buộc phải cài đặt mật khẩu (Password) mới đăng nhập từ xa được.',
      '• **Bước 3 (Kết nối từ máy tính khác):** Bấm **Windows + R**, gõ `mstsc` ➔ Nhập địa chỉ IP của máy cần điều khiển ➔ Bấm **Connect** và nhập tài khoản/mật khẩu.'
    ].join('\n');
  }

  // MẠNG BỊ DẤU CHẤM THAN VÀNG (NO INTERNET / LIMITED)
  if (qNoAccent.includes('cham than vang') || qNoAccent.includes('no internet') || qNoAccent.includes('limited') || (qNoAccent.includes('mat mang') && !qNoAccent.includes('day'))) {
    return [
      'Các bước xử lý biểu tượng mạng bị dấu chấm than vàng:',
      '• **Bước 1 (Xung đột IP):** Mở CMD với quyền Admin gõ `ipconfig /release` rồi gõ `ipconfig /renew` để xin cấp lại IP từ DHCP.',
      '• **Bước 2 (Xóa cache DNS):** Gõ tiếp `ipconfig /flushdns`.',
      '• **Bước 3 (Đặt lại Winsock):** Gõ lệnh `netsh winsock reset` rồi khởi động lại máy tính.',
      '• **Bước 4 (Đổi DNS):** Chuyển DNS IPv4 sang Google DNS (`8.8.8.8` và `8.8.4.4`).'
    ].join('\n');
  }

  // XEM CẤU HÌNH MÁY TÍNH (đồng bộ CPU-Z + msinfo32 theo câu vấn đáp D08)
  if (qNoAccent.includes('kiem tra cau hinh') || qNoAccent.includes('xem cau hinh') || qNoAccent.includes('dxdiag') || qNoAccent.includes('msinfo32')) {
    return [
      '3 cách xem nhanh cấu hình CPU, Mainboard và RAM trên Windows 10:',
      '• **Cách 1 (CPU-Z — dùng trong bài thi):** Mở `CPU-Z` xem đủ 3 tab **CPU**, **Mainboard** và **Memory**.',
      '• **Cách 2 (System Information):** Bấm **Windows + R**, gõ `msinfo32` rồi Enter để xem đầy đủ CPU, Mainboard (BaseBoard) và RAM có sẵn trên Windows.',
      '• **Cách 3 (Task Manager / dxdiag):** Bấm **Ctrl + Shift + Esc** (tab Performance) xem RAM Windows nhận (đạt ≥ 90%), hoặc gõ `dxdiag` xem CPU và card màn hình.'
    ].join('\n');
  }

  // CÀI ĐẶT DRIVER MÁY TÍNH (chỉ khớp câu hỏi chung về thiếu/cài driver, còn tên thiết bị cụ thể chuyển cho Gemini AI)
  if (qNoAccent.includes('devmgmt') || qNoAccent.includes('thieu driver') || qNoAccent.includes('cai driver may tinh') || qNoAccent === 'driver') {
    return [
      'Quy chuẩn kiểm tra và cài đặt Driver máy tính:',
      '• **Kiểm tra driver thiếu:** Bấm **Windows + X** ➔ Chọn **Device Manager** (hoặc bấm `Windows + R`, gõ `devmgmt.msc`).',
      '• **Dấu hiệu:** Mục nào có dấu chấm than vàng ⚠️ hoặc dấu hỏi màu vàng là đang thiếu driver.',
      '• **Thứ tự cài chuẩn:** 1. Chipset bo mạch chủ ➔ 2. Card đồ họa (VGA GT 730) ➔ 3. Âm thanh (Audio) ➔ 4. Mạng (LAN/Wifi).',
      '💡 *Mẹo KTV:* Có thể dùng công cụ Easy Driver hoặc 3DP Chip để tải đúng bản driver chuẩn cho máy.'
    ].join('\n');
  }

  // =========================================================================
  // 5. TIN HỌC VĂN PHÒNG & THỦ THUẬT CÔNG NGHỆ THÔNG TIN THỰC TẾ
  // =========================================================================

  // UNIKEY & LỖI GÕ TIẾNG VIỆT
  if (qNoAccent.includes('unikey') || qNoAccent.includes('khong go duoc tieng viet') || qNoAccent.includes('loi go tieng viet') || qNoAccent.includes('go dau')) {
    return [
      'Cách khắc phục lỗi không gõ được tiếng Việt bằng Unikey:',
      '• **1. Chạy quyền Admin:** Thoát hẳn Unikey ở khay Taskbar, chuột phải vào icon Unikey trên Desktop ➔ Chọn **Run as administrator**.',
      '• **2. Bảng mã & Kiểu gõ:** Đảm bảo chọn đúng **Bảng mã: Unicode** và **Kiểu gõ: Telex** (hoặc VNI tùy thói quen).',
      '• **3. Biểu tượng Taskbar:** Nhìn góc dưới bên phải màn hình xem biểu tượng là chữ **V** (màu đỏ) hay chữ **E** (màu xanh). Bấm **Ctrl + Shift** để chuyển sang chữ V.'
    ].join('\n');
  }

  // TIN HỌC VĂN PHÒNG - WORD (MỤC LỤC & CĂN LỀ)
  if ((qNoAccent.includes('muc luc') || qNoAccent.includes('can le') || qNoAccent.includes('dinh dang')) && (qNoAccent.includes('word') || qNoAccent.includes('van ban'))) {
    return [
      'Thao tác định dạng chuẩn trong Microsoft Word:',
      '• **Tạo mục lục tự động:** Bôi đen các tiêu đề ➔ Gán **Heading 1 / Heading 2** tại tab Home ➔ Đặt trỏ chuột ở trang đầu ➔ Tab **References** ➔ Chọn **Table of Contents** ➔ Chọn mẫu mục lục.',
      '• **Căn lề văn bản hành chính chuẩn (Nghị định 30):** Tab **Layout** ➔ **Margins** ➔ **Custom Margins**: Trên: 2cm, Dưới: 2cm, Trái: 3cm (để đóng gáy), Phải: 1.5cm.'
    ].join('\n');
  }

  // TIN HỌC VĂN PHÒNG - EXCEL (HÀM CƠ BẢN - câu hỏi hàm nâng cao/lỗi cụ thể chuyển cho Gemini AI)
  if (qNoAccent.includes('cac ham excel') || qNoAccent.includes('ham excel co ban') || qNoAccent.includes('ham co ban trong excel')) {
    return [
      'Các hàm Excel thông dụng nhất cho dân CNTT & văn phòng:',
      '• `=SUM(A1:A10)`: Tính tổng dãy ô số liệu.',
      '• `=AVERAGE(A1:A10)`: Tính điểm trung bình cộng.',
      '• `=IF(điều_kiện, giá_trị_nếu_đúng, giá_trị_nếu_sai)`: Hàm điều kiện logic (ví dụ: `=IF(C2>=5, "Đậu", "Rớt")`).',
      '• `=VLOOKUP(giá_trị_tìm, bảng_dò, số_thứ_tự_cột_lấy, 0)`: Dò tìm dữ liệu chính xác theo cột dọc.'
    ].join('\n');
  }

  // MÀN HÌNH BỊ XOAY NGƯỢC 90/180 ĐỘ
  if (qNoAccent.includes('xoay man hinh') || qNoAccent.includes('man hinh bi nguoc') || qNoAccent.includes('man hinh quay')) {
    return [
      'Cách sửa lỗi màn hình máy tính bị xoay ngược 90° hoặc 180°:',
      '• **Cách 1 (Phím tắt nhanh):** Bấm tổ hợp phím **Ctrl + Alt + Mũi tên lên** (để quay về hướng thẳng đứng bình thường).',
      '• **Cách 2 (Cài đặt Windows):** Nhấp chuột phải ra màn hình Desktop ➔ Chọn **Display settings** ➔ Tại mục **Display orientation** ➔ Đổi lại thành **Landscape** ➔ Bấm **Keep changes**.'
    ].join('\n');
  }

  // MẤT TIẾNG / LOA MÁY TÍNH KHÔNG KÊU
  if (qNoAccent.includes('mat tieng') || qNoAccent.includes('khong co am thanh') || qNoAccent.includes('loa khong keu') || qNoAccent.includes('mat am thanh') || qNoAccent.includes('tai nghe')) {
    return [
      'Các bước xử lý khi máy tính bị mất âm thanh / loa không kêu:',
      '• **1. Kiểm tra cổng cắm:** Cắm đúng đầu giắc tròn 3.5mm vào **lỗ màu xanh lá cây (Line Out)** ở mặt sau thùng máy.',
      '• **2. Chọn đúng thiết bị xuất:** Nhấp chuột trái vào biểu tượng loa ở góc phải Taskbar ➔ Bấm vào tên thiết bị ở trên thanh âm lượng ➔ Chọn đúng **Speakers (Realtek Audio)**.',
      '• **3. Kiểm tra Driver âm thanh:** Bấm **Windows + X** ➔ **Device Manager** ➔ Xem mục *Sound, video and game controllers* có bị dấu chấm than vàng không.'
    ].join('\n');
  }

  // NÉN VÀ GIẢI NÉN FILE (ZIP / RAR)
  if (qNoAccent.includes('nen file') || qNoAccent.includes('giai nen') || qNoAccent.includes('winrar') || qNoAccent.includes('7zip') || qNoAccent.includes('file zip')) {
    return [
      'Cách nén và giải nén tệp tin bằng WinRAR / ZIP:',
      '• **Nén file/thư mục:** Nhấp chuột phải vào dữ liệu cần nén ➔ Chọn **Add to archive...** (hoặc *Send to* ➔ *Compressed (zipped) folder*) ➔ Đặt tên và bấm OK.',
      '• **Giải nén file:** Nhấp chuột phải vào file `.zip` hoặc `.rar` ➔ Chọn **Extract Here** (giải nén ngay tại đây) hoặc **Extract to [Tên_thư_mục]** để không bị lẫn file.'
    ].join('\n');
  }

  // TƯ VẤN CHỌN MUA LAPTOP CHO HỌC CNTT
  if (qNoAccent.includes('mua laptop') || qNoAccent.includes('chon may tinh') || qNoAccent.includes('tu van mua') || qNoAccent.includes('cau hinh hoc cntt')) {
    return [
      'Cấu hình Laptop tối ưu cho học sinh / sinh viên ngành CNTT:',
      '• **CPU:** Intel Core i5 (từ Gen 11 trở lên) hoặc AMD Ryzen 5 (từ Series 5000 trở lên).',
      '• **RAM:** Tối thiểu **16GB** (để chạy mượt các phần mềm lập trình, máy ảo VMware/VirtualBox, trình duyệt nhiều tab).',
      '• **Ổ cứng:** SSD NVMe tối thiểu **512GB** (khởi động máy và mở ứng dụng siêu tốc).',
      '• **Màn hình:** 14 inch hoặc 15.6 inch, độ phân giải Full HD (1920x1080), tấm nền IPS chống lóa.'
    ].join('\n');
  }

  // =========================================================================
  // 6. KHÔNG GIỚI HẠN PHẠM VI HỎI ĐÁP:
  // Nếu câu hỏi không nằm trong kiến thức nghề phòng lab cài sẵn,
  // trả về null để chuyển cho Gemini AI đa năng giải đáp thông minh mọi chủ đề!
  // =========================================================================
  return null;
}

/**
 * BỘ PHÂN TÍCH NGỮ NGHĨA DỰ PHÒNG THÔNG MINH (SMART FALLBACK)
 * Tự động kích hoạt khi Google Gemini gặp sự cố mạng, cạn quota tạm thời hoặc bị chặn Geolocation.
 */
export function getSmartFallback(rawQuery: string): string {
  if (!rawQuery) {
    return 'Chào bạn! Mình là Trợ lý AI. Bạn đang có câu hỏi hay cần giải đáp vấn đề gì? Cứ nhắn cho mình nhé, mình giải thích thông minh, ngắn gọn ngay!';
  }

  const qNoAccent = removeAccents(rawQuery);

  // 1. Chia sẻ file, dữ liệu, thư mục
  if (qNoAccent.includes('chia se') || qNoAccent.includes('share') || qNoAccent.includes('file') || qNoAccent.includes('thu muc')) {
    return [
      'Hướng dẫn nhanh bật chia sẻ file/thư mục qua mạng LAN (Windows 10):',
      '• **1. Bật chia sẻ mạng:** Vào **Control Panel** ➔ **Network and Sharing Center** ➔ **Change advanced sharing settings** ➔ Bật *Turn on network discovery*, *Turn on file and printer sharing*, tắt *password protected sharing*.',
      '• **2. Share thư mục:** Nhấp chuột phải vào thư mục ➔ **Properties** ➔ tab **Sharing** ➔ **Advanced Sharing** ➔ Tích *Share this folder*.',
      '• **3. Phân quyền:** Bấm nút **Permissions** ➔ Chọn **Everyone** và tích ô **Full Control** ➔ Bấm **OK**.',
      '👉 *Máy khác truy cập:* Bấm **Windows + R**, gõ `\\\\<Địa_chỉ_IP_máy_chủ>` (ví dụ `\\\\192.168.1.15`) rồi nhấn Enter.'
    ].join('\n');
  }

  // 2. Chia sẻ máy in
  if (qNoAccent.includes('may in') || qNoAccent.includes('printer')) {
    return [
      'Cách chia sẻ máy in qua mạng LAN trên Windows 10:',
      '• **Tại máy nối máy in:** Vào **Control Panel** ➔ **Devices and Printers** ➔ Chuột phải máy in ➔ **Printer properties** ➔ Tab **Sharing** ➔ Tích *Share this printer*.',
      '• **Tại máy kết nối:** Bấm **Windows + R**, gõ `\\\\<IP_máy_chủ>` ➔ Chuột phải vào máy in hiện ra và chọn **Connect**.'
    ].join('\n');
  }

  // 3. Tin học văn phòng (Word, Excel, Unikey)
  if (qNoAccent.includes('unikey') || qNoAccent.includes('tieng viet') || qNoAccent.includes('word') || qNoAccent.includes('excel')) {
    return [
      'Thủ thuật Tin học văn phòng & Gõ tiếng Việt:',
      '• **Unikey gõ tiếng Việt:** Thoát Unikey, chuột phải chọn **Run as administrator**, chọn bảng mã Unicode và kiểu gõ Telex.',
      '• **Word:** Căn lề chuẩn (Trên 2cm, Dưới 2cm, Trái 3cm, Phải 1.5cm). Đặt Heading 1/2 để tạo mục lục tự động.',
      '• **Excel:** Dùng `=SUM()` để cộng, `=IF()` để xét điều kiện, `=VLOOKUP()` để dò tìm số liệu.'
    ].join('\n');
  }

  // 4. Màn hình & Âm thanh (Loa / Tai nghe / Màn hình xoay)
  if (qNoAccent.includes('am thanh') || qNoAccent.includes('loa') || qNoAccent.includes('tai nghe') || qNoAccent.includes('xoay man hinh') || qNoAccent.includes('man hinh bi nguoc')) {
    return [
      'Khắc phục sự cố màn hình và âm thanh máy tính:',
      '• **Màn hình bị xoay ngược:** Bấm tổ hợp phím `Ctrl + Alt + Mũi tên lên` để xoay thẳng lại bình thường.',
      '• **Mất tiếng loa:** Cắm giắc tròn vào lỗ xanh lá phía sau máy, bấm vào biểu tượng loa góc Taskbar chọn đúng thiết bị Realtek Audio.'
    ].join('\n');
  }

  // 5. Tường lửa Firewall
  if (qNoAccent.includes('tuong lua') || qNoAccent.includes('firewall')) {
    return [
      'Cách tắt tường lửa Windows Defender Firewall:',
      '• **Bước 1:** Bấm **Windows + R**, gõ `firewall.cpl` rồi nhấn Enter.',
      '• **Bước 2:** Chọn **Turn Windows Defender Firewall on or off** ở menu bên trái.',
      '• **Bước 3:** Tích vào **Turn off Windows Defender Firewall** ở cả 2 mục Private và Public ➔ Bấm **OK**.'
    ].join('\n');
  }

  // 6. Phím tắt Boot Menu & BIOS
  if (qNoAccent.includes('boot') || qNoAccent.includes('bios') || qNoAccent.includes('usb')) {
    return [
      'Phím tắt Boot Menu và BIOS thông dụng:',
      '• **ASUS:** Bấm **F8** để chọn Boot USB (vào BIOS bấm Del/F2).',
      '• **MSI & WINNFOX:** Bấm **F11** để chọn Boot USB (vào BIOS bấm Del).',
      '• **Gigabyte / Dell / Lenovo:** Bấm **F12**.',
      '• **HP:** Bấm **F9** (vào BIOS bấm F10).'
    ].join('\n');
  }

  // 7. Bộ nhớ RAM & Vệ sinh
  if (qNoAccent.includes('ram') || qNoAccent.includes('ve sinh')) {
    return [
      'Kinh nghiệm thực hành với bộ nhớ RAM DDR4:',
      '• **Vệ sinh:** Dùng gôm trắng học sinh chà sạch chân đồng mạ vàng 2 mặt, quét sạch mạt gôm trước khi cắm.',
      '• **Lắp RAM:** Căn đúng rãnh khuyết lệch của DDR4, ấn đều 2 đầu nghe 2 tiếng "tách" đanh gọn.',
      '• **Bản chất:** RAM là mặt bàn làm việc tạm thời, tắt máy là dữ liệu trên RAM bị xóa sạch.'
    ].join('\n');
  }

  // 8. Mạng máy tính & Địa chỉ IP
  if (qNoAccent.includes('mang') || qNoAccent.includes('cap') || qNoAccent.includes('ip') || qNoAccent.includes('lan') || qNoAccent.includes('ping')) {
    return [
      'Kiến thức mạng máy tính căn bản:',
      '• **Thứ tự 8 màu chuẩn B:** Trắng cam - Cam - Trắng xanh lá - Xanh dương - Trắng xanh dương - Xanh lá - Trắng nâu - Nâu.',
      '• **Địa chỉ IP:** Giống như số nhà để các máy tính gửi và nhận dữ liệu trong mạng.',
      '• **Lệnh kiểm tra:** Dùng lệnh `ping 8.8.8.8` hoặc `ipconfig /all` trong CMD để kiểm tra thông mạng.'
    ].join('\n');
  }

  // 9. Cài đặt hệ điều hành Windows 10 & Ổ cứng
  if (qNoAccent.includes('cai win') || qNoAccent.includes('windows') || qNoAccent.includes('o cung') || qNoAccent.includes('ssd') || qNoAccent.includes('hdd') || qNoAccent.includes('driver')) {
    return [
      'Quy chuẩn cài đặt Windows 10 thực chiến:',
      '• **Chuẩn bị:** USB Boot tạo bằng Rufus chuẩn UEFI (định dạng ổ GPT).',
      '• **Phân vùng chuẩn:** Chia ổ **C: ≥ 60 GB** cài Win 10 64-bit và ổ **D: định dạng NTFS** (không đụng phân vùng chứa dữ liệu nếu là máy khách).',
      '• **Hoàn thiện:** Mở `devmgmt.msc` kiểm tra **0 lỗi ! vàng**, cài đủ **UniKey**, **7-Zip** và đặt múi giờ **UTC+07:00**.'
    ].join('\n');
  }

  // 10. Vi xử lý CPU, Keo tản nhiệt & Chẩn đoán nguồn
  if (qNoAccent.includes('cpu') || qNoAccent.includes('keo') || qNoAccent.includes('quat') || qNoAccent.includes('nguon') || qNoAccent.includes('khong len hinh')) {
    return [
      'Chẩn đoán phần cứng CPU và nguồn máy tính:',
      '• **Tra keo tản nhiệt:** Chỉ tra 1 chấm bằng hạt đậu xanh vào giữa lưng CPU, siết ốc quạt đều tay.',
      '• **Quạt quay không lên hình:** Tháo RAM chà sạch chân bằng gôm tẩy, kiểm tra dây cắm nguồn 4/8-pin CPU và dây cắm màn hình vào card rời GT 730.',
      '• **Ngưỡng nhiệt độ CPU Idle (HWMonitor):** Dưới **60°C** đạt chuẩn; **60–<75°C** đạt nhưng cần ghi chú kiểm tra keo/quạt; từ **75°C** trở lên là lỗi quá nhiệt.'
    ].join('\n');
  }

  // 11. Tư vấn Laptop & Thiết bị
  if (qNoAccent.includes('laptop') || qNoAccent.includes('chon may') || qNoAccent.includes('mua may')) {
    return [
      'Tư vấn cấu hình máy tính & Laptop học tập CNTT:',
      '• **CPU:** Intel Core i5 (Gen 11 trở lên) hoặc AMD Ryzen 5 (Series 5000 trở lên).',
      '• **RAM:** Tối thiểu 16GB để mở nhiều ứng dụng không bị tràn bộ nhớ.',
      '• **Ổ cứng:** SSD NVMe tối thiểu 512GB siêu tốc.',
      '• **Màn hình:** 14-15.6 inch Full HD IPS chống chói.'
    ].join('\n');
  }

  // 12. Phương pháp học tập & ôn thi hiệu quả
  if (qNoAccent.includes('cach hoc') || qNoAccent.includes('on thi') || qNoAccent.includes('hoc gioi') || qNoAccent.includes('phuong phap hoc') || qNoAccent.includes('lam sao de nho')) {
    return [
      'Gợi ý phương pháp học tập hiệu quả & ghi nhớ lâu:',
      '• **Học đi đôi với hành (Hands-on):** Trực tiếp thao tác trên máy hoặc giấy nháp, giải quyết từng bài tập thực tế.',
      '• **Kỹ thuật Pomodoro:** Tập trung học 25 phút, nghỉ 5 phút để não bộ phục hồi và tiếp thu tốt nhất.',
      '• **Sơ đồ tư duy (Mindmap):** Hệ thống hóa kiến thức bằng từ khóa, mũi tên và màu sắc trực quan.',
      '• **Giảng lại cho người khác:** Khi bạn giải thích lại được bài cho bạn bè hiểu là bạn đã nắm chắc 90% kiến thức.'
    ].join('\n');
  }

  // 13. Động lực học tập & Lời khuyên tâm lý
  if (qNoAccent.includes('nan long') || qNoAccent.includes('met moi') || qNoAccent.includes('ap luc') || qNoAccent.includes('lo lang') || qNoAccent.includes('buon')) {
    return [
      'Chào bạn! Mình hiểu rằng việc học tập hay cuộc sống đôi khi sẽ có những lúc áp lực và mệt mỏi.',
      '• Hãy cho bản thân nghỉ ngơi một chút, uống một ly nước hoặc nghe một bản nhạc nhẹ nhàng nhé.',
      '• Đừng ngần ngại trao đổi, tâm sự với thầy cô, bạn bè hoặc gia đình khi gặp bế tắc.',
      '• Mỗi ngày tiến bộ một chút nhỏ cũng là một thành công lớn. Cố lên nhé, mình luôn ở đây hỗ trợ bạn!'
    ].join('\n');
  }

  // Phản hồi thân thiện, thông minh mở rộng cho mọi chủ đề
  return [
    `Chào bạn! Về câu hỏi: "${rawQuery.slice(0, 80)}"`,
    'Mình đã ghi nhận câu hỏi của bạn. Để mình giải đáp chính xác và chi tiết nhất, bạn có thể miêu tả cụ thể hơn ngữ cảnh bài toán, sự cố máy tính hay điều bạn đang băn khoăn không?',
    '💡 *Gợi ý:* Bạn có thể hỏi mình về bài tập các môn học (Toán, Lý, Hóa, Tin...), thủ thuật công nghệ, cách sửa lỗi máy tính hoặc bất kỳ câu hỏi nào trong đời sống nhé!'
  ].join('\n');
}
