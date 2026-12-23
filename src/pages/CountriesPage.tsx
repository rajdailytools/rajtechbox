import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Trash2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CountryFlag } from '../components/CountryFlag';
import { SeoHead } from '../components/SeoHead';
import { COUNTRIES, SITE_CONFIG } from '../data';
import { useCountryPreference } from '../hooks/useCountryPreference';

export function CountriesPage() {
  const { savedCountry, setSavedCountry } = useCountryPreference();

  return (
    <>
      <SeoHead
        title={`Explore Tech Tools by Country — ${SITE_CONFIG.shortName}`}
        description="Browse region-friendly technology tool pages for India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan with local currency and temperature preferences."
        path="/countries"
      />

      <div className="mx-auto w-full max-w-7xl px-3 py-7 sm:px-6 sm:py-10 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Countries' }]} />

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#24183B] sm:text-4xl dark:text-white">
              Explore Tech Tools by <span className="rtb-bronze-text">Country</span>
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#24183B]/75 sm:text-base dark:text-[#F1E9FF]/75">
              Choose a country to open recommended calculators and converters using familiar
              currency formatting and temperature units. No automatic redirects or forced GeoIP.
            </p>
          </div>

          {savedCountry && (
            <div className="rtb-card flex items-center gap-3 rounded-2xl px-4 py-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A65A2E] dark:text-[#F5D6A6]" />
              <div className="text-xs font-bold text-[#24183B] dark:text-white">
                Remembered: {savedCountry.name}
              </div>
              <button
                type="button"
                onClick={() => setSavedCountry(null)}
                aria-label="Clear remembered country"
                className="inline-flex items-center gap-1 rounded-full bg-[#F1E9FF] px-2.5 py-1 text-[11px] font-bold text-[#7652C8] hover:bg-[#7652C8] hover:text-white dark:bg-[#2E204A] dark:text-[#B99AF7]"
              >
                <Trash2 className="h-3 w-3" />
                Clear
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {COUNTRIES.map((country) => {
            const isSaved = savedCountry?.slug === country.slug;
            return (
              <Link
                key={country.slug}
                to={`/country/${country.slug}/`}
                className={`rtb-card group flex flex-col items-center rounded-3xl p-6 text-center transition hover:-translate-y-1 hover:border-[#7652C8]/45 hover:shadow-xl ${
                  isSaved ? 'ring-2 ring-[#A65A2E]' : ''
                }`}
              >
                <CountryFlag
                  code={country.code}
                  className="h-12 w-[72px] rounded-lg shadow-sm transition-transform duration-200 group-hover:scale-105"
                />
                <h2 className="mt-4 text-lg font-extrabold text-[#24183B] group-hover:text-[#7652C8] dark:text-white dark:group-hover:text-[#F5D6A6]">
                  {country.name}
                </h2>
                <div className="mt-1 text-xs font-bold text-[#A65A2E] dark:text-[#F5D6A6]">
                  {country.currencyCode} ({country.currencySymbol.trim()}) · °
                  {country.temperatureUnit}
                </div>
                {isSaved && (
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#FFF3DF] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#713A24] dark:bg-[#3A2218] dark:text-[#F5D6A6]">
                    <CheckCircle2 className="h-3 w-3" /> Saved
                  </span>
                )}
                <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#24183B]/70 dark:text-[#F1E9FF]/70">
                  {country.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-extrabold text-[#7652C8] dark:text-[#B99AF7]">
                  Open Tools <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
