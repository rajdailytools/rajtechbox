import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { UNIFIED_TOOLS } from '../src/data/catalog';
import { CATEGORIES } from '../src/data/categories';
import { COUNTRIES } from '../src/data/countries';
import { SITE_CONFIG, STATIC_PUBLIC_ROUTES } from '../src/data/siteConfig';

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeIsoDate(dateStr: string | null | undefined, fallback: string): string {
  if (!dateStr) return fallback;
  const trimmed = dateStr.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return fallback;
  return parsed.toISOString().slice(0, 10);
}

function buildCanonicalUrl(routePath: string): string {
  const base = SITE_CONFIG.url.replace(/\/+$/, '');
  if (routePath === '/' || routePath === '') {
    return `${base}/`;
  }
  const cleanPath = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${base}${cleanPath.replace(/\/+$/, '')}`;
}

function collectSitemapEntries(): SitemapEntry[] {
  const seen = new Set<string>();
  const entries: SitemapEntry[] = [];

  const pushUnique = (entry: SitemapEntry) => {
    if (
      entry.loc.includes('?') ||
      entry.loc.includes('#') ||
      /\/(admin|private|draft|test|404|saved|articles)(\/|$)/i.test(entry.loc)
    ) {
      return;
    }
    if (seen.has(entry.loc)) return;
    seen.add(entry.loc);
    entries.push(entry);
  };

  // 1. Homepage & verified public static routes
  for (const route of STATIC_PUBLIC_ROUTES) {
    pushUnique({
      loc: buildCanonicalUrl(route.path),
      lastmod: normalizeIsoDate(route.lastMod, SITE_CONFIG.lastUpdated),
      changefreq: route.changeFreq,
      priority: route.priority,
    });
  }

  // 2. Published tool pages
  const publishedTools = UNIFIED_TOOLS.filter((tool) => tool.published && tool.slug.trim().length > 0);
  for (const tool of publishedTools) {
    pushUnique({
      loc: buildCanonicalUrl(`/tools/${tool.slug}`),
      lastmod: normalizeIsoDate(tool.lastMod, SITE_CONFIG.lastUpdated),
      changefreq: 'weekly',
      priority: tool.featured || tool.popular ? '0.9' : '0.8',
    });
  }

  // 3. Published non-empty category pages
  for (const category of CATEGORIES) {
    if (!category.published || !category.slug.trim()) continue;
    const categoryToolCount = publishedTools.filter((t) =>
      t.categories.includes(category.slug),
    ).length;
    if (categoryToolCount === 0) continue;

    pushUnique({
      loc: buildCanonicalUrl(`/category/${category.slug}`),
      lastmod: normalizeIsoDate(category.lastMod, SITE_CONFIG.lastUpdated),
      changefreq: 'weekly',
      priority: '0.8',
    });
  }

  // 4. Country pages (10 countries with trailing slash canonical matching prompt)
  const base = SITE_CONFIG.url.replace(/\/+$/, '');
  for (const country of COUNTRIES) {
    pushUnique({
      loc: `${base}/country/${country.slug}/`,
      lastmod: normalizeIsoDate(SITE_CONFIG.lastUpdated, SITE_CONFIG.lastUpdated),
      changefreq: 'weekly',
      priority: '0.8',
    });
  }

  return entries;
}

function renderSitemapXml(entries: SitemapEntry[]): string {
  const urlBlocks = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${escapeXml(entry.lastmod)}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlBlocks}
</urlset>
`;
}

function renderRobotsTxt(): string {
  return `# Robots.txt for ${SITE_CONFIG.name} (${SITE_CONFIG.parentBrand})
User-agent: *
Allow: /

# Disallow private, internal, and dynamic search query paths
Disallow: /api/
Disallow: /private/
Disallow: /admin/
Disallow: /saved
Disallow: /*?q=*

Sitemap: ${SITE_CONFIG.url.replace(/\/+$/, '')}/sitemap.xml
`;
}

function main() {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  const entries = collectSitemapEntries();
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), renderSitemapXml(entries), 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), renderRobotsTxt(), 'utf8');
  console.log(
    `[SEO Generator] Wrote ${entries.length} public URLs (${UNIFIED_TOOLS.length} tools, ${CATEGORIES.length} categories, ${COUNTRIES.length} countries) to public/sitemap.xml and updated public/robots.txt.`,
  );
}

main();
