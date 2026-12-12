import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTICLES, isArticlePublished } from '../src/data/articles';
import { CATEGORIES } from '../src/data/categories';
import { SITE_CONFIG, STATIC_PUBLIC_ROUTES } from '../src/data/siteConfig';
import { TOOLS } from '../src/data/tools';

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
    // Never include search URLs, private routes, test routes, or duplicates
    if (
      entry.loc.includes('?') ||
      entry.loc.includes('#') ||
      /\/(admin|private|draft|test|404)(\/|$)/i.test(entry.loc)
    ) {
      return;
    }
    if (seen.has(entry.loc)) return;
    seen.add(entry.loc);
    entries.push(entry);
  };

  // 1. Homepage & verified public informational pages
  for (const route of STATIC_PUBLIC_ROUTES) {
    pushUnique({
      loc: buildCanonicalUrl(route.path),
      lastmod: normalizeIsoDate(route.lastMod, SITE_CONFIG.lastUpdated),
      changefreq: route.changeFreq,
      priority: route.priority,
    });
  }

  // 2. Published tool pages
  const publishedTools = TOOLS.filter((tool) => tool.published && tool.slug.trim().length > 0);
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
    if (categoryToolCount === 0) continue; // Exclude empty categories

    pushUnique({
      loc: buildCanonicalUrl(`/category/${category.slug}`),
      lastmod: normalizeIsoDate(category.lastMod, SITE_CONFIG.lastUpdated),
      changefreq: 'weekly',
      priority: '0.8',
    });
  }

  // 4. Published non-empty articles only (strictly excludes drafts)
  for (const article of ARTICLES) {
    if (!isArticlePublished(article)) continue;
    pushUnique({
      loc: buildCanonicalUrl(`/articles/${article.slug}`),
      lastmod: normalizeIsoDate(
        article.updatedDate || article.publishedDate,
        SITE_CONFIG.lastUpdated,
      ),
      changefreq: 'monthly',
      priority: '0.7',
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
Disallow: /*?q=*

Sitemap: ${SITE_CONFIG.url.replace(/\/+$/, '')}/sitemap.xml
`;
}

function main() {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });

  const entries = collectSitemapEntries();
  const sitemapXml = renderSitemapXml(entries);
  const robotsTxt = renderRobotsTxt();

  const sitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');
  const robotsPath = path.join(PUBLIC_DIR, 'robots.txt');

  fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');
  fs.writeFileSync(robotsPath, robotsTxt, 'utf8');

  const draftArticlesExcluded = ARTICLES.filter((a) => !isArticlePublished(a)).length;
  console.log(
    `[SEO Generator] Wrote ${entries.length} public URLs to public/sitemap.xml (excluded ${draftArticlesExcluded} draft articles) and updated public/robots.txt.`,
  );
}

main();
