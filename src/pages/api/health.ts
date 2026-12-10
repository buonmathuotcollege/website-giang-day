import type { APIRoute } from 'astro';
import { jsonResponse, getRuntimeEnv } from '../../lib/apiCore';

export const prerender = false;

export const GET: APIRoute = async ({ request, locals }) => {
  const env = getRuntimeEnv(locals);
  return jsonResponse(
    request,
    {
      ok: true,
      status: 'healthy',
      has_d1: Boolean(env?.DB),
      timestamp: new Date().toISOString(),
    },
    200,
    'GET, OPTIONS'
  );
};
