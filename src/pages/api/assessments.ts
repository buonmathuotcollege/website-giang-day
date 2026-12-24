import type { APIRoute } from 'astro';
import { checkAdminAuth, timingSafeEqualStr } from '../../lib/auth';
import {
  getCorsHeaders,
  jsonResponse,
  getClientIp,
  getRuntimeEnv,
  createBoundedRateLimiter,
  writeAuditLog,
} from '../../lib/apiCore';
import { MCQ_PRACTICAL_BANK } from '../../data/questionBank';

export const prerender = false;

const METHODS = 'GET, POST, OPTIONS';
const MAX_BODY_BYTES = 32768;
const MAX_JSON_FIELD_CHARS = 8192;

// Rate limiter: 180 requests/phút/IP (hỗ trợ cả phòng máy 30-40 học sinh NAT chung 1 IP)
const assessmentRateLimiter = createBoundedRateLimiter({
  maxRequests: 180,
  windowMs: 60_000,
  maxKeys: 2000,
});

// Ánh xạ chuẩn từ slug trên URL sang khóa chính hợp lệ của bảng assessments (tránh lỗi Foreign Key D1)
const SLUG_TO_ASSESSMENT_ID: Record<string, string> = {
  'phan-cung': 'asm_pc',
  mang: 'asm_net',
  hsg: 'asm_hsg',
};

// Tra cứu nhanh 100 câu hỏi trắc nghiệm thực hành chuẩn TT55 theo ID trên Server
const MCQ_BANK_BY_ID = new Map<string, (typeof MCQ_PRACTICAL_BANK)[number]>(
  MCQ_PRACTICAL_BANK.map((q) => [q.id, q])
);

/**
 * Chấm điểm 100% trên Server cho bài mô phỏng 7 bước kỹ thuật viên.
 * TUYỆT ĐỐI KHÔNG tin tưởng điểm số `rubric.total` do client tự gửi lên!
 */
function computeVerifiedRubric(stepSummary: any, isTeacher = false) {
  const s1 = stepSummary?.step1 || {};
  const s2 = stepSummary?.step2 || {};
  const s3 = stepSummary?.step3 || {};
  const s4 = stepSummary?.step4 || {};
  const s5 = stepSummary?.step5 || {};
  const s6 = stepSummary?.step6 || {};
  const s7 = stepSummary?.step7 || {};

  let safety = 0;
  if (Boolean(s3.pullPlugDischargeChecked)) safety += 0.75;
  if (Boolean(s7.benchCleaned)) safety += 0.5;
  // Chỉ cộng điểm xác nhận Điểm dừng an toàn khi có phiên Giảng viên xác thực
  if (isTeacher && Boolean(s2.isVerifiedMatch) && Boolean(s2.teacherApprovedStop1)) safety += 0.75;

  let diagnosis = 0;
  if (Boolean(s1.completed)) diagnosis += 0.75;
  if (Boolean(s3.screenRevived)) diagnosis += 1.75;

  let operation = 0;
  if (
    Boolean(s4.thermalPasteBeanSize) &&
    Boolean(s4.fanHeldWhenBlowing) &&
    Boolean(s4.cpuFanPlugged)
  ) {
    operation += 1.5;
  }
  if (Boolean(s2.samplesOpened)) operation += 0.75;
  if (Boolean(s5.deviceManagerClean)) operation += 0.75;

  let verification = 0;
  if (Boolean(s6.peripheralsWorking) && Boolean(s6.testPagePrinted)) verification += 0.75;
  if (Boolean(s7.tempUnder75Checked) && Boolean(s7.dataIntact100Checked)) {
    verification += 0.75;
  }

  let handover = 0;
  if (Boolean(s7.benchCleaned)) handover += 0.25;
  // Chỉ cộng điểm ký duyệt bàn giao khi có phiên Giảng viên xác thực
  if (isTeacher && Boolean(s7.sheetSigned) && Boolean(s7.teacherApprovedStop3)) handover += 0.75;

  const total = Number(
    Math.min(10, Math.max(0, safety + diagnosis + operation + verification + handover)).toFixed(1)
  );
  const isPass = total >= 5.0;
  const rank =
    total >= 8.5 ? 'Xuất sắc' : total >= 7.0 ? 'Khá' : isPass ? 'Đạt yêu cầu' : 'Chưa Đạt';

  return {
    safety: Number(safety.toFixed(2)),
    diagnosis: Number(diagnosis.toFixed(2)),
    operation: Number(operation.toFixed(2)),
    verification: Number(verification.toFixed(2)),
    handover: Number(handover.toFixed(2)),
    total,
    isPass,
    rank,
  };
}

/**
 * Chấm điểm 100% trên Server cho đề thi trắc nghiệm ngẫu nhiên từ ngân hàng MCQ_PRACTICAL_BANK
 */
function computeVerifiedMcqBankScore(
  mcqSubmissions: Array<{ id?: string; selected?: number }>
) {
  const seenIds = new Set<string>();
  const validItems: Array<{
    id: string;
    selected: number;
    correctIndex: number;
    explanation: string;
  }> = [];

  for (const item of mcqSubmissions.slice(0, 50)) {
    const qId = String(item?.id || '').trim();
    if (!qId || seenIds.has(qId)) continue;
    const bankQ = MCQ_BANK_BY_ID.get(qId);
    if (!bankQ) continue;
    seenIds.add(qId);
    validItems.push({
      id: qId,
      selected: typeof item?.selected === 'number' ? item.selected : -1,
      correctIndex: bankQ.correctIndex,
      explanation: bankQ.explanation || '',
    });
  }

  if (validItems.length === 0) {
    return null;
  }

  let correctCount = 0;
  for (const v of validItems) {
    if (v.selected === v.correctIndex) correctCount++;
  }

  const totalQuestions = validItems.length;
  const score10 = Number(((correctCount / totalQuestions) * 10).toFixed(1));
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const isPass = score10 >= 5.0;

  return {
    correctCount,
    totalQuestions,
    score10,
    percentage,
    status: isPass ? 'ĐẠT' : 'CHƯA ĐẠT',
    rank:
      score10 >= 8.5
        ? 'Xuất sắc'
        : score10 >= 7.0
        ? 'Khá'
        : isPass
        ? 'Đạt'
        : 'Chưa đạt',
    review: validItems.map((v) => ({
      id: v.id,
      selected: v.selected,
      correctIndex: v.correctIndex,
      isCorrect: v.selected === v.correctIndex,
      explanation: v.explanation,
    })),
  };
}

/**
 * Kiểm tra Mã PIN Ca Thi (class_pin) của Lớp học hoặc biến môi trường EXAM_PIN
 * Chỉ cho phép ghi điểm vào bảng sổ điểm chính thức `submissions` khi khớp PIN hoặc có phiên Giảng viên
 */
async function verifyClassExamPin(
  env: Record<string, any>,
  className: string,
  inputPin: string
): Promise<boolean> {
  const cleanPin = inputPin.trim();
  if (!cleanPin) return false;

  // 1. Kiểm tra mã PIN ca thi toàn cục nếu giảng viên cấu hình EXAM_PIN trên Cloudflare
  const globalExamPin = String(env?.EXAM_PIN || '').trim();
  if (globalExamPin && (await timingSafeEqualStr(cleanPin, globalExamPin))) {
    return true;
  }

  // 2. Kiểm tra class_pin của lớp tương ứng trong Cloudflare D1
  if (env?.DB && className) {
    try {
      const cls = await env.DB.prepare(
        `SELECT class_pin FROM classes
         WHERE is_active = 1
           AND (UPPER(class_name) = UPPER(?) OR UPPER(class_code) = UPPER(?) OR id = ?)
         LIMIT 1`
      )
        .bind(className, className, className)
        .first();
      const dbPin = String(cls?.class_pin || '').trim();
      if (dbPin && (await timingSafeEqualStr(cleanPin, dbPin))) {
        return true;
      }
    } catch {
      // Bỏ qua nếu cột class_pin chưa tồn tại trên bản D1 cũ
    }
  }

  // 3. Kiểm tra trên MEM_CLASSES (chế độ fallback khi chưa gắn D1)
  const memClasses: any[] = (globalThis as any).MEM_CLASSES || [];
  const matchedMem = memClasses.find(
    (c) =>
      c &&
      (String(c.class_name || '').toUpperCase() === className.toUpperCase() ||
        String(c.class_code || '').toUpperCase() === className.toUpperCase() ||
        c.id === className)
  );
  const memPin = String(matchedMem?.class_pin || '').trim();
  if (memPin && (await timingSafeEqualStr(cleanPin, memPin))) {
    return true;
  }

  return false;
}

const QUESTION_BANKS: Record<string, any[]> = {
  'phan-cung': [
    {
      id: 'pc_01',
      question:
        "Linh kiện nào sau đây được coi là 'bộ não' điều khiển mọi hoạt động tính toán của máy tính?",
      options: [
        'RAM (Random Access Memory)',
        'CPU (Central Processing Unit)',
        'GPU (Graphics Processing Unit)',
        'Bộ nguồn (PSU)',
      ],
      correct: 1,
      explanation:
        'CPU (Central Processing Unit) là bộ vi xử lý trung tâm, thực thi các lệnh chương trình.',
    },
    {
      id: 'pc_02',
      question:
        'Khi tắt máy tính hoặc mất điện đột ngột, dữ liệu lưu trong linh kiện nào sau đây sẽ bị mất hoàn toàn?',
      options: ['Ổ đĩa cứng SSD', 'Ổ đĩa cứng HDD', 'Bộ nhớ RAM', 'ROM BIOS'],
      correct: 2,
      explanation:
        'RAM là bộ nhớ truy xuất ngẫu nhiên khả biến (volatile), mất toàn bộ dữ liệu khi ngắt điện.',
    },
    {
      id: 'pc_03',
      question:
        'Cổng giao tiếp nào hiện nay phổ biến nhất để xuất hình ảnh kèm âm thanh kỹ thuật số chất lượng cao ra màn hình?',
      options: ['VGA (D-Sub)', 'DVI', 'HDMI / DisplayPort', 'Cổng COM (RS-232)'],
      correct: 2,
      explanation:
        'HDMI và DisplayPort truyền tải đồng thời cả hình ảnh kỹ thuật số độ nét cao lẫn tín hiệu âm thanh.',
    },
    {
      id: 'pc_04',
      question:
        'Keo tản nhiệt (Thermal Paste) có tác dụng chủ yếu nào sau đây trong phần cứng máy tính?',
      options: [
        'Gắn dính vĩnh viễn CPU vào socket',
        'Lấp đầy các khe hở siêu vi giữa bề mặt CPU và đế tản nhiệt để dẫn nhiệt tốt hơn',
        'Làm sạch bụi bẩn trên vi xử lý',
        'Cung cấp nguồn điện phụ cho quạt tản nhiệt',
      ],
      correct: 1,
      explanation:
        'Keo tản nhiệt loại bỏ các bọt khí siêu nhỏ giữa bề mặt IHS của CPU và quạt tản nhiệt, tối đa hóa hiệu suất dẫn nhiệt.',
    },
    {
      id: 'pc_05',
      question:
        'Ổ lưu trữ thể rắn SSD chuẩn NVMe sử dụng khe cắm vật lý nào trên bo mạch chủ (Mainboard)?',
      options: ['Khe PCI thông thường', 'Khe cắm M.2 PCIe', 'Cổng SATA 2', 'Khe cắm RAM DDR4'],
      correct: 1,
      explanation:
        'SSD NVMe sử dụng giao tiếp khe cắm chuẩn M.2 chạy trên băng thông PCIe tốc độ cao.',
    },
  ],
  mang: [
    {
      id: 'net_01',
      question:
        'Mô hình tham chiếu OSI chuẩn hóa truyền thông mạng máy tính bao gồm bao nhiêu tầng (layers)?',
      options: ['4 tầng', '5 tầng', '7 tầng', '9 tầng'],
      correct: 2,
      explanation:
        'Mô hình OSI gồm 7 tầng: Vật lý, Liên kết dữ liệu, Mạng, Giao vận, Phiên, Trình diễn, Ứng dụng.',
    },
    {
      id: 'net_02',
      question:
        'Thiết bị mạng nào hoạt động tại Tầng 3 (Network Layer) để định tuyến gói tin giữa các mạng IP khác nhau?',
      options: ['Hub', 'Switch chuẩn Layer 2', 'Router (Bộ định tuyến)', 'Repeater (Bộ lặp sóng)'],
      correct: 2,
      explanation:
        'Router là thiết bị tầng 3 chịu trách nhiệm định tuyến đường đi cho gói tin giữa các mạng logic khác nhau.',
    },
    {
      id: 'net_03',
      question:
        'Địa chỉ IPv4 nào sau đây thuộc dải địa chỉ mạng riêng (Private IP) dùng trong mạng nội bộ LAN?',
      options: ['8.8.8.8', '192.168.1.100', '1.1.1.1', '203.162.0.11'],
      correct: 1,
      explanation: 'Dải IP riêng theo RFC 1918 gồm: 10.0.0.0/8, 172.16.0.0/12, và 192.168.0.0/16.',
    },
    {
      id: 'net_04',
      question:
        'Giao thức nào có nhiệm vụ tự động cấp phát địa chỉ IP, Subnet Mask và Gateway cho các thiết bị khi kết nối vào mạng?',
      options: [
        'DNS (Domain Name System)',
        'DHCP (Dynamic Host Configuration Protocol)',
        'FTP (File Transfer Protocol)',
        'HTTP (Hypertext Transfer Protocol)',
      ],
      correct: 1,
      explanation:
        'DHCP tự động cấu hình và cấp phát thông số mạng (IP, Mask, Gateway, DNS) cho client.',
    },
    {
      id: 'net_05',
      question:
        'Lệnh dòng lệnh (Command Line) nào dùng để kiểm tra tính thông suốt kết nối giữa 2 nút mạng bằng gói tin ICMP?',
      options: ['ipconfig /all', 'ping', 'tracert', 'netstat'],
      correct: 1,
      explanation:
        'Lệnh ping gửi gói tin ICMP Echo Request để xác định khả năng phản hồi và độ trễ tới máy đích.',
    },
  ],
};

// Đảm bảo bảng assessments có sẵn 3 dòng khóa ngoại cơ bản trên D1 cũ (chỉ chạy 1 lần / isolate)
async function ensureAssessmentSeeds(db: any) {
  if (!db || (globalThis as any)._assessmentSeedsEnsured) return;
  try {
    await db
      .prepare(
        `INSERT OR IGNORE INTO assessments (id, slug, title, subject, duration_minutes, total_questions, pass_score) VALUES
         ('asm_pc', 'phan-cung', 'Đánh giá năng lực: Phần cứng máy tính (OL-01)', 'Phần cứng máy tính', 90, 30, 5.0),
         ('asm_net', 'mang', 'Đánh giá năng lực: Mạng máy tính', 'Mạng căn bản & LAN/WAN', 45, 30, 5.0),
         ('asm_hsg', 'hsg', 'Bồi dưỡng & Sát hạch HSG Phần cứng - Mạng', 'Phần cứng & Quản trị mạng', 150, 40, 5.0)`
      )
      .run();
    (globalThis as any)._assessmentSeedsEnsured = true;
  } catch {
    // Bỏ qua nếu bảng chưa khởi tạo
  }
}

export const OPTIONS: APIRoute = async ({ request }) => {
  return new Response(null, { headers: getCorsHeaders(request, METHODS) });
};

// 1. GET QUESTIONS
export const GET: APIRoute = async ({ request }) => {
  const url = new URL(request.url);
  const slug = url.searchParams.get('slug') || 'phan-cung';
  const bank = QUESTION_BANKS[slug] || QUESTION_BANKS['phan-cung'];

  const questionsForStudent = bank.map((q, idx) => ({
    id: q.id,
    num: idx + 1,
    question: q.question,
    options: q.options,
  }));

  return jsonResponse(
    request,
    {
      ok: true,
      slug,
      total: questionsForStudent.length,
      questions: questionsForStudent,
    },
    200,
    METHODS
  );
};

// 2. POST ASSESSMENT RESULT (Chấm điểm 100% trên Server + Khóa sổ điểm chính thức bằng PIN Lớp / Giảng viên)
export const POST: APIRoute = async ({ request, locals }) => {
  const env = getRuntimeEnv(locals);
  const clientIp = getClientIp(request);

  const rl = assessmentRateLimiter.check(clientIp);
  if (!rl.allowed) {
    return jsonResponse(
      request,
      { ok: false, error: 'Tần suất nộp bài quá cao. Vui lòng thử lại sau 1 phút.' },
      429,
      METHODS,
      { 'Retry-After': String(rl.retryAfterSec) }
    );
  }

  try {
    const contentLength = Number(request.headers.get('content-length') || '0');
    if (contentLength > MAX_BODY_BYTES) {
      return jsonResponse(
        request,
        { ok: false, error: 'Dữ liệu bài thi vượt quá giới hạn 32 KB.' },
        413,
        METHODS
      );
    }

    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_BYTES) {
      return jsonResponse(
        request,
        { ok: false, error: 'Dữ liệu bài thi vượt quá giới hạn 32 KB.' },
        413,
        METHODS
      );
    }

    let body: Record<string, any>;
    try {
      body = JSON.parse(rawBody || '{}') as Record<string, any>;
    } catch {
      return jsonResponse(
        request,
        { ok: false, error: 'Dữ liệu JSON bài thi không hợp lệ.' },
        400,
        METHODS
      );
    }

    const slug = String(body.slug || 'phan-cung').trim();
    const assessmentId = SLUG_TO_ASSESSMENT_ID[slug] || 'asm_pc';
    const rawStudentName = String(body.studentName || '').trim().slice(0, 120);
    const studentName = rawStudentName || 'Học sinh';
    const studentCode = String(body.studentCode || body.student_code || '').trim().slice(0, 40);
    const originalClass = String(body.originalClass || body.original_class || '').trim().slice(0, 80);
    const className = String(body.className || 'Lớp').trim().slice(0, 120);
    const station = String(body.station || '').trim().slice(0, 60);
    const inputPin = String(body.classPin || body.class_pin || '').trim();
    const userAnswers = body.answers || {};

    // Xác minh quyền ghi vào sổ điểm chính thức (`submissions`)
    const isTeacher = await checkAdminAuth(request, env);
    let isOfficial = isTeacher;

    if (!isOfficial && inputPin) {
      const pinValid = await verifyClassExamPin(env, className, inputPin);
      if (!pinValid) {
        return jsonResponse(
          request,
          {
            ok: false,
            error:
              'Mã PIN ca thi không chính xác hoặc lớp chưa mở PIN nộp điểm chính thức. Hãy kiểm tra lại với Giảng viên (hoặc để trống ô Mã PIN để làm bài chế độ Tự luyện)!',
          },
          403,
          METHODS
        );
      }
      isOfficial = true;
    }

    const dateOnly = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
    }).format(new Date());

    // -----------------------------------------------------------------------
    // LUỒNG A: BÀI THI MÔ PHỎNG QUY TRÌNH 7 BƯỚC (YÊU CẦU BẮT BUỘC stepSummary)
    // Chỉ giảng viên (isTeacher) mới được ghi chính thức cờ duyệt Điểm dừng an toàn
    // -----------------------------------------------------------------------
    if (userAnswers && userAnswers.stepSummary && typeof userAnswers.stepSummary === 'object') {
      const isOfficialSimulation = isTeacher;
      const verifiedRubric = computeVerifiedRubric(userAnswers.stepSummary, isTeacher);
      const score10 = verifiedRubric.total;
      const total = 10;
      const percentage = Math.round((score10 / 10) * 100);
      const status = verifiedRubric.isPass ? 'ĐẠT' : 'CHƯA ĐẠT';
      const answersJson = JSON.stringify({
        ...userAnswers,
        verifiedRubric,
        mode: isOfficialSimulation ? 'official' : 'practice',
      });
      if (answersJson.length > MAX_JSON_FIELD_CHARS) {
        return jsonResponse(
          request,
          { ok: false, error: 'Dữ liệu mô phỏng vượt quá giới hạn 8 KB.' },
          400,
          METHODS
        );
      }

      if (env?.DB) {
        try {
          await ensureAssessmentSeeds(env.DB);
          const resId = `sim_${crypto.randomUUID()}`;
          await env.DB.prepare(
            `INSERT INTO assessment_results (id, assessment_id, student_name, student_code, original_class, class_name, station, score, total, percentage, status, answers_json)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
            .bind(
              resId,
              assessmentId,
              studentName,
              studentCode,
              originalClass,
              className,
              station,
              score10,
              total,
              percentage,
              status,
              answersJson
            )
            .run();

          if (isOfficialSimulation) {
            const subId = `sub_${crypto.randomUUID()}`;
            const sessionName = `[Sát hạch Chính thức] ${String(
              userAnswers.ticketTitle || 'Phần cứng PC (OL-01)'
            ).slice(0, 120)}`;
            const detailsJson = JSON.stringify({
              ...userAnswers,
              verifiedRubric,
              verifiedByTeacher: true,
            });
            if (detailsJson.length > MAX_JSON_FIELD_CHARS) {
              return jsonResponse(
                request,
                { ok: false, error: 'Chi tiết nghiệm thu vượt quá giới hạn 8 KB.' },
                400,
                METHODS
              );
            }
            await env.DB.prepare(
              `INSERT INTO submissions (id, class_name, session_name, student_name, student_code, original_class, station, date_only, score, details_json, status)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
            )
              .bind(
                subId,
                className,
                sessionName,
                studentName,
                studentCode,
                originalClass,
                station,
                dateOnly,
                score10,
                detailsJson,
                verifiedRubric.isPass ? 'Đạt' : 'Cần rèn luyện'
              )
              .run();
            await writeAuditLog(
              env.DB,
              'ASSESSMENT_OFFICIAL_SUBMIT',
              `Nộp bài mô phỏng chính thức: ${studentName} (${className}) - ${score10}đ`,
              clientIp,
              'CN. Phạm Tiến Đông'
            );
          }
        } catch (err) {
          console.error('[POST /api/assessments] D1 Simulation Write Error:', err);
          return jsonResponse(
            request,
            { ok: false, error: 'Không thể lưu kết quả mô phỏng vào cơ sở dữ liệu.' },
            500,
            METHODS
          );
        }
      } else if (isOfficialSimulation) {
        (globalThis as any).MEM_SCORES = (globalThis as any).MEM_SCORES || [];
        (globalThis as any).MEM_SCORES.unshift({
          id: `sub_${crypto.randomUUID()}`,
          class_name: className,
          className,
          session_name: `[Sát hạch Chính thức] ${String(userAnswers.ticketTitle || 'Phần cứng PC (OL-01)').slice(0, 120)}`,
          student_name: studentName,
          studentName,
          student_code: studentCode,
          original_class: originalClass,
          station,
          date_only: dateOnly,
          score: score10,
          status: verifiedRubric.isPass ? 'Đạt' : 'Cần rèn luyện',
          submitted_at: new Date().toISOString(),
        });
      }

      return jsonResponse(
        request,
        {
          ok: true,
          isSimulation: true,
          savedOfficial: isOfficialSimulation,
          mode: isOfficialSimulation ? 'official' : 'practice',
          studentName,
          studentCode,
          originalClass,
          className,
          station,
          score10,
          total,
          percentage,
          status,
          rubric: verifiedRubric,
        },
        200,
        METHODS
      );
    }

    // -----------------------------------------------------------------------
    // LUỒNG B: BÀI THI TRẮC NGHIỆM 100 CÂU THỰC CHIẾN (MCQ_PRACTICAL_BANK)
    // -----------------------------------------------------------------------
    if (userAnswers && Array.isArray(userAnswers.mcqSubmissions)) {
      const graded = computeVerifiedMcqBankScore(userAnswers.mcqSubmissions);
      if (!graded) {
        return jsonResponse(
          request,
          { ok: false, error: 'Danh sách câu hỏi trắc nghiệm nộp lên không hợp lệ!' },
          400,
          METHODS
        );
      }

      const answersJson = JSON.stringify({
        mcqSubmissions: userAnswers.mcqSubmissions,
        mode: isOfficial ? 'official' : 'practice',
      });
      if (answersJson.length > MAX_JSON_FIELD_CHARS) {
        return jsonResponse(
          request,
          { ok: false, error: 'Dữ liệu bài làm trắc nghiệm vượt quá giới hạn 8 KB.' },
          400,
          METHODS
        );
      }

      const shouldPersist = Boolean(rawStudentName) || isOfficial;

      if (shouldPersist) {
        if (env?.DB) {
          try {
            await ensureAssessmentSeeds(env.DB);
            const resId = `mcq_${crypto.randomUUID()}`;
            await env.DB.prepare(
              `INSERT INTO assessment_results (id, assessment_id, student_name, student_code, original_class, class_name, station, score, total, percentage, status, answers_json)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
            )
              .bind(
                resId,
                assessmentId,
                studentName,
                studentCode,
                originalClass,
                className,
                station,
                graded.score10,
                graded.totalQuestions,
                graded.percentage,
                graded.status,
                answersJson
              )
              .run();

            if (isOfficial) {
              const subId = `sub_${crypto.randomUUID()}`;
              const sessionName = `[Trắc nghiệm Chính thức] ${String(
                userAnswers.ticketTitle || 'Trắc nghiệm Phần cứng TT55'
              ).slice(0, 120)}`;
              const detailsJson = JSON.stringify({
                score10: graded.score10,
                correctCount: graded.correctCount,
                totalQuestions: graded.totalQuestions,
                percentage: graded.percentage,
                status: graded.status,
                rank: graded.rank,
                verifiedByPinOrTeacher: true,
              });
              await env.DB.prepare(
                `INSERT INTO submissions (id, class_name, session_name, student_name, student_code, original_class, station, date_only, score, details_json, status)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
              )
                .bind(
                  subId,
                  className,
                  sessionName,
                  studentName,
                  studentCode,
                  originalClass,
                  station,
                  dateOnly,
                  graded.score10,
                  detailsJson,
                  graded.score10 >= 5.0 ? 'Đạt' : 'Cần rèn luyện'
                )
                .run();
            }
          } catch (err) {
            console.error('[POST /api/assessments] D1 MCQ Bank Write Error:', err);
            return jsonResponse(
              request,
              { ok: false, error: 'Không thể lưu kết quả trắc nghiệm vào cơ sở dữ liệu.' },
              500,
              METHODS
            );
          }
        } else if (isOfficial) {
          (globalThis as any).MEM_SCORES = (globalThis as any).MEM_SCORES || [];
          (globalThis as any).MEM_SCORES.unshift({
            id: `sub_${crypto.randomUUID()}`,
            class_name: className,
            className,
            session_name: `[Trắc nghiệm Chính thức] ${String(userAnswers.ticketTitle || 'Trắc nghiệm Phần cứng TT55').slice(0, 120)}`,
            student_name: studentName,
            studentName,
            student_code: studentCode,
            original_class: originalClass,
            station,
            date_only: dateOnly,
            score: graded.score10,
            status: graded.score10 >= 5.0 ? 'Đạt' : 'Cần rèn luyện',
            submitted_at: new Date().toISOString(),
          });
        }
      }

      return jsonResponse(
        request,
        {
          ok: true,
          savedOfficial: isOfficial,
          mode: isOfficial ? 'official' : 'practice',
          studentName,
          studentCode,
          originalClass,
          className,
          correctCount: graded.correctCount,
          total: graded.totalQuestions,
          percentage: graded.percentage,
          score10: graded.score10,
          status: graded.status,
          rank: graded.rank,
          review: graded.review,
        },
        200,
        METHODS
      );
    }

    // Chặn đứng mọi payload cố tình gửi `answers.rubric.total` mà không có `stepSummary` hay `mcqSubmissions`
    if (userAnswers && userAnswers.rubric) {
      return jsonResponse(
        request,
        {
          ok: false,
          error:
            'Dữ liệu bài thi thiếu chi tiết từng bước để máy chủ thẩm định điểm (từ chối điểm tự tính từ trình duyệt).',
        },
        400,
        METHODS
      );
    }

    // -----------------------------------------------------------------------
    // LUỒNG C: BÀI TRẮC NGHIỆM CƠ BẢN THEO SLUG (QUESTION_BANKS)
    // -----------------------------------------------------------------------
    const bank = QUESTION_BANKS[slug] || QUESTION_BANKS['phan-cung'];
    let correctCount = 0;
    const reviewDetails: any[] = [];

    bank.forEach((q) => {
      const selected = userAnswers[q.id];
      const isCorrect = selected === q.correct;
      if (isCorrect) correctCount++;

      reviewDetails.push({
        id: q.id,
        question: q.question,
        options: q.options,
        userSelected: selected !== undefined ? selected : -1,
        correctOption: q.correct,
        isCorrect,
        explanation: q.explanation,
      });
    });

    const total = bank.length;
    const percentage = Math.round((correctCount / total) * 100);
    const score10 = Number(((correctCount / total) * 10).toFixed(1));
    const status = score10 >= 5.0 ? 'ĐẠT' : 'CHƯA ĐẠT';

    const basicAnswersJson = JSON.stringify(userAnswers);
    if (basicAnswersJson.length > MAX_JSON_FIELD_CHARS) {
      return jsonResponse(
        request,
        { ok: false, error: 'Dữ liệu bài làm vượt quá giới hạn 8 KB.' },
        400,
        METHODS
      );
    }

    if (env?.DB) {
      try {
        await ensureAssessmentSeeds(env.DB);
        const resId = `asm_${crypto.randomUUID()}`;
        await env.DB.prepare(
          `INSERT INTO assessment_results (id, assessment_id, student_name, student_code, original_class, class_name, station, score, total, percentage, status, answers_json)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            resId,
            assessmentId,
            studentName,
            studentCode,
            originalClass,
            className,
            station,
            score10,
            total,
            percentage,
            status,
            basicAnswersJson
          )
          .run();
      } catch (err) {
        console.error('[POST /api/assessments] D1 Basic Quiz Write Error:', err);
        return jsonResponse(
          request,
          { ok: false, error: 'Không thể lưu kết quả trắc nghiệm vào cơ sở dữ liệu.' },
          500,
          METHODS
        );
      }
    }

    return jsonResponse(
      request,
      {
        ok: true,
        savedOfficial: false,
        mode: 'practice',
        studentName,
        studentCode,
        originalClass,
        className,
        correctCount,
        total,
        percentage,
        score10,
        status,
        review: reviewDetails,
      },
      200,
      METHODS
    );
  } catch (e) {
    console.error('[POST /api/assessments] Unexpected Error:', e);
    return jsonResponse(
      request,
      { ok: false, error: 'Đã có sự cố khi xử lý bài thi. Vui lòng thử lại.' },
      500,
      METHODS
    );
  }
};
