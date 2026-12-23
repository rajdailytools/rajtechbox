import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Cloud,
  Globe2,
  Laptop,
  Layers,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { CircularMedallion } from '../components/CircularMedallion';
import { CountryFlag } from '../components/CountryFlag';
import { FaqAccordion } from '../components/FaqAccordion';
import { HeroIllustration } from '../components/HeroIllustration';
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
  COUNTRIES,
  getCategoriesWithCounts,
  getPublishedTools,
  HOMEPAGE_FAQS,
  SITE_CONFIG,
} from '../data';
import { useCountryPreference } from '../hooks/useCountryPreference';

const SECONDARY_SHORTCUTS = [
  { label: 'Phone Tools', to: '/category/phone-tools', iconName: 'Smartphone', tone: 'lavender' as const },
  { label: 'Laptop Tools', to: '/category/laptop-tools', iconName: 'Laptop', tone: 'plum' as const },
  { label: 'Network Tools', to: '/category/network-internet-tools', iconName: 'Wifi', tone: 'lavender' as const },
  { label: 'Storage Tools', to: '/category/storage-tools', iconName: 'HardDrive', tone: 'bronze' as const },
  { label: 'Battery Tools', to: '/category/battery-tools', iconName: 'BatteryCharging', tone: 'gold' as const },
  { label: 'System Tools', to: '/category/system-tools', iconName: 'Settings2', tone: 'rose' as const },
];

const HERO_CHECKLIST = [
  'Mobile & Laptop Tools',
  'Storage & File Tools',
  'Network & Internet Tools',
  'Converter & Utility Tools',
  'Battery & Power Tools',
];

export function HomePage() {
  const navigate = useNavigate();
  const { savedCountry } = useCountryPreference();

  const allTools = useMemo(() => getPublishedTools(), []);
  const categories = useMemo(() => getCategoriesWithCounts(), []);

  const featuredTools = useMemo(() => allTools.filter((t) => t.featured).slice(0, 8), [allTools]);
  const popularTools = useMemo(() => allTools.filter((t) => t.popular).slice(0, 8), [allTools]);
  const recentTools = useMemo(
    () => allTools.filter((t) => t.engineKind === 'tech-new').slice(-8).reverse(),
    [allTools],
  );

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.shortName,
      alternateName: SITE_CONFIG.name,
      url: `${SITE_CONFIG.url}/`,
      description: SITE_CONFIG.heroDescription,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_CONFIG.url}/tools?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.parentBrand,
      url: `${SITE_CONFIG.url}/`,
      founder: SITE_CONFIG.founder,
      email: SITE_CONFIG.contactEmail,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOMEPAGE_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ];

  return (
    <>
      <SeoHead
        title={`${SITE_CONFIG.shortName} — Smart Tech Tools for Everyday Digital Needs`}
        description={`${allTools.length} free browser-based tech tools across ${categories.length} categories: phone, laptop, calculator, converter, storage, network, battery, and code utilities.`}
        path="/"
        structuredData={structuredData}
      />

      {/* 1. HERO SECTION */}
      <section className="rtb-hero-backdrop w-full overflow-hidden border-b border-[#7652C8]/12">
        <div className="mx-auto w-full max-w-7xl px-3 py-7 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-6">
            {/* Left Copy */}
            <div className="min-w-0 text-center lg:col-span-5 lg:text-left">
              <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#A65A2E] via-[#8E4A25] to-[#713A24] px-4 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#FFF5E6] shadow-[0_4px_12px_rgba(113,58,36,0.28)]">
                {SITE_CONFIG.heroBadge}
              </span>

              <h1 className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight text-[#24183B] sm:text-5xl dark:text-white">
                {SITE_CONFIG.heroHeadlineMain}{' '}
                <span className="rtb-bronze-text block">{SITE_CONFIG.heroHeadlineAccent}</span>
              </h1>

              <p className="mx-auto mt-3 max-w-lg text-sm font-medium leading-relaxed text-[#24183B]/80 sm:text-base lg:mx-0 dark:text-[#F1E9FF]/80">
                {SITE_CONFIG.heroDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Link
                  to="/tools"
                  className="rtb-bronze-btn inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold text-white transition hover:scale-[1.02] sm:text-base"
                >
                  <span>Explore Tech Tools</span>
                  <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              </div>

              {savedCountry && (
                <div className="mt-3 flex items-center justify-center lg:justify-start">
                  <Link
                    to={`/country/${savedCountry.slug}/`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#7652C8]/20 bg-white/85 px-3 py-1 text-xs font-bold text-[#24183B] shadow-xs transition hover:border-[#A65A2E] dark:border-[#B99AF7]/25 dark:bg-[#1E1433]/90 dark:text-white"
                  >
                    <CountryFlag code={savedCountry.code} className="h-3.5 w-5 rounded-[2px]" />
                    <span>
                      Saved region: {savedCountry.name} ({savedCountry.currencyCode}, °
                      {savedCountry.temperatureUnit})
                    </span>
                  </Link>
                </div>
              )}
            </div>

            {/* Center 3D Devices Showcase */}
            <div className="min-w-0 lg:col-span-4">
              <HeroIllustration />
            </div>

            {/* Right Desktop "Tech Calculators" Glass Checklist Card */}
            <div className="hidden lg:col-span-3 lg:block">
              <div className="relative rounded-3xl border border-[#C88962]/35 bg-white/85 p-5 shadow-[0_18px_40px_rgba(118,82,200,0.16)] backdrop-blur-md dark:border-[#B99AF7]/25 dark:bg-[#1E1433]/90">
                <div className="mx-auto -mt-9 mb-4 w-fit rounded-2xl border border-[#F5D6A6]/60 bg-gradient-to-b from-[#C88962] via-[#A65A2E] to-[#713A24] px-4 py-1.5 text-center text-sm font-extrabold text-white shadow-md">
                  Tech Calculators
                </div>
                <ul className="space-y-2.5">
                  {HERO_CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-bold text-[#24183B] dark:text-[#F1E9FF]"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-gradient-to-b from-[#C88962] to-[#713A24] text-white shadow-xs">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl space-y-10 px-3 pt-6 sm:space-y-12 sm:px-6 lg:px-8">
        {/* 2. QUICK SHORTCUT PILLS + SEARCH BAR WITH FILTER TRIGGER */}
        <section aria-label="Quick category shortcuts and tool search" className="space-y-4">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:justify-center">
            {SECONDARY_SHORTCUTS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rtb-pill-shortcut inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#24183B] whitespace-nowrap transition hover:-translate-y-0.5 hover:border-[#7652C8]/45 dark:text-[#F1E9FF]"
              >
                <CircularMedallion iconName={item.iconName} tone={item.tone} size="xs" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          <div className="mx-auto w-full max-w-4xl">
            <SearchBar
              placeholder="Search tech tools, calculators or categories..."
              onOpenFilters={() => navigate('/tools?filters=open')}
            />
          </div>
        </section>

        {/* 3. POPULAR TECH TOOL CATEGORIES (ALL 15 in slow smooth circular 3D carousel) */}
        <section aria-labelledby="categories-heading" className="w-full min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2
              id="categories-heading"
              className="flex items-center gap-2.5 text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#B99AF7] to-[#7652C8] text-white shadow-sm">
                <Layers className="h-4 w-4" />
              </span>
              <span>Popular Tech Tool Categories</span>
            </h2>
            <Link
              to="/categories"
              className="rtb-pill-shortcut inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-extrabold text-[#713A24] transition hover:border-[#A65A2E]/60 sm:text-sm dark:text-[#F5D6A6]"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <CategoryCarousel categories={categories} />
        </section>

        {/* 4. EXPLORE TECH TOOLS BY COUNTRY (10 countries visible) */}
        <section aria-labelledby="countries-heading" className="w-full min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2
              id="countries-heading"
              className="flex items-center gap-2.5 text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#B99AF7] to-[#7652C8] text-white shadow-sm">
                <Globe2 className="h-4 w-4" />
              </span>
              <span>Explore Tech Tools by Country</span>
            </h2>
            <Link
              to="/countries"
              className="rtb-pill-shortcut inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-extrabold text-[#713A24] transition hover:border-[#A65A2E]/60 sm:text-sm dark:text-[#F5D6A6]"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 lg:grid-cols-10">
            {COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                to={`/country/${country.slug}/`}
                className={`rtb-card group flex flex-col items-center justify-center rounded-2xl px-2 py-3 text-center transition hover:-translate-y-0.5 hover:border-[#7652C8]/45 ${
                  savedCountry?.slug === country.slug ? 'ring-2 ring-[#A65A2E]' : ''
                }`}
              >
                <CountryFlag
                  code={country.code}
                  className="h-7 w-10 transition-transform duration-200 group-hover:scale-110"
                />
                <span className="mt-2 text-xs font-extrabold text-[#24183B] dark:text-white">
                  {country.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. DUAL PROMOTIONAL BANNERS */}
        <section className="grid gap-4 md:grid-cols-2">
          {/* Lavender Banner */}
          <div className="relative flex min-h-[190px] items-center justify-between gap-4 overflow-hidden rounded-3xl border border-[#7652C8]/30 bg-gradient-to-br from-[#F1E9FF] via-[#B99AF7] to-[#7652C8] p-6 shadow-[0_14px_34px_rgba(118,82,200,0.25)] sm:p-7">
            <div className="relative z-10 min-w-0 max-w-xs">
              <h3 className="text-xl font-extrabold leading-tight text-white drop-shadow-xs sm:text-2xl">
                Phone &amp; Laptop Utilities
              </h3>
              <p className="mt-2 text-xs font-medium leading-relaxed text-white/90 sm:text-sm">
                Screen PPI, RAM estimators, charging time, storage calculators, and more.
              </p>
              <Link
                to="/category/phone-tools"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-extrabold text-[#713A24] shadow-md transition hover:scale-105 sm:text-sm"
              >
                <span>Explore Now</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {/* Decorative inline SVG device pair */}
            <svg
              viewBox="0 0 130 120"
              className="hidden h-28 w-28 shrink-0 drop-shadow-lg sm:block lg:h-32 lg:w-32"
              fill="none"
              aria-hidden="true"
            >
              <rect x="8" y="16" width="52" height="92" rx="11" fill="#24183B" stroke="#F5D6A6" strokeWidth="3" transform="rotate(-8 8 16)" />
              <rect x="14" y="23" width="40" height="78" rx="7" fill="#B99AF7" transform="rotate(-8 8 16)" />
              <rect x="44" y="34" width="76" height="54" rx="8" fill="#24183B" stroke="#FFFFFF" strokeWidth="2.5" />
              <rect x="50" y="40" width="64" height="42" rx="5" fill="#7652C8" />
              <path d="M36 92 H124 L128 100 H32 Z" fill="#F5D6A6" />
            </svg>
          </div>

          {/* Bronze/Champagne Banner */}
          <div className="relative flex min-h-[190px] items-center justify-between gap-4 overflow-hidden rounded-3xl border border-[#C88962]/40 bg-gradient-to-br from-[#FFF4E0] via-[#F5D6A6] to-[#C88962] p-6 shadow-[0_14px_34px_rgba(166,90,46,0.22)] sm:p-7">
            <div className="relative z-10 min-w-0 max-w-xs">
              <h3 className="text-xl font-extrabold leading-tight text-[#24183B] sm:text-2xl">
                Tech Calculators &amp; Converters
              </h3>
              <p className="mt-2 text-xs font-medium leading-relaxed text-[#713A24] sm:text-sm">
                Calculate, convert, and solve your digital tech math accurately in seconds.
              </p>
              <Link
                to="/category/calculator-tools"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-extrabold text-[#713A24] shadow-md transition hover:scale-105 sm:text-sm"
              >
                <span>Use Tools</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {/* Decorative inline SVG calculator + gear */}
            <svg
              viewBox="0 0 130 120"
              className="hidden h-28 w-28 shrink-0 drop-shadow-lg sm:block lg:h-32 lg:w-32"
              fill="none"
              aria-hidden="true"
            >
              <rect x="14" y="14" width="66" height="92" rx="13" fill="#7652C8" stroke="#FFFFFF" strokeWidth="3" />
              <rect x="24" y="26" width="46" height="20" rx="5" fill="#1E1433" />
              <rect x="24" y="54" width="12" height="12" rx="3" fill="#FFFFFF" />
              <rect x="41" y="54" width="12" height="12" rx="3" fill="#FFFFFF" />
              <rect x="58" y="54" width="12" height="12" rx="3" fill="#F5D6A6" />
              <rect x="24" y="72" width="12" height="12" rx="3" fill="#FFFFFF" />
              <rect x="41" y="72" width="12" height="12" rx="3" fill="#FFFFFF" />
              <rect x="58" y="72" width="12" height="24" rx="3" fill="#A65A2E" />
              <circle cx="94" cy="76" r="22" fill="#A65A2E" stroke="#FFF2DD" strokeWidth="4" />
              <circle cx="94" cy="76" r="9" fill="#FFF4E0" />
            </svg>
          </div>
        </section>

        {/* 6. WHY CHOOSE RAJTECHBOX TRUST STRIP */}
        <section aria-label="Platform highlights" className="rtb-card rounded-3xl p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FFF3DF] text-[#A65A2E] dark:bg-[#3A2218] dark:text-[#F5D6A6]">
                <Zap className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-[#24183B] tabular-nums dark:text-white">
                  {allTools.length} Tools
                </div>
                <div className="text-[11px] font-semibold text-[#24183B]/65 dark:text-[#F1E9FF]/65">
                  All Working Free
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FFF3DF] text-[#A65A2E] dark:bg-[#3A2218] dark:text-[#F5D6A6]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-[#24183B] dark:text-white">
                  Fast &amp; Accurate
                </div>
                <div className="text-[11px] font-semibold text-[#24183B]/65 dark:text-[#F1E9FF]/65">
                  Real Formulas
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FFF3DF] text-[#A65A2E] dark:bg-[#3A2218] dark:text-[#F5D6A6]">
                <Laptop className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-[#24183B] dark:text-white">
                  Mobile &amp; Laptop
                </div>
                <div className="text-[11px] font-semibold text-[#24183B]/65 dark:text-[#F1E9FF]/65">
                  Responsive UI
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F1E9FF] text-[#7652C8] dark:bg-[#2E204A] dark:text-[#B99AF7]">
                <Users className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-[#24183B] dark:text-white">
                  Global Access
                </div>
                <div className="text-[11px] font-semibold text-[#24183B]/65 dark:text-[#F1E9FF]/65">
                  10 Country Views
                </div>
              </div>
            </div>

            <div className="col-span-2 flex items-center gap-3 sm:col-span-1">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#F1E9FF] text-[#7652C8] dark:bg-[#2E204A] dark:text-[#B99AF7]">
                <Cloud className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-extrabold text-[#24183B] dark:text-white">
                  Free &amp; Easy
                </div>
                <div className="text-[11px] font-semibold text-[#24183B]/65 dark:text-[#F1E9FF]/65">
                  No Login Needed
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Responsive Leaderboard Ad Placement */}
        <div className="flex justify-center">
          <AdsterraBanner728x90 />
          <AdsterraBanner468x60 tabletOnly />
          <AdsterraBanner320x50 />
        </div>

        {/* 7. FEATURED TOOLS */}
        <section aria-labelledby="featured-heading">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2
                id="featured-heading"
                className="text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white"
              >
                Featured Tech Tools
              </h2>
              <p className="mt-1 text-xs font-medium text-[#24183B]/65 sm:text-sm dark:text-[#F1E9FF]/65">
                Handpicked everyday utilities for phone, laptop, storage, battery, and web tasks.
              </p>
            </div>
            <Link
              to="/tools"
              className="rtb-pill-shortcut inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-extrabold text-[#713A24] sm:text-sm dark:text-[#F5D6A6]"
            >
              <span>All {allTools.length} Tools</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* 8. RECENTLY ADDED TOOLS */}
        <section aria-labelledby="recent-heading">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2
                id="recent-heading"
                className="text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white"
              >
                Recently Added Tools
              </h2>
              <p className="mt-1 text-xs font-medium text-[#24183B]/65 sm:text-sm dark:text-[#F1E9FF]/65">
                Newest battery, hardware, network, and utility tools ready in your browser.
              </p>
            </div>
            <Link
              to="/tools?sort=recent"
              className="rtb-pill-shortcut inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-extrabold text-[#713A24] sm:text-sm dark:text-[#F5D6A6]"
            >
              <span>See Newest</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recentTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} compact />
            ))}
          </div>
        </section>

        {/* Preserved Mid-Page Content Ads */}
        <div className="grid gap-5 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 space-y-5 lg:col-span-8">
            <AdsterraNativeBanner />
            <AdsterraSmartlinkCard />
          </div>
          <div className="flex justify-center lg:col-span-4">
            <AdsterraBanner300x250 />
          </div>
        </div>

        {/* 9. POPULAR TOOLS */}
        <section aria-labelledby="popular-heading">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2
                id="popular-heading"
                className="text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white"
              >
                Popular Tools
              </h2>
              <p className="mt-1 text-xs font-medium text-[#24183B]/65 sm:text-sm dark:text-[#F1E9FF]/65">
                Most-used calculators, converters, and quick tech helpers across devices.
              </p>
            </div>
            <Link
              to="/tools?sort=popular"
              className="rtb-pill-shortcut inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-extrabold text-[#713A24] sm:text-sm dark:text-[#F5D6A6]"
            >
              <span>View Popular</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} compact />
            ))}
          </div>
        </section>

        {/* 10. FAQ */}
        <section aria-labelledby="faq-heading" className="mx-auto w-full max-w-4xl">
          <h2
            id="faq-heading"
            className="mb-5 text-center text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white"
          >
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={HOMEPAGE_FAQS} />
        </section>
      </div>
    </>
  );
}
