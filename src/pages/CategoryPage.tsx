import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { IconResolver } from '../components/IconResolver';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { AdsterraBanner160x300 } from '../components/ads/AdsterraUnits';
import {
  getCategoriesWithCounts,
  getCategoryBySlug,
  getToolsByCategory,
  SITE_CONFIG,
} from '../data';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [search, setSearch] = useState('');

  const category = slug ? getCategoryBySlug(slug) : undefined;
  const allCategories = useMemo(() => getCategoriesWithCounts(), []);
  const categoryTools = useMemo(
    () => (category ? getToolsByCategory(category.slug) : []),
    [category],
  );

  const visibleTools = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return categoryTools;
    return categoryTools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q)),
    );
  }, [categoryTools, search]);

  if (!category) {
    return <NotFoundPage />;
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Categories', item: `${SITE_CONFIG.url}/categories` },
      {
        '@type': 'ListItem',
        position: 3,
        name: category.name,
        item: `${SITE_CONFIG.url}/category/${category.slug}`,
      },
    ],
  };

  return (
    <>
      <SeoHead
        title={category.seoTitle}
        description={category.metaDescription}
        path={`/category/${category.slug}`}
        structuredData={breadcrumbSchema}
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Categories', to: '/categories' },
            { label: category.name },
          ]}
        />

        {/* Category Header */}
        <div className="w-full max-w-full min-w-0 rounded-2xl border border-slate-200/85 bg-white p-5 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0D1E38]">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] sm:h-14 sm:w-14 dark:bg-[#13294B] dark:text-[#06B6D4]">
                <IconResolver name={category.iconName} className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-semibold tabular-nums text-[#2563EB] dark:text-[#06B6D4]">
                  {categoryTools.length} Available {categoryTools.length === 1 ? 'Tool' : 'Tools'}
                </div>
                <h1 className="mt-1 break-words text-2xl font-extrabold tracking-tight text-[#172554] sm:text-3xl dark:text-white">
                  {category.name}
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
                  {category.description}
                </p>
              </div>
            </div>

            <div className="w-full sm:w-64 sm:shrink-0">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Filter in ${category.shortName}...`}
                aria-label={`Filter tools in ${category.name}`}
                className="w-full rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-sm text-[#172554] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#071426] dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Tool Listing + Desktop Sidebar 160x300 */}
        <div className="mt-8 flex w-full min-w-0 flex-col gap-6 xl:flex-row xl:items-start">
          <div className="w-full min-w-0 flex-1">
            {visibleTools.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-[#0D1E38] dark:text-slate-300">
                No tools matched &ldquo;{search}&rdquo; in {category.name}.
              </div>
            )}
          </div>

          <div className="hidden xl:block xl:w-[176px] xl:shrink-0">
            <div className="sticky top-24">
              <AdsterraBanner160x300 />
            </div>
          </div>
        </div>

        {/* Explore Other Categories */}
        <section className="mt-14 border-t border-slate-200/80 pt-10 dark:border-slate-800">
          <h2 className="text-xl font-extrabold text-[#172554] dark:text-white">
            Browse Other Categories
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {allCategories
              .filter((c) => c.slug !== category.slug)
              .map((c) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#172554] transition hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-800 dark:bg-[#0D1E38] dark:text-slate-200 dark:hover:border-[#06B6D4] dark:hover:text-[#06B6D4]"
                >
                  {c.name} ({c.toolCount})
                </Link>
              ))}
          </div>
        </section>
      </div>
    </>
  );
}
