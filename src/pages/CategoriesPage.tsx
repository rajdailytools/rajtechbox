import { useMemo, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryCard } from '../components/CategoryCard';
import { SeoHead } from '../components/SeoHead';
import {
  AdsterraBanner320x50,
  AdsterraBanner468x60,
  AdsterraBanner728x90,
} from '../components/ads/AdsterraUnits';
import { getCategoriesWithCounts, SITE_CONFIG } from '../data';

export function CategoriesPage() {
  const [filter, setFilter] = useState('');
  const categories = useMemo(() => getCategoriesWithCounts(), []);

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) || cat.description.toLowerCase().includes(q),
    );
  }, [categories, filter]);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Categories', item: `${SITE_CONFIG.url}/categories` },
    ],
  };

  return (
    <>
      <SeoHead
        title="Technology Tool Categories — Browse 15 Categories | RajTechBox.online"
        description="Explore all 15 technology and developer tool categories on RajTechBox.online, from JSON, HTML, CSS, and JavaScript tools to security, regex, and color converters."
        path="/categories"
        structuredData={breadcrumbSchema}
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Categories' }]} />

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#172554] sm:text-4xl dark:text-white">
              All Technology Tool Categories
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
              {categories.length} organized categories built for developers, programmers, students,
              and web creators.
            </p>
          </div>
          <div className="w-full sm:w-72 sm:shrink-0">
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter categories..."
              aria-label="Filter categories"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#172554] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-slate-700 dark:bg-[#0D1E38] dark:text-white"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cat) => (
            <CategoryCard key={cat.slug} category={cat} />
          ))}
        </div>

        <div className="mt-10 flex w-full max-w-full justify-center">
          <AdsterraBanner728x90 />
          <AdsterraBanner468x60 tabletOnly />
          <AdsterraBanner320x50 />
        </div>
      </div>
    </>
  );
}
