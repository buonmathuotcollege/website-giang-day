import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { matchKnowledge } from '../src/lib/localChatKnowledge.ts';
import { COURSES } from '../src/data/courses.ts';
import {
  ORAL_QUESTIONS,
  ASSEMBLY_SCENARIOS,
  WINDOWS_INSTALL_SCENARIOS,
  MCQ_PRACTICAL_BANK,
} from '../src/data/questionBank.ts';
import {
  EXCEL_FORMULAS,
  WINDOWS_SHORTCUTS,
  CMD_COMMANDS,
} from '../src/data/quickReference.ts';
import { HSG_QUESTION_BANK } from '../src/data/hsgCurriculum.ts';
import {
  timingSafeEqualStr,
  createTeacherToken,
  verifyTeacherToken,
} from '../src/lib/auth.ts';
import {
  isAllowedOrigin,
  safeJsonForHtml,
  DEFAULT_GEMINI_MODEL_CHAIN,
  buildGeminiModelCandidates,
  callGeminiWithTimeout,
  isGeminiCooldownActive,
  tripGeminiCooldown,
  resetGeminiCooldown,
  isGeminiQuotaError,
} from '../src/lib/apiCore.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const PUBLIC_DIR = path.join(ROOT, 'public');

let passed = 0;
let failed = 0;

function check(name, condition, detail = '') {
  if (condition) {
    passed += 1;
    console.log(`  [PASS] ${name}`);
  } else {
    failed += 1;
    console.error(`  [FAIL] ${name}${detail ? ` -> ${detail}` : ''}`);
  }
}

function walkFiles(dir, exts) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (exts.includes(path.extname(entry.name).toLowerCase())) {
      results.push(full);
    }
  }
  return results;
}

console.log('\n1) Kiem thu localChatKnowledge.ts (Tra loi tuc thi & Chong cuop cau hoi)');

const positiveCases = [
  {
    name: 'DGNL 90m: 9 nguong nghiem thu phan cung',
    query: '9 ngưỡng nghiệm thu phần cứng gồm những gì?',
    mustContain: ['CPU-Z', '< 60°C', '≥ 90%']
  },
  {
    name: 'DGNL 90m: 3 loi Diem liet',
    query: '3 lỗi điểm liệt thực hành là gì?',
    mustContain: ['Điểm liệt', '220V']
  },
  {
    name: 'DGNL 90m: Quy dinh go ket tru 0,25d',
    query: 'Xin gỡ kẹt khi thực hành bị trừ mấy điểm?',
    mustContain: ['0,25']
  },
  {
    name: 'DGNL 90m: Cau truc de 90 phut & 2 phan mem',
    query: 'Cấu trúc đề DGNL 90 phút và phần mềm được cấp',
    mustContain: ['UniKey', '7-Zip']
  },
  {
    name: 'Mang: Tach biet Chuan B (T568B)',
    query: 'Thứ tự màu dây chuẩn B T568B',
    mustContain: ['Trắng cam', 'T568B']
  },
  {
    name: 'Mang: Tach biet Chuan A (T568A)',
    query: 'Thứ tự màu dây chuẩn A T568A',
    mustContain: ['Trắng xanh lá', 'T568A']
  },
  {
    name: 'Phan cung: Anh minh hoa F-Panel',
    query: 'Cách cắm chân f-panel trên mainboard',
    mustContain: ['/images/ol-01/guide-fpanel-diagram.webp']
  }
];

for (const tc of positiveCases) {
  const res = matchKnowledge(tc.query);
  const missing = res ? tc.mustContain.filter((k) => !res.includes(k)) : tc.mustContain;
  const hasForbiddenPersona = res ? /thầy đông|thay dong/i.test(res) : false;
  check(
    tc.name,
    Boolean(res) && missing.length === 0 && !hasForbiddenPersona,
    !res
      ? 'Tra ve null'
      : missing.length > 0
        ? `Thieu tu khoa: ${missing.join(', ')}`
        : 'Chua xưng hô bị cấm (Thầy Đông)'
  );
}

const antiHijackCases = [
  {
    name: 'Chong cuop: Nut Giai thich de hieu hon (chuyen Gemini)',
    query: 'Giải thích dễ hiểu hơn bằng ví dụ đời thường'
  },
  {
    name: 'Chong cuop: Cong thuc Excel bien the (VLOOKUP xep loai)',
    query: 'Viết công thức VLOOKUP dò xếp loại học lực theo bảng phụ'
  },
  {
    name: 'Chong cuop: Chia subnet CIDR cu the',
    query: 'Chia mạng con 192.168.10.0/26 thành 4 subnet'
  },
  {
    name: 'Chong cuop: So sanh phan cung cu the',
    query: 'So sánh SSD NVMe và SSD SATA cho main H510'
  }
];

for (const tc of antiHijackCases) {
  const res = matchKnowledge(tc.query);
  check(
    tc.name,
    res === null,
    res === null ? '' : `Bi localChatKnowledge cuop luong: "${res.slice(0, 70)}..."`
  );
}

console.log('\n2) Kiem thu duong dan anh noi bo (/images/...) trong src/');

const sourceFiles = walkFiles(SRC_DIR, ['.astro', '.ts', '.tsx', '.js', '.mjs', '.md', '.mdx', '.json']);
const imgRegex = /\/images\/[A-Za-z0-9._/-]+\.(?:webp|png|jpe?g|svg|gif)/gi;
const referencedImages = new Map();

for (const file of sourceFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const matches = content.match(imgRegex);
  if (!matches) continue;
  for (const m of matches) {
    if (!referencedImages.has(m)) {
      referencedImages.set(m, path.relative(ROOT, file));
    }
  }
}

const missingImages = [];
for (const [imgPath, firstRef] of referencedImages.entries()) {
  const diskPath = path.join(PUBLIC_DIR, imgPath.replace(/^\//, ''));
  if (!fs.existsSync(diskPath)) {
    missingImages.push(`${imgPath} (trong ${firstRef})`);
  }
}

check(
  `Ton tai 100% anh noi bo (${referencedImages.size} duong dan duy nhat)`,
  missingImages.length === 0,
  missingImages.join(' | ')
);

console.log('\n3) Kiem thu quy chuan thuong hieu AGENTS.md (cho phep BMTC o Header.astro)');

const BRAND_ALLOWED_FILES = new Set(['src/components/Header.astro']);
const forbiddenSchoolRegex = /trung cấp buôn ma thuột|cao đẳng đắk lắk|đắk lắk|ea\s*h['’]?leo|\behl\b|eahleo|04tha3|team_04tha3/i;
const brandOnlyRegex = /cđ bmt|cao đẳng buôn ma thuột|trường cao đẳng buôn ma thuột|buôn ma thuột|\bbmtc\b/i;
const schoolHits = [];
for (const file of sourceFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const relPosix = path.relative(ROOT, file).replace(/\\/g, '/');
  if (forbiddenSchoolRegex.test(content) || (!BRAND_ALLOWED_FILES.has(relPosix) && brandOnlyRegex.test(content))) {
    schoolHits.push(relPosix);
  }
}

check(
  'Khong chua ten truong/dia danh bi cam ngoai khu vuc thuong hieu BMTC (Header.astro)',
  schoolHits.length === 0,
  schoolHits.join(', ')
);

console.log('\n4) Kiem thu Content-Security-Policy (CSP) trong middleware.ts va public/_headers');

const middlewarePath = path.join(SRC_DIR, 'middleware.ts');
const headersPath = path.join(PUBLIC_DIR, '_headers');
const middlewareContent = fs.existsSync(middlewarePath) ? fs.readFileSync(middlewarePath, 'utf8') : '';
const headersContent = fs.existsSync(headersPath) ? fs.readFileSync(headersPath, 'utf8') : '';

const middlewareCspLines = middlewareContent
  .split(/\r?\n/)
  .filter((line) => line.includes("default-src 'self'") || line.includes('Content-Security-Policy'));
const headersCspLines = headersContent
  .split(/\r?\n/)
  .filter((line) => line.trim().startsWith('Content-Security-Policy:'));

const ALLOWED_CSP_ORIGINS = [
  'https://static.cloudflareinsights.com',
  'https://cloudflareinsights.com',
];
const stripAllowedCspOrigins = (line) =>
  ALLOWED_CSP_ORIGINS.reduce((acc, origin) => acc.replaceAll(origin, ''), line);
const mwPublicCsp = (middlewareContent.match(/const\s+PUBLIC_CSP\s*=\s*"([^"]+)"/) || [])[1] || '';
const mwAdminCsp = (middlewareContent.match(/const\s+ADMIN_CSP\s*=\s*"([^"]+)"/) || [])[1] || '';
const hdrCspValues = headersCspLines.map((line) =>
  line.trim().replace(/^Content-Security-Policy:\s*/, '')
);
const hasExactBeaconWhitelist = (csp) =>
  /script-src[^;]*https:\/\/static\.cloudflareinsights\.com/.test(csp) &&
  /connect-src[^;]*https:\/\/cloudflareinsights\.com/.test(csp) &&
  !/https?:\/\//i.test(stripAllowedCspOrigins(csp));

check(
  'src/middleware.ts co Content-Security-Policy (cong khai & /admin/*, chi cho phep Cloudflare Beacon)',
  Boolean(mwPublicCsp) &&
    Boolean(mwAdminCsp) &&
    mwPublicCsp.includes("frame-ancestors 'self'") &&
    mwAdminCsp.includes("frame-ancestors 'none'") &&
    hasExactBeaconWhitelist(mwPublicCsp) &&
    hasExactBeaconWhitelist(mwAdminCsp) &&
    middlewareCspLines.every((line) => !/https?:\/\//i.test(stripAllowedCspOrigins(line))),
  'Thieu CSP, frame-ancestors hoac chua origin ngoai danh sach cho phep trong src/middleware.ts'
);

check(
  'public/_headers co Content-Security-Policy khop byte-for-byte voi src/middleware.ts (/* & /admin/*)',
  hdrCspValues.length === 2 &&
    hdrCspValues[0] === mwPublicCsp &&
    hdrCspValues[1] === mwAdminCsp &&
    hdrCspValues.every(hasExactBeaconWhitelist),
  'public/_headers chua khop chinh xac voi PUBLIC_CSP/ADMIN_CSP trong src/middleware.ts hoac chua origin la'
);

console.log('\n5) Kiem thu toan ven hoc lieu (src/data/)');

const courseSlugs = new Set();
const duplicateCourseSlugs = [];
const emptyChapterCourses = [];
const duplicateChapterSlugs = [];
for (const course of COURSES) {
  if (courseSlugs.has(course.slug)) {
    duplicateCourseSlugs.push(course.slug);
  }
  courseSlugs.add(course.slug);

  if (!Array.isArray(course.chapters) || course.chapters.length === 0) {
    emptyChapterCourses.push(course.slug);
    continue;
  }
  const chSlugs = new Set();
  for (const ch of course.chapters) {
    if (chSlugs.has(ch.slug)) {
      duplicateChapterSlugs.push(`${course.slug}/${ch.slug}`);
    }
    chSlugs.add(ch.slug);
  }
}

check(
  `COURSES (${COURSES.length} khoa): khong trung slug khoa/chuong & moi khoa >= 1 chuong`,
  duplicateCourseSlugs.length === 0 &&
    emptyChapterCourses.length === 0 &&
    duplicateChapterSlugs.length === 0,
  [
    duplicateCourseSlugs.length ? `Trung course.slug: ${duplicateCourseSlugs.join(', ')}` : '',
    emptyChapterCourses.length ? `Thieu chuong: ${emptyChapterCourses.join(', ')}` : '',
    duplicateChapterSlugs.length ? `Trung chapter.slug: ${duplicateChapterSlugs.join(', ')}` : '',
  ]
    .filter(Boolean)
    .join(' | ')
);

const allQuestionBankItems = [
  ...ORAL_QUESTIONS,
  ...ASSEMBLY_SCENARIOS,
  ...WINDOWS_INSTALL_SCENARIOS,
  ...MCQ_PRACTICAL_BANK,
];
const qbIdSet = new Set();
const dupQbIds = [];
for (const item of allQuestionBankItems) {
  if (!item.id || qbIdSet.has(item.id)) {
    dupQbIds.push(item.id || '(empty)');
  }
  qbIdSet.add(item.id);
}
check(
  `questionBank.ts (${allQuestionBankItems.length} muc): khong trung ID`,
  dupQbIds.length === 0,
  `Trung/rong ID: ${dupQbIds.join(', ')}`
);

const invalidMcqPractical = MCQ_PRACTICAL_BANK.filter(
  (q) =>
    !Array.isArray(q.options) ||
    q.options.length < 2 ||
    !Number.isInteger(q.correctIndex) ||
    q.correctIndex < 0 ||
    q.correctIndex >= q.options.length
).map((q) => q.id);

check(
  `MCQ_PRACTICAL_BANK (${MCQ_PRACTICAL_BANK.length} cau): >= 2 lua chon & correctIndex hop le`,
  invalidMcqPractical.length === 0,
  `Cau khong hop le: ${invalidMcqPractical.join(', ')}`
);

const hsgIdSet = new Set();
const invalidHsg = [];
for (const q of HSG_QUESTION_BANK) {
  const dup = !q.id || hsgIdSet.has(q.id);
  hsgIdSet.add(q.id);
  const badOpt =
    !Array.isArray(q.options) ||
    q.options.length < 2 ||
    !Number.isInteger(q.correctIndex) ||
    q.correctIndex < 0 ||
    q.correctIndex >= q.options.length;
  if (dup || badOpt) {
    invalidHsg.push(q.id || '(empty)');
  }
}
check(
  `HSG_QUESTION_BANK (${HSG_QUESTION_BANK.length} cau): khong trung ID & dap an hop le`,
  invalidHsg.length === 0,
  `Cau khong hop le: ${invalidHsg.join(', ')}`
);

const qrIdSet = new Set();
const qrIssues = [];
for (const item of EXCEL_FORMULAS) {
  if (!item.id || qrIdSet.has(item.id)) qrIssues.push(`dup:${item.id}`);
  qrIdSet.add(item.id);
  if (!item.name?.trim() || !item.description?.trim() || !item.syntax?.trim()) {
    qrIssues.push(`missing:${item.id}`);
  }
}
for (const item of WINDOWS_SHORTCUTS) {
  if (!item.id || qrIdSet.has(item.id)) qrIssues.push(`dup:${item.id}`);
  qrIdSet.add(item.id);
  if (!Array.isArray(item.keys) || item.keys.length === 0 || !item.action?.trim() || !item.detail?.trim()) {
    qrIssues.push(`missing:${item.id}`);
  }
}
for (const item of CMD_COMMANDS) {
  if (!item.id || qrIdSet.has(item.id)) qrIssues.push(`dup:${item.id}`);
  qrIdSet.add(item.id);
  if (!item.command?.trim() || !item.description?.trim()) {
    qrIssues.push(`missing:${item.id}`);
  }
}
check(
  `quickReference.ts (${qrIdSet.size} muc): khong trung ID & du tieu de/noi dung`,
  qrIssues.length === 0,
  qrIssues.join(', ')
);

const contentConfigPath = path.join(SRC_DIR, 'content.config.ts');
const contentConfigSrc = fs.existsSync(contentConfigPath)
  ? fs.readFileSync(contentConfigPath, 'utf8')
  : '';
check(
  'src/content.config.ts khai bao collection lessons voi glob **/*.mdx',
  /const\s+lessons\s*=\s*defineCollection\s*\(/.test(contentConfigSrc) &&
    contentConfigSrc.includes("pattern: '**/*.mdx'") &&
    contentConfigSrc.includes("base: './src/content/lessons'") &&
    /export\s+const\s+collections\s*=\s*\{[\s\S]*\blessons\b[\s\S]*\}/.test(contentConfigSrc),
  'Thieu dinh nghia hoac export collection lessons (*.mdx) trong src/content.config.ts'
);

const mdxComponentNames = ['PokaYokeStop.astro', 'StepChecklist.astro', 'LabImage.astro'];
const missingMdxComponents = mdxComponentNames.filter(
  (fileName) => !fs.existsSync(path.join(SRC_DIR, 'components', 'mdx', fileName))
);
check(
  'src/components/mdx/ co du 3 component (PokaYokeStop, StepChecklist, LabImage)',
  missingMdxComponents.length === 0,
  `Thieu component: ${missingMdxComponents.join(', ')}`
);

console.log('\n6) Unit test bao mat & loi (src/lib/auth.ts, src/lib/apiCore.ts)');

const tsSame = await timingSafeEqualStr('secret-key-2026', 'secret-key-2026');
const tsDiff = await timingSafeEqualStr('secret-key-2026', 'secret-key-2027');
const tsEmpty = await timingSafeEqualStr('', '');
check(
  'auth.timingSafeEqualStr: true khi trung, false khi khac hoac rong',
  tsSame === true && tsDiff === false && tsEmpty === false,
  `same=${tsSame}, diff=${tsDiff}, empty=${tsEmpty}`
);

const testSecret = 'unit-test-teacher-secret-2026';
const validToken = await createTeacherToken(testSecret, 300);
const verifyValid = await verifyTeacherToken(validToken, testSecret);
check(
  'auth.createTeacherToken & verifyTeacherToken: token hop le verify thanh cong',
  validToken.startsWith('cntt_jwt_') && verifyValid === true,
  `verifyValid=${verifyValid}`
);

const lastChar = validToken.slice(-1);
const tamperedToken = validToken.slice(0, -1) + (lastChar === 'a' ? 'b' : 'a');
const verifyTampered = await verifyTeacherToken(tamperedToken, testSecret);
const verifyWrongSecret = await verifyTeacherToken(validToken, 'wrong-secret-key');
check(
  'auth.verifyTeacherToken: tu choi token bi sua 1 ky tu va tu choi secret sai',
  verifyTampered === false && verifyWrongSecret === false,
  `tampered=${verifyTampered}, wrongSecret=${verifyWrongSecret}`
);

const reqUrl = 'https://phamtiendong.name.vn/api/chat';
const originOkRoot = isAllowedOrigin('https://phamtiendong.name.vn', reqUrl);
const originOkSub = isAllowedOrigin('https://pc.phamtiendong.name.vn', reqUrl);
const originOkLocal = isAllowedOrigin('http://localhost:4321', reqUrl);
const originBadEvil = isAllowedOrigin('https://evil.example', reqUrl);
const originBadHttp = isAllowedOrigin('http://phamtiendong.name.vn', reqUrl);
check(
  'apiCore.isAllowedOrigin: cho phep domain HTTPS/localhost, chan evil & HTTP thuong',
  originOkRoot && originOkSub && originOkLocal && !originBadEvil && !originBadHttp,
  `root=${originOkRoot}, sub=${originOkSub}, local=${originOkLocal}, evil=${originBadEvil}, http=${originBadHttp}`
);

const xssPayload = { html: '</script><img onerror=alert(1)>' };
const safeSerialized = safeJsonForHtml(xssPayload);
check(
  'apiCore.safeJsonForHtml: loai bo < va > tho, van JSON.parse lai nguyen ven',
  !safeSerialized.includes('<') &&
    !safeSerialized.includes('>') &&
    JSON.parse(safeSerialized).html === xssPayload.html,
  `serialized=${safeSerialized}`
);

const customCandidates = buildGeminiModelCandidates({ GEMINI_MODEL: 'gemini-custom-pro' });
const dedupCandidates = buildGeminiModelCandidates({ GEMINI_MODEL: DEFAULT_GEMINI_MODEL_CHAIN[1] });
check(
  'apiCore.buildGeminiModelCandidates: uu tien env.GEMINI_MODEL, noi fallback & khu trung lap',
  customCandidates[0] === 'gemini-custom-pro' &&
    customCandidates.length === DEFAULT_GEMINI_MODEL_CHAIN.length + 1 &&
    dedupCandidates[0] === DEFAULT_GEMINI_MODEL_CHAIN[1] &&
    dedupCandidates.length === DEFAULT_GEMINI_MODEL_CHAIN.length &&
    new Set(dedupCandidates).size === dedupCandidates.length,
  `custom=${JSON.stringify(customCandidates)}, dedup=${JSON.stringify(dedupCandidates)}`
);

const healthRoutePath = path.join(SRC_DIR, 'pages', 'api', 'health.ts');
const healthRouteSrc = fs.existsSync(healthRoutePath)
  ? fs.readFileSync(healthRoutePath, 'utf8')
  : '';
check(
  'src/pages/api/health.ts co d1_status, has_ai_key, has_teacher_secret va OPTIONS',
  healthRouteSrc.includes('d1_status') &&
    healthRouteSrc.includes('has_ai_key') &&
    healthRouteSrc.includes('has_teacher_secret') &&
    /export\s+const\s+OPTIONS\b/.test(healthRouteSrc),
  'Thieu d1_status, has_ai_key, has_teacher_secret hoac OPTIONS trong src/pages/api/health.ts'
);

const pkgJsonPath = path.join(ROOT, 'package.json');
const pkgJson = fs.existsSync(pkgJsonPath)
  ? JSON.parse(fs.readFileSync(pkgJsonPath, 'utf8'))
  : {};
check(
  'package.json co du script D1 (db:list, db:migrate:local, db:migrate:remote)',
  Boolean(pkgJson?.scripts?.['db:list']) &&
    Boolean(pkgJson?.scripts?.['db:migrate:local']) &&
    Boolean(pkgJson?.scripts?.['db:migrate:remote']),
  'Thieu script db:list, db:migrate:local hoac db:migrate:remote trong package.json'
);

console.log('\n7) Kiem thu ha tang 404, Sitemap dong, Manifest & Admin Health');

const notFoundPagePath = path.join(SRC_DIR, 'pages', '404.astro');
const notFoundPageSrc = fs.existsSync(notFoundPagePath)
  ? fs.readFileSync(notFoundPagePath, 'utf8')
  : '';
check(
  'src/pages/404.astro ton tai, dung BaseLayout (noindex) & 3 nut dieu huong nhanh',
  fs.existsSync(notFoundPagePath) &&
    notFoundPageSrc.includes('BaseLayout') &&
    notFoundPageSrc.includes('noindex={true}') &&
    notFoundPageSrc.includes('href="/"') &&
    notFoundPageSrc.includes('href="/courses"') &&
    notFoundPageSrc.includes('href="/tra-cuu"'),
  'Thieu src/pages/404.astro hoac chua du BaseLayout/noindex/3 nut dieu huong'
);

const dynamicSitemapPath = path.join(SRC_DIR, 'pages', 'sitemap.xml.ts');
const staticSitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');
const dynamicSitemapSrc = fs.existsSync(dynamicSitemapPath)
  ? fs.readFileSync(dynamicSitemapPath, 'utf8')
  : '';
check(
  'src/pages/sitemap.xml.ts ton tai (prerender, lessons, khong chua URL 301) & da xoa public/sitemap.xml',
  fs.existsSync(dynamicSitemapPath) &&
    !fs.existsSync(staticSitemapPath) &&
    /export\s+const\s+prerender\s*=\s*true/.test(dynamicSitemapSrc) &&
    !dynamicSitemapSrc.includes("'/practice'") &&
    !dynamicSitemapSrc.includes('/courses/ol-01-phan-cung') &&
    dynamicSitemapSrc.includes("getCollection") &&
    dynamicSitemapSrc.includes('application/xml'),
  'Thieu src/pages/sitemap.xml.ts, chua xoa public/sitemap.xml, con URL 301 (/practice, /courses/ol-01-phan-cung) hoac thieu prerender/getCollection'
);

const manifestPath = path.join(PUBLIC_DIR, 'manifest.json');
const manifestJson = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  : {};
check(
  'public/manifest.json dong bo theme_color #1D4ED8',
  manifestJson?.theme_color === '#1D4ED8',
  `theme_color hien tai: ${manifestJson?.theme_color}`
);

const adminIndexPath = path.join(SRC_DIR, 'pages', 'admin', 'index.astro');
const adminIndexSrc = fs.existsSync(adminIndexPath)
  ? fs.readFileSync(adminIndexPath, 'utf8')
  : '';
check(
  'src/pages/admin/index.astro co badge trang thai goi /api/health (D1, Gemini AI, Bao mat phien)',
  adminIndexSrc.includes("'/api/health'") &&
    adminIndexSrc.includes('d1_status') &&
    adminIndexSrc.includes('has_ai_key') &&
    adminIndexSrc.includes('has_teacher_secret'),
  'Thieu tich hop /api/health trong src/pages/admin/index.astro'
);

console.log('\n8) Kiem thu Global Search Modal (Ctrl + K & Mobile)');

const globalSearchPath = path.join(SRC_DIR, 'components', 'GlobalSearchModal.astro');
const globalSearchSrc = fs.existsSync(globalSearchPath)
  ? fs.readFileSync(globalSearchPath, 'utf8')
  : '';
check(
  'src/components/GlobalSearchModal.astro ton tai, dung safeJsonForHtml & chuan hoa bo dau tieng Viet',
  fs.existsSync(globalSearchPath) &&
    globalSearchSrc.includes('safeJsonForHtml') &&
    globalSearchSrc.includes('id="global-search-index"') &&
    globalSearchSrc.includes('open-global-search') &&
    globalSearchSrc.includes("normalize('NFD')"),
  'Thieu GlobalSearchModal.astro hoac chua du safeJsonForHtml / global-search-index / open-global-search / NFD'
);

const baseLayoutPath = path.join(SRC_DIR, 'layouts', 'BaseLayout.astro');
const baseLayoutSrc = fs.existsSync(baseLayoutPath)
  ? fs.readFileSync(baseLayoutPath, 'utf8')
  : '';
check(
  'src/layouts/BaseLayout.astro da nhung GlobalSearchModal',
  baseLayoutSrc.includes('GlobalSearchModal') &&
    baseLayoutSrc.includes('<GlobalSearchModal />'),
  'Chua import hoac nhung <GlobalSearchModal /> trong src/layouts/BaseLayout.astro'
);

const headerPath = path.join(SRC_DIR, 'components', 'Header.astro');
const headerSrc = fs.existsSync(headerPath) ? fs.readFileSync(headerPath, 'utf8') : '';
check(
  'src/components/Header.astro co nut mo tim kiem nhanh (Desktop Ctrl K & Mobile >= 44px)',
  headerSrc.includes("new CustomEvent('open-global-search')") &&
    headerSrc.includes('aria-label="Tìm kiếm nhanh"') &&
    headerSrc.includes('Ctrl K'),
  'Thieu nut mo tim kiem nhanh hoac su kien open-global-search trong src/components/Header.astro'
);

console.log('\n9) Kiem thu Goi C: SEO 301, Bao mat Admin, PWA Icons & Thuat ngu KTV');

check(
  'src/pages/sitemap.xml.ts khong chua URL 301 (/practice, /courses/ol-01-phan-cung)',
  !dynamicSitemapSrc.includes('/practice') &&
    !dynamicSitemapSrc.includes('/courses/ol-01-phan-cung'),
  'sitemap.xml.ts van con tham chieu /practice hoac /courses/ol-01-phan-cung'
);

const adminIndexRawBuf = fs.existsSync(adminIndexPath)
  ? fs.readFileSync(adminIndexPath)
  : Buffer.alloc(0);
const adminHasBom =
  adminIndexRawBuf.length >= 3 &&
  adminIndexRawBuf[0] === 0xef &&
  adminIndexRawBuf[1] === 0xbb &&
  adminIndexRawBuf[2] === 0xbf;
const adminBlankAnchorTags = adminIndexSrc.match(/<a\b[^>]*target=["']_blank["'][^>]*>/gi) || [];
const adminUnsafeBlankAnchors = adminBlankAnchorTags.filter(
  (tag) => !/\brel=["'][^"']*\bnoopener\b[^"']*["']/i.test(tag)
);
check(
  'src/pages/admin/index.astro khong BOM, khong tro /practice & moi target="_blank" deu co noopener',
  !adminHasBom &&
    !adminIndexSrc.includes('href="/practice"') &&
    adminBlankAnchorTags.length > 0 &&
    adminUnsafeBlankAnchors.length === 0,
  [
    adminHasBom ? 'Con UTF-8 BOM dau file' : '',
    adminIndexSrc.includes('href="/practice"') ? 'Con href="/practice"' : '',
    adminUnsafeBlankAnchors.length ? `Thieu noopener: ${adminUnsafeBlankAnchors.join(' | ')}` : '',
  ]
    .filter(Boolean)
    .join('; ')
);

const requiredPwaIcons = ['icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const missingPwaIcons = requiredPwaIcons.filter((name) => {
  const full = path.join(PUBLIC_DIR, 'icons', name);
  return !fs.existsSync(full) || fs.statSync(full).size === 0;
});
const manifestIcons = Array.isArray(manifestJson?.icons) ? manifestJson.icons : [];
const hasManifestPng192 = manifestIcons.some(
  (ic) => ic?.src === '/icons/icon-192.png' && ic?.type === 'image/png' && ic?.sizes === '192x192'
);
const hasManifestPng512 = manifestIcons.some(
  (ic) => ic?.src === '/icons/icon-512.png' && ic?.type === 'image/png' && ic?.sizes === '512x512'
);
check(
  'PWA Icons PNG (192, 512, apple-touch-icon) ton tai & khai bao dung trong manifest.json va BaseLayout.astro',
  missingPwaIcons.length === 0 &&
    hasManifestPng192 &&
    hasManifestPng512 &&
    baseLayoutSrc.includes('href="/icons/apple-touch-icon.png"'),
  [
    missingPwaIcons.length ? `Thieu icon: ${missingPwaIcons.join(', ')}` : '',
    !hasManifestPng192 ? 'Thieu icon-192.png trong manifest.json' : '',
    !hasManifestPng512 ? 'Thieu icon-512.png trong manifest.json' : '',
    !baseLayoutSrc.includes('href="/icons/apple-touch-icon.png"')
      ? 'BaseLayout chua tro apple-touch-icon.png'
      : '',
  ]
    .filter(Boolean)
    .join('; ')
);

const hardwarePkgPath = path.join(SRC_DIR, 'data', 'hardwareTrainingPackage.ts');
const hardwarePkgSrc = fs.existsSync(hardwarePkgPath)
  ? fs.readFileSync(hardwarePkgPath, 'utf8')
  : '';
const iconSvgPath = path.join(PUBLIC_DIR, 'icons', 'icon.svg');
const iconSvgSrc = fs.existsSync(iconSvgPath) ? fs.readFileSync(iconSvgPath, 'utf8') : '';
check(
  'Chuan hoa thuat ngu KTV (bo "ngon lanh") & icon.svg khong chua ten viet tat truong',
  !/ngon lành/i.test(hardwarePkgSrc) && !/cđ bmt|bmtc/i.test(iconSvgSrc),
  [
    /ngon lành/i.test(hardwarePkgSrc) ? 'hardwareTrainingPackage.ts van con "ngon lành"' : '',
    /cđ bmt|bmtc/i.test(iconSvgSrc) ? 'public/icons/icon.svg van con ten truong' : '',
  ]
    .filter(Boolean)
    .join('; ')
);

console.log('\n10) Kiem thu Goi D: SW v5 Offline, llms.txt, Accessibility & BreadcrumbList');

const swPath = path.join(PUBLIC_DIR, 'sw.js');
const swSrc = fs.existsSync(swPath) ? fs.readFileSync(swPath, 'utf8') : '';
check(
  'public/sw.js dung cache v5 (gom IMAGES_CACHE max 80), precache favicon/icon-192/bmtc-logo & offline fallback',
  swSrc.includes('cntt-static-v5') &&
    swSrc.includes('cntt-pages-v5') &&
    swSrc.includes('cntt-images-v5') &&
    swSrc.includes('IMAGES_CACHE') &&
    swSrc.includes('MAX_IMAGE_ENTRIES = 80') &&
    swSrc.includes('/favicon.ico') &&
    swSrc.includes('/favicon-32x32.png') &&
    swSrc.includes('/icons/icon-192.png') &&
    swSrc.includes('/images/bmtc-logo.webp') &&
    swSrc.includes("event.request.mode === 'navigate'") &&
    swSrc.includes("url.pathname.startsWith('/api/')") &&
    swSrc.includes("url.pathname.startsWith('/admin')"),
  'public/sw.js chua len v5, thieu IMAGES_CACHE/icon/logo precache hoac thieu fallback cho mode === navigate'
);

const llmsPath = path.join(PUBLIC_DIR, 'llms.txt');
const llmsFullPath = path.join(PUBLIC_DIR, 'llms-full.txt');
const llmsSrc = fs.existsSync(llmsPath) ? fs.readFileSync(llmsPath, 'utf8') : '';
const llmsFullSrc = fs.existsSync(llmsFullPath) ? fs.readFileSync(llmsFullPath, 'utf8') : '';
check(
  'public/llms.txt & llms-full.txt khong chua /practice, co /tra-cuu & khong lo ten truong',
  !llmsSrc.includes('/practice') &&
    !llmsFullSrc.includes('/practice') &&
    llmsSrc.includes('/tra-cuu') &&
    llmsFullSrc.includes('/tra-cuu') &&
    !forbiddenSchoolRegex.test(llmsSrc) &&
    !brandOnlyRegex.test(llmsSrc) &&
    !forbiddenSchoolRegex.test(llmsFullSrc) &&
    !brandOnlyRegex.test(llmsFullSrc),
  'llms.txt hoac llms-full.txt con /practice, thieu /tra-cuu hoac chua ten truong bi cam'
);

const globalCssPath = path.join(SRC_DIR, 'styles', 'global.css');
const globalCssSrc = fs.existsSync(globalCssPath) ? fs.readFileSync(globalCssPath, 'utf8') : '';
check(
  'Accessibility WCAG: BaseLayout.astro co skip-link #main-content & global.css co prefers-reduced-motion',
  baseLayoutSrc.includes('href="#main-content"') &&
    baseLayoutSrc.includes('id="main-content"') &&
    baseLayoutSrc.includes('extraJsonLd') &&
    globalCssSrc.includes('prefers-reduced-motion: reduce'),
  'Thieu skip-link/#main-content/extraJsonLd trong BaseLayout.astro hoac prefers-reduced-motion trong global.css'
);

const coursePagePath = path.join(SRC_DIR, 'pages', 'courses', '[courseSlug]', 'index.astro');
const lessonPagePath = path.join(SRC_DIR, 'pages', 'courses', '[courseSlug]', '[lessonSlug].astro');
const coursePageSrc = fs.existsSync(coursePagePath) ? fs.readFileSync(coursePagePath, 'utf8') : '';
const lessonPageSrc = fs.existsSync(lessonPagePath) ? fs.readFileSync(lessonPagePath, 'utf8') : '';
check(
  'JSON-LD BreadcrumbList da khai bao tren trang khoa hoc & trang bai hoc',
  coursePageSrc.includes("'BreadcrumbList'") &&
    coursePageSrc.includes('extraJsonLd={breadcrumbJsonLd}') &&
    lessonPageSrc.includes("'BreadcrumbList'") &&
    lessonPageSrc.includes('extraJsonLd={breadcrumbJsonLd}'),
  'Thieu BreadcrumbList hoac extraJsonLd tren [courseSlug]/index.astro hoac [lessonSlug].astro'
);

console.log('\n11) Kiem thu Pha 2A: Bao mat P0, Runtime Admin & CSV Injection');

const healthP2aSrc = fs.readFileSync(path.join(SRC_DIR, 'pages', 'api', 'health.ts'), 'utf8');
check(
  'api/health.ts tra degraded (ok=false) khi thieu TEACHER_SECRET hoac D1 chua ready',
  /d1Status\s*===\s*'ready'\s*&&\s*hasTeacherSecret/.test(healthP2aSrc) &&
    healthP2aSrc.includes('ok: isHealthy'),
  'health.ts chua rang buoc isHealthy voi d1Status === ready && hasTeacherSecret'
);

const authP2aSrc = fs.readFileSync(path.join(SRC_DIR, 'pages', 'api', 'auth.ts'), 'utf8');
const deleteBlockMatch = authP2aSrc.match(/export\s+const\s+DELETE\b[\s\S]*$/);
const deleteBlock = deleteBlockMatch ? deleteBlockMatch[0] : '';
check(
  'api/auth.ts DELETE kiem tra checkAdminAuth truoc khi ghi audit_logs',
  deleteBlock.includes('checkAdminAuth') &&
    deleteBlock.includes('if (isAuthenticated)') &&
    deleteBlock.includes('writeAuditLog'),
  'DELETE /api/auth van co the ghi audit_logs an danh'
);

const dgnlSuiteSrc = fs.readFileSync(
  path.join(SRC_DIR, 'components', 'assessment', 'HardwareDgnlSuite.astro'),
  'utf8'
);
const payloadSection = dgnlSuiteSrc.slice(0, Math.max(0, dgnlSuiteSrc.indexOf('</script>')));
check(
  'HardwareDgnlSuite.astro khong nhung correctIndex/explanation vao dgnl-hw-payload DOM',
  !/mcqBank:\s*MCQ_PRACTICAL_BANK\s*,/.test(dgnlSuiteSrc) &&
    dgnlSuiteSrc.includes('MCQ_PRACTICAL_BANK.map(({ id, category, question, options })') &&
    !payloadSection.includes('correctIndex'),
  'dgnl-hw-payload van co nguy co lo correctIndex/explanation'
);

const scoresApiSrc = fs.readFileSync(path.join(SRC_DIR, 'pages', 'api', 'scores.ts'), 'utf8');
check(
  'api/scores.ts khoa ghi an danh (bo bypass isAttendance) & gioi han payload 32KB/8KB',
  !/if\s*\(\s*!isAttendance\s*&&\s*!isTeacher\s*\)/.test(scoresApiSrc) &&
    scoresApiSrc.includes('32768') &&
    scoresApiSrc.includes('8192') &&
    scoresApiSrc.includes('verifyScorePin'),
  'scores.ts con bypass isAttendance hoac thieu gioi han payload/PIN'
);

const assessmentsApiSrc = fs.readFileSync(
  path.join(SRC_DIR, 'pages', 'api', 'assessments.ts'),
  'utf8'
);
check(
  'api/assessments.ts gioi han payload 32KB/8KB, khoa Stop1/3 bang isTeacher & tra review MCQ',
  assessmentsApiSrc.includes('32768') &&
    assessmentsApiSrc.includes('8192') &&
    /isTeacher\s*&&\s*Boolean\(s2\.isVerifiedMatch\)/.test(assessmentsApiSrc) &&
    /isTeacher\s*&&\s*Boolean\(s7\.sheetSigned\)/.test(assessmentsApiSrc) &&
    assessmentsApiSrc.includes('review: graded.review'),
  'assessments.ts thieu gioi han payload, khoa isTeacher Stop1/3 hoac review MCQ'
);

const classesApiSrc = fs.readFileSync(path.join(SRC_DIR, 'pages', 'api', 'classes.ts'), 'utf8');
check(
  'api/classes.ts gioi han import <=300 (chunk 100) & khong gia from_d1: true khi fallback MEM_CLASSES',
  classesApiSrc.includes('studentList.length > 300') &&
    classesApiSrc.includes('i += 100') &&
    classesApiSrc.includes('from_d1: hasD1Rows'),
  'classes.ts thieu gioi han batch 300/100 hoac con tra from_d1: true khi fallback'
);

const adminClassesSrc = fs.readFileSync(
  path.join(SRC_DIR, 'pages', 'admin', 'classes.astro'),
  'utf8'
);
const emptyCatchApiFetch = /fetch\(['"]\/api\/classes[\s\S]{0,400}\.catch\(\s*\(\s*\)\s*=>\s*\{\s*\}\s*\)/.test(
  adminClassesSrc
);
const objectValuesKeyBug =
  /for\s*\(\s*const\s+val\s+of\s+Object\.values\(store\)\s*\)\s*\{[\s\S]{0,120}\bkey\.toLowerCase\s*\(/.test(
    adminClassesSrc
  );
check(
  'admin/classes.astro sua loi Object.entries, bo .catch(() => {}) rong & co escapeCsvCell',
  !objectValuesKeyBug &&
    adminClassesSrc.includes('for (const [key, val] of Object.entries(store))') &&
    !emptyCatchApiFetch &&
    adminClassesSrc.includes('escapeCsvCell'),
  'admin/classes.astro con loi key is not defined, fetch silent failure hoac thieu escapeCsvCell'
);

const adminScoresSrc = fs.readFileSync(
  path.join(SRC_DIR, 'pages', 'admin', 'scores.astro'),
  'utf8'
);
const escapeCsvCellFn = (value) => {
  const raw = value === null || value === undefined ? '' : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? "'" + raw : raw;
  return '"' + safe.replace(/"/g, '""') + '"';
};
check(
  'admin/scores.astro bo score ?? 10 & escapeCsvCell chong CSV Formula Injection',
  !/\?\?\s*10\b/.test(adminScoresSrc) &&
    adminScoresSrc.includes('escapeCsvCell') &&
    escapeCsvCellFn('=1+1') === `"'=1+1"` &&
    escapeCsvCellFn('@SUM(A1)') === `"'@SUM(A1)"` &&
    escapeCsvCellFn('a"b,c') === `"a""b,c"`,
  'admin/scores.astro con ?? 10 hoac escapeCsvCell chua dung'
);

const mig0002Path = path.join(ROOT, 'migrations', '0002_indexes.sql');
const mig0002Src = fs.existsSync(mig0002Path) ? fs.readFileSync(mig0002Path, 'utf8') : '';
check(
  'migrations/0002_indexes.sql co du 3 chi muc toi uu bang submissions',
  mig0002Src.includes('idx_submissions_original_class') &&
    mig0002Src.includes('idx_submissions_submitted_at') &&
    mig0002Src.includes('idx_submissions_class_submitted'),
  'Thieu migrations/0002_indexes.sql hoac thieu chi muc'
);

console.log('\n12) Kiem thu Pha 2C: AI Hardening, class_pin UI, MDX Search & Bridge');

const timeoutOk = await callGeminiWithTimeout(async () => 'gemini-ok', 500);
let timeoutRejected = false;
let signalAborted = false;
try {
  await callGeminiWithTimeout(
    (signal) =>
      new Promise((_, reject) => {
        signal.addEventListener('abort', () => {
          signalAborted = true;
          reject(new Error('aborted'));
        });
      }),
    30
  );
} catch {
  timeoutRejected = true;
}
check(
  'apiCore.callGeminiWithTimeout: tra ve khi kip han & abort/reject khi qua timeout',
  timeoutOk === 'gemini-ok' && timeoutRejected && signalAborted,
  `timeoutOk=${timeoutOk}, timeoutRejected=${timeoutRejected}, signalAborted=${signalAborted}`
);

resetGeminiCooldown();
const cdBefore = isGeminiCooldownActive('gemini-test-model');
tripGeminiCooldown('gemini-test-model', 5_000);
const cdAfterModel = isGeminiCooldownActive('gemini-test-model');
const cdOtherModel = isGeminiCooldownActive('gemini-other-model');
tripGeminiCooldown(5_000);
const cdGlobal = isGeminiCooldownActive('gemini-other-model');
resetGeminiCooldown();
const cdAfterReset = isGeminiCooldownActive('gemini-test-model');
check(
  'apiCore circuit breaker 429: cooldown model/global & reset sach, nhan dien loi 429',
  !cdBefore &&
    cdAfterModel &&
    !cdOtherModel &&
    cdGlobal &&
    !cdAfterReset &&
    isGeminiQuotaError({ status: 429 }) &&
    isGeminiQuotaError(new Error('RESOURCE_EXHAUSTED: quota exceeded')) &&
    !isGeminiQuotaError(new Error('network glitch')),
  `before=${cdBefore}, model=${cdAfterModel}, other=${cdOtherModel}, global=${cdGlobal}, reset=${cdAfterReset}`
);

const chatApiSrc = fs.readFileSync(path.join(SRC_DIR, 'pages', 'api', 'chat.ts'), 'utf8');
const explainApiSrc = fs.readFileSync(path.join(SRC_DIR, 'pages', 'api', 'explain.ts'), 'utf8');
const ticketApiSrc = fs.readFileSync(
  path.join(SRC_DIR, 'pages', 'api', 'generate-ticket.ts'),
  'utf8'
);
const allUseSharedAiHelpers = [chatApiSrc, explainApiSrc, ticketApiSrc].every(
  (src) =>
    src.includes('callGeminiWithTimeout') &&
    src.includes('isGeminiCooldownActive') &&
    src.includes('tripGeminiCooldown') &&
    src.includes('isGeminiQuotaError')
);
check(
  '3 API Gemini (chat, explain, generate-ticket) deu dung helper timeout & circuit breaker chung',
  allUseSharedAiHelpers,
  'Mot trong 3 API chua dung du callGeminiWithTimeout/isGeminiCooldownActive/tripGeminiCooldown/isGeminiQuotaError'
);

check(
  'api/explain.ts co TTL 24h cho EXPLANATION_CACHE & chi cache khi fromAi === true',
  explainApiSrc.includes('EXPLANATION_CACHE_TTL_MS') &&
    explainApiSrc.includes('expiresAt') &&
    explainApiSrc.includes('Date.now() < entry.expiresAt') &&
    /if\s*\(\s*fromAi\s*&&\s*reply\s*\)\s*\{\s*setExplanationCache\(/.test(explainApiSrc),
  'explain.ts thieu TTL 24h hoac chua chan cache fallback bang if (fromAi && reply)'
);

check(
  'api/generate-ticket.ts dung cau hinh phong may that (H510 / GT 730), khong chua GTX 1660 / RTX 4090',
  !/GTX\s*1660|RTX\s*4090/i.test(ticketApiSrc) &&
    ticketApiSrc.includes('H510') &&
    ticketApiSrc.includes('GT 730') &&
    ticketApiSrc.includes('DDR4 8GB'),
  'generate-ticket.ts van chua GTX 1660 / RTX 4090 hoac thieu cau hinh H510/DDR4 8GB/GT 730'
);

check(
  'admin/classes.astro co nut Ma PIN (min-h-[44px]) goi update_class_pin voi credentials same-origin',
  adminClassesSrc.includes("action: 'update_class_pin'") &&
    adminClassesSrc.includes('openPinModal(c)') &&
    adminClassesSrc.includes('Mã PIN') &&
    adminClassesSrc.includes("credentials: 'same-origin'"),
  'admin/classes.astro thieu UI update_class_pin hoac openPinModal'
);

const lessonQuickSearchSrc = fs.readFileSync(
  path.join(SRC_DIR, 'components', 'courses', 'LessonQuickSearch.astro'),
  'utf8'
);
const quickRefHubSrc = fs.readFileSync(
  path.join(SRC_DIR, 'components', 'courses', 'QuickReferenceHub.astro'),
  'utf8'
);
check(
  'MDX Search & /tra-cuu deep-link: LessonQuickSearch, GlobalSearchModal, QuickReferenceHub, [lessonSlug]',
  lessonQuickSearchSrc.includes("getCollection('lessons'") &&
    lessonQuickSearchSrc.includes('seenLessonKeys') &&
    globalSearchSrc.includes('/tra-cuu?q=') &&
    quickRefHubSrc.includes("new URLSearchParams(window.location.search)") &&
    quickRefHubSrc.includes("params.get('q')") &&
    lessonPageSrc.includes("try {") &&
    lessonPageSrc.includes('mdxByCourse'),
  'Chua dong bo day du MDX search/route hoac deep-link /tra-cuu?q='
);

const agentsMdPath = path.join(ROOT, 'AGENTS.md');
const agentsMdLines = fs.existsSync(agentsMdPath)
  ? fs.readFileSync(agentsMdPath, 'utf8').replace(/\n$/, '').split('\n').length
  : 999;
const gitattributesPath = path.join(ROOT, '.gitattributes');
const gitattributesSrc = fs.existsSync(gitattributesPath)
  ? fs.readFileSync(gitattributesPath, 'utf8')
  : '';
check(
  `AGENTS.md gon (${agentsMdLines} <= 45 dong) & .gitattributes co * text=auto eol=lf`,
  agentsMdLines <= 45 && gitattributesSrc.includes('* text=auto eol=lf'),
  `AGENTS.md lines=${agentsMdLines}, hasGitattributes=${fs.existsSync(gitattributesPath)}`
);

console.log(`\nKet qua: ${passed} PASS, ${failed} FAIL.`);
if (failed > 0) {
  process.exit(1);
}
