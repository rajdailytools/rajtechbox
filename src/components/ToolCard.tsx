import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import { getCategoryBySlug, type ToolDefinition } from '../data';
import { useBookmarks } from '../hooks/useBookmarks';
import { IconResolver } from './IconResolver';

interface ToolCardProps {
  tool: ToolDefinition;
}

export function ToolCard({ tool }: ToolCardProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const bookmarked = isBookmarked(tool.slug);
  const primaryCat = getCategoryBySlug(tool.primaryCategory);

  return (
    <article className="group flex h-full w-full min-w-0 flex-col rounded-2xl border border-slate-200/85 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:shadow-md dark:border-slate-800 dark:bg-[#0D1E38] dark:hover:border-[#06B6D4]/50">
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white dark:bg-[#13294B] dark:text-[#06B6D4] dark:group-hover:bg-[#2563EB] dark:group-hover:text-white">
          <IconResolver name={tool.iconName} className="h-5 w-5" />
        </div>
        <div className="flex min-w-0 items-center gap-2">
          {primaryCat && (
            <span className="truncate text-xs font-semibold text-[#2563EB] dark:text-[#06B6D4]">
              {primaryCat.shortName}
            </span>
          )}
          <button
            type="button"
            onClick={() => toggleBookmark(tool.slug)}
            aria-label={bookmarked ? `Remove ${tool.name} from bookmarks` : `Bookmark ${tool.name}`}
            aria-pressed={bookmarked}
            className={`shrink-0 rounded-lg p-1.5 transition ${
              bookmarked
                ? 'text-[#7C3AED] bg-violet-50 dark:bg-violet-950/50 dark:text-violet-300'
                : 'text-slate-400 hover:bg-slate-100 hover:text-[#172554] dark:hover:bg-slate-800 dark:hover:text-white'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      <Link
        to={`/tools/${tool.slug}`}
        className="mt-4 block min-w-0 focus:outline-none"
      >
        <h3 className="break-words text-lg font-bold tracking-tight text-[#172554] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#06B6D4]">
          {tool.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {tool.shortDescription}
        </p>
      </Link>

      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 dark:border-slate-800">
          <Link
            to={`/tools/${tool.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-blue-700 dark:text-[#06B6D4] dark:hover:text-cyan-300"
          >
            <span>Open Tool</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <span className="text-xs font-semibold tracking-wide text-slate-400 dark:text-slate-500">
            100% Free
          </span>
        </div>
      </div>
    </article>
  );
}
