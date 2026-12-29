// ============================================================================
// SERVICE WORKER V5 — BOUNDED CACHE, IMMUTABLE BUNDLE & OFFLINE FALLBACK (PWA)
// Cổng Học Tập & Giảng Dạy CNTT - CN. Phạm Tiến Đông
// ============================================================================

const STATIC_CACHE = 'cntt-static-v5';
const PAGES_CACHE = 'cntt-pages-v5';
const IMAGES_CACHE = 'cntt-images-v5';
const MAX_DYNAMIC_ENTRIES = 60;
const MAX_IMAGE_ENTRIES = 80;

const CORE_PRECACHE = [
  '/',
  '/manifest.json',
  '/favicon.ico',
  '/favicon-32x32.png',
  '/icons/icon-192.png',
  '/images/bmtc-logo.webp',
];

const OFFLINE_HTML = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Đang ngoại tuyến · Cổng Học Tập CNTT</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: #F8FAFC;
      color: #0F172A;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .card {
      width: 100%;
      max-width: 440px;
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 28px 24px;
      text-align: center;
    }
    .badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 6px;
      background: #FEF3C7;
      color: #92400E;
      border: 1px solid #FDE68A;
      font-size: 12px;
      font-weight: 700;
      margin-bottom: 14px;
    }
    h1 {
      margin: 0 0 10px;
      font-size: 20px;
      line-height: 1.35;
      color: #0F172A;
    }
    p {
      margin: 0 0 22px;
      font-size: 14px;
      line-height: 1.6;
      color: #475569;
    }
    .actions {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 48px;
      padding: 10px 18px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
    }
    .btn-primary {
      background: #1D4ED8;
      color: #FFFFFF;
    }
    .btn-secondary {
      background: #FFFFFF;
      color: #0F172A;
      border: 1px solid #CBD5E1;
    }
  </style>
</head>
<body>
  <main class="card">
    <span class="badge">Ngoại tuyến (Offline)</span>
    <h1>Đang ngoại tuyến — Không có kết nối mạng</h1>
    <p>Trang này chưa được lưu sẵn trên thiết bị. Hãy kiểm tra lại Wi-Fi hoặc 4G, sau đó bấm thử tải lại.</p>
    <div class="actions">
      <a href="" class="btn-primary">Thử tải lại</a>
      <a href="/" class="btn-secondary">Về trang chủ</a>
    </div>
  </main>
</body>
</html>`;

async function trimCache(cacheName, maxItems) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length > maxItems) {
    const excess = keys.length - maxItems;
    for (let i = 0; i < excess; i++) {
      await cache.delete(keys[i]);
    }
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => cache.addAll(CORE_PRECACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const allowed = new Set([STATIC_CACHE, PAGES_CACHE, IMAGES_CACHE]);
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => !allowed.has(key)).map((key) => caches.delete(key))
        )
      )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Chỉ xử lý GET cùng nguồn (same-origin), bỏ qua /api/ và /admin/
  if (
    event.request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/admin')
  ) {
    return;
  }

  // 1. Tài nguyên tĩnh bất biến có mã hash (/_astro/*) -> Cache-First siêu tốc
  if (url.pathname.startsWith('/_astro/')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(STATIC_CACHE).then((c) => {
              c.put(event.request, copy);
              trimCache(STATIC_CACHE, 80);
            });
          }
          return res;
        });
      })
    );
    return;
  }

  // 2. Hình ảnh nội bộ (/images/*, /icons/* hoặc định dạng ảnh) -> Cache-First (IMAGES_CACHE, tối đa 80 mục)
  const isImageRequest =
    url.pathname.startsWith('/images/') ||
    url.pathname.startsWith('/icons/') ||
    /\.(?:webp|png|jpe?g|svg|ico|gif)$/i.test(url.pathname);
  if (isImageRequest) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request)
          .then((res) => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(IMAGES_CACHE).then((c) => {
                c.put(event.request, copy);
                trimCache(IMAGES_CACHE, MAX_IMAGE_ENTRIES);
              });
            }
            return res;
          })
          .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
      })
    );
    return;
  }

  // 3. Trang bài học & tài nguyên động -> Network-First với Bounded Cache + Offline HTML Fallback
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(PAGES_CACHE).then((c) => {
            c.put(event.request, copy);
            trimCache(PAGES_CACHE, MAX_DYNAMIC_ENTRIES);
          });
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(event.request);
        if (cached) return cached;
        if (event.request.mode === 'navigate') {
          return new Response(OFFLINE_HTML, {
            status: 503,
            statusText: 'Service Unavailable',
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          });
        }
        return new Response('', { status: 503, statusText: 'Offline' });
      })
  );
});
