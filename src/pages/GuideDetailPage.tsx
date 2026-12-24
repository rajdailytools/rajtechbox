import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CircularMedallion } from '../components/CircularMedallion';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import {
  getGuideBySlug,
  getGuideReadingMinutes,
  getRelatedGuides,
  getToolsBySlugs,
  SITE_CONFIG,
} from '../data';
import { NotFoundPage } from './NotFoundPage';

export function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getGuideBySlug(slug) : undefined;

  const relatedTools = useMemo(
    () => (guide ? getToolsBySlugs(guide.relatedToolSlugs) : []),
    [guide],
  );
  const relatedGuides = useMemo(() => (guide ? getRelatedGuides(guide) : []), [guide]);

  if (!guide) {
    return <NotFoundPage />;
  }

  const readMins = getGuideReadingMinutes(guide);
  const canonicalPath = `/guides/${guide.slug}/`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.metaDescription,
      dateModified: guide.updatedDate,
      datePublished: guide.updatedDate,
      author: {
        '@type': 'Person',
        name: SITE_CONFIG.founder,
        url: `${SITE_CONFIG.url}/about-founder/`,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.parentBrand,
        url: SITE_CONFIG.parentUrl,
      },
      mainEntityOfPage: `${SITE_CONFIG.url}${canonicalPath}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_CONFIG.url}/guides/` },
        {
          '@type': 'ListItem',
          position: 3,
          name: guide.title,
          item: `${SITE_CONFIG.url}${canonicalPath}`,
        },
      ],
    },
    ...(guide.faqs.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: guide.faqs.map((faq) => ({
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
        title={guide.seoTitle}
        description={guide.metaDescription}
        path={canonicalPath}
        type="article"
        structuredData={structuredData}
      />

      <article className="mx-auto w-full max-w-5xl px-3 py-7 sm:px-6 sm:py-10 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Guides', to: '/guides/' },
            { label: guide.title },
          ]}
        />

        {/* Guide Header */}
        <header className="rtb-card mb-7 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <CircularMedallion iconName={guide.iconName} tone={guide.tone} size="lg" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                <span className="rounded-full bg-[#F1E9FF] px-3 py-0.5 text-[#7652C8] dark:bg-[#2E204A] dark:text-[#F5D6A6]">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#24183B]/65 dark:text-[#F1E9FF]/65">
                  <Clock className="h-3.5 w-3.5" />
                  {readMins} min read
                </span>
                <span className="text-[#24183B]/55 dark:text-[#F1E9FF]/55">
                  Updated {guide.updatedDate}
                </span>
              </div>
              <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#24183B] sm:text-4xl dark:text-white">
                {guide.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#24183B]/80 sm:text-base dark:text-[#F1E9FF]/80">
                {guide.introduction}
              </p>
            </div>
          </div>
        </header>

        {/* Key Takeaways */}
        <section className="mb-7 rounded-3xl border border-[#C88962]/35 bg-[#FFF8EC] p-5 sm:p-7 dark:border-[#F5D6A6]/25 dark:bg-[#2A1A14]">
          <h2 className="text-base font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]">
            Key Takeaways
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#24183B] dark:text-[#F1E9FF]">
            {guide.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A65A2E] dark:text-[#F5D6A6]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Main Content Sections */}
        <div className="space-y-6">
          {guide.sections.map((section) => (
            <section key={section.heading} className="rtb-card rounded-3xl p-5 sm:p-7">
              <h2 className="text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#24183B]/85 sm:text-base dark:text-[#F1E9FF]/85">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#24183B]/85 dark:text-[#F1E9FF]/85">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7652C8] dark:bg-[#F5D6A6]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="mt-5 w-full max-w-full overflow-x-auto rounded-2xl border border-[#7652C8]/15 dark:border-[#B99AF7]/20">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#FAF7FF] text-xs font-extrabold uppercase tracking-wider text-[#713A24] dark:bg-[#160E26] dark:text-[#F5D6A6]">
                      <tr>
                        {section.table.headers.map((h) => (
                          <th key={h} className="px-4 py-3">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#7652C8]/10 dark:divide-[#B99AF7]/15">
                      {section.table.rows.map((row, idx) => (
                        <tr key={idx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 ${
                                cIdx === 0
                                  ? 'font-bold text-[#24183B] dark:text-white'
                                  : 'text-[#24183B]/80 dark:text-[#F1E9FF]/80'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* FAQs */}
        {guide.faqs.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-4 text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={guide.faqs} />
          </section>
        )}

        {/* Related Working Tools */}
        {relatedTools.length > 0 && (
          <section className="mt-10">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
                Try Related RajTechBox Tools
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
              {relatedTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} compact />
              ))}
            </div>
          </section>
        )}

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
              Continue Reading
            </h2>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {relatedGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/guides/${rel.slug}/`}
                  className="rtb-card group flex items-center gap-3.5 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-[#7652C8]/45"
                >
                  <CircularMedallion iconName={rel.iconName} tone={rel.tone} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold text-[#A65A2E] dark:text-[#F5D6A6]">
                      {rel.category}
                    </div>
                    <div className="truncate text-sm font-extrabold text-[#24183B] group-hover:text-[#7652C8] dark:text-white dark:group-hover:text-[#F5D6A6]">
                      {rel.title}
                    </div>
                  </div>
                  <BookOpen className="h-4 w-4 shrink-0 text-[#7652C8]/65 dark:text-[#B99AF7]/65" />
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mt-10">
          <Link
            to="/guides/"
            className="rtb-pill-shortcut inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold text-[#713A24] dark:text-[#F5D6A6]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Technology Guides</span>
          </Link>
        </div>
      </article>
    </>
  );
}
