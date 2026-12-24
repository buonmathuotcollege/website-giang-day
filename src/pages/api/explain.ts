import type { APIRoute } from 'astro';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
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

const SYSTEM_INSTRUCTION = `Bạn là Trợ Lý AI Học Tập chuyên môn Phần cứng & CNTT (website: phamtiendong.name.vn).
Đối tượng học sinh: Học sinh hệ Trung cấp 9+3 (15-18 tuổi, lực học trung bình, rất ngại đọc chữ dài).
Nhiệm vụ: Giải thích vì sao người học chọn sai hoặc giải thích bản chất câu hỏi trắc nghiệm kỹ thuật.
YÊU CẦU BẮT BUỘC:
1. ĐỘ DÀI: Tối đa đúng 1 đến 2 câu văn (dưới 45 từ).
2. PHONG CÁCH: Thân thiện, khách quan, xưng "mình" hoặc "Trợ lý AI", gọi "bạn". TUYỆT ĐỐI KHÔNG đóng vai hay xưng là "Thầy" hoặc "Thầy Đông".
3. VÍ VON ĐỜI THƯỜNG: Dùng hình ảnh cục tẩy, hạt đậu xanh, mặt bàn học, tủ cất sách, số nhà, rãnh khuyết... Tuyệt đối không dùng từ ngữ hàn lâm khó hiểu.`;

interface ExplanationCacheEntry {
  text: string;
  expiresAt: number;
}

const EXPLANATION_CACHE = new Map<string, ExplanationCacheEntry>();
const EXPLANATION_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_CACHE_ENTRIES = 300;

function getExplanationCache(key: string): string | null {
  const entry = EXPLANATION_CACHE.get(key);
  if (!entry) return null;
  if (Date.now() < entry.expiresAt) {
    return entry.text;
  }
  EXPLANATION_CACHE.delete(key);
  return null;
}

function setExplanationCache(key: string, value: string) {
  if (!value) return;
  if (EXPLANATION_CACHE.size >= MAX_CACHE_ENTRIES) {
    const firstKey = EXPLANATION_CACHE.keys().next().value;
    if (firstKey) EXPLANATION_CACHE.delete(firstKey);
  }
  EXPLANATION_CACHE.set(key, {
    text: value,
    expiresAt: Date.now() + EXPLANATION_CACHE_TTL_MS,
  });
}

const explainRateLimiter = createBoundedRateLimiter({
  maxRequests: 120,
  windowMs: 60_000,
  maxKeys: 2000,
});

export const OPTIONS: APIRoute = async ({ request }) => {
  return new Response(null, { headers: getCorsHeaders(request, METHODS) });
};

export const POST: APIRoute = async ({ request, locals }) => {
  const env = getRuntimeEnv(locals);
  const clientIp = getClientIp(request);

  try {
    const body = (await request.json()) as Record<string, any>;
    const {
      question = '',
      options = [],
      selectedOption = '',
      correctOption = '',
      fallbackExplanation = '',
    } = body;

    const cleanQuestion = String(question).slice(0, 300).trim();
    const cleanSelected = String(selectedOption).slice(0, 100).trim();
    const cleanCorrect = String(correctOption).slice(0, 100).trim();
    const safeFallback =
      typeof fallbackExplanation === 'string' ? fallbackExplanation.slice(0, 220) : '';

    const cacheKey = `${cleanQuestion}::${cleanSelected}::${cleanCorrect}`;
    const cachedExplanation = getExplanationCache(cacheKey);
    if (cachedExplanation) {
      return jsonResponse(
        request,
        {
          ok: true,
          explanation: cachedExplanation,
          fromCache: true,
        },
        200,
        METHODS
      );
    }

    if (!explainRateLimiter.check(clientIp).allowed || !cleanQuestion) {
      return jsonResponse(
        request,
        {
          ok: true,
          explanation:
            safeFallback || 'Bạn chú ý đối chiếu lại quy tắc kỹ thuật thực hành nhé!',
        },
        200,
        METHODS
      );
    }

    const apiKey = getGeminiKey(env);
    if (!apiKey) {
      return jsonResponse(
        request,
        {
          ok: true,
          explanation:
            safeFallback || 'Bạn chú ý đối chiếu lại kiến thức thực tế trên bàn máy nhé!',
        },
        200,
        METHODS
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    const cleanOptions = Array.isArray(options)
      ? options.slice(0, 5).map((o) => String(o).slice(0, 100))
      : [];
    const prompt = `Câu hỏi trắc nghiệm: "${cleanQuestion}"
Các lựa chọn: ${cleanOptions.join(' | ')}
Người học chọn: "${cleanSelected}"
Đáp án đúng là: "${cleanCorrect}"
Hãy giải thích ngắn gọn 1-2 câu đời thường dễ hiểu vì sao chọn như vậy.`;

    const modelCandidates = buildGeminiModelCandidates(env);
    let reply = '';
    let fromAi = false;
    for (const modelName of modelCandidates) {
      if (isGeminiCooldownActive(modelName)) {
        continue;
      }
      try {
        const config: Record<string, any> = {
          systemInstruction: SYSTEM_INSTRUCTION,
          maxOutputTokens: 220, // Bảo vệ Quota Gemini (AGENTS.md <= 500)
          temperature: 0.5,
        };
        if (modelName.startsWith('gemini-3')) {
          config.thinkingConfig = { thinkingLevel: ThinkingLevel.MINIMAL };
        }
        const res = await callGeminiWithTimeout(
          (signal) =>
            ai.models.generateContent({
              model: modelName,
              contents: prompt,
              config: { ...config, abortSignal: signal },
            }),
          10_000
        );
        const aiText = res.text?.trim() || '';
        if (aiText) {
          reply = aiText;
          fromAi = true;
          break;
        }
      } catch (err: any) {
        if (isGeminiQuotaError(err)) {
          tripGeminiCooldown(modelName);
        }
        continue;
      }
    }

    // Chỉ cache kết quả thực sự từ Gemini API, tuyệt đối không cache câu fallback
    if (fromAi && reply) {
      setExplanationCache(cacheKey, reply);
    }

    const finalExplanation =
      reply || safeFallback || 'Bạn chú ý đối chiếu lại quy tắc kỹ thuật thực hành nhé!';

    return jsonResponse(request, { ok: true, explanation: finalExplanation }, 200, METHODS);
  } catch {
    return jsonResponse(
      request,
      {
        ok: true,
        explanation: 'Bạn xem lại quy tắc kỹ thuật thực hành nhé!',
      },
      200,
      METHODS
    );
  }
};
