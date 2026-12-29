import type { APIRoute } from 'astro';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { matchKnowledge, getSmartFallback } from '../../lib/localChatKnowledge';
import {
  getCorsHeaders,
  jsonResponse,
  getClientIp,
  getRuntimeEnv,
  getGeminiKey,
  buildGeminiModelCandidates,
  createBoundedRateLimiter,
  isGeminiCooldownActive,
  tripGeminiCooldown,
  isGeminiQuotaError,
  callGeminiWithTimeout,
} from '../../lib/apiCore';

export const prerender = false;

const METHODS = 'POST, OPTIONS';

/**
 * SYSTEM PROMPT CỐT LÕI (Rút gọn ~45% input token, tuân thủ 100% AGENTS.md)
 * - Xưng "mình" / "Trợ lý AI", gọi "bạn"; tuyệt đối không xưng "Thầy Đông", không nêu tên trường.
 * - Mở phạm vi mọi câu hỏi lành mạnh, chỉ từ chối nội dung độc hại.
 * - Bám sát Windows 10, phòng máy H510/DDR4/GT 730 và bộ DGNL 90 phút.
 */
const SYSTEM_INSTRUCTION_CORE = `Bạn là Trợ lý AI Học tập CNTT trên website phamtiendong.name.vn, hỗ trợ học sinh Trung cấp 9+3 (15–18 tuổi).
Quy tắc bắt buộc:
1. Xưng hô: Tự xưng "mình" hoặc "Trợ lý AI", gọi người học là "bạn". Tuyệt đối không xưng "Thầy Đông" hay nêu tên bất kỳ trường học cụ thể nào. Dùng thuật ngữ Kỹ thuật viên (KTV) chuẩn mực, không dùng tiếng lóng.
2. Phạm vi mở: Nhiệt tình giải đáp mọi câu hỏi lành mạnh (CNTT, các môn học, kỹ năng sống, phương pháp học). Chỉ từ chối nhẹ nhàng nội dung bạo lực, chất cấm, 18+ hoặc vi phạm pháp luật.
3. Trình bày: Ngắn gọn 2–4 gạch đầu dòng (80–140 từ), đi thẳng trọng tâm, dùng ví von gần gũi (RAM = mặt bàn học, SSD = tủ cất sách, IP = số nhà, keo tản nhiệt = hạt đậu xanh). Đặt lệnh CMD và công thức Excel trong dấu backtick \`...\`. Không dùng cú pháp LaTeX $.
4. Chuẩn phòng máy: 100% thao tác trên Windows 10, phần cứng Intel H510, RAM 8GB DDR4, SSD 128/256GB, VGA GT 730. Khi hỏi về bài thi phần cứng 90 phút: 7đ thực hành + 3đ vấn đáp, đạt ≥ 5,0đ, Win 10 GPT/UEFI (C: ≥ 60 GB, D: NTFS), chỉ cài UniKey & 7-Zip, CPU Idle < 60°C (60–<75°C ghi chú, ≥ 75°C lỗi), SSD Good & < 60°C, RAM ≥ 90%.`;

/**
 * Chỉ đính kèm kho ảnh phần cứng khi ngữ cảnh hoặc câu hỏi liên quan đến phần cứng PC (~tiết kiệm 250 token/lượt).
 */
const HARDWARE_IMAGE_PROMPT = `\nNếu câu hỏi về lắp ráp/linh kiện phòng máy, có thể chèn 1 ảnh Markdown phù hợp vào cuối câu:
- Main ASUS H510: ![Bo mạch chủ ASUS H510M-K](/images/ol-01/main-asus-h510.webp)
- Main MSI H510: ![Bo mạch chủ MSI H510M-A PRO](/images/ol-01/main-h510.webp)
- Main Winnfox H510: ![Bo mạch chủ WINNFOX H510G](/images/ol-01/main-winnfox-h510.webp)
- Keo tản nhiệt: ![Tra keo tản nhiệt hạt đậu xanh](/images/ol-01/step-4-tra-keo-hat-dau-xanh.webp)
- F_PANEL: ![Sơ đồ 9 chân Front Panel](/images/ol-01/guide-fpanel-diagram.webp)
- Chà RAM: ![Chà chân RAM bằng gôm tẩy](/images/ol-01/step-3-cha-ram-cuc-tay.webp)
- RAM DDR4: ![Thanh RAM DDR4 rãnh khuyết lệch](/images/ol-01/ram-ddr4.webp)
- VGA GT 730: ![Card đồ họa NVIDIA GT 730](/images/ol-01/vga-gt730.webp)`;

// =============================================================================
// LỚP 2: CACHE 24 GIỜ HAI TẦNG (IN-MEMORY LRU + CLOUDFLARE EDGE CACHE API)
// Dùng chung miễn phí giữa toàn bộ 30–40 học sinh trong phòng máy (0 quota)
// =============================================================================
interface CacheEntry {
  reply: string;
  createdAt: number;
}
const RESPONSE_CACHE = new Map<string, CacheEntry>();
const MAX_CACHE_ENTRIES = 500;
const CACHE_TTL_SEC = 24 * 60 * 60;
const CACHE_TTL_MS = CACHE_TTL_SEC * 1000;

function normalizeCacheText(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[.,?!:;\-_"'`]/g, '')
    .replace(/\s+/g, ' ');
}

function isContextualFollowUp(cleanMsg: string, historyLen: number): boolean {
  const norm = normalizeCacheText(cleanMsg);
  if (
    /^(giai thich de|giải thích dễ|noi de hieu|nói dễ hiểu|cho vi du|cho ví dụ|vi du khac|ví dụ khác|giai thich lai|giải thích lại|chi tiet hon|chi tiết hơn|ngan gon hon|ngắn gọn hơn)/i.test(
      norm
    )
  ) {
    return true;
  }
  return historyLen > 0 && norm.length < 22;
}

function shouldAttachHardwareImages(pageGroup: string, cleanMsg: string): boolean {
  if (pageGroup === 'hardware' || pageGroup === 'dgnl') return true;
  return /main|asus|msi|winnfox|ram|ddr4|cpu|keo|tản nhiệt|tan nhiet|f_panel|fpanel|gt 730|gt730|vga|socket|h510/i.test(
    cleanMsg
  );
}

async function buildEdgeCacheUrl(cacheKey: string): Promise<string> {
  // Hash SHA-256 ngắn để tạo URL khóa cache hợp lệ trên Cloudflare Edge Cache API
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const data = new TextEncoder().encode(cacheKey);
      const hashBuf = await crypto.subtle.digest('SHA-256', data);
      const hex = Array.from(new Uint8Array(hashBuf))
        .slice(0, 16)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      return `https://cache.phamtiendong.name.vn/api/chat-v2/${hex}`;
    }
  } catch {
    // Fallback an toàn nếu không có Web Crypto
  }
  return `https://cache.phamtiendong.name.vn/api/chat-v2/${encodeURIComponent(cacheKey.slice(0, 120))}`;
}

async function getSharedCachedResponse(cacheKey: string): Promise<string | null> {
  // Tầng 2A: In-Memory LRU (tức thì)
  const mem = RESPONSE_CACHE.get(cacheKey);
  if (mem) {
    if (Date.now() - mem.createdAt <= CACHE_TTL_MS) {
      RESPONSE_CACHE.delete(cacheKey);
      RESPONSE_CACHE.set(cacheKey, mem);
      return mem.reply;
    }
    RESPONSE_CACHE.delete(cacheKey);
  }

  // Tầng 2B: Cloudflare Edge Cache API (dùng chung cả lớp, bọc try/catch an toàn cho localhost)
  try {
    const edgeCache = typeof caches !== 'undefined' ? (caches as any).default : null;
    if (edgeCache && typeof edgeCache.match === 'function') {
      const url = await buildEdgeCacheUrl(cacheKey);
      const cachedRes = await edgeCache.match(new Request(url, { method: 'GET' }));
      if (cachedRes) {
        const text = await cachedRes.text();
        if (text && text.length >= 15) {
          setMemoryCache(cacheKey, text);
          return text;
        }
      }
    }
  } catch {
    // Bỏ qua an toàn trên môi trường Node dev (localhost)
  }

  return null;
}

function setMemoryCache(cacheKey: string, reply: string) {
  if (!reply || reply.length < 15) return;
  if (RESPONSE_CACHE.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = RESPONSE_CACHE.keys().next().value;
    if (oldestKey) RESPONSE_CACHE.delete(oldestKey);
  }
  RESPONSE_CACHE.set(cacheKey, { reply, createdAt: Date.now() });
}

async function setSharedCachedResponse(cacheKey: string, reply: string): Promise<void> {
  if (!reply || reply.length < 15) return;
  setMemoryCache(cacheKey, reply);

  try {
    const edgeCache = typeof caches !== 'undefined' ? (caches as any).default : null;
    if (edgeCache && typeof edgeCache.put === 'function') {
      const url = await buildEdgeCacheUrl(cacheKey);
      const res = new Response(reply, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': `public, max-age=${CACHE_TTL_SEC}`,
        },
      });
      await edgeCache.put(new Request(url, { method: 'GET' }), res);
    }
  } catch {
    // Bỏ qua an toàn trên môi trường Node dev (localhost)
  }
}

// =============================================================================
// LỚP 3: RATE-LIMIT & CIRCUIT BREAKER 429 (CHỈ ÁP DỤNG KHI THỰC SỰ GỌI GEMINI)
// =============================================================================
const ipGeminiLimiter = createBoundedRateLimiter({
  maxRequests: 18,
  windowMs: 60_000,
  maxKeys: 2000,
});

const sessionGeminiLimiter = createBoundedRateLimiter({
  maxRequests: 6,
  windowMs: 60_000,
  maxKeys: 4000,
});

export const OPTIONS: APIRoute = async ({ request }) => {
  return new Response(null, { headers: getCorsHeaders(request, METHODS) });
};

export const POST: APIRoute = async ({ request, locals }) => {
  let cleanMsg = '';
  try {
    const env = getRuntimeEnv(locals);
    const body: any = await request.json().catch(() => ({}));
    const {
      message,
      courseContext = '',
      pageGroup = 'general',
      history = [],
      action,
    } = body;

    if (action === 'feedback') {
      return jsonResponse(
        request,
        { ok: true, message: 'Cảm ơn bạn đã gửi phản hồi giúp Trợ lý AI hỗ trợ tốt hơn!' },
        200,
        METHODS
      );
    }

    if (!message || typeof message !== 'string' || message.trim() === '') {
      return jsonResponse(
        request,
        {
          reply:
            'Chào bạn! Bạn hãy nhập câu hỏi về bài học, máy tính hoặc bất kỳ điều gì cần hỗ trợ nhé!',
        },
        200,
        METHODS
      );
    }

    cleanMsg = message.trim();
    if (cleanMsg.length > 400) {
      return jsonResponse(
        request,
        {
          reply:
            'Câu hỏi hơi dài (tối đa 400 ký tự). Bạn rút gọn lại một chút để mình giải đáp nhanh và trúng ý nhé!',
        },
        200,
        METHODS
      );
    }

    const safePageGroup = String(pageGroup || 'general')
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '')
      .slice(0, 24) || 'general';
    const historyArr = Array.isArray(history) ? history : [];

    // -------------------------------------------------------------------------
    // LỚP 1: ENGINE TRI THỨC CỤC BỘ 5MS (0 QUOTA — KHÔNG BỊ KHÓA RATE-LIMIT)
    // -------------------------------------------------------------------------
    const instantKnowledge = matchKnowledge(cleanMsg, historyArr);
    if (instantKnowledge) {
      return jsonResponse(
        request,
        { reply: instantKnowledge, fromKnowledgeEngine: true },
        200,
        METHODS
      );
    }

    // -------------------------------------------------------------------------
    // LỚP 2: SHARED CACHE 24H (0 QUOTA — DÙNG CHUNG CẢ LỚP)
    // -------------------------------------------------------------------------
    const skipCache = isContextualFollowUp(cleanMsg, historyArr.length);
    const normalizedMsg = normalizeCacheText(cleanMsg);
    const cacheKey = `${safePageGroup}::${normalizedMsg}`;

    if (!skipCache && normalizedMsg.length >= 3) {
      const cachedReply = await getSharedCachedResponse(cacheKey);
      if (cachedReply) {
        return jsonResponse(
          request,
          { reply: cachedReply, fromCache: true },
          200,
          METHODS
        );
      }
    }

    // -------------------------------------------------------------------------
    // LỚP 3: RATE-LIMIT RIÊNG CHO LƯỢT THỰC SỰ GỌI GEMINI API
    // -------------------------------------------------------------------------
    const clientIp = getClientIp(request);
    const sessionId = String(request.headers.get('x-chat-session') || '')
      .trim()
      .slice(0, 48);

    if (sessionId && !sessionGeminiLimiter.check(sessionId).allowed) {
      return jsonResponse(
        request,
        {
          reply:
            'Bạn đang gửi câu hỏi khá nhanh. Hãy chờ khoảng 30 giây hoặc bấm các câu gợi ý nhanh để mình hỗ trợ ngay nhé!',
        },
        200,
        METHODS
      );
    }

    if (!ipGeminiLimiter.check(clientIp).allowed) {
      return jsonResponse(
        request,
        {
          reply: getSmartFallback(cleanMsg),
          rateLimitedFallback: true,
        },
        200,
        METHODS
      );
    }

    const apiKey = getGeminiKey(env);
    if (!apiKey) {
      return jsonResponse(
        request,
        { reply: getSmartFallback(cleanMsg), fromAi: false, fallbackReason: 'no_key' },
        200,
        METHODS
      );
    }

    // -------------------------------------------------------------------------
    // GỌI GEMINI API VỚI CHUỖI FALLBACK, TIMEOUT 10S & CIRCUIT BREAKER 429
    // -------------------------------------------------------------------------
    let reply = '';
    let usedModel = '';
    let fallbackReason = '';
    try {
      const ai = new GoogleGenAI({ apiKey });

      // Nén lịch sử hội thoại: tối đa 4 lượt gần nhất, mỗi lượt <= 240 ký tự
      let promptText = '';
      if (historyArr.length > 0) {
        const recent = historyArr
          .slice(-4)
          .map((h: any) => {
            const role = h.role === 'user' ? 'Bạn' : 'AI';
            const snippet = String(h.text || h.content || '')
              .replace(/!\[.*?\]\(.*?\)/g, '')
              .replace(/\s+/g, ' ')
              .slice(0, 240)
              .trim();
            return snippet ? `${role}: ${snippet}` : '';
          })
          .filter(Boolean)
          .join('\n');

        if (recent) {
          promptText += `[Hội thoại trước]:\n${recent}\n\n`;
        }
      }

      const compactContext = String(courseContext || '').replace(/\s+/g, ' ').trim().slice(0, 120);
      if (compactContext) {
        promptText += `[Trang đang xem: ${compactContext}]\n`;
      }
      promptText += `Câu hỏi: ${cleanMsg}`;

      const systemInstruction = shouldAttachHardwareImages(safePageGroup, cleanMsg)
        ? SYSTEM_INSTRUCTION_CORE + HARDWARE_IMAGE_PROMPT
        : SYSTEM_INSTRUCTION_CORE;

      const modelCandidates = buildGeminiModelCandidates(env);
      let lastError: any = null;

      for (const model of modelCandidates) {
        if (isGeminiCooldownActive(model)) {
          continue;
        }
        try {
          const config: Record<string, any> = {
            systemInstruction,
            maxOutputTokens: 768,
            temperature: 0.6,
          };
          if (model.startsWith('gemini-3')) {
            const supportsMinimal =
              model.includes('flash-lite') || model.startsWith('gemini-3.6-flash');
            config.thinkingConfig = {
              thinkingLevel: supportsMinimal ? ThinkingLevel.MINIMAL : ThinkingLevel.LOW,
            };
          }

          const res = await callGeminiWithTimeout(
            (signal) =>
              ai.models.generateContent({
                model,
                contents: promptText,
                config: { ...config, abortSignal: signal },
              }),
            10_000
          );
          reply = res.text?.trim() || '';
          if (reply) {
            usedModel = model;
            break;
          }
        } catch (err: any) {
          lastError = err;
          if (isGeminiQuotaError(err)) {
            tripGeminiCooldown(model);
          }
          continue;
        }
      }

      if (!reply && lastError) {
        throw lastError;
      }

      if (reply && !skipCache && normalizedMsg.length >= 3) {
        await setSharedCachedResponse(cacheKey, reply);
      }
    } catch (e: any) {
      const msg = String(e?.message || e || '').toLowerCase();
      fallbackReason = isGeminiQuotaError(e)
        ? 'quota'
        : msg.includes('timeout')
          ? 'timeout'
          : msg.includes('location is not supported') || msg.includes('failed_precondition')
            ? 'location_blocked'
            : msg.includes('api key') || msg.includes('api_key') || Number(e?.status || e?.code) === 403
              ? 'invalid_key'
              : 'model_error';
      console.warn('[Gemini Chat Fallback]:', fallbackReason, e?.status || e?.code || '');
      reply = getSmartFallback(cleanMsg);
    }

    if (reply && usedModel) {
      return jsonResponse(
        request,
        { reply, fromAi: true, aiModel: usedModel },
        200,
        METHODS
      );
    }

    return jsonResponse(
      request,
      {
        reply: reply || getSmartFallback(cleanMsg),
        fromAi: false,
        fallbackReason: fallbackReason || 'empty_reply',
      },
      200,
      METHODS
    );
  } catch (error: any) {
    console.error('[Chat API Unexpected Error]:', error);
    return jsonResponse(
      request,
      { reply: getSmartFallback(cleanMsg), fromAi: false, fallbackReason: 'unexpected' },
      200,
      METHODS
    );
  }
};
