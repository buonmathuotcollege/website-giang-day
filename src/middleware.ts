import { defineMiddleware } from 'astro:middleware';
import { checkAdminAuth } from './lib/auth';
import { getRuntimeEnv, isAllowedOrigin } from './lib/apiCore';

const PUBLIC_CSP =
  "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' https://cloudflareinsights.com; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'";

const ADMIN_CSP =
  "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' https://cloudflareinsights.com; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'";

const LEGACY_REDIRECTS: Record<string, string> = {
  '/hsg': '/assessment/hsg',
  '/hsg/': '/assessment/hsg',
  '/courses/ol-01-phan-cung': '/assessment/phan-cung',
  '/courses/ol-01-phan-cung/': '/assessment/phan-cung',
  '/app/courses/ol-01-phan-cung': '/assessment/phan-cung',
  '/app/courses/ol-01-phan-cung/': '/assessment/phan-cung',
  '/app/courses/hsg-phan-cung-mang': '/courses/hsg-phan-cung-mang',
  '/app/courses/hsg-phan-cung-mang/': '/courses/hsg-phan-cung-mang',
};

export const onRequest = defineMiddleware(async (context, next) => {
  const url = new URL(context.request.url);
  const pathname = url.pathname;

  // 1. Chuyển hướng vĩnh viễn 301 các đường dẫn cũ để không gãy bookmark & gom chuẩn SEO
  const redirectTarget = LEGACY_REDIRECTS[pathname];
  if (redirectTarget) {
    return context.redirect(redirectTarget + url.search, 301);
  }

  // 2. Chặn yêu cầu Cross-Origin trái phép vào /api/* (Bảo vệ Quota Gemini & chống CSRF)
  if (pathname.startsWith('/api/')) {
    const method = context.request.method.toUpperCase();
    const origin = context.request.headers.get('Origin');
    if (
      origin &&
      method !== 'GET' &&
      method !== 'HEAD' &&
      method !== 'OPTIONS' &&
      !isAllowedOrigin(origin, context.request.url)
    ) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'Origin không được phép truy cập API của hệ thống.',
        }),
        {
          status: 403,
          headers: { 'Content-Type': 'application/json;charset=UTF-8' },
        }
      );
    }
  }

  // 3. Cổng bảo vệ Server-Side cho toàn bộ phân khu /admin/*
  const isAdminPath = pathname === '/admin' || pathname.startsWith('/admin/');
  const isLoginPage = pathname === '/admin/login' || pathname === '/admin/login/';

  if (isAdminPath) {
    const env = getRuntimeEnv(context.locals);
    const isAuthenticated = await checkAdminAuth(context.request, env);

    if (isLoginPage && isAuthenticated) {
      return context.redirect('/admin', 302);
    }

    if (!isLoginPage && !isAuthenticated) {
      const nextParam = encodeURIComponent(pathname + url.search);
      return context.redirect(`/admin/login?next=${nextParam}`, 302);
    }
  }

  // 4. Thực thi route & gắn Security Headers chuẩn
  const response = await next();
  const headers = new Headers(response.headers);

  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');

  const isApiPath = pathname.startsWith('/api/');
  const isImmutableAsset = pathname.startsWith('/_astro/');
  const isStaticMedia =
    pathname.startsWith('/images/') ||
    pathname.startsWith('/icons/') ||
    /^\/(icon-[^/]+\.png|apple-touch-icon\.png)$/.test(pathname);

  if (isAdminPath) {
    headers.set('X-Frame-Options', 'DENY');
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    headers.set('Cache-Control', 'private, no-store');
    headers.set('Content-Security-Policy', ADMIN_CSP);
  } else {
    if (!headers.has('X-Frame-Options')) {
      headers.set('X-Frame-Options', 'SAMEORIGIN');
    }
    if (!isApiPath && !headers.has('Content-Security-Policy')) {
      headers.set('Content-Security-Policy', PUBLIC_CSP);
    }

    if (isApiPath) {
      headers.set('Cache-Control', 'private, no-store');
    } else if (isImmutableAsset) {
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (isStaticMedia) {
      headers.set('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
    } else if (!headers.has('Cache-Control')) {
      headers.set('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=600');
    }
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
