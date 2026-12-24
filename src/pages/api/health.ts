import type { APIRoute } from 'astro';
import {
  getRuntimeEnv,
  getGeminiKey,
  getCorsHeaders,
  jsonResponse,
} from '../../lib/apiCore';
import { getConfiguredTeacherSecret } from '../../lib/auth';

export const prerender = false;

type D1Status = 'ready' | 'uninitialized' | 'unconfigured' | 'error';

export const OPTIONS: APIRoute = async ({ request }) => {
  return new Response(null, {
    status: 204,
    headers: getCorsHeaders(request, 'GET, OPTIONS'),
  });
};

export const GET: APIRoute = async ({ request, locals }) => {
  const env = getRuntimeEnv(locals);
  const hasD1 = Boolean(env?.DB);
  const hasAiKey = Boolean(getGeminiKey(env));
  const hasTeacherSecret = Boolean(getConfiguredTeacherSecret(env));

  let d1Status: D1Status = 'unconfigured';

  if (hasD1) {
    try {
      const result = await env.DB.prepare(
        "SELECT name FROM sqlite_master WHERE type = 'table' AND name IN ('classes', 'assessments')"
      ).all();
      const rows: Array<{ name?: string }> = Array.isArray(result?.results)
        ? result.results
        : [];
      const tableNames = new Set(rows.map((row) => String(row?.name || '')));
      d1Status =
        tableNames.has('classes') && tableNames.has('assessments')
          ? 'ready'
          : 'uninitialized';
    } catch {
      d1Status = 'error';
    }
  }

  const isHealthy = d1Status === 'ready' && hasTeacherSecret;
  const status: 'healthy' | 'degraded' = isHealthy ? 'healthy' : 'degraded';

  return jsonResponse(
    request,
    {
      ok: isHealthy,
      status,
      has_d1: hasD1,
      d1_status: d1Status,
      has_ai_key: hasAiKey,
      has_teacher_secret: hasTeacherSecret,
      timestamp: new Date().toISOString(),
    },
    200,
    'GET, OPTIONS'
  );
};
