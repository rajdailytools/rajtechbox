import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Search, Wrench } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CircularMedallion } from '../components/CircularMedallion';
import { SeoHead } from '../components/SeoHead';
import {
  getAllGuides,
  getGuideReadingMinutes,
  GUIDE_CATEGORIES,
  SITE_CONFIG,
  type GuideCategory,
} from '../data';

export function GuidesPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GuideCategory>('All');
  const [query, setQuery] = useState('');

  const allGuides = useMemo(() => getAllGuides(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    return allGuides.filter((guide) => {
      if (selectedCategory !== 'All' && guide.category !== selectedCategory) return false;
      if (tokens.length > 0) {
        const hay = `${guide.title} ${guide.category} ${guide.summary} ${guide.introduction}`.toLowerCase();
        if (!tokens.every((t) => hay.includes(t))) return false;
      }
      return true;
    });
  }, [allGuides, selectedCategory, query]);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Technology Guides — RajTechBox',
      url: `${SITE_CONFIG.url}/guides/`,
      description:
        'Educational guides covering computer hardware, software, operating systems, networking, IP/DNS/VPN, cybersecurity, web development, AI basics, and troubleshooting.',
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.parentBrand,
        url: SITE_CONFIG.parentUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_CONFIG.url}/guides/` },
      ],
    },
  ];

  return (
    <>
      <SeoHead
        title={`Technology Guides (${allGuides.length} Original Topics) — ${SITE_CONFIG.shortName}`}
        description="Read practical, accurate technology guides covering hardware, RAM, SSD vs HDD, Linux, Android, iOS, networking, DNS, VPN, cybersecurity, AI basics, and web development."
        path="/guides/"
        structuredData={structuredData}
      />

      <div className="mx-auto w-full max-w-7xl px-3 py-7 sm:px-6 sm:py-10 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Guides' }]} />

        <header className="mb-7 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F1E9FF] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#7652C8] dark:bg-[#2E204A] dark:text-[#F5D6A6]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>{allGuides.length} Educational Tech Guides</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#24183B] sm:text-4xl dark:text-white">
            Technology <span className="rtb-bronze-text">Guides</span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#24183B]/75 sm:text-base dark:text-[#F1E9FF]/75">
            Clear, accurate explanations of computers, hardware, operating systems, networking,
            security, web development, AI fundamentals, and troubleshooting—linked directly to our
            working browser tools.
          </p>
        </header>

        {/* Search & Category Chips */}
        <div className="mb-7 space-y-4">
          <div className="relative max-w-xl">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7652C8] dark:text-[#B99AF7]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides (e.g., SSD, DNS, Linux, passwords, APIs)..."
              aria-label="Search technology guides"
              className="w-full rounded-full border border-[#7652C8]/20 bg-white py-3 pl-11 pr-4 text-sm font-medium text-[#24183B] shadow-xs placeholder:text-[#24183B]/45 focus:border-[#7652C8]/55 focus:outline-none focus:ring-4 focus:ring-[#B99AF7]/25 dark:border-[#B99AF7]/25 dark:bg-[#1E1433] dark:text-white dark:placeholder:text-[#F1E9FF]/45"
            />
          </div>

          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {GUIDE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-extrabold whitespace-nowrap transition ${
                    active
                      ? 'rtb-bronze-btn text-white'
                      : 'rtb-pill-shortcut text-[#24183B] hover:border-[#7652C8]/45 dark:text-[#F1E9FF]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Guide Cards */}
        {filtered.length === 0 ? (
          <div className="rtb-card rounded-3xl px-6 py-14 text-center">
            <p className="text-base font-extrabold text-[#24183B] dark:text-white">
              No guides match &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="rtb-bronze-btn mt-4 rounded-full px-6 py-2.5 text-xs font-extrabold text-white"
            >
              Show All {allGuides.length} Guides
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((guide) => {
              const readMins = getGuideReadingMinutes(guide);
              return (
                <Link
                  key={guide.slug}
                  to={`/guides/${guide.slug}/`}
                  className="rtb-card group flex h-full w-full min-w-0 flex-col rounded-3xl p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#7652C8]/45 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7652C8]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <CircularMedallion iconName={guide.iconName} tone={guide.tone} size="md" />
                    <span className="rounded-full bg-[#FAF7FF] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#7652C8] dark:bg-[#160E26] dark:text-[#B99AF7]">
                      {guide.category}
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-extrabold leading-snug text-[#24183B] transition-colors group-hover:text-[#7652C8] dark:text-white dark:group-hover:text-[#F5D6A6]">
                    {guide.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#24183B]/75 dark:text-[#F1E9FF]/75">
                    {guide.summary}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-2 pt-5 text-xs font-bold">
                    <div className="flex items-center gap-3 text-[#24183B]/60 dark:text-[#F1E9FF]/60">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {readMins} min read
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Wrench className="h-3.5 w-3.5" />
                        {guide.relatedToolSlugs.length} tools
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[#A65A2E] dark:text-[#F5D6A6]">
                      Read <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
