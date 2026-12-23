import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, MapPin } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CircularMedallion } from '../components/CircularMedallion';
import { CountryFlag } from '../components/CountryFlag';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import {
  COUNTRIES,
  getCategoriesWithCounts,
  getCountryBySlug,
  getToolsBySlugs,
  SITE_CONFIG,
} from '../data';
import { useCountryPreference } from '../hooks/useCountryPreference';
import { NotFoundPage } from './NotFoundPage';

export function CountryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const country = slug ? getCountryBySlug(slug) : undefined;
  const { savedCountry, setSavedCountry } = useCountryPreference();

  const recommendedTools = useMemo(
    () => (country ? getToolsBySlugs(country.recommendedToolSlugs) : []),
    [country],
  );
  const popularCategories = useMemo(() => {
    if (!country) return [];
    const all = getCategoriesWithCounts();
    return country.popularCategories
      .map((cSlug) => all.find((c) => c.slug === cSlug))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [country]);

  if (!country) {
    return <NotFoundPage />;
  }

  const isRemembered = savedCountry?.slug === country.slug;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Countries', item: `${SITE_CONFIG.url}/countries` },
      {
        '@type': 'ListItem',
        position: 3,
        name: country.name,
        item: `${SITE_CONFIG.url}/country/${country.slug}/`,
      },
    ],
  };

  return (
    <>
      <SeoHead
        title={`${country.name} Tech Tools (${country.currencyCode}, °${country.temperatureUnit}) — ${SITE_CONFIG.shortName}`}
        description={country.description}
        path={`/country/${country.slug}/`}
        structuredData={breadcrumbSchema}
      />

      <div className="mx-auto w-full max-w-7xl px-3 py-7 sm:px-6 sm:py-10 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Countries', to: '/countries' },
            { label: country.name },
          ]}
        />

        {/* Header */}
        <header className="rtb-card mb-8 flex flex-col gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <CountryFlag
              code={country.code}
              className="h-14 w-[84px] rounded-xl shadow-md"
            />
            <div className="min-w-0">
              <div className="text-xs font-extrabold uppercase tracking-widest text-[#A65A2E] dark:text-[#F5D6A6]">
                {country.currencyCode} ({country.currencySymbol.trim()}) · °
                {country.temperatureUnit} · {country.locale}
              </div>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#24183B] sm:text-4xl dark:text-white">
                Tech Tools for <span className="rtb-bronze-text">{country.name}</span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#24183B]/75 sm:text-base dark:text-[#F1E9FF]/75">
                {country.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSavedCountry(isRemembered ? null : country.slug)}
            aria-pressed={isRemembered}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold transition sm:self-center ${
              isRemembered
                ? 'border border-[#A65A2E]/40 bg-[#FFF3DF] text-[#713A24] dark:bg-[#3A2218] dark:text-[#F5D6A6]'
                : 'rtb-bronze-btn text-white'
            }`}
          >
            {isRemembered ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                <span>Saved as My Country</span>
              </>
            ) : (
              <>
                <MapPin className="h-4 w-4" />
                <span>Remember My Country</span>
              </>
            )}
          </button>
        </header>

        {/* Regional Notes */}
        <section className="rtb-card mb-9 rounded-3xl p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-[#24183B] dark:text-white">
            <Info className="h-4 w-4 text-[#7652C8] dark:text-[#B99AF7]" />
            <span>Regional Formatting Notes for {country.name}</span>
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#24183B]/80 dark:text-[#F1E9FF]/80">
            {country.notes.map((note) => (
              <li key={note} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A65A2E] dark:bg-[#F5D6A6]" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Popular Categories for this Country */}
        {popularCategories.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-4 text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
              Popular Categories in {country.name}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {popularCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className="rtb-card group flex flex-col items-center rounded-3xl p-5 text-center transition hover:-translate-y-0.5 hover:border-[#7652C8]/45"
                >
                  <CircularMedallion iconName={cat.iconName} tone={cat.tone} size="lg" />
                  <span className="mt-3 text-sm font-extrabold text-[#24183B] group-hover:text-[#7652C8] dark:text-white dark:group-hover:text-[#F5D6A6]">
                    {cat.name}
                  </span>
                  <span className="mt-0.5 text-xs font-bold text-[#A65A2E] tabular-nums dark:text-[#B99AF7]">
                    {cat.toolCount} Tools
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Recommended Tools */}
        <section className="mb-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
              Recommended Tools for {country.name}
            </h2>
            <Link
              to="/tools"
              className="rtb-pill-shortcut inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-extrabold text-[#713A24] dark:text-[#F5D6A6]"
            >
              <span>All Tools</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* Switch Country */}
        <section>
          <h2 className="mb-4 text-lg font-extrabold text-[#24183B] dark:text-white">
            Browse Other Countries
          </h2>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {COUNTRIES.filter((c) => c.slug !== country.slug).map((c) => (
              <Link
                key={c.slug}
                to={`/country/${c.slug}/`}
                className="rtb-card flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 transition hover:border-[#7652C8]/45"
              >
                <CountryFlag code={c.code} className="h-5 w-7 rounded-sm" />
                <span className="truncate text-xs font-extrabold text-[#24183B] dark:text-white">
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
