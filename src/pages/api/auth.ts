import type { APIRoute } from 'astro';
import {
  createTeacherToken,
  checkAdminAuth,
  getConfiguredTeacherSecret,
  timingSafeEqualStr,
  buildTeacherSessionCookie,
  buildClearTeacherSessionCookie,
} from '../../lib/auth';
import {
  getCorsHeaders,
  jsonResponse,
  getClientIp,
  getRuntimeEnv,
  writeAuditLog,
} from '../../lib/apiCore';

export const prerender = false;

const METHODS = 'POST, GET, DELETE, OPTIONS';

// Chống Brute-Force: Tối đa 5 lần nhập sai liên tiếp trong 15 phút trên mỗi IP
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000;
const FAILED_LOGIN_MAP = new Map<string, { fails: number; lockedUntil: number; resetAt: number }>();

function pruneFailedMap(now: number) {
  if (FAILED_LOGIN_MAP.size < 1000) return;
  for (const [ip, rec] of FAILED_LOGIN_MAP.entries()) {
    if (now > rec.resetAt && now > rec.lockedUntil) {
      FAILED_LOGIN_MAP.delete(ip);
    }
  }
}

function checkLoginLockout(ip: string): { locked: boolean; retryAfterSec: number } {
  const now = Date.now();
  const rec = FAILED_LOGIN_MAP.get(ip);
  if (!rec) return { locked: false, retryAfterSec: 0 };
  if (rec.lockedUntil > now) {
    return {
      locked: true,
      retryAfterSec: Math.max(1, Math.ceil((rec.lockedUntil - now) / 1000)),
    };
  }
  if (now > rec.resetAt) {
    FAILED_LOGIN_MAP.delete(ip);
  }
  return { locked: false, retryAfterSec: 0 };
}

function recordFailedLogin(ip: string): { locked: boolean; remainingAttempts: number } {
  const now = Date.now();
  pruneFailedMap(now);
  const rec = FAILED_LOGIN_MAP.get(ip);
  if (!rec || now > rec.resetAt) {
    FAILED_LOGIN_MAP.set(ip, {
      fails: 1,
      lockedUntil: 0,
      resetAt: now + LOCKOUT_WINDOW_MS,
    });
    return { locked: false, remainingAttempts: MAX_FAILED_ATTEMPTS - 1 };
  }

  rec.fails += 1;
  if (rec.fails >= MAX_FAILED_ATTEMPTS) {
    rec.lockedUntil = now + LOCKOUT_WINDOW_MS;
    return { locked: true, remainingAttempts: 0 };
  }
  return { locked: false, remainingAttempts: MAX_FAILED_ATTEMPTS - rec.fails };
}

export const OPTIONS: APIRoute = async ({ request }) => {
  return new Response(null, { headers: getCorsHeaders(request, METHODS) });
};

// 1. ĐĂNG NHẬP GIẢNG VIÊN -> CẤP COOKIE HTTPONLY + CHỮ KÝ HMAC-SHA256
export const POST: APIRoute = async ({ request, locals }) => {
  const env = getRuntimeEnv(locals);
  const validSecret = getConfiguredTeacherSecret(env);
  const clientIp = getClientIp(request);

  if (!validSecret) {
    return jsonResponse(
      request,
      {
        ok: false,
        error:
          'Máy chủ chưa cấu hình biến môi trường TEACHER_SECRET. Vui lòng thiết lập trên Cloudflare Dashboard.',
      },
      503,
      METHODS
    );
  }

  const lockState = checkLoginLockout(clientIp);
  if (lockState.locked) {
    const minutes = Math.ceil(lockState.retryAfterSec / 60);
    return jsonResponse(
      request,
      {
        ok: false,
        error: `Tạm khóa đăng nhập do nhập sai quá ${MAX_FAILED_ATTEMPTS} lần liên tiếp. Vui lòng thử lại sau ${minutes} phút!`,
      },
      429,
      METHODS,
      { 'Retry-After': String(lockState.retryAfterSec) }
    );
  }

  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, any>;
    const inputSecret = String(body.secret || '').trim();
    const rememberMe = Boolean(body.rememberMe);

    if (!inputSecret) {
      return jsonResponse(
        request,
        { ok: false, error: 'Vui lòng nhập mã bí mật của Giảng viên!' },
        400,
        METHODS
      );
    }

    const isMatch = await timingSafeEqualStr(inputSecret, validSecret);
    if (!isMatch) {
      const failState = recordFailedLogin(clientIp);
      await writeAuditLog(
        env?.DB,
        'ADMIN_LOGIN_FAILED',
        `Nhập sai mã bí mật (còn ${failState.remainingAttempts} lượt thử)`,
        clientIp,
        'Unknown'
      );

      if (failState.locked) {
        return jsonResponse(
          request,
          {
            ok: false,
            error: `Đã nhập sai ${MAX_FAILED_ATTEMPTS} lần liên tiếp. Hệ thống tạm khóa đăng nhập 15 phút để bảo vệ an toàn!`,
          },
          429,
          METHODS,
          { 'Retry-After': String(Math.ceil(LOCKOUT_WINDOW_MS / 1000)) }
        );
      }

      return jsonResponse(
        request,
        {
          ok: false,
          error: `Mã bí mật không chính xác (còn ${failState.remainingAttempts} lần thử trước khi tạm khóa).`,
        },
        401,
        METHODS
      );
    }

    // Đăng nhập thành công -> Xóa bộ đếm lỗi của IP & cấp HttpOnly Cookie
    FAILED_LOGIN_MAP.delete(clientIp);

    const ttlSeconds = rememberMe ? 7 * 86400 : 12 * 3600;
    const token = await createTeacherToken(validSecret, ttlSeconds);
    const cookieHeader = buildTeacherSessionCookie(
      token,
      request.url,
      rememberMe ? ttlSeconds : undefined
    );

    await writeAuditLog(
      env?.DB,
      'ADMIN_LOGIN_SUCCESS',
      `Đăng nhập quản trị thành công (rememberMe=${rememberMe})`,
      clientIp
    );

    return jsonResponse(
      request,
      {
        ok: true,
        valid: true,
        dbBound: Boolean(env?.DB),
        message: 'Xác thực Giảng viên thành công!',
        teacher: {
          name: 'CN. Phạm Tiến Đông',
          role: 'Giảng viên CNTT',
          authenticated_at: new Date().toISOString(),
        },
      },
      200,
      METHODS,
      { 'Set-Cookie': cookieHeader }
    );
  } catch {
    return jsonResponse(
      request,
      { ok: false, error: 'Dữ liệu yêu cầu không hợp lệ' },
      400,
      METHODS
    );
  }
};

// 2. KIỂM TRA TRẠNG THÁI PHIÊN ĐĂNG NHẬP HIỆN TẠI
export const GET: APIRoute = async ({ request, locals }) => {
  const env = getRuntimeEnv(locals);
  const validSecret = getConfiguredTeacherSecret(env);
  const url = new URL(request.url);
  const isSilentCheck = url.searchParams.get('silent') === '1';

  if (!validSecret) {
    return jsonResponse(
      request,
      {
        ok: isSilentCheck,
        valid: false,
        dbBound: Boolean(env?.DB),
        error: 'TEACHER_SECRET chưa được thiết lập',
      },
      isSilentCheck ? 200 : 503,
      METHODS
    );
  }

  const isValid = await checkAdminAuth(request, env);
  if (isValid) {
    return jsonResponse(
      request,
      {
        ok: true,
        valid: true,
        dbBound: Boolean(env?.DB),
        teacher: {
          name: 'CN. Phạm Tiến Đông',
          role: 'Giảng viên CNTT',
        },
      },
      200,
      METHODS
    );
  }

  if (isSilentCheck) {
    return jsonResponse(
      request,
      { ok: true, valid: false, dbBound: Boolean(env?.DB) },
      200,
      METHODS
    );
  }

  return jsonResponse(
    request,
    {
      ok: false,
      valid: false,
      error: 'Phiên làm việc hết hạn hoặc chưa đăng nhập',
    },
    401,
    METHODS
  );
};

// 3. ĐĂNG XUẤT -> XÓA COOKIE HTTPONLY TRÊN TRÌNH DUYỆT (Chỉ ghi audit_logs nếu có phiên hợp lệ)
export const DELETE: APIRoute = async ({ request, locals }) => {
  const env = getRuntimeEnv(locals);
  const clientIp = getClientIp(request);
  const isAuthenticated = await checkAdminAuth(request, env);
  if (isAuthenticated) {
    await writeAuditLog(env?.DB, 'ADMIN_LOGOUT', 'Đăng xuất khỏi phiên quản trị', clientIp);
  }

  return jsonResponse(
    request,
    { ok: true, message: 'Đã đăng xuất khỏi phiên Giảng viên' },
    200,
    METHODS,
    { 'Set-Cookie': buildClearTeacherSessionCookie(request.url) }
  );
};
