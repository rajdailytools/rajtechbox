import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import type { UnifiedTool } from '../data/catalog';
import { useBookmarks } from '../hooks/useBookmarks';
import { CircularMedallion } from './CircularMedallion';

interface ToolCardProps {
  tool: UnifiedTool;
  compact?: boolean;
}

/**
 * Circular 3D medallion tool card used across Home, Tools, Category, Country, and Saved views.
 */
export function ToolCard({ tool, compact = false }: ToolCardProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked(tool.slug);

  return (
    <article className="rtb-card group relative flex h-full w-full min-w-0 flex-col items-center rounded-3xl p-5 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#7652C8]/35 hover:shadow-xl">
      {/* Save / Favourite button */}
      <button
        type="button"
        onClick={() => toggleBookmark(tool.slug)}
        aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
        aria-pressed={saved}
        className={`absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border transition ${
          saved
            ? 'border-[#C88962]/50 bg-[#FFF3DF] text-[#A65A2E] dark:border-[#F5D6A6]/40 dark:bg-[#3A2218] dark:text-[#F5D6A6]'
            : 'border-[#7652C8]/15 bg-[#FAF7FF] text-[#7652C8]/65 hover:border-[#7652C8]/40 hover:text-[#7652C8] dark:border-[#B99AF7]/20 dark:bg-[#160E26] dark:text-[#B99AF7]/70'
        }`}
      >
        <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
      </button>

      {/* Circular 3D Icon */}
      <Link
        to={`/tools/${tool.slug}`}
        className="mt-1 transition-transform duration-200 group-hover:scale-105 focus:outline-none"
        tabIndex={-1}
        aria-hidden="true"
      >
        <CircularMedallion iconName={tool.iconName} tone={tool.tone} size={compact ? 'md' : 'lg'} />
      </Link>

      {/* Title & Description */}
      <Link to={`/tools/${tool.slug}`} className="mt-4 block w-full min-w-0 focus:outline-none">
        <h3 className="break-words text-base font-extrabold leading-snug text-[#24183B] transition-colors group-hover:text-[#7652C8] sm:text-[17px] dark:text-white dark:group-hover:text-[#F5D6A6]">
          {tool.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#24183B]/70 sm:text-sm dark:text-[#F1E9FF]/70">
          {tool.shortDescription}
        </p>
      </Link>

      <div className="mt-auto w-full pt-4">
        <div className="mb-3 text-[11px] font-semibold text-[#713A24]/75 dark:text-[#B99AF7]/80">
          {tool.toolType} · {tool.deviceTypes[0]}
        </div>
        <Link
          to={`/tools/${tool.slug}`}
          className="rtb-bronze-btn inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold text-white transition"
        >
          <span>Open Tool</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
