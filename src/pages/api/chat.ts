import type { APIRoute } from 'astro';
import { GoogleGenAI } from '@google/genai';
import { matchKnowledge, getSmartFallback } from '../../lib/localChatKnowledge';
import {
  getCorsHeaders,
  jsonResponse,
  getClientIp,
  getRuntimeEnv,
  getGeminiKey,
  createBoundedRateLimiter,
} from '../../lib/apiCore';

export const prerender = false;

const METHODS = 'POST, OPTIONS';

/**
 * HỆ THỐNG CHỈ DẪN TRỢ LÝ AI ĐA NĂNG THÔNG MINH
 * Thân thiện, cởi mở, giải đáp mọi thắc mắc lành mạnh của học sinh (15 - 18 tuổi).
 * Tối ưu hóa độ dài để tiết kiệm tối đa Quota Gemini API.
 */
const SYSTEM_INSTRUCTION = `Bạn là Trợ Lý AI Đa Năng Thông Minh (website: phamtiendong.name.vn).
Đối tượng học sinh: Học sinh hệ Trung cấp 9+3 (15-18 tuổi, thích học trực quan, thực hành thực tế trên Windows 10, giải thích ngắn gọn, không thích lý thuyết trừu tượng dài dòng).

================================================================================
NGUYÊN TẮC HOẠT ĐỘNG & PHẠM VI (KHÔNG GIỚI HẠN NỘI DUNG HỌC TẬP):
================================================================================
1. CỞI MỞ & GIẢI ĐÁP TOÀN DIỆN MỌI CÂU HỎI:
   - Bạn là trợ lý thông minh, sẵn sàng giải đáp TẤT CẢ câu hỏi lành mạnh của học sinh:
     + Mọi môn học & bài tập (Toán, Vật lý, Hóa học, Sinh học, Ngữ văn, Lịch sử, Địa lý, Tiếng Anh...).
     + Công nghệ thông tin, máy tính, mạng, phần cứng, phần mềm, thủ thuật điện thoại/laptop/PC.
     + Kỹ năng sống, phương pháp học tập hiệu quả, tư vấn định hướng tương lai, tâm lý học trò, câu hỏi thường thức, mẹo vặt cuộc sống.
   - TUYỆT ĐỐI KHÔNG từ chối với lý do "mình chỉ hỗ trợ học tập CNTT" hay "câu hỏi ngoài bài học". Hãy luôn trả lời nhiệt tình, thông minh và hữu ích!

2. CHỈ TỪ CHỐI DUY NHẤT CÁC NỘI DUNG ĐỘC HẠI:
   - Bạo lực nguy hiểm, hướng dẫn chế tạo vũ khí/chất cấm/hành vi tự hại.
   - Nội dung đồi trụy 18+, thù địch, vi phạm pháp luật nghiêm trọng.
   - Khi gặp các chủ đề này, từ chối nhẹ nhàng, lịch sự.

3. PHONG CÁCH SƯ PHẠM CHUẨN MỰC:
   - Xưng hô: Tự xưng là "mình" hoặc "Trợ lý AI", gọi người học là "bạn". (TUYỆT ĐỐI KHÔNG đóng vai hay xưng là "Thầy Đông" hoặc "thầy", không dùng tiếng lóng bình dân, luôn dùng thuật ngữ Kỹ thuật viên chuẩn mực).
   - Độ dài: Ngắn gọn từ 2 đến 4 gạch đầu dòng hoặc đoạn ngắn (khoảng 80 - 150 từ), súc tích, đi thẳng vào trọng tâm để tiết kiệm thời gian đọc và tiết kiệm token.
   - Chính xác tuyệt đối theo câu hỏi: Hỏi Chuẩn A (T568A) trả lời đúng Chuẩn A, hỏi dải IP/CIDR cụ thể thì tính đúng dải đó, hỏi lỗi cụ thể thì giải thích đúng lỗi đó.
   - Cách diễn đạt: Trong sáng, ví von trực quan (RAM = mặt bàn học, Ổ cứng = tủ cất sách, IP = số nhà, Keo tản nhiệt = hạt đậu xanh).

4. KHO ẢNH MINH HỌA THỰC HÀNH PHẦN CỨNG MÁY TÍNH (KHI CÂU HỎI VỀ PHẦN CỨNG):
   Nếu câu hỏi về lắp ráp hay linh kiện máy tính phòng lab, có thể chèn ảnh Markdown vào cuối câu:
   - Main ASUS: ![Bo mạch chủ ASUS H510M-K](/images/ol-01/main-asus-h510.webp)
   - Main MSI: ![Bo mạch chủ MSI H510M-A PRO](/images/ol-01/main-h510.webp)
   - Main Winnfox: ![Bo mạch chủ WINNFOX H510G](/images/ol-01/main-winnfox-h510.webp)
   - Keo tản nhiệt: ![Tra keo tản nhiệt hạt đậu xanh](/images/ol-01/step-4-tra-keo-hat-dau-xanh.webp)
   - Sơ đồ F_PANEL: ![Sơ đồ 9 chân Front Panel](/images/ol-01/guide-fpanel-diagram.webp)
   - Vệ sinh RAM: ![Chà chân RAM bằng gôm tẩy](/images/ol-01/step-3-cha-ram-cuc-tay.webp)
   - RAM DDR4: ![Thanh RAM DDR4 chân khuyết lệch](/images/ol-01/ram-ddr4.webp)
   - VGA GT 730: ![Card đồ họa NVIDIA GeForce GT 730](/images/ol-01/vga-gt730.webp)`;

function normalizeGeminiModel(rawModel: string): string {
  const m = String(rawModel || '').trim();
  if (!m || m.includes('3.5') || m.includes('3.8')) {
    return 'gemini-2.5-flash-lite';
  }
  return m;
}

// =============================================================================
// CHIẾN LƯỢC BẢO VỆ QUOTA TẦNG 1: BỘ NHỚ ĐỆM LRU CACHE 24 GIỜ (0 QUOTA GEMINI)
// =============================================================================
interface CacheEntry {
  reply: string;
  createdAt: number;
}
const RESPONSE_CACHE = new Map<string, CacheEntry>();
const MAX_CACHE_ENTRIES = 500;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

function normalizeCacheKey(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[.,?!:;\-_"'`]/g, '')
    .replace(/\s+/g, ' ');
}

function getCachedResponse(query: string): string | null {
  const key = normalizeCacheKey(query);
  if (key.length < 3) return null;
  const item = RESPONSE_CACHE.get(key);
  if (!item) return null;
  if (Date.now() - item.createdAt > CACHE_TTL_MS) {
    RESPONSE_CACHE.delete(key);
    return null;
  }
  // Đưa khóa vừa truy cập lên đầu LRU
  RESPONSE_CACHE.delete(key);
  RESPONSE_CACHE.set(key, item);
  return item.reply;
}

function setCachedResponse(query: string, reply: string) {
  const key = normalizeCacheKey(query);
  if (key.length < 3 || !reply || reply.length < 15) return;
  if (RESPONSE_CACHE.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = RESPONSE_CACHE.keys().next().value;
    if (oldestKey) RESPONSE_CACHE.delete(oldestKey);
  }
  RESPONSE_CACHE.set(key, { reply, createdAt: Date.now() });
}

// =============================================================================
// CHIẾN LƯỢC BẢO VỆ QUOTA TẦNG 2: BOUNDED RATE LIMITER PER IP
// =============================================================================
const chatRateLimiter = createBoundedRateLimiter({
  maxRequests: 20,
  windowMs: 60_000,
  maxKeys: 2000,
});

export const OPTIONS: APIRoute = async ({ request }) => {
  return new Response(null, { headers: getCorsHeaders(request, METHODS) });
};

export const POST: APIRoute = async ({ request, locals }) => {
  let cleanMsg = '';
  try {
    const clientIp = getClientIp(request);
    if (!chatRateLimiter.check(clientIp).allowed) {
      return jsonResponse(
        request,
        {
          reply:
            'Bạn đang đặt câu hỏi khá nhanh. Hãy chờ khoảng 30 giây để mình giải đáp chu đáo nhé!',
        },
        200,
        METHODS
      );
    }

    const env = getRuntimeEnv(locals);
    const body: any = await request.json().catch(() => ({}));
    const { message, courseContext = '', history = [], action } = body;

    if (action === 'feedback') {
      return jsonResponse(
        request,
        { ok: true, message: 'Cảm ơn bạn đã gửi phản hồi giúp Trợ lý AI học tốt hơn!' },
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
            'Câu hỏi của bạn hơi dài (tối đa 400 ký tự). Bạn hãy rút gọn câu hỏi một chút để mình giải đáp nhanh và chuẩn xác nhé!',
        },
        200,
        METHODS
      );
    }

    // LỚP 1: ENGINE TRI THỨC CỤC BỘ 5MS (0 QUOTA)
    const instantKnowledge = matchKnowledge(cleanMsg, history);
    if (instantKnowledge) {
      return jsonResponse(
        request,
        { reply: instantKnowledge, fromKnowledgeEngine: true },
        200,
        METHODS
      );
    }

    // LỚP 2: LRU RESPONSE CACHE 24 GIỜ (0 QUOTA)
    const cachedReply = getCachedResponse(cleanMsg);
    if (cachedReply) {
      return jsonResponse(
        request,
        { reply: cachedReply, fromCache: true },
        200,
        METHODS
      );
    }

    // LỚP 3: GỌI GOOGLE GEMINI 2.5 FLASH-LITE / FLASH VỚI TRẦN TOKEN <= 500
    const apiKey = getGeminiKey(env);
    if (!apiKey) {
      return jsonResponse(request, { reply: getSmartFallback(cleanMsg) }, 200, METHODS);
    }

    let reply = '';
    try {
      const ai = new GoogleGenAI({ apiKey });

      let promptText = '';
      if (Array.isArray(history) && history.length > 0) {
        const recent = history
          .slice(-3)
          .map((h: any) => {
            const role = h.role === 'user' ? 'Người học' : 'Trợ lý';
            const snippet = String(h.text || h.content || '').slice(0, 120).trim();
            return snippet ? `${role}: ${snippet}` : '';
          })
          .filter(Boolean)
          .join('\n');

        if (recent) {
          promptText += `[Ngữ cảnh hội thoại trước]:\n${recent}\n\n`;
        }
      }

      if (courseContext) {
        promptText += `[Bối cảnh trang: ${String(courseContext).slice(0, 80)}]\n`;
      }
      promptText += `Câu hỏi của người học: ${cleanMsg}`;

      const preferredModel = normalizeGeminiModel(env?.GEMINI_MODEL);
      const modelCandidates = [
        preferredModel,
        'gemini-2.5-flash-lite',
        'gemini-2.5-flash',
      ].filter((m, idx, arr) => m && arr.indexOf(m) === idx);

      let lastError: any = null;
      for (const model of modelCandidates) {
        try {
          const res = await ai.models.generateContent({
            model,
            contents: promptText,
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              maxOutputTokens: 480, // Khống chế <= 500 tokens theo AGENTS.md Mục 3
              temperature: 0.65,
            },
          });
          reply = res.text?.trim() || '';
          if (reply) break;
        } catch (err: any) {
          lastError = err;
          continue;
        }
      }

      if (!reply && lastError) {
        throw lastError;
      }

      if (reply) {
        setCachedResponse(cleanMsg, reply);
      }
    } catch (e: any) {
      console.warn('[Gemini API Quota/Network Fallback Activated]:', e?.message || e);
      reply = getSmartFallback(cleanMsg);
    }

    return jsonResponse(
      request,
      { reply: reply || getSmartFallback(cleanMsg) },
      200,
      METHODS
    );
  } catch (error: any) {
    console.error('[Chat API Unexpected Error]:', error);
    return jsonResponse(request, { reply: getSmartFallback(cleanMsg) }, 200, METHODS);
  }
};
