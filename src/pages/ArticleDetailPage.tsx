import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, FileClock } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraUnits';
import {
  getArticleBySlug,
  getToolBySlug,
  isArticlePublished,
  SITE_CONFIG,
} from '../data';
import { NotFoundPage } from './NotFoundPage';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return <NotFoundPage />;
  }

  const published = isArticlePublished(article);
  const relatedTools = article.relatedToolSlugs
    .map((toolSlug) => getToolBySlug(toolSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedArticles = article.relatedArticleSlugs
    .map((artSlug) => getArticleBySlug(artSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const structuredData = published
    ? [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.metaDescription,
          author: {
            '@type': 'Person',
            name: article.author,
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_CONFIG.parentBrand,
          },
          datePublished: article.publishedDate,
          dateModified: article.updatedDate,
          mainEntityOfPage: `${SITE_CONFIG.url}/articles/${article.slug}`,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
            { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE_CONFIG.url}/articles` },
            {
              '@type': 'ListItem',
              position: 3,
              name: article.title,
              item: `${SITE_CONFIG.url}/articles/${article.slug}`,
            },
          ],
        },
      ]
    : undefined;

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.metaDescription}
        path={`/articles/${article.slug}`}
        type={published ? 'article' : 'website'}
        noindex={!published}
        structuredData={structuredData}
      />

      <article className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Articles', to: '/articles' },
            { label: article.title },
          ]}
        />

        <div className="w-full max-w-full min-w-0 rounded-2xl border border-slate-200/85 bg-white p-5 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-[#0D1E38]">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span className="text-[#2563EB] dark:text-[#06B6D4]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>By {article.author}</span>
            <span aria-hidden="true">·</span>
            <span>
              {published ? `Published ${article.publishedDate}` : 'Draft Entry (Not Indexed)'}
            </span>
          </div>

          <h1 className="mt-3 break-words text-2xl font-extrabold tracking-tight text-[#172554] sm:text-4xl dark:text-white">
            {article.title}
          </h1>

          {!published ? (
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/80 p-5 dark:border-amber-900/60 dark:bg-amber-950/30">
              <div className="flex items-start gap-3">
                <FileClock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                <div className="min-w-0 flex-1 space-y-2 text-sm text-amber-900 dark:text-amber-200">
                  <p className="font-bold">Draft Article Entry — Awaiting Author Publication</p>
                  <p className="leading-relaxed">
                    This article entry is reserved in the RajTechBox.online publishing system for
                    final content approval by {SITE_CONFIG.founder}. It is marked{' '}
                    <code className="font-mono text-xs">noindex, nofollow</code> and automatically
                    excluded from <code className="font-mono text-xs">sitemap.xml</code> until
                    published.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-6 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              <p className="text-lg font-medium text-[#172554] dark:text-slate-100">
                {article.introduction}
              </p>
              {article.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="text-xl font-bold text-[#172554] dark:text-white">
                    {section.heading}
                  </h2>
                  {section.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </section>
              ))}
              {article.tables &&
                article.tables.map((table) => (
                  <div key={table.caption} className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-sm">
                      <caption className="sr-only">{table.caption}</caption>
                      <thead className="bg-[#F4F8FF] text-xs font-bold uppercase dark:bg-[#071426]">
                        <tr>
                          {table.headers.map((h) => (
                            <th key={h} className="px-4 py-3">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-4 py-3">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              {article.faqs && article.faqs.length > 0 && (
                <div className="pt-4">
                  <h2 className="mb-3 text-xl font-bold text-[#172554] dark:text-white">
                    Frequently Asked Questions
                  </h2>
                  <FaqAccordion items={article.faqs} />
                </div>
              )}
            </div>
          )}

          <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline dark:text-[#06B6D4]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Articles
            </Link>
          </div>
        </div>

        {/* 300x250 Banner between article content and related sections */}
        <div className="mt-8 flex w-full max-w-full justify-center">
          <AdsterraBanner300x250 />
        </div>

        {/* Related Working Tools */}
        {relatedTools.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-xl font-extrabold text-[#172554] dark:text-white">
              Try Related Working Tools
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </section>
        )}

        {/* Related Article Entries */}
        {relatedArticles.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-3 text-lg font-extrabold text-[#172554] dark:text-white">
              Other Planned Guides
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/articles/${rel.slug}`}
                  className="w-full min-w-0 break-words rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-[#172554] transition hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-800 dark:bg-[#0D1E38] dark:text-slate-200 dark:hover:border-[#06B6D4]"
                >
                  {rel.title}
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
