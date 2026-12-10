// ============================================================================
// SERVICE WORKER V3 — BOUNDED CACHE & IMMUTABLE SELF-HOSTED BUNDLE (PWA)
// Cổng Học Tập & Giảng Dạy CNTT - CN. Phạm Tiến Đông
// ============================================================================

const STATIC_CACHE = 'cntt-static-v3';
const PAGES_CACHE = 'cntt-pages-v3';
const MAX_DYNAMIC_ENTRIES = 60;

const CORE_PRECACHE = ['/', '/manifest.json', '/icons/icon.svg'];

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
  const allowed = new Set([STATIC_CACHE, PAGES_CACHE]);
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

  // 2. Trang bài học & hình ảnh -> Network-First với Bounded Cache dự phòng khi mất mạng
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
      .catch(() => caches.match(event.request))
  );
});
