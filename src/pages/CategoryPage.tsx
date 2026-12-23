import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CircularMedallion } from '../components/CircularMedallion';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import {
  getCategoriesWithCounts,
  getCategoryBySlug,
  getToolsByCategory,
  SITE_CONFIG,
} from '../data';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getCategoryBySlug(slug) : undefined;
  const [filterText, setFilterText] = useState('');

  const tools = useMemo(() => (category ? getToolsByCategory(category.slug) : []), [category]);
  const otherCategories = useMemo(
    () => getCategoriesWithCounts().filter((c) => c.slug !== category?.slug),
    [category],
  );

  if (!category) {
    return <NotFoundPage />;
  }

  const q = filterText.trim().toLowerCase();
  const visibleTools = q
    ? tools.filter((t) =>
        `${t.name} ${t.shortDescription} ${t.toolType} ${t.keywords.join(' ')}`
          .toLowerCase()
          .includes(q),
      )
    : tools;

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

      <div className="mx-auto w-full max-w-7xl px-3 py-7 sm:px-6 sm:py-10 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Categories', to: '/categories' },
            { label: category.name },
          ]}
        />

        {/* Circular 3D Category Header */}
        <header className="rtb-card mb-7 flex flex-col items-center gap-5 rounded-3xl p-6 text-center sm:flex-row sm:p-8 sm:text-left">
          <CircularMedallion iconName={category.iconName} tone={category.tone} size="xl" />
          <div className="min-w-0 flex-1">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#A65A2E] tabular-nums dark:text-[#F5D6A6]">
              {tools.length} {tools.length === 1 ? 'Working Tool' : 'Working Tools'}
            </span>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-[#24183B] sm:text-4xl dark:text-white">
              {category.name}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#24183B]/75 sm:text-base dark:text-[#F1E9FF]/75">
              {category.description}
            </p>
          </div>
        </header>

        {/* Quick In-Category Filter */}
        <div className="mb-6 max-w-md">
          <div className="relative flex items-center rounded-full border border-[#7652C8]/20 bg-white shadow-xs focus-within:border-[#7652C8]/55 dark:border-[#B99AF7]/25 dark:bg-[#1E1433]">
            <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#7652C8] dark:text-[#B99AF7]" />
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder={`Filter tools in ${category.name}...`}
              aria-label={`Filter tools in ${category.name}`}
              className="w-full rounded-full bg-transparent py-2.5 pl-11 pr-4 text-sm font-medium text-[#24183B] placeholder:text-[#24183B]/45 focus:outline-none dark:text-white dark:placeholder:text-[#F1E9FF]/45"
            />
          </div>
        </div>

        {/* All Tools in Circular 3D Icon Style */}
        {visibleTools.length === 0 ? (
          <div className="rtb-card rounded-3xl px-6 py-12 text-center">
            <p className="text-sm font-bold text-[#24183B] dark:text-white">
              No tools in {category.name} match &ldquo;{filterText}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setFilterText('')}
              className="rtb-bronze-btn mt-4 rounded-full px-5 py-2 text-xs font-extrabold text-white"
            >
              Show All {tools.length} Tools
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        )}

        {/* Explore Other Categories (circular 3D medallions) */}
        <section className="mt-14">
          <h2 className="mb-5 text-xl font-extrabold text-[#24183B] sm:text-2xl dark:text-white">
            Explore Other Categories
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">
            {otherCategories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="rtb-card group flex flex-col items-center rounded-2xl p-3.5 text-center transition hover:-translate-y-0.5 hover:border-[#7652C8]/45"
              >
                <CircularMedallion iconName={cat.iconName} tone={cat.tone} size="md" />
                <span className="mt-2.5 line-clamp-2 text-xs font-extrabold leading-tight text-[#24183B] group-hover:text-[#7652C8] dark:text-white dark:group-hover:text-[#F5D6A6]">
                  {cat.shortName}
                </span>
                <span className="mt-0.5 text-[10px] font-bold text-[#A65A2E] tabular-nums dark:text-[#B99AF7]">
                  {cat.toolCount} Tools
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
