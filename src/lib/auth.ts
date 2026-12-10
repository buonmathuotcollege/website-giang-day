// ============================================================================
// HỆ THỐNG XÁC THỰC GIẢNG VIÊN BẰNG COOKIE HTTPONLY & TOKEN CHỮ KÝ SỐ HMAC-SHA256
// - So sánh bí mật thời gian hằng số (Constant-Time HMAC Digest Comparison)
// - Không lưu mật khẩu thô trong token hay localStorage
// - Khai tử hoàn toàn định dạng token Base64 legacy
// ============================================================================

export const TEACHER_COOKIE_NAME = 'cntt_teacher_session';

// Khóa ngẫu nhiên nội bộ trên mỗi isolate dùng riêng cho phép so sánh thời gian hằng số
const TIMING_SAFE_KEY_BYTES = new Uint8Array(32);
crypto.getRandomValues(TIMING_SAFE_KEY_BYTES);

function base64UrlEncode(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecode(str: string): string {
  let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4) b64 += '=';
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function bufferToBase64Url(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * So sánh 2 chuỗi bí mật theo thời gian hằng số (Constant-Time) bằng băm HMAC-SHA256
 * Không rò rỉ độ dài chuỗi hoặc vị trí ký tự sai qua kênh thời gian (Timing Attack)
 */
export async function timingSafeEqualStr(a: string, b: string): Promise<boolean> {
  if (typeof a !== 'string' || typeof b !== 'string' || !a || !b) {
    return false;
  }
  const key = await crypto.subtle.importKey(
    'raw',
    TIMING_SAFE_KEY_BYTES,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const enc = new TextEncoder();
  const [macA, macB] = await Promise.all([
    crypto.subtle.sign('HMAC', key, enc.encode(a)),
    crypto.subtle.sign('HMAC', key, enc.encode(b)),
  ]);
  const viewA = new Uint8Array(macA);
  const viewB = new Uint8Array(macB);
  if (viewA.length !== viewB.length) return false;

  let diff = 0;
  for (let i = 0; i < viewA.length; i++) {
    diff |= viewA[i] ^ viewB[i];
  }
  return diff === 0;
}

/**
 * Trích xuất khóa bí mật TEACHER_SECRET đã cấu hình trên máy chủ
 */
export function getConfiguredTeacherSecret(env: any): string {
  return String(
    env?.TEACHER_SECRET ||
      env?.ADMIN_TOKEN ||
      (typeof process !== 'undefined' ? (process as any).env?.TEACHER_SECRET : '') ||
      ''
  ).trim();
}

/**
 * Tạo token JWT ký bằng HMAC-SHA256 với khóa TEACHER_SECRET
 */
export async function createTeacherToken(
  secret: string,
  expiresInSeconds = 7 * 86400
): Promise<string> {
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const now = Math.floor(Date.now() / 1000);
  const exp = now + expiresInSeconds;
  const payload = base64UrlEncode(
    JSON.stringify({ role: 'teacher', sub: 'admin', iat: now, exp })
  );

  const dataToSign = `${header}.${payload}`;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(dataToSign)
  );
  const sig = bufferToBase64Url(sigBuf);
  return `cntt_jwt_${header}.${payload}.${sig}`;
}

/**
 * Xác minh token JWT có chữ ký HMAC-SHA256 hợp lệ và còn hiệu lực
 */
export async function verifyTeacherToken(
  token: string,
  secret: string
): Promise<boolean> {
  if (!token || !secret) return false;
  if (!token.startsWith('cntt_jwt_')) return false;

  const rawJwt = token.slice('cntt_jwt_'.length);
  const parts = rawJwt.split('.');
  if (parts.length !== 3) return false;

  const [headerB64, payloadB64, sigB64] = parts;
  try {
    const payload = JSON.parse(base64UrlDecode(payloadB64));
    const now = Math.floor(Date.now() / 1000);
    if (
      payload?.role !== 'teacher' ||
      !payload?.exp ||
      now > Number(payload.exp)
    ) {
      return false;
    }

    const dataToSign = `${headerB64}.${payloadB64}`;
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );

    let b64Sig = sigB64.replace(/-/g, '+').replace(/_/g, '/');
    while (b64Sig.length % 4) b64Sig += '=';
    const binSig = atob(b64Sig);
    const sigBytes = new Uint8Array(binSig.length);
    for (let i = 0; i < binSig.length; i++) sigBytes[i] = binSig.charCodeAt(i);

    return await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes,
      new TextEncoder().encode(dataToSign)
    );
  } catch {
    return false;
  }
}

/**
 * Đọc giá trị cookie theo tên từ chuỗi Cookie Header
 */
export function getCookieValue(cookieHeader: string | null, name: string): string {
  if (!cookieHeader) return '';
  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const eqIdx = pair.indexOf('=');
    if (eqIdx === -1) continue;
    const k = pair.slice(0, eqIdx).trim();
    if (k === name) {
      try {
        return decodeURIComponent(pair.slice(eqIdx + 1).trim());
      } catch {
        return pair.slice(eqIdx + 1).trim();
      }
    }
  }
  return '';
}

/**
 * Tạo chuỗi Set-Cookie chuẩn bảo mật HttpOnly + SameSite=Strict
 */
export function buildTeacherSessionCookie(
  token: string,
  requestUrl: string,
  maxAgeSeconds?: number
): string {
  const isSecure = requestUrl.startsWith('https://');
  const parts = [
    `${TEACHER_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
  ];
  if (isSecure) parts.push('Secure');
  if (typeof maxAgeSeconds === 'number' && maxAgeSeconds > 0) {
    parts.push(`Max-Age=${Math.floor(maxAgeSeconds)}`);
  }
  return parts.join('; ');
}

/**
 * Tạo chuỗi Set-Cookie để xóa phiên đăng nhập của Giảng viên
 */
export function buildClearTeacherSessionCookie(requestUrl: string): string {
  const isSecure = requestUrl.startsWith('https://');
  const parts = [
    `${TEACHER_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    'Max-Age=0',
  ];
  if (isSecure) parts.push('Secure');
  return parts.join('; ');
}

/**
 * Kiểm tra quyền Giảng viên từ Request:
 * 1. Ưu tiên Cookie HttpOnly `cntt_teacher_session`
 * 2. Hỗ trợ Bearer Signed JWT `cntt_jwt_...`
 * 3. Hỗ trợ Header `x-admin-secret` (so sánh constant-time cho CLI nội bộ)
 */
export async function checkAdminAuth(request: Request, env: any): Promise<boolean> {
  const validSecret = getConfiguredTeacherSecret(env);
  if (!validSecret) {
    return false;
  }

  // 1. Kiểm tra HttpOnly Cookie
  const cookieToken = getCookieValue(
    request.headers.get('cookie'),
    TEACHER_COOKIE_NAME
  );
  if (cookieToken && (await verifyTeacherToken(cookieToken, validSecret))) {
    return true;
  }

  // 2. Kiểm tra Bearer Signed JWT
  const authHeader = request.headers.get('Authorization') || '';
  if (authHeader) {
    const bearerToken = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (
      bearerToken.startsWith('cntt_jwt_') &&
      (await verifyTeacherToken(bearerToken, validSecret))
    ) {
      return true;
    }
  }

  // 3. Kiểm tra Header x-admin-secret (server-to-server / CLI)
  const secretHeader = (request.headers.get('x-admin-secret') || '').trim();
  if (secretHeader && (await timingSafeEqualStr(secretHeader, validSecret))) {
    return true;
  }

  return false;
}
