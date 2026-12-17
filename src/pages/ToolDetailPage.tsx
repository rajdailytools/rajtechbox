import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { IconResolver } from '../components/IconResolver';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { ToolWorkspace } from '../components/tools/ToolWorkspace';
import {
  AdsterraBanner160x600,
  AdsterraBanner320x50,
  AdsterraBanner468x60,
} from '../components/ads/AdsterraUnits';
import {
  getCategoryBySlug,
  getRelatedArticlesForTool,
  getRelatedTools,
  getToolBySlug,
  isArticlePublished,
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
  const relatedArticles = useMemo(() => (tool ? getRelatedArticlesForTool(tool) : []), [tool]);

  if (!tool) {
    return <NotFoundPage />;
  }

  const bookmarked = isBookmarked(tool.slug);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: tool.name,
      applicationCategory: 'DeveloperApplication',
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

      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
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

        {/* 1 & 2. TOOL TITLE & SHORT DESCRIPTION */}
        <header className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white shadow-sm sm:h-14 sm:w-14">
              <IconResolver name={tool.iconName} className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#2563EB] dark:text-[#06B6D4]">
                {primaryCategory && (
                  <Link to={`/category/${primaryCategory.slug}`} className="hover:underline">
                    {primaryCategory.name}
                  </Link>
                )}
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  Runs locally in your browser
                </span>
              </div>
              <h1 className="mt-1 break-words text-2xl font-extrabold tracking-tight text-[#172554] sm:text-4xl dark:text-white">
                {tool.name}
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {tool.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleBookmark(tool.slug)}
            aria-pressed={bookmarked}
            className={`inline-flex shrink-0 items-center gap-2 self-start rounded-xl border px-4 py-2.5 text-xs font-semibold transition whitespace-nowrap ${
              bookmarked
                ? 'border-violet-200 bg-violet-50 text-[#7C3AED] dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300'
                : 'border-slate-200 bg-white text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#0D1E38] dark:text-slate-200'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
            {bookmarked ? 'Bookmarked' : 'Bookmark Tool'}
          </button>
        </header>

        {/* 3. INTERACTIVE TOOL INTERFACE */}
        <section
          aria-label={`${tool.name} interactive workspace`}
          className="w-full max-w-full min-w-0 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-[#0D1E38]"
        >
          <ToolWorkspace tool={tool} />
        </section>

        {/* Responsive Horizontal Banner below Tool Workspace: 468x60 desktop / 320x50 mobile */}
        <div className="mt-8 flex justify-center">
          <AdsterraBanner468x60 />
          <AdsterraBanner320x50 />
        </div>

        {/* DOCUMENTATION SECTIONS (4 through 12) + Long Desktop Sidebar 160x600 */}
        <div className="mt-8 flex w-full min-w-0 flex-col gap-6 xl:flex-row xl:items-start">
          <div className="w-full min-w-0 flex-1 space-y-8">
          {/* 4 & 5. HOW TO USE & STEP-BY-STEP INSTRUCTIONS */}
          <section className="w-full max-w-full min-w-0 rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-8 dark:border-slate-800 dark:bg-[#0D1E38]">
            <h2 className="text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
              How to Use {tool.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {tool.howToUse}
            </p>

            <h3 className="mt-6 text-base font-bold text-[#172554] dark:text-white">
              Step-by-Step Instructions
            </h3>
            <ol className="mt-3 space-y-3">
              {tool.steps.map((step, index) => (
                <li key={step} className="flex min-w-0 items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/10 font-mono text-xs font-bold text-[#2563EB] dark:bg-[#06B6D4]/15 dark:text-[#06B6D4]">
                    {index + 1}
                  </span>
                  <span className="min-w-0 pt-0.5 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* 6. INPUT FIELD EXPLANATION */}
          <section className="w-full max-w-full min-w-0 rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-8 dark:border-slate-800 dark:bg-[#0D1E38]">
            <h2 className="text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
              Input Field Explanation
            </h2>
            <div className="mt-4 w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F4F8FF] text-xs font-bold uppercase tracking-wider text-slate-600 dark:bg-[#071426] dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-3">Field / Control</th>
                    <th className="px-4 py-3">Purpose</th>
                    <th className="px-4 py-3">Accepted Format</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                  {tool.inputFields.map((field) => (
                    <tr key={field.field}>
                      <td className="px-4 py-3 font-semibold text-[#172554] dark:text-white">
                        {field.field}
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                        {field.purpose}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-[#2563EB] dark:text-[#06B6D4]">
                        {field.acceptedFormat}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 7 & 8. EXAMPLE INPUT & EXAMPLE OUTPUT */}
          <section className="w-full max-w-full min-w-0 rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-8 dark:border-slate-800 dark:bg-[#0D1E38]">
            <h2 className="text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
              Example Input &amp; Example Output
            </h2>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="min-w-0">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Example Input
                </h3>
                <pre className="mt-2 w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-[#F8FBFF] p-4 font-mono text-xs leading-relaxed text-[#172554] dark:border-slate-800 dark:bg-[#071426] dark:text-slate-200">
                  <code>{tool.exampleInput}</code>
                </pre>
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Example Output
                </h3>
                <pre className="mt-2 w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-[#F8FBFF] p-4 font-mono text-xs leading-relaxed text-[#172554] dark:border-slate-800 dark:bg-[#071426] dark:text-cyan-100">
                  <code>{tool.exampleOutput}</code>
                </pre>
              </div>
            </div>
          </section>

          {/* 9. FEATURES */}
          <section className="w-full max-w-full min-w-0 rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-8 dark:border-slate-800 dark:bg-[#0D1E38]">
            <h2 className="text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
              Key Features
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {tool.features.map((feat) => (
                <li
                  key={feat}
                  className="flex min-w-0 items-start gap-2.5 rounded-xl bg-[#F4F8FF] p-3.5 text-sm text-[#172554] dark:bg-[#071426] dark:text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#06B6D4]" />
                  <span className="min-w-0">{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 10 & 11. COMMON ERRORS & TIPS */}
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="w-full max-w-full min-w-0 rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-[#0D1E38]">
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#172554] dark:text-white">
                <AlertTriangle className="h-5 w-5 shrink-0 text-amber-500" />
                Common Errors &amp; Fixes
              </h2>
              <div className="mt-4 space-y-4">
                {tool.commonErrors.map((err) => (
                  <div
                    key={err.error}
                    className="rounded-xl border border-slate-200/80 bg-[#F8FBFF] p-4 dark:border-slate-800 dark:bg-[#071426]"
                  >
                    <h3 className="text-sm font-bold text-[#172554] dark:text-white">{err.error}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      <strong>Cause:</strong> {err.cause}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-700 dark:text-emerald-400">
                      <strong>Fix:</strong> {err.fix}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="w-full max-w-full min-w-0 rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-[#0D1E38]">
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#172554] dark:text-white">
                <Lightbulb className="h-5 w-5 shrink-0 text-[#7C3AED] dark:text-violet-400" />
                Practical Tips
              </h2>
              <ul className="mt-4 space-y-3">
                {tool.tips.map((tip) => (
                  <li
                    key={tip}
                    className="rounded-xl border border-slate-200/80 bg-[#F8FBFF] p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-[#071426] dark:text-slate-200"
                  >
                    {tip}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* 12. FREQUENTLY ASKED QUESTIONS */}
          {tool.faqs.length > 0 && (
            <section>
              <h2 className="mb-4 text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={tool.faqs} />
            </section>
          )}
          </div>

          {/* Long Desktop Sidebar 160x600 Banner (mounts only >= 1280px alongside long documentation) */}
          <div className="hidden xl:block xl:w-[176px] xl:shrink-0">
            <div className="sticky top-24">
              <AdsterraBanner160x600 />
            </div>
          </div>
        </div>

        <div className="mt-10 w-full min-w-0 space-y-8">

          {/* 13. RELATED TOOLS */}
          {relatedTools.length > 0 && (
            <section>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
                  Related Tools
                </h2>
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] hover:underline dark:text-[#06B6D4]"
                >
                  <span>Browse All</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {relatedTools.map((rel) => (
                  <ToolCard key={rel.slug} tool={rel} />
                ))}
              </div>
            </section>
          )}

          {/* 14. RELATED ARTICLES */}
          {relatedArticles.length > 0 && (
            <section>
              <h2 className="mb-4 text-xl font-extrabold text-[#172554] sm:text-2xl dark:text-white">
                Related Guides &amp; Articles
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {relatedArticles.map((art) => {
                  const published = isArticlePublished(art);
                  return (
                    <Link
                      key={art.slug}
                      to={`/articles/${art.slug}`}
                      className="group flex w-full min-w-0 items-start gap-3.5 rounded-2xl border border-slate-200/85 bg-white p-5 transition hover:border-[#2563EB]/45 dark:border-slate-800 dark:bg-[#0D1E38] dark:hover:border-[#06B6D4]/50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-[#7C3AED] dark:bg-violet-950/60 dark:text-violet-300">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-400">
                          {art.category} · {published ? art.publishedDate : 'Draft Entry'}
                        </div>
                        <h3 className="mt-1 text-sm font-bold text-[#172554] group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#06B6D4]">
                          {art.title}
                        </h3>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
