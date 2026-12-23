import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Heart,
  Lightbulb,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CircularMedallion } from '../components/CircularMedallion';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { ToolRouterWorkspace } from '../components/tools/ToolRouterWorkspace';
import {
  AdsterraBanner160x600,
  AdsterraBanner320x50,
  AdsterraBanner468x60,
} from '../components/ads/AdsterraUnits';
import {
  getCategoryBySlug,
  getRelatedTools,
  getToolBySlug,
  SITE_CONFIG,
} from '../data';
import { useBookmarks } from '../hooks/useBookmarks';
import { NotFoundPage } from './NotFoundPage';

export function ToolDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? getToolBySlug(slug) : undefined;
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const primaryCategory = useMemo(
    () => (tool ? getCategoryBySlug(tool.primaryCategory) : undefined),
    [tool],
  );
  const relatedTools = useMemo(() => (tool ? getRelatedTools(tool) : []), [tool]);

  if (!tool) {
    return <NotFoundPage />;
  }

  const saved = isBookmarked(tool.slug);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: tool.name,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web Browser',
      url: `${SITE_CONFIG.url}/tools/${tool.slug}`,
      description: tool.metaDescription,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.parentBrand,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: `${SITE_CONFIG.url}/tools` },
        ...(primaryCategory
          ? [
              {
                '@type': 'ListItem',
                position: 3,
                name: primaryCategory.name,
                item: `${SITE_CONFIG.url}/category/${primaryCategory.slug}`,
              },
              {
                '@type': 'ListItem',
                position: 4,
                name: tool.name,
                item: `${SITE_CONFIG.url}/tools/${tool.slug}`,
              },
            ]
          : [
              {
                '@type': 'ListItem',
                position: 3,
                name: tool.name,
                item: `${SITE_CONFIG.url}/tools/${tool.slug}`,
              },
            ]),
      ],
    },
    ...(tool.faqs.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: tool.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <SeoHead
        title={tool.seoTitle}
        description={tool.metaDescription}
        path={`/tools/${tool.slug}`}
        structuredData={structuredData}
      />

      <div className="mx-auto w-full max-w-6xl px-3 py-7 sm:px-6 sm:py-10 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'All Tools', to: '/tools' },
            ...(primaryCategory
              ? [{ label: primaryCategory.name, to: `/category/${primaryCategory.slug}` }]
              : []),
            { label: tool.name },
          ]}
        />

        {/* TOOL HEADER */}
        <header className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex min-w-0 flex-1 items-start gap-4">
            <CircularMedallion iconName={tool.iconName} tone={tool.tone} size="lg" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#7652C8] dark:text-[#B99AF7]">
                {primaryCategory && (
                  <Link to={`/category/${primaryCategory.slug}`} className="hover:underline">
                    {primaryCategory.name}
                  </Link>
                )}
                <span aria-hidden="true" className="text-[#A65A2E]/40">
                  ·
                </span>
                <span className="text-[#A65A2E] dark:text-[#F5D6A6]">
                  {tool.toolType} · {tool.deviceTypes[0]}
                </span>
                <span aria-hidden="true" className="text-[#A65A2E]/40">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  Runs locally
                </span>
              </div>
              <h1 className="mt-1 break-words text-2xl font-extrabold tracking-tight text-[#24183B] sm:text-4xl dark:text-white">
                {tool.name}
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#24183B]/75 sm:text-base dark:text-[#F1E9FF]/75">
                {tool.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleBookmark(tool.slug)}
            aria-pressed={saved}
            className={`inline-flex shrink-0 items-center gap-2 self-start rounded-full px-5 py-2.5 text-xs font-extrabold transition whitespace-nowrap ${
              saved
                ? 'border border-[#C88962]/50 bg-[#FFF3DF] text-[#713A24] dark:border-[#F5D6A6]/40 dark:bg-[#3A2218] dark:text-[#F5D6A6]'
                : 'border border-[#7652C8]/25 bg-white text-[#24183B] hover:border-[#A65A2E] hover:text-[#A65A2E] dark:border-[#B99AF7]/25 dark:bg-[#1E1433] dark:text-white'
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
            {saved ? 'Saved' : 'Save Tool'}
          </button>
        </header>

        {/* INTERACTIVE WORKSPACE */}
        <section
          aria-label={`${tool.name} interactive workspace`}
          className="rtb-card w-full max-w-full min-w-0 rounded-3xl p-4 sm:p-7"
        >
          <ToolRouterWorkspace tool={tool} />
        </section>

        {/* Formula Transparency Box (when available) */}
        {tool.formulaNote && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#C88962]/30 bg-[#FFF8EC] px-4 py-3.5 text-xs leading-relaxed text-[#713A24] sm:text-sm dark:border-[#F5D6A6]/25 dark:bg-[#2A1A14] dark:text-[#F5D6A6]">
            <Calculator className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <strong>Formula / Method:</strong> {tool.formulaNote}
            </div>
          </div>
        )}

        {/* Responsive Horizontal Banner below Tool Workspace: 468x60 desktop / 320x50 mobile */}
        <div className="mt-8 flex justify-center">
          <AdsterraBanner468x60 />
          <AdsterraBanner320x50 />
        </div>

        {/* DOCUMENTATION SECTIONS + Long Desktop Sidebar 160x600 */}
        <div className="mt-8 flex w-full min-w-0 flex-col gap-6 xl:flex-row xl:items-start">
          <div className="w-full min-w-0 flex-1 space-y-6">
            {/* HOW TO USE */}
            <section className="rtb-card w-full max-w-full min-w-0 rounded-3xl p-5 sm:p-7">
              <h2 className="text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
                How to Use {tool.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#24183B]/75 sm:text-base dark:text-[#F1E9FF]/75">
                {tool.howToUse}
              </p>

              {tool.steps.length > 0 && (
                <>
                  <h3 className="mt-6 text-base font-extrabold text-[#713A24] dark:text-[#F5D6A6]">
                    Step-by-Step Instructions
                  </h3>
                  <ol className="mt-3 space-y-3">
                    {tool.steps.map((step, index) => (
                      <li
                        key={step}
                        className="flex min-w-0 items-start gap-3 text-sm text-[#24183B]/85 dark:text-[#F1E9FF]/85"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F1E9FF] font-mono text-xs font-extrabold text-[#7652C8] dark:bg-[#2E204A] dark:text-[#F5D6A6]">
                          {index + 1}
                        </span>
                        <span className="min-w-0 pt-0.5 leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </section>

            {/* INPUT FIELD EXPLANATION */}
            {tool.inputFields.length > 0 && (
              <section className="rtb-card w-full max-w-full min-w-0 rounded-3xl p-5 sm:p-7">
                <h2 className="text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
                  Input Field Reference
                </h2>
                <div className="mt-4 w-full max-w-full overflow-x-auto rounded-2xl border border-[#7652C8]/15 dark:border-[#B99AF7]/20">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FAF7FF] text-xs font-extrabold uppercase tracking-wider text-[#713A24] dark:bg-[#160E26] dark:text-[#F5D6A6]">
                      <tr>
                        <th className="px-4 py-3">Field / Control</th>
                        <th className="px-4 py-3">Purpose</th>
                        <th className="px-4 py-3">Accepted Format</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#7652C8]/10 dark:divide-[#B99AF7]/15">
                      {tool.inputFields.map((field) => (
                        <tr key={field.field}>
                          <td className="px-4 py-3 font-bold text-[#24183B] dark:text-white">
                            {field.field}
                          </td>
                          <td className="px-4 py-3 text-[#24183B]/75 dark:text-[#F1E9FF]/75">
                            {field.purpose}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-[#7652C8] dark:text-[#B99AF7]">
                            {field.acceptedFormat}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* EXAMPLE INPUT & OUTPUT */}
            {(tool.exampleInput || tool.exampleOutput) && (
              <section className="rtb-card w-full max-w-full min-w-0 rounded-3xl p-5 sm:p-7">
                <h2 className="text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
                  Example Input &amp; Output
                </h2>
                <div className="mt-4 grid gap-4 lg:grid-cols-2">
                  <div className="min-w-0">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]">
                      Example Input
                    </h3>
                    <pre className="mt-2 w-full max-w-full overflow-x-auto rounded-2xl border border-[#7652C8]/15 bg-[#FAF7FF] p-4 font-mono text-xs leading-relaxed text-[#24183B] dark:border-[#B99AF7]/20 dark:bg-[#160E26] dark:text-[#F1E9FF]">
                      <code>{tool.exampleInput}</code>
                    </pre>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#7652C8] dark:text-[#B99AF7]">
                      Example Output
                    </h3>
                    <pre className="mt-2 w-full max-w-full overflow-x-auto rounded-2xl border border-[#7652C8]/15 bg-[#FAF7FF] p-4 font-mono text-xs leading-relaxed text-[#24183B] dark:border-[#B99AF7]/20 dark:bg-[#160E26] dark:text-[#F5D6A6]">
                      <code>{tool.exampleOutput}</code>
                    </pre>
                  </div>
                </div>
              </section>
            )}

            {/* KEY FEATURES */}
            {tool.features.length > 0 && (
              <section className="rtb-card w-full max-w-full min-w-0 rounded-3xl p-5 sm:p-7">
                <h2 className="text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
                  Key Features
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {tool.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex min-w-0 items-start gap-2.5 rounded-2xl bg-[#FAF7FF] p-3.5 text-sm font-medium text-[#24183B] dark:bg-[#160E26] dark:text-[#F1E9FF]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A65A2E] dark:text-[#F5D6A6]" />
                      <span className="min-w-0">{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* COMMON ERRORS & TIPS */}
            {(tool.commonErrors.length > 0 || tool.tips.length > 0) && (
              <div className="grid gap-6 lg:grid-cols-2">
                {tool.commonErrors.length > 0 && (
                  <section className="rtb-card w-full max-w-full min-w-0 rounded-3xl p-5 sm:p-6">
                    <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#24183B] dark:text-white">
                      <AlertTriangle className="h-5 w-5 shrink-0 text-[#A65A2E] dark:text-[#F5D6A6]" />
                      Common Errors &amp; Fixes
                    </h2>
                    <div className="mt-4 space-y-3">
                      {tool.commonErrors.map((err) => (
                        <div
                          key={err.error}
                          className="rounded-2xl border border-[#7652C8]/12 bg-[#FAF7FF] p-4 dark:border-[#B99AF7]/15 dark:bg-[#160E26]"
                        >
                          <h3 className="text-sm font-extrabold text-[#24183B] dark:text-white">
                            {err.error}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-[#24183B]/75 dark:text-[#F1E9FF]/75">
                            <strong>Cause:</strong> {err.cause}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-emerald-700 dark:text-emerald-400">
                            <strong>Fix:</strong> {err.fix}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {tool.tips.length > 0 && (
                  <section className="rtb-card w-full max-w-full min-w-0 rounded-3xl p-5 sm:p-6">
                    <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#24183B] dark:text-white">
                      <Lightbulb className="h-5 w-5 shrink-0 text-[#7652C8] dark:text-[#B99AF7]" />
                      Practical Tips
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {tool.tips.map((tip) => (
                        <li
                          key={tip}
                          className="rounded-2xl border border-[#7652C8]/12 bg-[#FAF7FF] p-4 text-sm leading-relaxed text-[#24183B]/85 dark:border-[#B99AF7]/15 dark:bg-[#160E26] dark:text-[#F1E9FF]/85"
                        >
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            )}

            {/* FAQs */}
            {tool.faqs.length > 0 && (
              <section>
                <h2 className="mb-4 text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
                  Frequently Asked Questions
                </h2>
                <FaqAccordion items={tool.faqs} />
              </section>
            )}
          </div>

          {/* Long Desktop Sidebar 160x600 Banner */}
          <div className="hidden xl:block xl:w-[176px] xl:shrink-0">
            <div className="sticky top-28">
              <AdsterraBanner160x600 />
            </div>
          </div>
        </div>

        {/* RELATED TOOLS (NO related articles) */}
        {relatedTools.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
                Related Tech Tools
              </h2>
              <Link
                to="/tools"
                className="rtb-pill-shortcut inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-extrabold text-[#713A24] dark:text-[#F5D6A6]"
              >
                <span>Browse All</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedTools.map((rel) => (
                <ToolCard key={rel.slug} tool={rel} compact />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
