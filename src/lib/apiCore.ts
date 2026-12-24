// ============================================================================
// SHARED BACKEND CORE — CORS, BOUNDED RATE LIMITER, SAFE JSON & AUDIT LOGGING
// Cổng Học Tập & Giảng Dạy CNTT - CN. Phạm Tiến Đông (phamtiendong.name.vn)
// ============================================================================

const PRODUCTION_ROOT_DOMAIN = 'phamtiendong.name.vn';

/**
 * Kiểm tra Origin hợp lệ (chỉ cho phép phamtiendong.name.vn, các subdomain trực thuộc và localhost khi dev)
 */
export function isAllowedOrigin(origin: string | null, requestUrl: string): boolean {
  if (!origin) return true;
  try {
    const originUrl = new URL(origin);
    const reqUrl = new URL(requestUrl);

    if (originUrl.origin === reqUrl.origin) return true;

    const host = originUrl.hostname.toLowerCase();
    if (
      host === PRODUCTION_ROOT_DOMAIN ||
      host.endsWith(`.${PRODUCTION_ROOT_DOMAIN}`)
    ) {
      return originUrl.protocol === 'https:';
    }

    if (host === 'localhost' || host === '127.0.0.1') {
      return true;
    }

    return false;
  } catch {
    return false;
  }
}

/**
 * Sinh bộ HTTP Headers chuẩn cho API với CORS kiểm soát chặt theo Origin
 */
export function getCorsHeaders(
  request: Request,
  methods = 'GET, POST, OPTIONS'
): Record<string, string> {
  const origin = request.headers.get('Origin');
  let allowOrigin = `https://${PRODUCTION_ROOT_DOMAIN}`;

  if (origin && isAllowedOrigin(origin, request.url)) {
    allowOrigin = origin;
  } else {
    try {
      const reqOrigin = new URL(request.url).origin;
      if (!origin && isAllowedOrigin(reqOrigin, request.url)) {
        allowOrigin = reqOrigin;
      }
    } catch {
      // Giữ mặc định production domain
    }
  }

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Methods': methods,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-admin-secret, x-chat-session',
    'Vary': 'Origin',
    'Content-Type': 'application/json;charset=UTF-8',
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
  };
}

/**
 * Trả về JSON Response thống nhất, không rò rỉ stack-trace hay lỗi SQL thô
 */
export function jsonResponse(
  request: Request,
  data: unknown,
  status = 200,
  methods = 'GET, POST, OPTIONS',
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...getCorsHeaders(request, methods),
      ...extraHeaders,
    },
  });
}

/**
 * Trích xuất địa chỉ IP thực của client phía sau Cloudflare Edge
 */
export function getClientIp(request: Request): string {
  const cfIp = request.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim();
  const xff = request.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0]?.trim() || '127.0.0.1';
  return '127.0.0.1';
}

/**
 * Trích xuất biến môi trường thống nhất trên cả Cloudflare Workers và Node Dev
 */
export function getRuntimeEnv(locals: any): Record<string, any> {
  const workerEnv = locals?.runtime?.env || {};
  const nodeEnv = typeof process !== 'undefined' ? (process as any).env || {} : {};
  const metaEnv = (import.meta as any)?.env || {};
  return { ...metaEnv, ...nodeEnv, ...workerEnv };
}

/**
 * Lấy khóa GEMINI_API_KEY an toàn
 */
export function getGeminiKey(env: Record<string, any>): string {
  return String(env?.GEMINI_API_KEY || '').trim();
}

/**
 * Chuỗi model Gemini dự phòng mặc định dùng chung cho toàn bộ API
 */
export const DEFAULT_GEMINI_MODEL_CHAIN = [
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
  'gemini-3.1-flash-lite',
] as const;

export const GEMINI_COOLDOWN_DEFAULT_MS = 60_000;
const GLOBAL_COOLDOWN_KEY = '__global__';
const GEMINI_COOLDOWN_UNTIL = new Map<string, number>();

/**
 * Kiểm tra trạng thái circuit breaker 429 cho toàn cục hoặc theo từng model
 */
export function isGeminiCooldownActive(model?: string): boolean {
  const now = Date.now();
  const globalUntil = GEMINI_COOLDOWN_UNTIL.get(GLOBAL_COOLDOWN_KEY) || 0;
  if (globalUntil > now) return true;
  if (globalUntil) GEMINI_COOLDOWN_UNTIL.delete(GLOBAL_COOLDOWN_KEY);

  if (model) {
    const key = model.trim();
    const modelUntil = GEMINI_COOLDOWN_UNTIL.get(key) || 0;
    if (modelUntil > now) return true;
    if (modelUntil) GEMINI_COOLDOWN_UNTIL.delete(key);
  }
  return false;
}

/**
 * Kích hoạt cooldown circuit breaker 429 (theo toàn cục hoặc theo model)
 */
export function tripGeminiCooldown(
  msOrModel?: number | string,
  ms = GEMINI_COOLDOWN_DEFAULT_MS
): void {
  const durationMs =
    typeof msOrModel === 'number' && Number.isFinite(msOrModel) && msOrModel > 0
      ? msOrModel
      : Number.isFinite(ms) && ms > 0
        ? ms
        : GEMINI_COOLDOWN_DEFAULT_MS;
  const key =
    typeof msOrModel === 'string' && msOrModel.trim()
      ? msOrModel.trim()
      : GLOBAL_COOLDOWN_KEY;
  GEMINI_COOLDOWN_UNTIL.set(key, Date.now() + durationMs);
}

/**
 * Xóa trạng thái cooldown (phục vụ kiểm thử đơn vị sạch)
 */
export function resetGeminiCooldown(model?: string): void {
  if (model) {
    GEMINI_COOLDOWN_UNTIL.delete(model.trim());
    return;
  }
  GEMINI_COOLDOWN_UNTIL.clear();
}

/**
 * Nhận diện lỗi hết hạn mức / rate limit (429 RESOURCE_EXHAUSTED) từ Gemini API
 */
export function isGeminiQuotaError(err: unknown): boolean {
  const e = err as any;
  const status = Number(e?.status || e?.code || 0);
  const msg = String(e?.message || err || '').toLowerCase();
  return (
    status === 429 ||
    msg.includes('429') ||
    msg.includes('resource_exhausted') ||
    msg.includes('quota') ||
    msg.includes('rate limit')
  );
}

/**
 * Gọi Gemini API kèm AbortController timeout an toàn trên Cloudflare Workers (mặc định 10s)
 */
export async function callGeminiWithTimeout<T>(
  promiseFactory: (signal: AbortSignal) => Promise<T>,
  timeoutMs = 10_000
): Promise<T> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;

  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error(`Gemini API timeout after ${timeoutMs}ms`));
    }, timeoutMs);
  });

  const workPromise = Promise.resolve().then(() => promiseFactory(controller.signal));
  // Tránh unhandled rejection nếu timeout thắng Promise.race
  workPromise.catch(() => {});

  try {
    return await Promise.race([workPromise, timeoutPromise]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

/**
 * Tạo danh sách model Gemini theo thứ tự ưu tiên env.GEMINI_MODEL rồi đến chuỗi dự phòng, đã khử trùng lặp
 */
export function buildGeminiModelCandidates(
  env: Record<string, any>,
  fallbackChain: readonly string[] = DEFAULT_GEMINI_MODEL_CHAIN
): string[] {
  const preferred = String(env?.GEMINI_MODEL || '').trim();
  const list = [preferred, ...fallbackChain].filter(Boolean);
  return list.filter((model, idx) => list.indexOf(model) === idx);
}

/**
 * Bộ giới hạn tần suất (Rate-Limiter) có giới hạn kích thước tối đa (Bounded LRU/TTL)
 * Tự động dọn dẹp các khóa hết hạn để chống rò rỉ RAM trên Cloudflare Worker isolate
 */
export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
}

export function createBoundedRateLimiter(options: {
  maxRequests: number;
  windowMs: number;
  maxKeys?: number;
}) {
  const { maxRequests, windowMs, maxKeys = 2000 } = options;
  const store = new Map<string, { count: number; resetAt: number }>();

  function pruneExpired(now: number) {
    if (store.size < maxKeys) return;
    for (const [k, v] of store.entries()) {
      if (now > v.resetAt) {
        store.delete(k);
      }
    }
    while (store.size >= maxKeys) {
      const oldestKey = store.keys().next().value;
      if (!oldestKey) break;
      store.delete(oldestKey);
    }
  }

  return {
    check(key: string): RateLimitResult {
      const now = Date.now();
      const existing = store.get(key);

      if (!existing || now > existing.resetAt) {
        pruneExpired(now);
        store.set(key, { count: 1, resetAt: now + windowMs });
        return {
          allowed: true,
          remaining: Math.max(0, maxRequests - 1),
          retryAfterSec: Math.ceil(windowMs / 1000),
        };
      }

      if (existing.count >= maxRequests) {
        return {
          allowed: false,
          remaining: 0,
          retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
        };
      }

      existing.count += 1;
      return {
        allowed: true,
        remaining: Math.max(0, maxRequests - existing.count),
        retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      };
    },

    reset(key: string) {
      store.delete(key);
    },
  };
}

/**
 * Ghi nhật ký thao tác quản trị vào bảng audit_logs trên Cloudflare D1 (không chặn luồng chính)
 */
export async function writeAuditLog(
  db: any,
  action: string,
  details: string,
  ip: string,
  actor = 'CN. Phạm Tiến Đông'
): Promise<void> {
  if (!db) return;
  try {
    await db
      .prepare(
        'INSERT INTO audit_logs (action, actor, details, ip) VALUES (?, ?, ?, ?)'
      )
      .bind(action.slice(0, 80), actor.slice(0, 80), details.slice(0, 500), ip.slice(0, 64))
      .run();
  } catch {
    // Bỏ qua nếu bảng audit_logs chưa migrate trên môi trường tạm
  }
}

/**
 * Tuần tự hóa JSON an toàn tuyệt đối để nhúng vào <script type="application/json" set:html={...}>
 * Ngăn chặn lỗ hổng thoát thẻ </script> (Script Breakout XSS)
 */
export function safeJsonForHtml(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
