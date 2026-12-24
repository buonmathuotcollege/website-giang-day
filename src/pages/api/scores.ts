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

export const prerender = false;

const METHODS = 'GET, POST, DELETE, OPTIONS';
const MAX_BODY_BYTES = 32768;
const MAX_JSON_FIELD_CHARS = 8192;

(globalThis as any).MEM_SCORES = (globalThis as any).MEM_SCORES || [];

// Giới hạn 180 requests/phút/IP (cho phép phòng máy 30-40 máy NAT chung 1 IP vẫn mượt mà)
const scoresRateLimiter = createBoundedRateLimiter({
  maxRequests: 180,
  windowMs: 60_000,
  maxKeys: 2000,
});

/**
 * Xác thực Mã PIN lớp/ca thi khi học sinh hoặc máy trạm gửi dữ liệu vào /api/scores
 */
async function verifyScorePin(
  env: Record<string, any>,
  className: string,
  inputPin: string
): Promise<boolean> {
  const cleanPin = inputPin.trim();
  if (!cleanPin) return false;

  const globalExamPin = String(env?.EXAM_PIN || '').trim();
  if (globalExamPin && (await timingSafeEqualStr(cleanPin, globalExamPin))) {
    return true;
  }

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
      // Bỏ qua nếu cột class_pin chưa tồn tại
    }

    try {
      const sess = await env.DB.prepare(
        `SELECT class_pin FROM sessions
         WHERE is_open = 1
           AND class_pin != ''
           AND (
             UPPER(session_code) = UPPER(?)
             OR UPPER(session_title) = UPPER(?)
             OR class_id IN (
               SELECT id FROM classes
               WHERE UPPER(class_name) = UPPER(?) OR UPPER(class_code) = UPPER(?) OR id = ?
             )
           )
         LIMIT 1`
      )
        .bind(className, className, className, className, className)
        .first();
      const sessPin = String(sess?.class_pin || '').trim();
      if (sessPin && (await timingSafeEqualStr(cleanPin, sessPin))) {
        return true;
      }
    } catch {
      // Bỏ qua nếu bảng sessions chưa khởi tạo
    }
  }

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

export const OPTIONS: APIRoute = async ({ request }) => {
  return new Response(null, { headers: getCorsHeaders(request, METHODS) });
};

// 1. POST SCORE / ATTENDANCE
export const POST: APIRoute = async ({ request, locals }) => {
  const env = getRuntimeEnv(locals);
  const clientIp = getClientIp(request);
  const isTeacher = await checkAdminAuth(request, env);

  if (!isTeacher) {
    const rl = scoresRateLimiter.check(clientIp);
    if (!rl.allowed) {
      return jsonResponse(
        request,
        {
          ok: false,
          error: 'Tần suất gửi yêu cầu quá nhanh từ phòng máy. Vui lòng thử lại sau 1 phút.',
        },
        429,
        METHODS,
        { 'Retry-After': String(rl.retryAfterSec) }
      );
    }
  }

  try {
    const contentLength = Number(request.headers.get('content-length') || '0');
    if (contentLength > MAX_BODY_BYTES) {
      return jsonResponse(
        request,
        { ok: false, error: 'Dữ liệu gửi lên vượt quá giới hạn 32 KB.' },
        413,
        METHODS
      );
    }

    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_BYTES) {
      return jsonResponse(
        request,
        { ok: false, error: 'Dữ liệu gửi lên vượt quá giới hạn 32 KB.' },
        413,
        METHODS
      );
    }

    let data: Record<string, any>;
    try {
      data = JSON.parse(rawBody || '{}') as Record<string, any>;
    } catch {
      return jsonResponse(
        request,
        { ok: false, error: 'Nội dung JSON không hợp lệ.' },
        400,
        METHODS
      );
    }

    const id = `sub_${crypto.randomUUID()}`;
    const dateOnly = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
    }).format(new Date());

    const className = String(data.className || data.class_name || 'Lớp chung')
      .trim()
      .slice(0, 120);
    const sessionName = String(data.sessionName || data.session_name || 'Buổi thực hành')
      .trim()
      .slice(0, 160);
    const studentName = String(data.studentName || data.student_name || '')
      .trim()
      .slice(0, 120);
    const studentCode = String(data.studentCode || data.student_code || '')
      .trim()
      .slice(0, 40);
    const originalClass = String(data.originalClass || data.original_class || '')
      .trim()
      .slice(0, 80);
    const station = String(data.station || '').trim().slice(0, 60);
    const inputPin = String(data.classPin || data.class_pin || '').trim();

    // BẢO MẬT: Không tin cờ isAttendance từ client; bắt buộc phiên Giảng viên hoặc Mã PIN lớp/ca hợp lệ
    if (!isTeacher) {
      const pinValid = await verifyScorePin(env, className, inputPin);
      if (!pinValid) {
        return jsonResponse(
          request,
          {
            ok: false,
            error:
              'Yêu cầu quyền Giảng viên hoặc Mã PIN lớp/ca hợp lệ để ghi nhận dữ liệu vào sổ điểm!',
          },
          403,
          METHODS
        );
      }
    }

    const isAttendance = Boolean(
      data.isAttendance ||
        data.details?.type === 'DiemDanhBuoi' ||
        sessionName.toLowerCase().includes('điểm danh')
    );

    if (!studentName) {
      return jsonResponse(
        request,
        { ok: false, error: 'Họ tên học sinh không được để trống' },
        400,
        METHODS
      );
    }

    const rawScore =
      data.score !== undefined ? data.score : data.grade10 !== undefined ? data.grade10 : 0;
    const numScore = Number(rawScore);
    const score = isAttendance
      ? 0.0
      : Number.isNaN(numScore)
      ? 0
      : Math.max(0, Math.min(10, Math.round(numScore * 10) / 10));

    const details = JSON.stringify({
      ...(data.details && typeof data.details === 'object' ? data.details : {}),
      isAttendance,
    });
    if (details.length > MAX_JSON_FIELD_CHARS) {
      return jsonResponse(
        request,
        { ok: false, error: 'Chi tiết bản ghi vượt quá giới hạn 8 KB.' },
        400,
        METHODS
      );
    }
    const status = isAttendance
      ? 'Đã điểm danh'
      : score >= 5.0
      ? 'Đạt'
      : 'Cần rèn luyện';

    if (env?.DB) {
      await env.DB.prepare(
        `INSERT INTO submissions (id, class_name, session_name, student_name, student_code, original_class, station, date_only, score, details_json, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          id,
          className,
          sessionName,
          studentName,
          studentCode,
          originalClass,
          station,
          dateOnly,
          score,
          details,
          status
        )
        .run();

      if (isTeacher) {
        await writeAuditLog(
          env.DB,
          'SCORE_CREATE',
          `Ghi điểm ${score} (${status}) cho ${studentName} - Lớp ${className}`,
          clientIp
        );
      }
    } else {
      (globalThis as any).MEM_SCORES.unshift({
        id,
        class_name: className,
        className,
        session_name: sessionName,
        sessionName,
        student_name: studentName,
        studentName,
        student_code: studentCode,
        studentCode,
        original_class: originalClass,
        originalClass,
        station,
        date_only: dateOnly,
        score,
        status,
        submitted_at: new Date().toISOString(),
      });
    }

    return jsonResponse(
      request,
      { ok: true, id, message: 'Ghi nhận kết quả thành công!' },
      200,
      METHODS
    );
  } catch (err) {
    console.error('[POST /api/scores] Internal Error:', err);
    return jsonResponse(
      request,
      { ok: false, error: 'Không thể lưu dữ liệu điểm vào lúc này. Vui lòng thử lại!' },
      500,
      METHODS
    );
  }
};

// 2. GET SCORES (Chỉ Giảng viên mới được xem sổ điểm)
export const GET: APIRoute = async ({ request, locals }) => {
  const env = getRuntimeEnv(locals);

  if (!(await checkAdminAuth(request, env))) {
    return jsonResponse(
      request,
      { ok: false, error: 'Yêu cầu quyền Giảng viên để xem bảng điểm!' },
      401,
      METHODS
    );
  }

  const url = new URL(request.url);
  const className = url.searchParams.get('class');
  const originalClass = url.searchParams.get('original_class');
  const dateFilter = url.searchParams.get('date');
  const limit = Math.min(1000, Math.max(1, Number(url.searchParams.get('limit') || 200)));

  if (env?.DB) {
    try {
      let query = 'SELECT * FROM submissions WHERE 1=1';
      const params: any[] = [];

      if (className) {
        query += ' AND class_name = ?';
        params.push(className);
      }
      if (originalClass) {
        query += ' AND original_class = ?';
        params.push(originalClass);
      }
      if (dateFilter) {
        query += ' AND date_only = ?';
        params.push(dateFilter);
      }

      query += ' ORDER BY submitted_at DESC LIMIT ?';
      params.push(limit);

      const res = await env.DB.prepare(query).bind(...params).all();
      return jsonResponse(
        request,
        { ok: true, data: res.results || [], from_d1: true },
        200,
        METHODS
      );
    } catch (err) {
      console.error('[GET /api/scores] D1 Query Error:', err);
    }
  }

  let list = [...((globalThis as any).MEM_SCORES || [])];
  if (className) {
    list = list.filter((s: any) => (s.class_name || s.className) === className);
  }
  if (originalClass) {
    list = list.filter(
      (s: any) => (s.original_class || s.originalClass) === originalClass
    );
  }
  if (dateFilter) {
    list = list.filter((s: any) => s.date_only === dateFilter);
  }

  return jsonResponse(
    request,
    { ok: true, data: list.slice(0, limit), from_d1: false },
    200,
    METHODS
  );
};

// 3. DELETE SCORE RECORD (Chỉ Giảng viên)
export const DELETE: APIRoute = async ({ request, locals }) => {
  const env = getRuntimeEnv(locals);
  const clientIp = getClientIp(request);

  if (!(await checkAdminAuth(request, env))) {
    return jsonResponse(
      request,
      { ok: false, error: 'Yêu cầu quyền Giảng viên để xóa bản ghi điểm!' },
      401,
      METHODS
    );
  }

  const url = new URL(request.url);
  const id = url.searchParams.get('id');
  if (!id) {
    return jsonResponse(
      request,
      { ok: false, error: 'Thiếu mã bản ghi điểm (id) cần xóa' },
      400,
      METHODS
    );
  }

  try {
    if (env?.DB) {
      await env.DB.prepare('DELETE FROM submissions WHERE id = ?').bind(id).run();
      await writeAuditLog(env.DB, 'SCORE_DELETE', `Xóa bản ghi điểm id=${id}`, clientIp);
    } else {
      (globalThis as any).MEM_SCORES = ((globalThis as any).MEM_SCORES || []).filter(
        (s: any) => s.id !== id
      );
    }
    return jsonResponse(
      request,
      { ok: true, message: 'Đã xóa bản ghi điểm thành công' },
      200,
      METHODS
    );
  } catch (err) {
    console.error('[DELETE /api/scores] Internal Error:', err);
    return jsonResponse(
      request,
      { ok: false, error: 'Không thể xóa bản ghi điểm lúc này.' },
      500,
      METHODS
    );
  }
};
