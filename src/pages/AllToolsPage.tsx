import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SearchBar } from '../components/SearchBar';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { getCategoriesWithCounts, getPublishedTools, SITE_CONFIG } from '../data';
import type { DeviceTypeTag, ToolTypeTag } from '../data/techToolSchemas';
import { useBookmarks } from '../hooks/useBookmarks';

const DEVICE_FILTERS: Array<'All' | DeviceTypeTag> = [
  'All',
  'Phone',
  'Laptop',
  'Desktop',
  'Network',
  'General',
];

const TYPE_FILTERS: Array<'All' | ToolTypeTag> = [
  'All',
  'Calculator',
  'Converter',
  'Checker',
  'Generator',
  'Estimator',
  'Formatter',
];

type SortOption = 'popular' | 'recent' | 'az' | 'saved';

const PAGE_SIZE = 16;

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { bookmarks } = useBookmarks();

  const initialQuery = searchParams.get('q') ?? '';
  const initialCategory = searchParams.get('category') ?? 'all';
  const initialSort = (searchParams.get('sort') as SortOption) || 'popular';
  const [showFilters, setShowFilters] = useState(
    searchParams.get('filters') === 'open' || initialCategory !== 'all',
  );
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedDevice, setSelectedDevice] = useState<'All' | DeviceTypeTag>('All');
  const [selectedType, setSelectedType] = useState<'All' | ToolTypeTag>('All');
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const allTools = useMemo(() => getPublishedTools(), []);
  const categories = useMemo(() => getCategoriesWithCounts(), []);

  const filteredTools = useMemo(() => {
    const q = initialQuery.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    let list = allTools.filter((tool) => {
      if (selectedCategory !== 'all' && !tool.categories.includes(selectedCategory)) {
        return false;
      }
      if (selectedDevice !== 'All' && !tool.deviceTypes.includes(selectedDevice)) {
        return false;
      }
      if (selectedType !== 'All' && tool.toolType !== selectedType) {
        return false;
      }
      if (sortBy === 'saved' && !bookmarks.includes(tool.slug)) {
        return false;
      }
      if (tokens.length > 0) {
        const haystack = [
          tool.name,
          tool.slug.replace(/-/g, ' '),
          tool.shortDescription,
          tool.description,
          tool.toolType,
          ...tool.deviceTypes,
          ...tool.keywords,
          ...tool.categories.map((c) => c.replace(/-/g, ' ')),
        ]
          .join(' ')
          .toLowerCase();
        if (!tokens.every((tok) => haystack.includes(tok))) return false;
      }
      return true;
    });

    if (sortBy === 'az') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'recent') {
      list = [...list].reverse();
    } else if (sortBy === 'popular') {
      list = [...list].sort((a, b) => Number(b.popular) - Number(a.popular));
    }

    return list;
  }, [allTools, bookmarks, initialQuery, selectedCategory, selectedDevice, selectedType, sortBy]);

  const activeFiltersCount =
    (initialQuery.trim() ? 1 : 0) +
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedDevice !== 'All' ? 1 : 0) +
    (selectedType !== 'All' ? 1 : 0) +
    (sortBy === 'saved' ? 1 : 0);

  const clearAll = () => {
    setSelectedCategory('all');
    setSelectedDevice('All');
    setSelectedType('All');
    setSortBy('popular');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({});
  };

  const visibleTools = filteredTools.slice(0, visibleCount);

  return (
    <>
      <SeoHead
        title={`All ${allTools.length} Tech Tools — ${SITE_CONFIG.shortName}`}
        description={`Browse and filter all ${allTools.length} free browser-based tech calculators, converters, phone, laptop, storage, battery, network, and code utilities.`}
        path="/tools"
        noindex={Boolean(initialQuery.trim())}
      />

      <div className="mx-auto w-full max-w-7xl px-3 py-7 sm:px-6 sm:py-10 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Tech Tools' }]} />

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#24183B] sm:text-4xl dark:text-white">
              All <span className="rtb-bronze-text">Tech Tools</span>
            </h1>
            <p className="mt-1.5 text-sm text-[#24183B]/75 sm:text-base dark:text-[#F1E9FF]/75">
              Showing <strong className="tabular-nums text-[#7652C8] dark:text-[#F5D6A6]">{filteredTools.length}</strong> of{' '}
              <span className="tabular-nums">{allTools.length}</span> browser-based working tools.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            className="rtb-lavender-btn inline-flex items-center justify-center gap-2 self-start rounded-full px-5 py-2.5 text-xs font-extrabold text-white sm:self-auto"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>
              {showFilters ? 'Hide Filters' : 'Filters'}
              {activeFiltersCount > 0 ? ` (${activeFiltersCount})` : ''}
            </span>
          </button>
        </div>

        {/* Search Input */}
        <SearchBar
          initialQuery={initialQuery}
          placeholder="Search tools by name, category, device, or task..."
          onOpenFilters={() => setShowFilters((v) => !v)}
          className="mb-5"
        />

        {/* Advanced Filter Panel */}
        {showFilters && (
          <div className="rtb-card mb-6 grid gap-4 rounded-3xl p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-4">
            <div>
              <label
                htmlFor="filter-category"
                className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]"
              >
                Category
              </label>
              <select
                id="filter-category"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full rounded-2xl border border-[#7652C8]/25 bg-[#FAF7FF] px-3.5 py-2.5 text-sm font-semibold text-[#24183B] focus:border-[#7652C8] focus:outline-none dark:border-[#B99AF7]/25 dark:bg-[#160E26] dark:text-white"
              >
                <option value="all">All Categories ({categories.length})</option>
                {categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name} ({cat.toolCount})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-device"
                className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]"
              >
                Device Type
              </label>
              <select
                id="filter-device"
                value={selectedDevice}
                onChange={(e) => {
                  setSelectedDevice(e.target.value as 'All' | DeviceTypeTag);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full rounded-2xl border border-[#7652C8]/25 bg-[#FAF7FF] px-3.5 py-2.5 text-sm font-semibold text-[#24183B] focus:border-[#7652C8] focus:outline-none dark:border-[#B99AF7]/25 dark:bg-[#160E26] dark:text-white"
              >
                {DEVICE_FILTERS.map((dev) => (
                  <option key={dev} value={dev}>
                    {dev}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-type"
                className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]"
              >
                Tool Type
              </label>
              <select
                id="filter-type"
                value={selectedType}
                onChange={(e) => {
                  setSelectedType(e.target.value as 'All' | ToolTypeTag);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full rounded-2xl border border-[#7652C8]/25 bg-[#FAF7FF] px-3.5 py-2.5 text-sm font-semibold text-[#24183B] focus:border-[#7652C8] focus:outline-none dark:border-[#B99AF7]/25 dark:bg-[#160E26] dark:text-white"
              >
                {TYPE_FILTERS.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-sort"
                className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]"
              >
                Sort By
              </label>
              <select
                id="filter-sort"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full rounded-2xl border border-[#7652C8]/25 bg-[#FAF7FF] px-3.5 py-2.5 text-sm font-semibold text-[#24183B] focus:border-[#7652C8] focus:outline-none dark:border-[#B99AF7]/25 dark:bg-[#160E26] dark:text-white"
              >
                <option value="popular">Popular</option>
                <option value="recent">Recently Added</option>
                <option value="az">A–Z</option>
                <option value="saved">Saved Tools ({bookmarks.length})</option>
              </select>
            </div>
          </div>
        )}

        {/* Active Filter Chips */}
        {activeFiltersCount > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {initialQuery.trim() && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1E9FF] px-3 py-1 text-xs font-bold text-[#7652C8] dark:bg-[#2E204A] dark:text-[#B99AF7]">
                Search: &ldquo;{initialQuery}&rdquo;
                <button
                  type="button"
                  onClick={() => {
                    const next = new URLSearchParams(searchParams);
                    next.delete('q');
                    setSearchParams(next);
                  }}
                  aria-label="Remove search filter"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            )}
            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3DF] px-3 py-1 text-xs font-bold text-[#A65A2E] dark:bg-[#3A2218] dark:text-[#F5D6A6]">
                {categories.find((c) => c.slug === selectedCategory)?.name ?? selectedCategory}
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  aria-label="Remove category filter"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            )}
            {selectedDevice !== 'All' && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1E9FF] px-3 py-1 text-xs font-bold text-[#7652C8] dark:bg-[#2E204A] dark:text-[#B99AF7]">
                Device: {selectedDevice}
                <button
                  type="button"
                  onClick={() => setSelectedDevice('All')}
                  aria-label="Remove device filter"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            )}
            {selectedType !== 'All' && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3DF] px-3 py-1 text-xs font-bold text-[#A65A2E] dark:bg-[#3A2218] dark:text-[#F5D6A6]">
                Type: {selectedType}
                <button
                  type="button"
                  onClick={() => setSelectedType('All')}
                  aria-label="Remove tool type filter"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            )}
            {sortBy === 'saved' && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3DF] px-3 py-1 text-xs font-bold text-[#A65A2E] dark:bg-[#3A2218] dark:text-[#F5D6A6]">
                Saved Only
                <button
                  type="button"
                  onClick={() => setSortBy('popular')}
                  aria-label="Show all tools"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            )}
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-extrabold text-[#7652C8] underline underline-offset-2 hover:text-[#A65A2E] dark:text-[#B99AF7]"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Tool Grid */}
        {visibleTools.length === 0 ? (
          <div className="rtb-card rounded-3xl px-6 py-14 text-center">
            <h2 className="text-lg font-extrabold text-[#24183B] dark:text-white">
              No matching tools found
            </h2>
            <p className="mt-2 text-sm text-[#24183B]/70 dark:text-[#F1E9FF]/70">
              Try loosening your search terms or clearing the selected filters.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="rtb-bronze-btn mt-5 inline-flex items-center rounded-full px-6 py-2.5 text-sm font-bold text-white"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {visibleTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>

            {visibleCount < filteredTools.length && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="rtb-bronze-btn rounded-full px-8 py-3 text-sm font-extrabold text-white"
                >
                  Load More Tools ({filteredTools.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
