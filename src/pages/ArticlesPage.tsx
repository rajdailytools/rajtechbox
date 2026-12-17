import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import {
  AdsterraNativeBanner,
  AdsterraSmartlinkCard,
} from '../components/ads/AdsterraUnits';
import { getAllArticles, isArticlePublished, SITE_CONFIG } from '../data';

export function ArticlesPage() {
  const articles = getAllArticles();
  const publishedCount = articles.filter(isArticlePublished).length;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE_CONFIG.url}/articles` },
    ],
  };

  return (
    <>
      <SeoHead
        title="Technology Guides & Developer Articles | RajTechBox.online"
        description="Structured technology guides and developer tutorials on RajTechBox.online covering JSON, Base64, HTML, CSS, JavaScript, and browser utilities."
        path="/articles"
        structuredData={breadcrumbSchema}
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Articles' }]} />

        <div className="w-full max-w-full min-w-0 rounded-2xl border border-slate-200/85 bg-white p-5 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0D1E38]">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#172554] sm:text-4xl dark:text-white">
            Technology Guides &amp; Articles
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
            Educational developer guides authored for {SITE_CONFIG.name}. Unpublished draft entries
            are clearly labeled and excluded from public search sitemaps until approved and
            published.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span className="tabular-nums">Total Entries: {articles.length}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Published: {publishedCount}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Drafts Awaiting Approval: {articles.length - publishedCount}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {articles.slice(0, 2).map((article) => {
            const published = isArticlePublished(article);
            return (
              <article
                key={article.slug}
                className="flex w-full min-w-0 flex-col rounded-2xl border border-slate-200/85 bg-white p-6 shadow-sm transition hover:border-[#2563EB]/45 dark:border-slate-800 dark:bg-[#0D1E38] dark:hover:border-[#06B6D4]/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <span className="text-[#2563EB] dark:text-[#06B6D4]">{article.category}</span>
                  <span
                    className={
                      published
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-amber-700 dark:text-amber-400'
                    }
                  >
                    {published ? `Published ${article.publishedDate}` : 'Draft · Awaiting Content'}
                  </span>
                </div>

                <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-[#7C3AED] dark:bg-violet-950/60 dark:text-violet-300">
                  <BookOpen className="h-5 w-5" />
                </div>

                <h2 className="mt-4 break-words text-xl font-bold text-[#172554] dark:text-white">
                  <Link
                    to={`/articles/${article.slug}`}
                    className="transition hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {article.introduction}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    Author: {article.author}
                  </span>
                  <Link
                    to={`/articles/${article.slug}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] hover:text-blue-700 dark:text-[#06B6D4]"
                  >
                    <span>{published ? 'Read Full Guide' : 'View Draft Entry'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Native Banner placed between technology articles */}
        <div className="my-6">
          <AdsterraNativeBanner />
        </div>

        {articles.length > 2 && (
          <div className="grid gap-5 sm:grid-cols-2">
            {articles.slice(2).map((article) => {
              const published = isArticlePublished(article);
              return (
                <article
                  key={article.slug}
                  className="flex w-full min-w-0 flex-col rounded-2xl border border-slate-200/85 bg-white p-6 shadow-sm transition hover:border-[#2563EB]/45 dark:border-slate-800 dark:bg-[#0D1E38] dark:hover:border-[#06B6D4]/50"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-[#2563EB] dark:text-[#06B6D4]">{article.category}</span>
                    <span
                      className={
                        published
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }
                    >
                      {published ? `Published ${article.publishedDate}` : 'Draft · Awaiting Content'}
                    </span>
                  </div>

                  <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-[#7C3AED] dark:bg-violet-950/60 dark:text-violet-300">
                    <BookOpen className="h-5 w-5" />
                  </div>

                  <h2 className="mt-4 break-words text-xl font-bold text-[#172554] dark:text-white">
                    <Link
                      to={`/articles/${article.slug}`}
                      className="transition hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {article.introduction}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                    <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      Author: {article.author}
                    </span>
                    <Link
                      to={`/articles/${article.slug}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] hover:text-blue-700 dark:text-[#06B6D4]"
                    >
                      <span>{published ? 'Read Full Guide' : 'View Draft Entry'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Optional Clearly Labeled Sponsored Smartlink */}
        <div className="mt-8">
          <AdsterraSmartlinkCard />
        </div>
      </div>
    </>
  );
}
