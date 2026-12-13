import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COURSES } from '../data/courses';

export const prerender = true;

interface SitemapEntry {
  path: string;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

const CORE_PAGES: SitemapEntry[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/courses', changefreq: 'weekly', priority: '0.9' },
  { path: '/tra-cuu', changefreq: 'weekly', priority: '0.9' },
  { path: '/practice', changefreq: 'weekly', priority: '0.9' },
  { path: '/assessment', changefreq: 'weekly', priority: '0.9' },
  { path: '/assessment/phan-cung', changefreq: 'weekly', priority: '0.95' },
  { path: '/assessment/mang', changefreq: 'weekly', priority: '0.8' },
  { path: '/assessment/hsg', changefreq: 'weekly', priority: '0.85' },
  { path: '/courses/hsg-phan-cung-mang', changefreq: 'weekly', priority: '0.95' },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const withLeading = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  return withLeading.replace(/\/+$/, '');
}

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.toString() || 'https://phamtiendong.name.vn').replace(/\/+$/, '');
  const urlMap = new Map<string, SitemapEntry>();

  const addEntry = (entry: SitemapEntry) => {
    const normalized = normalizePath(entry.path);
    if (!urlMap.has(normalized)) {
      urlMap.set(normalized, { ...entry, path: normalized });
    }
  };

  for (const page of CORE_PAGES) {
    addEntry(page);
  }

  for (const course of COURSES) {
    const isFeaturedHardware = course.slug === 'phan-cung-may-tinh';
    addEntry({
      path: `/courses/${course.slug}`,
      changefreq: 'weekly',
      priority: isFeaturedHardware ? '0.9' : '0.8',
    });

    for (const chapter of course.chapters) {
      addEntry({
        path: `/courses/${course.slug}/${chapter.slug}`,
        priority: isFeaturedHardware ? '0.8' : '0.7',
      });
    }
  }

  const publishedMdxLessons = await getCollection(
    'lessons',
    ({ data }) => data.status === 'published'
  );
  for (const entry of publishedMdxLessons) {
    addEntry({
      path: `/courses/${entry.data.courseSlug}/${entry.data.lessonSlug}`,
      priority: '0.8',
    });
  }

  const urlNodes = Array.from(urlMap.values())
    .map((entry) => {
      const loc = escapeXml(`${baseUrl}${entry.path}`);
      const changefreqTag = entry.changefreq
        ? `\n    <changefreq>${entry.changefreq}</changefreq>`
        : '';
      return `  <url>\n    <loc>${loc}</loc>${changefreqTag}\n    <priority>${entry.priority}</priority>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlNodes}\n</urlset>\n`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
