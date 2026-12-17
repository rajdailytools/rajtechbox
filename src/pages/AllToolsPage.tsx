import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, RotateCcw } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SearchBar } from '../components/SearchBar';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import {
  AdsterraBanner160x300,
  AdsterraBanner320x50,
} from '../components/ads/AdsterraUnits';
import { getCategoriesWithCounts, searchCatalog, SITE_CONFIG } from '../data';
import { useBookmarks } from '../hooks/useBookmarks';

const PAGE_SIZE = 9;

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialCat = searchParams.get('category') ?? 'all';
  const initialSort = searchParams.get('sort') ?? 'popular';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [sortBy, setSortBy] = useState<'popular' | 'az' | 'recent' | 'bookmarked'>(
    initialSort === 'az' || initialSort === 'recent' || initialSort === 'bookmarked'
      ? initialSort
      : 'popular',
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const { bookmarks } = useBookmarks();

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
    setSelectedCategory(searchParams.get('category') ?? 'all');
    const s = searchParams.get('sort');
    if (s === 'popular' || s === 'az' || s === 'recent' || s === 'bookmarked') {
      setSortBy(s);
    }
  }, [searchParams]);

  const categories = useMemo(() => getCategoriesWithCounts(), []);

  const filteredTools = useMemo(() => {
    const base = searchCatalog(query).tools;
    const byCat =
      selectedCategory === 'all'
        ? base
        : base.filter((t) => t.categories.includes(selectedCategory));

    const byBookmark =
      sortBy === 'bookmarked' ? byCat.filter((t) => bookmarks.includes(t.slug)) : [...byCat];

    if (sortBy === 'az') {
      byBookmark.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'recent') {
      byBookmark.sort((a, b) => Number(b.recentlyAdded) - Number(a.recentlyAdded));
    } else if (sortBy === 'popular') {
      byBookmark.sort((a, b) => Number(b.popular) - Number(a.popular));
    }
    return byBookmark;
  }, [query, selectedCategory, sortBy, bookmarks]);

  const visibleTools = filteredTools.slice(0, visibleCount);
  const hasMore = visibleCount < filteredTools.length;

  const updateQueryParam = (nextQuery: string, nextCat = selectedCategory, nextSort = sortBy) => {
    setQuery(nextQuery);
    setSelectedCategory(nextCat);
    setSortBy(nextSort);
    setVisibleCount(PAGE_SIZE);
    const params = new URLSearchParams();
    if (nextQuery) params.set('q', nextQuery);
    if (nextCat !== 'all') params.set('category', nextCat);
    if (nextSort !== 'popular') params.set('sort', nextSort);
    setSearchParams(params, { replace: true });
  };

  const hasSearchQuery = Boolean(searchParams.get('q'));

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
      { '@type': 'ListItem', position: 2, name: 'All Tools', item: `${SITE_CONFIG.url}/tools` },
    ],
  };

  return (
    <>
      <SeoHead
        title="All Online Developer & Tech Tools | RajTechBox.online"
        description="Browse and search all 18 free browser-based developer tools, formatters, minifiers, encoders, regex testers, and converters on RajTechBox.online."
        path="/tools"
        noindex={hasSearchQuery}
        structuredData={breadcrumbSchema}
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Tools' }]} />

        <div className="w-full max-w-full min-w-0 rounded-2xl border border-slate-200/85 bg-white p-5 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0D1E38]">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#172554] sm:text-4xl dark:text-white">
            All Technology Tools
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
            Search by tool name, category, or keyword. Every tool runs locally in your browser with
            real validation and zero uploads.
          </p>

          <div className="mt-6 w-full max-w-2xl">
            <SearchBar
              variant="hero"
              initialQuery={query}
              onSearchSubmit={(val) => updateQueryParam(val)}
            />
          </div>

          {/* Sort & Filter Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'popular', label: 'Popular' },
                { id: 'recent', label: 'Recently Added' },
                { id: 'az', label: 'A–Z' },
                { id: 'bookmarked', label: `Bookmarked (${bookmarks.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    updateQueryParam(
                      query,
                      selectedCategory,
                      tab.id as 'popular' | 'az' | 'recent' | 'bookmarked',
                    )
                  }
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition whitespace-nowrap ${
                    sortBy === tab.id
                      ? 'bg-[#2563EB] text-white shadow-xs'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#071426] dark:text-slate-200'
                  }`}
                >
                  {tab.id === 'bookmarked' && <Bookmark className="h-3.5 w-3.5" />}
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="tabular-nums">
                Showing {visibleTools.length} of {filteredTools.length} tools
              </span>
              {(query || selectedCategory !== 'all' || sortBy !== 'popular') && (
                <button
                  type="button"
                  onClick={() => updateQueryParam('', 'all', 'popular')}
                  className="inline-flex items-center gap-1 text-[#2563EB] hover:underline dark:text-[#06B6D4]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Strip */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => updateQueryParam(query, 'all', sortBy)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-[#172554] text-white dark:bg-[#06B6D4] dark:text-[#071426]'
                  : 'bg-[#F4F8FF] text-slate-700 hover:bg-blue-100/70 dark:bg-[#071426] dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => updateQueryParam(query, cat.slug, sortBy)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                  selectedCategory === cat.slug
                    ? 'bg-[#172554] text-white dark:bg-[#06B6D4] dark:text-[#071426]'
                    : 'bg-[#F4F8FF] text-slate-700 hover:bg-blue-100/70 dark:bg-[#071426] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {cat.shortName} ({cat.toolCount})
              </button>
            ))}
          </div>
        </div>

        {/* Mobile-only 320x50 Banner */}
        <div className="mt-6 flex w-full max-w-full justify-center md:hidden">
          <AdsterraBanner320x50 />
        </div>

        {/* Results Grid + Desktop 160x300 Sidebar */}
        <div className="mt-8 flex w-full min-w-0 flex-col gap-6 xl:flex-row xl:items-start">
          <div className="w-full min-w-0 flex-1">
            {visibleTools.length > 0 ? (
              <>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleTools.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-10 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                      className="rounded-full border border-slate-200 bg-white px-7 py-3 text-sm font-bold text-[#172554] shadow-xs transition hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#0D1E38] dark:text-white dark:hover:border-[#06B6D4]"
                    >
                      Load More Tools ({filteredTools.length - visibleTools.length} remaining)
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#0D1E38]">
                <h2 className="text-lg font-bold text-[#172554] dark:text-white">No matching tools found</h2>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  {sortBy === 'bookmarked'
                    ? 'You have not bookmarked any tools matching this filter yet. Click the bookmark icon on any tool card to save it.'
                    : 'Try adjusting your search keywords or resetting the active category filter.'}
                </p>
                <button
                  type="button"
                  onClick={() => updateQueryParam('', 'all', 'popular')}
                  className="mt-5 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Show All Tools
                </button>
              </div>
            )}
          </div>

          {/* Desktop Sidebar 160x300 Banner (mounts only >= 1280px) */}
          <div className="hidden xl:block xl:w-[176px] xl:shrink-0">
            <div className="sticky top-24">
              <AdsterraBanner160x300 />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
