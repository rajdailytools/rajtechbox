import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Folder, Search, X } from 'lucide-react';
import { searchCatalog } from '../data';
import { IconResolver } from './IconResolver';

interface SearchBarProps {
  placeholder?: string;
  initialQuery?: string;
  onSearchSubmit?: (query: string) => void;
  variant?: 'hero' | 'compact';
  autoFocus?: boolean;
  onNavigate?: () => void;
}

export function SearchBar({
  placeholder = 'Search 18+ free tech tools, formatters, encoders...',
  initialQuery = '',
  onSearchSubmit,
  variant = 'hero',
  autoFocus = false,
  onNavigate,
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = query.trim();
    if (!q) return { tools: [], categories: [] };
    const result = searchCatalog(q);
    return {
      tools: result.tools.slice(0, 6),
      categories: result.categories.slice(0, 3),
    };
  }, [query]);

  const flatItems = useMemo(() => {
    const list: Array<{ type: 'tool' | 'category'; to: string; label: string }> = [];
    suggestions.tools.forEach((t) => list.push({ type: 'tool', to: `/tools/${t.slug}`, label: t.name }));
    suggestions.categories.forEach((c) =>
      list.push({ type: 'category', to: `/category/${c.slug}`, label: c.name }),
    );
    return list;
  }, [suggestions]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && flatItems[activeIndex]) {
      setOpen(false);
      navigate(flatItems[activeIndex].to);
      onNavigate?.();
      return;
    }
    setOpen(false);
    if (onSearchSubmit) {
      onSearchSubmit(query.trim());
    } else {
      const target = query.trim() ? `/tools?q=${encodeURIComponent(query.trim())}` : '/tools';
      navigate(target);
      onNavigate?.();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open || flatItems.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? flatItems.length - 1 : prev - 1));
    } else if (e.key === 'Escape') {
      setOpen(false);
      setActiveIndex(-1);
    }
  };

  const hasResults = suggestions.tools.length > 0 || suggestions.categories.length > 0;
  const showDropdown = open && query.trim().length > 0;

  return (
    <div ref={containerRef} className="relative w-full max-w-full min-w-0">
      <form
        onSubmit={handleSubmit}
        role="search"
        className={`flex w-full max-w-full min-w-0 items-center bg-white transition dark:bg-[#0D1E38] ${
          variant === 'hero'
            ? 'rounded-full border border-slate-200/90 p-1.5 pl-3 shadow-lg shadow-blue-950/5 focus-within:border-[#2563EB] focus-within:ring-4 focus-within:ring-[#2563EB]/15 sm:pl-4 dark:border-slate-700 dark:shadow-none'
            : 'rounded-xl border border-slate-200 p-1 pl-3 focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/20 sm:pl-3.5 dark:border-slate-700'
        }`}
      >
        <Search className="h-4 w-4 shrink-0 text-[#2563EB] sm:h-5 sm:w-5 dark:text-[#06B6D4]" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search technology tools"
          className="w-full min-w-0 flex-1 bg-transparent px-2.5 py-2 text-sm text-[#172554] placeholder:text-slate-400 focus:outline-none sm:px-3 sm:text-base dark:text-white dark:placeholder:text-slate-400"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOpen(false);
              if (onSearchSubmit) onSearchSubmit('');
            }}
            aria-label="Clear search query"
            className="mr-1 shrink-0 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <button
          type="submit"
          className={`shrink-0 whitespace-nowrap font-semibold text-white transition hover:bg-blue-700 ${
            variant === 'hero'
              ? 'rounded-full bg-[#2563EB] px-4 py-2 text-xs shadow-sm sm:px-6 sm:py-2.5 sm:text-sm'
              : 'rounded-lg bg-[#2563EB] px-3 py-2 text-xs sm:px-4'
          }`}
        >
          Search
        </button>
      </form>

      {showDropdown && (
        <div className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xl shadow-blue-950/10 dark:border-slate-700 dark:bg-[#0D1E38]">
          {hasResults ? (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {suggestions.tools.length > 0 && (
                <div className="p-2">
                  <div className="px-3 py-1.5 text-xs font-semibold text-slate-400">Tools</div>
                  {suggestions.tools.map((tool, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={tool.slug}
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          navigate(`/tools/${tool.slug}`);
                          onNavigate?.();
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                          isActive
                            ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-[#06B6D4]'
                            : 'hover:bg-[#F4F8FF] dark:hover:bg-[#071426]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563EB] dark:bg-blue-950/70 dark:text-[#06B6D4]">
                            <IconResolver name={tool.iconName} className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-[#172554] dark:text-white">
                              {tool.name}
                            </div>
                            <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                              {tool.shortDescription}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                      </button>
                    );
                  })}
                </div>
              )}

              {suggestions.categories.length > 0 && (
                <div className="p-2">
                  <div className="px-3 py-1.5 text-xs font-semibold text-slate-400">Categories</div>
                  {suggestions.categories.map((cat, idx) => {
                    const flatIdx = suggestions.tools.length + idx;
                    const isActive = activeIndex === flatIdx;
                    return (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          navigate(`/category/${cat.slug}`);
                          onNavigate?.();
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition ${
                          isActive
                            ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-[#06B6D4]'
                            : 'hover:bg-[#F4F8FF] dark:hover:bg-[#071426]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 text-sm font-medium text-[#172554] dark:text-slate-200">
                          <Folder className="h-4 w-4 text-[#06B6D4]" />
                          <span>{cat.name}</span>
                        </div>
                        <span className="text-xs font-medium text-slate-400 tabular-nums">
                          {cat.toolCount} tools
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="p-5 text-center text-sm text-slate-500 dark:text-slate-400">
              No tools matched <strong>&ldquo;{query}&rdquo;</strong>. Try searching for JSON, HTML, Base64, Regex, Hash, or Color.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
