import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { matchKnowledge } from '../src/lib/localChatKnowledge.ts';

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

console.log('\n3) Kiem thu quy chuan thuong hieu AGENTS.md (khong lo ten truong)');

const forbiddenSchoolRegex = /cao đẳng buôn ma thuột|trung cấp buôn ma thuột|\bbmtc\b/i;
const schoolHits = [];
for (const file of sourceFiles) {
  const content = fs.readFileSync(file, 'utf8');
  if (forbiddenSchoolRegex.test(content)) {
    schoolHits.push(path.relative(ROOT, file));
  }
}

check(
  'Khong chua ten truong bi cam trong src/',
  schoolHits.length === 0,
  schoolHits.join(', ')
);

console.log(`\nKet qua: ${passed} PASS, ${failed} FAIL.`);
if (failed > 0) {
  process.exit(1);
}
