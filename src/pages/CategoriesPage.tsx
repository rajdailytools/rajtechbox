import { useMemo } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryCard } from '../components/CategoryCard';
import { SeoHead } from '../components/SeoHead';
import { getCategoriesWithCounts, getPublishedTools, SITE_CONFIG } from '../data';

export function CategoriesPage() {
  const categories = useMemo(() => getCategoriesWithCounts(), []);
  const totalTools = useMemo(() => getPublishedTools().length, []);

  return (
    <>
      <SeoHead
        title={`All ${categories.length} Tech Tool Categories — ${SITE_CONFIG.shortName}`}
        description={`Browse all ${categories.length} technology tool categories housing ${totalTools} free browser-based utilities on RajTechBox.online.`}
        path="/categories"
      />

      <div className="mx-auto w-full max-w-7xl px-3 py-7 sm:px-6 sm:py-10 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Categories' }]} />

        <div className="mb-8 max-w-2xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#24183B] sm:text-4xl dark:text-white">
            All <span className="rtb-bronze-text">Tool Categories</span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#24183B]/75 sm:text-base dark:text-[#F1E9FF]/75">
            Explore {categories.length} specialized categories featuring {totalTools} genuinely
            functional browser tools with exact live counts.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((cat) => (
            <CategoryCard key={cat.slug} category={cat} />
          ))}
        </div>
      </div>
    </>
  );
}
