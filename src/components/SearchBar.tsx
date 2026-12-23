import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Globe2, Layers, Search, SlidersHorizontal, X } from 'lucide-react';
import { searchCatalog } from '../data';
import { CircularMedallion } from './CircularMedallion';
import { CountryFlag } from './CountryFlag';

const HISTORY_KEY = 'rajtechbox-search-history';
const MAX_HISTORY = 5;
const SUGGESTED_SEARCHES = [
  'QR Code',
  'Battery Life',
  'MB to GB',
  'Subnet',
  'Password',
  'Screen PPI',
  'JSON Formatter',
  'Download Time',
];

function readHistory(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((v): v is string => typeof v === 'string' && v.trim().length > 0).slice(0, MAX_HISTORY)
      : [];
  } catch {
    return [];
  }
}

function saveHistory(term: string) {
  const clean = term.trim();
  if (!clean || typeof window === 'undefined') return;
  try {
    const next = [clean, ...readHistory().filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(
      0,
      MAX_HISTORY,
    );
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

function removeHistoryItem(term: string) {
  if (typeof window === 'undefined') return [];
  try {
    const next = readHistory().filter((item) => item !== term);
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    return next;
  } catch {
    return [];
  }
}

interface SearchBarProps {
  placeholder?: string;
  autoFocus?: boolean;
  onSelect?: () => void;
  onOpenFilters?: () => void;
  className?: string;
  initialQuery?: string;
}

export function SearchBar({
  placeholder = 'Search tech tools, calculators or categories...',
  autoFocus = false,
  onSelect,
  onOpenFilters,
  className = '',
  initialQuery = '',
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<string[]>(readHistory);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const navigate = useNavigate();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const results = useMemo(() => searchCatalog(query), [query]);
  const hasQuery = query.trim().length > 0;
  const totalCount =
    results.tools.length + results.categories.length + results.countries.length;

  const commitSearch = (term: string) => {
    const clean = term.trim();
    if (!clean) {
      navigate('/tools');
    } else {
      saveHistory(clean);
      setHistory(readHistory());
      navigate(`/tools?q=${encodeURIComponent(clean)}`);
    }
    setOpen(false);
    onSelect?.();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasQuery && results.tools.length === 1 && results.categories.length === 0 && results.countries.length === 0) {
      saveHistory(query.trim());
      setHistory(readHistory());
      navigate(`/tools/${results.tools[0].slug}`);
      setOpen(false);
      onSelect?.();
      return;
    }
    commitSearch(query);
  };

  const handleNavigate = (to: string, term?: string) => {
    if (term) {
      saveHistory(term);
      setHistory(readHistory());
    }
    navigate(to);
    setOpen(false);
    onSelect?.();
  };

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
    setOpen(true);
  };

  const handleSuggestion = (term: string) => {
    setQuery(term);
    setOpen(true);
    inputRef.current?.focus();
  };

  return (
    <div ref={wrapperRef} className={`relative w-full max-w-full min-w-0 ${className}`}>
      <form onSubmit={handleSubmit} role="search" className="flex w-full items-center gap-2 sm:gap-2.5">
        <div className="relative flex min-w-0 flex-1 items-center rounded-full border border-[#7652C8]/20 bg-white shadow-[0_6px_22px_rgba(118,82,200,0.12)] transition focus-within:border-[#7652C8]/55 focus-within:ring-4 focus-within:ring-[#B99AF7]/25 dark:border-[#B99AF7]/25 dark:bg-[#1E1433] dark:shadow-[0_6px_22px_rgba(0,0,0,0.35)]">
          <Search
            className="pointer-events-none absolute left-4 h-4 w-4 shrink-0 text-[#7652C8] sm:h-5 sm:w-5 dark:text-[#B99AF7]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            autoFocus={autoFocus}
            value={query}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            placeholder={placeholder}
            aria-label="Search tech tools, calculators, or categories"
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            className="w-full min-w-0 rounded-full bg-transparent py-3 pl-11 pr-10 text-sm font-medium text-[#24183B] placeholder:text-[#24183B]/45 focus:outline-none sm:py-3.5 sm:pl-12 sm:text-[15px] dark:text-white dark:placeholder:text-[#F1E9FF]/45"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className="absolute right-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#F1E9FF] text-[#7652C8] transition hover:bg-[#7652C8] hover:text-white dark:bg-[#2E204A] dark:text-[#B99AF7]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {onOpenFilters && (
          <button
            type="button"
            onClick={onOpenFilters}
            aria-label="Open tool filters"
            className="rtb-lavender-btn flex h-11 w-14 shrink-0 items-center justify-center rounded-full text-white transition sm:h-12 sm:w-16"
          >
            <SlidersHorizontal className="h-5 w-5" />
          </button>
        )}
      </form>

      {open && (
        <div
          id={listId}
          className="absolute left-0 right-0 z-50 mt-2.5 max-h-[26rem] w-full overflow-y-auto rounded-3xl border border-[#7652C8]/20 bg-white p-3 shadow-[0_20px_50px_rgba(36,24,59,0.2)] dark:border-[#B99AF7]/25 dark:bg-[#1E1433]"
        >
          {!hasQuery ? (
            <div className="space-y-4 p-1.5">
              {history.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#A65A2E] dark:text-[#F5D6A6]">
                      <Clock className="h-3.5 w-3.5" />
                      Recent Searches
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        try {
                          window.localStorage.removeItem(HISTORY_KEY);
                        } catch {
                          // ignore
                        }
                        setHistory([]);
                      }}
                      className="text-[11px] font-semibold text-[#7652C8] hover:underline dark:text-[#B99AF7]"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {history.map((term) => (
                      <div
                        key={term}
                        className="inline-flex items-center gap-1 rounded-full border border-[#7652C8]/15 bg-[#FAF7FF] pl-3 pr-1.5 py-1 text-xs font-semibold text-[#24183B] dark:border-[#B99AF7]/20 dark:bg-[#160E26] dark:text-[#F1E9FF]"
                      >
                        <button
                          type="button"
                          onClick={() => handleSuggestion(term)}
                          className="hover:text-[#7652C8] dark:hover:text-[#F5D6A6]"
                        >
                          {term}
                        </button>
                        <button
                          type="button"
                          onClick={() => setHistory(removeHistoryItem(term))}
                          aria-label={`Remove ${term} from search history`}
                          className="rounded-full p-0.5 text-[#24183B]/45 hover:bg-[#F1E9FF] hover:text-[#7652C8] dark:text-[#F1E9FF]/50"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-[#7652C8] dark:text-[#B99AF7]">
                  Suggested Searches
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => handleSuggestion(term)}
                      className="rounded-full border border-[#7652C8]/15 bg-[#F1E9FF]/70 px-3 py-1.5 text-xs font-semibold text-[#24183B] transition hover:border-[#7652C8]/45 hover:bg-[#F1E9FF] dark:border-[#B99AF7]/20 dark:bg-[#2A1D42] dark:text-[#F1E9FF]"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : totalCount === 0 ? (
            <div className="px-4 py-7 text-center">
              <p className="text-sm font-bold text-[#24183B] dark:text-white">
                No matches for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#24183B]/65 dark:text-[#F1E9FF]/65">
                Try searching by task like &ldquo;QR&rdquo;, &ldquo;battery&rdquo;, &ldquo;subnet&rdquo;, &ldquo;MB&rdquo;, or &ldquo;JSON&rdquo;.
              </p>
              <button
                type="button"
                onClick={handleClear}
                className="rtb-bronze-btn mt-3 inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold text-white"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#7652C8]/10 px-2 pb-2 text-xs">
                <span className="font-bold text-[#7652C8] dark:text-[#B99AF7]">
                  {totalCount} {totalCount === 1 ? 'result' : 'results'} found
                </span>
                <button
                  type="button"
                  onClick={() => commitSearch(query)}
                  className="font-bold text-[#A65A2E] hover:underline dark:text-[#F5D6A6]"
                >
                  View all matching →
                </button>
              </div>

              {results.tools.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#24183B]/50 dark:text-[#F1E9FF]/50">
                    Tools ({results.tools.length})
                  </div>
                  <div className="space-y-1">
                    {results.tools.slice(0, 6).map((tool) => (
                      <button
                        key={tool.slug}
                        type="button"
                        onClick={() => handleNavigate(`/tools/${tool.slug}`, tool.name)}
                        className="flex w-full items-center gap-3 rounded-2xl px-2.5 py-2 text-left transition hover:bg-[#F1E9FF]/75 dark:hover:bg-[#2A1D42]"
                      >
                        <CircularMedallion iconName={tool.iconName} tone={tool.tone} size="sm" />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-bold text-[#24183B] dark:text-white">
                            {tool.name}
                          </div>
                          <div className="truncate text-xs text-[#24183B]/65 dark:text-[#F1E9FF]/65">
                            {tool.shortDescription}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.categories.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#24183B]/50 dark:text-[#F1E9FF]/50">
                    Categories ({results.categories.length})
                  </div>
                  <div className="space-y-1">
                    {results.categories.slice(0, 3).map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => handleNavigate(`/category/${cat.slug}`, cat.name)}
                        className="flex w-full items-center gap-3 rounded-2xl px-2.5 py-2 text-left transition hover:bg-[#F1E9FF]/75 dark:hover:bg-[#2A1D42]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1E9FF] text-[#7652C8] dark:bg-[#2E204A] dark:text-[#B99AF7]">
                          <Layers className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-bold text-[#24183B] dark:text-white">
                            {cat.name}
                          </div>
                          <div className="text-xs font-semibold text-[#A65A2E] dark:text-[#F5D6A6]">
                            {cat.toolCount} {cat.toolCount === 1 ? 'Tool' : 'Tools'}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.countries.length > 0 && (
                <div>
                  <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#24183B]/50 dark:text-[#F1E9FF]/50">
                    Countries ({results.countries.length})
                  </div>
                  <div className="space-y-1">
                    {results.countries.slice(0, 3).map((country) => (
                      <button
                        key={country.slug}
                        type="button"
                        onClick={() => handleNavigate(`/country/${country.slug}/`, country.name)}
                        className="flex w-full items-center gap-3 rounded-2xl px-2.5 py-2 text-left transition hover:bg-[#F1E9FF]/75 dark:hover:bg-[#2A1D42]"
                      >
                        <CountryFlag code={country.code} className="h-5 w-7 rounded-sm" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 truncate text-sm font-bold text-[#24183B] dark:text-white">
                            <span>{country.name}</span>
                            <Globe2 className="h-3.5 w-3.5 text-[#7652C8]" />
                          </div>
                          <div className="text-xs text-[#24183B]/65 dark:text-[#F1E9FF]/65">
                            {country.currencyCode} ({country.currencySymbol}) · °{country.temperatureUnit}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
