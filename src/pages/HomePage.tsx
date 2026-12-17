import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Layers,
  ShieldCheck,
  Smartphone,
  Zap,
} from 'lucide-react';
import { CategoryCard } from '../components/CategoryCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { SearchBar } from '../components/SearchBar';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import {
  AdsterraBanner300x250,
  AdsterraBanner320x50,
  AdsterraBanner468x60,
  AdsterraBanner728x90,
  AdsterraNativeBanner,
  AdsterraSmartlinkCard,
} from '../components/ads/AdsterraUnits';
import {
  getAllArticles,
  getCategoriesWithCounts,
  getPublishedTools,
  getToolsByCategory,
  HOMEPAGE_FAQS,
  isArticlePublished,
  NETWORK_WEBSITES,
  SITE_CONFIG,
} from '../data';

function SectionHeader({
  title,
  subtitle,
  actionLabel,
  actionTo,
}: {
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionTo?: string;
}) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div className="min-w-0">
        <h2 className="text-2xl font-extrabold tracking-tight text-[#172554] sm:text-3xl dark:text-white">
          {title}
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
          {subtitle}
        </p>
      </div>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition hover:text-blue-700 whitespace-nowrap dark:text-[#06B6D4] dark:hover:text-cyan-300"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

export function HomePage() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('');

  const allTools = useMemo(() => getPublishedTools(), []);
  const categories = useMemo(() => getCategoriesWithCounts(), []);
  const articles = useMemo(() => getAllArticles(), []);

  const featuredTools = useMemo(() => allTools.filter((t) => t.featured), [allTools]);
  const popularTools = useMemo(() => allTools.filter((t) => t.popular).slice(0, 6), [allTools]);
  const recentTools = useMemo(() => allTools.filter((t) => t.recentlyAdded).slice(0, 6), [allTools]);
  const developerTools = useMemo(() => getToolsByCategory('developer-tools').slice(0, 4), []);
  const programmingTools = useMemo(() => getToolsByCategory('programming-tools').slice(0, 4), []);
  const webDevTools = useMemo(() => getToolsByCategory('web-development-utilities').slice(0, 4), []);

  const filteredCategories = useMemo(() => {
    const q = categoryFilter.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q),
    );
  }, [categories, categoryFilter]);

  const homeSchemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.name,
        url: `${SITE_CONFIG.url}/`,
        description: SITE_CONFIG.heroDescription,
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.parentBrand,
          founder: {
            '@type': 'Person',
            name: SITE_CONFIG.founder,
          },
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOMEPAGE_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
    [],
  );

  return (
    <>
      <SeoHead
        title="RajTechBox.online — Powerful Online Tech & Developer Tools"
        description="Build Smarter. Test Faster. Explore Technology. Free browser-based developer tools, code formatters, minifiers, encoders, and programming utilities."
        path="/"
        structuredData={homeSchemas}
      />

      {/* 5. HERO SECTION (Exact RajToolBox Hero Architecture + Tech Visual) */}
      <section className="tech-hero-backdrop w-full max-w-full overflow-hidden border-b border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#071426]">
        <div className="mx-auto w-full max-w-7xl px-4 pb-14 pt-12 sm:px-6 lg:px-8 lg:pb-18 lg:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left / Center Core Hero Copy & Controls */}
            <div className="mx-auto w-full min-w-0 max-w-2xl text-center lg:col-span-7 lg:mx-0 lg:text-left">
              <p className="text-xs font-bold tracking-[0.14em] text-[#2563EB] uppercase dark:text-[#06B6D4]">
                Client-Side Developer Utilities · {SITE_CONFIG.tagline}
              </p>

              <h1 className="mt-4 break-words text-3xl font-extrabold leading-[1.1] tracking-tight text-[#172554] sm:text-5xl lg:text-[3.25rem] dark:text-white">
                {SITE_CONFIG.heroHeadlineMain}{' '}
                <span className="tech-gradient-text block sm:inline">
                  {SITE_CONFIG.heroHeadlineAccent}
                </span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {SITE_CONFIG.heroDescription} All utilities run privately inside your browser with zero uploads.
              </p>

              {/* RajToolBox Pill Search Bar */}
              <div className="mt-7 mx-auto w-full max-w-xl lg:mx-0">
                <SearchBar variant="hero" />
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <Link
                  to="/tools"
                  className="inline-flex w-full max-w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700 sm:w-auto sm:px-7 whitespace-nowrap"
                >
                  <span>Explore All Tools ({allTools.length})</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
                <a
                  href="#categories"
                  className="inline-flex w-full max-w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-[#172554] shadow-xs transition hover:border-[#2563EB] hover:text-[#2563EB] sm:w-auto sm:px-7 whitespace-nowrap dark:border-slate-700 dark:bg-[#0D1E38] dark:text-white dark:hover:border-[#06B6D4] dark:hover:text-[#06B6D4]"
                >
                  Browse Categories
                </a>
              </div>
            </div>

            {/* Right Premium Tech Workstation Visual */}
            <div className="w-full min-w-0 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-[#071426] shadow-xl shadow-blue-950/10 dark:border-slate-800">
                {!heroImgFailed ? (
                  <img
                    src={SITE_CONFIG.heroImage}
                    alt={SITE_CONFIG.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="aspect-[16/10] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-gradient-to-br from-[#071426] via-[#172554] to-[#0D1E38] p-6 text-center text-white">
                    <Layers className="h-10 w-10 text-[#06B6D4]" />
                    <p className="mt-3 text-base font-bold">RajTechBox Developer Workspace</p>
                    <p className="mt-1 text-xs text-slate-300">{SITE_CONFIG.tagline}</p>
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-[#0A192F] px-4 py-3 text-xs text-slate-300">
                  <span className="font-mono font-semibold text-[#06B6D4]">rajtechbox.online</span>
                  <span className="tabular-nums text-slate-400">
                    {allTools.length} Browser Tools · {categories.length} Categories
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RajToolBox 4 Trust Indicators Strip */}
          <div className="mt-10 border-t border-slate-200/80 pt-7 dark:border-slate-800">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="flex items-center justify-center gap-2.5 text-sm font-semibold text-slate-700 lg:justify-start dark:text-slate-200">
                <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>100% In-Browser</span>
              </div>
              <div className="flex items-center justify-center gap-2.5 text-sm font-semibold text-slate-700 lg:justify-start dark:text-slate-200">
                <Zap className="h-5 w-5 shrink-0 text-amber-500" />
                <span>Zero Waiting Time</span>
              </div>
              <div className="flex items-center justify-center gap-2.5 text-sm font-semibold text-slate-700 lg:justify-start dark:text-slate-200">
                <Smartphone className="h-5 w-5 shrink-0 text-[#7C3AED] dark:text-violet-400" />
                <span>Mobile Optimized</span>
              </div>
              <div className="flex items-center justify-center gap-2.5 text-sm font-semibold text-slate-700 lg:justify-start dark:text-slate-200">
                <Layers className="h-5 w-5 shrink-0 text-[#2563EB] dark:text-[#06B6D4]" />
                <span className="tabular-nums">{categories.length} Categories</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED TOOLS */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          title="Featured Tech Tools"
          subtitle="Core developer and engineering utilities designed for fast, accurate browser-side execution."
          actionLabel="View All Tools"
          actionTo="/tools"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        {/* Responsive Horizontal Ad Slot: 728x90 wide desktop (>=1024px), 468x60 tablet (768-1023px), 320x50 mobile (<768px) */}
        <div className="mt-10 flex w-full max-w-full justify-center">
          <AdsterraBanner728x90 />
          <AdsterraBanner468x60 tabletOnly />
          <AdsterraBanner320x50 />
        </div>
      </section>

      {/* 7. POPULAR TOOLS */}
      <section className="w-full border-y border-slate-200/80 bg-white/70 py-14 dark:border-slate-800/80 dark:bg-[#09182E]">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Popular Tools"
            subtitle="Frequently used utilities for formatting API responses, encoding strings, testing patterns, and converting values."
            actionLabel="Explore Popular"
            actionTo="/tools?sort=popular"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. TECHNOLOGY TOOL CATEGORIES (All 15 Categories) */}
      <section id="categories" className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="min-w-0">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#172554] sm:text-3xl dark:text-white">
              Technology Tool Categories
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
              Browse all {categories.length} organized technology categories covering development, code formatting, security, and data conversion.
            </p>
          </div>
          <div className="w-full md:w-72 md:shrink-0">
            <input
              type="search"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              placeholder="Filter categories..."
              aria-label="Filter technology categories"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#172554] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#0D1E38] dark:text-white"
            />
          </div>
        </div>

        {filteredCategories.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((cat) => (
              <CategoryCard key={cat.slug} category={cat} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-[#0D1E38] dark:text-slate-300">
            No categories matched &ldquo;{categoryFilter}&rdquo;.
          </div>
        )}
      </section>

      {/* 9. RECENTLY ADDED TOOLS */}
      <section className="w-full border-y border-slate-200/80 bg-white/70 py-14 dark:border-slate-800/80 dark:bg-[#09182E]">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Recently Added Tools"
            subtitle="Newest code minifiers, Web Crypto hash generators, timezone converters, and debugging utilities."
            actionLabel="See All Recent"
            actionTo="/tools?sort=recent"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recentTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>

          {/* 300x250 Content Banner between sections */}
          <div className="mt-10 flex w-full max-w-full justify-center">
            <AdsterraBanner300x250 />
          </div>
        </div>
      </section>

      {/* 10, 11, 12. FOCUSED CATEGORY SHOWCASES (Developer, Programming, Web Dev) */}
      <section className="mx-auto w-full max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
        <div>
          <SectionHeader
            title="Developer Tools"
            subtitle="Inspect payloads, test regular expressions, convert Unix timestamps, and generate secure UUIDs."
            actionLabel="All Developer Tools"
            actionTo="/category/developer-tools"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {developerTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>

        <div>
          <SectionHeader
            title="Programming Utilities"
            subtitle="Beautify and minify source code safely with consistent formatting and instant byte savings."
            actionLabel="All Programming Tools"
            actionTo="/category/programming-tools"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {programmingTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>

        <div>
          <SectionHeader
            title="Web Development Tools"
            subtitle="Frontend utilities for HTML, CSS, JavaScript, URL percent-encoding, and WCAG color conversion."
            actionLabel="All Web Tools"
            actionTo="/category/web-development-utilities"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {webDevTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* RAJTOOLBOX TRUST FEATURE CARDS (Screenshot 3 Reference) */}
      <section className="w-full border-y border-slate-200/80 bg-white/80 py-14 dark:border-slate-800/80 dark:bg-[#09182E]">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Why Developers Choose RajTechBox"
            subtitle="Built on the RajToolBox philosophy: private local processing, instant native speed, and zero friction."
          />
          <div className="grid gap-5 md:grid-cols-3">
            <div className="min-w-0 rounded-2xl border border-slate-200/85 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0D1E38]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#172554] dark:text-white">
                Privacy First: Client-Side Processing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Your source code, JSON payloads, API strings, and checksums never touch an external
                server. Everything executes locally inside your browser memory.
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-slate-200/85 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0D1E38]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#172554] dark:text-white">
                Zero Delays &amp; Instant Results
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                No fake progress bars or artificial waiting timers. Formatting, minification, regex
                matching, and Web Crypto hashing finish with immediate native speed.
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-slate-200/85 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0D1E38]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] dark:bg-[#13294B] dark:text-[#06B6D4]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#172554] dark:text-white">
                100% Free Forever
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                No mandatory subscriptions, no hidden feature lockouts, and no account walls. Just
                dependable developer tools ready whenever you need them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 13. TECHNOLOGY GUIDES AND ARTICLES (4 Initial Draft-Ready Entries) */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          title="Technology Guides and Articles"
          subtitle="Structured educational guides prepared for the RajTechBox editorial library. Full articles publish once approved by the founder."
          actionLabel="View Articles Hub"
          actionTo="/articles"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => {
            const published = isArticlePublished(article);
            return (
              <Link
                key={article.slug}
                to={`/articles/${article.slug}`}
                className="group flex h-full w-full min-w-0 flex-col rounded-2xl border border-slate-200/85 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:shadow-md dark:border-slate-800 dark:bg-[#0D1E38] dark:hover:border-[#06B6D4]/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#2563EB] dark:text-[#06B6D4]">
                    {article.category}
                  </span>
                  <span className="font-semibold text-slate-400 dark:text-slate-500">
                    {published ? article.publishedDate : 'Draft · Upcoming'}
                  </span>
                </div>
                <div className="mt-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-[#7C3AED] dark:bg-violet-950/50 dark:text-violet-300">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 text-base font-bold leading-snug text-[#172554] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#06B6D4]">
                  {article.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {article.introduction}
                </p>
                <div className="mt-auto pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#06B6D4]">
                    <span>{published ? 'Read Article' : 'View Draft Status'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Native Banner below Technology Guides & Articles */}
        <div className="mt-8">
          <AdsterraNativeBanner />
        </div>
      </section>

      {/* 14. FREQUENTLY ASKED QUESTIONS */}
      <section className="w-full border-y border-slate-200/80 bg-white/80 py-14 dark:border-slate-800/80 dark:bg-[#09182E]">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#172554] sm:text-3xl dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-300">
              Quick answers about client-side security, browser compatibility, and our free tools.
            </p>
          </div>
          <FaqAccordion items={HOMEPAGE_FAQS} />
        </div>
      </section>

      {/* 15. RELATED RAJTOOLBOX NETWORK WEBSITES (Verified Links Only) */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          title="RajToolBox Network Websites"
          subtitle="Verified platforms operated under the RajToolBox Network founded by Raj Singh Sengar."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {NETWORK_WEBSITES.map((site) => (
            <div
              key={site.url}
              className="flex w-full min-w-0 flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0D1E38]"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-extrabold text-[#172554] dark:text-white">
                    {site.name}
                  </h3>
                  <span className="text-xs font-semibold text-[#2563EB] dark:text-[#06B6D4]">
                    {site.badge}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {site.description}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                <span className="break-all font-mono text-xs text-slate-500 dark:text-slate-400">
                  {site.url}
                </span>
                {site.isCurrent ? (
                  <Link
                    to="/tools"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-blue-700 dark:text-[#06B6D4]"
                  >
                    <span>Explore Tools</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-blue-700 dark:text-[#06B6D4]"
                  >
                    <span>Visit Website</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Optional Clearly Labeled Sponsored Smartlink */}
        <div className="mt-8">
          <AdsterraSmartlinkCard />
        </div>
      </section>
    </>
  );
}
