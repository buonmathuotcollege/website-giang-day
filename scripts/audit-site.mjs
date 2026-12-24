import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const PUBLIC_DIR = path.join(ROOT, 'public');

let passCount = 0;
let warnCount = 0;
let failCount = 0;

function record(status, pillar, label, detail = '') {
  const tag = status === 'PASS' ? '[PASS]' : status === 'WARN' ? '[WARN]' : '[FAIL]';
  if (status === 'PASS') passCount += 1;
  else if (status === 'WARN') warnCount += 1;
  else failCount += 1;

  const msg = `  ${tag} [${pillar}] ${label}${detail ? ` -> ${detail}` : ''}`;
  if (status === 'FAIL') console.error(msg);
  else console.log(msg);
}

function walkFiles(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (exts.includes(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

function readUtf8(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '';
}

function parseUrlArg(argv) {
  const idx = argv.indexOf('--url');
  if (idx !== -1 && argv[idx + 1]) {
    return argv[idx + 1].trim().replace(/\/+$/, '');
  }
  const eq = argv.find((a) => a.startsWith('--url='));
  if (eq) {
    return eq.slice('--url='.length).trim().replace(/\/+$/, '');
  }
  return '';
}

async function runLiveAudit(baseUrl) {
  console.log(`\n=== KIEM TOAN LIVE: ${baseUrl} ===`);

  try {
    const res = await fetch(baseUrl, { redirect: 'follow' });
    record(
      res.status === 200 ? 'PASS' : 'FAIL',
      'Kỹ thuật',
      `GET ${baseUrl} HTTP 200`,
      `status=${res.status}`
    );

    const h = res.headers;
    const requiredHeaders = [
      ['strict-transport-security', 'Strict-Transport-Security'],
      ['x-frame-options', 'X-Frame-Options'],
      ['x-content-type-options', 'X-Content-Type-Options'],
      ['referrer-policy', 'Referrer-Policy'],
      ['permissions-policy', 'Permissions-Policy'],
      ['content-security-policy', 'Content-Security-Policy'],
      ['cache-control', 'Cache-Control'],
    ];

    for (const [key, label] of requiredHeaders) {
      const val = h.get(key);
      record(val ? 'PASS' : 'FAIL', 'Bảo mật', `Header ${label}`, val || 'Thiếu header');
    }
  } catch (err) {
    record('FAIL', 'Kỹ thuật', `Kết nối ${baseUrl}`, err?.message || String(err));
  }

  for (const suffix of ['/robots.txt', '/sitemap.xml']) {
    const target = `${baseUrl}${suffix}`;
    try {
      const res = await fetch(target, { redirect: 'follow' });
      record(
        res.status === 200 ? 'PASS' : 'FAIL',
        'SEO',
        `GET ${suffix} HTTP 200`,
        `status=${res.status}`
      );
    } catch (err) {
      record('FAIL', 'SEO', `GET ${suffix}`, err?.message || String(err));
    }
  }

  // Kiểm tra sức khỏe hệ thống & secret production (/api/health)
  try {
    const healthUrl = `${baseUrl}/api/health`;
    const res = await fetch(healthUrl, { redirect: 'follow' });
    const data = await res.json().catch(() => null);
    const isHealthy =
      res.status === 200 &&
      data?.ok === true &&
      data?.d1_status === 'ready' &&
      Boolean(data?.has_teacher_secret) &&
      Boolean(data?.has_ai_key);
    record(
      isHealthy ? 'PASS' : 'FAIL',
      'Bảo mật/D1',
      'GET /api/health (ok, d1_status=ready, TEACHER_SECRET, GEMINI_API_KEY)',
      `status=${res.status}, ok=${data?.ok}, d1=${data?.d1_status}, secret=${data?.has_teacher_secret}, ai=${data?.has_ai_key}`
    );
  } catch (err) {
    record('FAIL', 'Bảo mật/D1', 'GET /api/health', err?.message || String(err));
  }
}

function runLocalAudit() {
  console.log('\n=== KIEM TOAN 5 TRU COT CUC BO (website-giang-day) ===');

  const middlewareSrc = readUtf8(path.join(SRC_DIR, 'middleware.ts'));
  const headersSrc = readUtf8(path.join(PUBLIC_DIR, '_headers'));
  const apiCoreSrc = readUtf8(path.join(SRC_DIR, 'lib', 'apiCore.ts'));

  // 1. Bảo mật: 6/6 Security Headers + Cache-Control
  const securityChecks = [
    ['Strict-Transport-Security', 'max-age=31536000'],
    ['X-Frame-Options', 'SAMEORIGIN'],
    ['X-Content-Type-Options', 'nosniff'],
    ['Referrer-Policy', 'strict-origin-when-cross-origin'],
    ['Permissions-Policy', 'payment=()'],
    ['Content-Security-Policy', "default-src 'self'"],
  ];

  for (const [headerName, expectedSub] of securityChecks) {
    const inMw = middlewareSrc.includes(headerName) && middlewareSrc.includes(expectedSub);
    const inHdr = headersSrc.includes(headerName) && headersSrc.includes(expectedSub);
    record(
      inMw && inHdr ? 'PASS' : 'FAIL',
      'Bảo mật',
      `Header ${headerName} trong middleware.ts & public/_headers`,
      inMw && inHdr ? '' : `middleware=${inMw}, _headers=${inHdr}`
    );
  }

  const hasApiPrivateNoStore =
    apiCoreSrc.includes("'Cache-Control': 'private, no-store'") &&
    middlewareSrc.includes("headers.set('Cache-Control', 'private, no-store')") &&
    headersSrc.includes('Cache-Control: private, no-store');
  record(
    hasApiPrivateNoStore ? 'PASS' : 'FAIL',
    'Bảo mật',
    'Cache-Control: private, no-store cho /api/* và /admin/*',
    hasApiPrivateNoStore ? '' : 'Chưa đồng bộ private, no-store trong apiCore/middleware/_headers'
  );

  const hasTieredStaticCache =
    headersSrc.includes('public, max-age=31536000, immutable') &&
    headersSrc.includes('public, max-age=86400, stale-while-revalidate=604800') &&
    middlewareSrc.includes('public, max-age=0, s-maxage=300, stale-while-revalidate=600');
  record(
    hasTieredStaticCache ? 'PASS' : 'FAIL',
    'Tốc độ',
    'Cache-Control phân tầng cho /_astro/*, /images/* và HTML SSR',
    hasTieredStaticCache ? '' : 'Thiếu cấu hình Cache-Control phân tầng'
  );

  // Kiểm tra 8 API routes không lộ err.stack hay TEACHER_SECRET ra response
  const apiFiles = walkFiles(path.join(SRC_DIR, 'pages', 'api'), ['.ts']);
  const stackLeakFiles = [];
  for (const f of apiFiles) {
    const content = readUtf8(f);
    if (/\.stack\b/.test(content)) {
      stackLeakFiles.push(path.relative(ROOT, f));
    }
  }
  record(
    stackLeakFiles.length === 0 ? 'PASS' : 'FAIL',
    'Bảo mật',
    `Rà soát ${apiFiles.length} API routes không trả err.stack`,
    stackLeakFiles.join(', ')
  );

  // 2. Kỹ thuật / SEO / PWA
  const requiredFiles = [
    ['src/pages/404.astro', path.join(SRC_DIR, 'pages', '404.astro')],
    ['src/pages/sitemap.xml.ts', path.join(SRC_DIR, 'pages', 'sitemap.xml.ts')],
    ['public/robots.txt', path.join(PUBLIC_DIR, 'robots.txt')],
    ['public/llms.txt', path.join(PUBLIC_DIR, 'llms.txt')],
    ['public/manifest.json', path.join(PUBLIC_DIR, 'manifest.json')],
    ['public/icons/icon-192.png', path.join(PUBLIC_DIR, 'icons', 'icon-192.png')],
    ['public/icons/icon-512.png', path.join(PUBLIC_DIR, 'icons', 'icon-512.png')],
  ];
  const missingInfra = requiredFiles.filter(([, p]) => !fs.existsSync(p)).map(([n]) => n);
  record(
    missingInfra.length === 0 ? 'PASS' : 'FAIL',
    'Kỹ thuật/SEO',
    'Đủ 404.astro, sitemap.xml.ts, robots.txt, llms.txt, manifest.json & PWA icons',
    missingInfra.join(', ')
  );

  const swSrc = readUtf8(path.join(PUBLIC_DIR, 'sw.js'));
  const hasSwV4 = swSrc.includes('cntt-static-v4') && swSrc.includes('cntt-pages-v4');
  record(
    hasSwV4 ? 'PASS' : 'FAIL',
    'Tốc độ/PWA',
    'Service Worker v4 (cntt-static-v4 & cntt-pages-v4)',
    hasSwV4 ? '' : 'public/sw.js chưa dùng cache v4'
  );

  // 3. Chuẩn nội dung & thương hiệu (AGENTS.md)
  const allSrcFiles = walkFiles(SRC_DIR, ['.astro', '.ts', '.tsx', '.js', '.mjs', '.md', '.mdx']);
  const schoolRegex = /cđ bmt|cao đẳng đắk lắk|cao đẳng buôn ma thuột|trường cao đẳng buôn ma thuột|\bbmtc\b/i;
  const slangRegex = /bí kíp thợ|kíp thợ/i;

  const schoolHits = [];
  const slangHits = [];
  for (const f of allSrcFiles) {
    const content = readUtf8(f);
    if (schoolRegex.test(content)) schoolHits.push(path.relative(ROOT, f));
    if (slangRegex.test(content)) slangHits.push(path.relative(ROOT, f));
  }

  record(
    schoolHits.length === 0 ? 'PASS' : 'FAIL',
    'Thương hiệu',
    '0 chuỗi tên trường bị cấm trong src/',
    schoolHits.join(', ')
  );
  record(
    slangHits.length === 0 ? 'PASS' : 'FAIL',
    'Nội dung KTV',
    '0 tiếng lóng ("bí kíp thợ", "kíp thợ") trong src/',
    slangHits.join(', ')
  );

  // 0 hướng dẫn Windows 11 trong bài học MDX & dữ liệu
  const lessonAndDataFiles = [
    ...walkFiles(path.join(SRC_DIR, 'content', 'lessons'), ['.md', '.mdx']),
    ...walkFiles(path.join(SRC_DIR, 'data'), ['.ts']),
  ].filter((f) => path.basename(f).toLowerCase() !== 'readme.md');

  const win11Hits = [];
  for (const f of lessonAndDataFiles) {
    if (/windows\s*11/i.test(readUtf8(f))) {
      win11Hits.push(path.relative(ROOT, f));
    }
  }
  record(
    win11Hits.length === 0 ? 'PASS' : 'FAIL',
    'Phòng máy Win 10',
    '0 hướng dẫn Windows 11 trong bài học & dữ liệu',
    win11Hits.join(', ')
  );

  // 0 mã nội bộ OL-01_PHAN_CUNG lộ trên thẻ khóa học / menu UI
  const uiFiles = [
    ...walkFiles(path.join(SRC_DIR, 'components'), ['.astro']),
    ...walkFiles(path.join(SRC_DIR, 'pages'), ['.astro']),
  ];
  const internalCodeHits = [];
  const imageBlankHits = [];
  for (const f of uiFiles) {
    const content = readUtf8(f);
    if (/OL-01_PHAN_CUNG/.test(content)) {
      internalCodeHits.push(path.relative(ROOT, f));
    }
    if (/<a\b[^>]*target=["']_blank["'][^>]*\/images\//i.test(content)) {
      imageBlankHits.push(path.relative(ROOT, f));
    }
  }
  record(
    internalCodeHits.length === 0 ? 'PASS' : 'FAIL',
    'UI/UX',
    '0 mã nội bộ OL-01_PHAN_CUNG lộ trên giao diện thẻ/menu',
    internalCodeHits.join(', ')
  );
  record(
    imageBlankHits.length === 0 ? 'PASS' : 'FAIL',
    'UI/A11y',
    'Không dùng target="_blank" cho ảnh bài học (dùng Lightbox trong trang)',
    imageBlankHits.join(', ')
  );
}

const liveUrl = parseUrlArg(process.argv.slice(2));
if (liveUrl) {
  await runLiveAudit(liveUrl);
} else {
  runLocalAudit();
}

console.log(`\nPASS=${passCount}, WARN=${warnCount}, FAIL=${failCount}`);
if (failCount > 0) {
  process.exit(1);
}
