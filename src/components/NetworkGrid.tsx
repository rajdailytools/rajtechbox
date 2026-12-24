import { ArrowUpRight, Globe2 } from 'lucide-react';
import { RAJTOOLBOX_NETWORK_SITES } from '../data/networkSites';
import { SITE_CONFIG } from '../data/siteConfig';
import { CircularMedallion } from './CircularMedallion';

interface NetworkGridProps {
  headingLevel?: 'h2' | 'h3';
  id?: string;
}

export function NetworkGrid({ headingLevel = 'h2', id = 'network' }: NetworkGridProps) {
  const Heading = headingLevel;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="w-full min-w-0 scroll-mt-28"
    >
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F1E9FF] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#7652C8] dark:bg-[#2E204A] dark:text-[#F5D6A6]">
            <Globe2 className="h-3.5 w-3.5" />
            <span>{SITE_CONFIG.parentBrand} · 26 Platforms</span>
          </div>
          <Heading
            id={`${id}-heading`}
            className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#24183B] sm:text-3xl dark:text-white"
          >
            Explore the <span className="rtb-bronze-text">RajToolBox Network</span>
          </Heading>
          <p className="mt-1.5 text-sm leading-relaxed text-[#24183B]/75 dark:text-[#F1E9FF]/75">
            Discover all 26 specialized websites built under the{' '}
            <a
              href={SITE_CONFIG.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#7652C8] hover:underline dark:text-[#F5D6A6]"
            >
              RajToolBox Network
            </a>
            —serving everyday digital, developer, education, career, finance, and utility needs.
          </p>
        </div>

        <a
          href={SITE_CONFIG.parentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rtb-bronze-btn inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-full px-5 py-2.5 text-xs font-extrabold text-white transition hover:scale-[1.02] sm:self-auto"
        >
          <span>Visit RajToolBox.com</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {RAJTOOLBOX_NETWORK_SITES.map((site) => {
          const inner = (
            <>
              <div className="flex items-start justify-between gap-3">
                <CircularMedallion iconName={site.iconName} tone={site.tone} size="md" />
                {site.isCurrent ? (
                  <span className="rounded-full bg-[#FFF3DF] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#713A24] dark:bg-[#3A2218] dark:text-[#F5D6A6]">
                    Current
                  </span>
                ) : site.url ? (
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FAF7FF] text-[#7652C8] transition group-hover:bg-[#7652C8] group-hover:text-white dark:bg-[#160E26] dark:text-[#B99AF7]">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                ) : (
                  <span className="rounded-full bg-[#F1E9FF] px-2.5 py-0.5 text-[10px] font-bold text-[#7652C8] dark:bg-[#2E204A] dark:text-[#B99AF7]">
                    URL Pending
                  </span>
                )}
              </div>

              <h3 className="mt-3.5 text-base font-extrabold text-[#24183B] transition-colors group-hover:text-[#7652C8] dark:text-white dark:group-hover:text-[#F5D6A6]">
                {site.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#24183B]/75 dark:text-[#F1E9FF]/75">
                {site.description}
              </p>

              <div className="mt-auto pt-3 text-[11px] font-bold text-[#A65A2E] dark:text-[#F5D6A6]">
                {site.url ? (
                  <span className="truncate block">
                    {site.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </span>
                ) : (
                  <span className="text-[#24183B]/55 dark:text-[#F1E9FF]/55">
                    {site.statusNote ?? 'Verified link pending'}
                  </span>
                )}
              </div>
            </>
          );

          if (!site.url) {
            return (
              <div
                key={site.id}
                aria-label={`${site.name} — verified URL pending`}
                className="rtb-card flex h-full w-full min-w-0 flex-col rounded-3xl p-4.5 opacity-90 sm:p-5"
              >
                {inner}
              </div>
            );
          }

          return (
            <a
              key={site.id}
              href={site.url}
              target={site.isCurrent ? undefined : '_blank'}
              rel={site.isCurrent ? undefined : 'noopener noreferrer'}
              className={`rtb-card group flex h-full w-full min-w-0 flex-col rounded-3xl p-4.5 transition-all duration-200 hover:-translate-y-1 hover:border-[#7652C8]/45 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7652C8] sm:p-5 ${
                site.isCurrent ? 'ring-2 ring-[#A65A2E]/45' : ''
              }`}
            >
              {inner}
            </a>
          );
        })}
      </div>
    </section>
  );
}
