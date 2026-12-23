import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Trash2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { getToolsBySlugs, SITE_CONFIG } from '../data';
import { useBookmarks } from '../hooks/useBookmarks';

export function SavedPage() {
  const { bookmarks, toggleBookmark } = useBookmarks();
  const savedTools = useMemo(() => getToolsBySlugs(bookmarks), [bookmarks]);

  const clearAll = () => {
    bookmarks.forEach((slug) => toggleBookmark(slug));
  };

  return (
    <>
      <SeoHead
        title={`Saved Tools — ${SITE_CONFIG.shortName}`}
        description="Access your bookmarked and favourite technology tools saved locally in your browser."
        path="/saved"
        noindex
      />

      <div className="mx-auto w-full max-w-7xl px-3 py-7 sm:px-6 sm:py-10 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Saved Tools' }]} />

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#24183B] sm:text-4xl dark:text-white">
              Saved <span className="rtb-bronze-text">Tools</span>
            </h1>
            <p className="mt-1.5 text-sm text-[#24183B]/75 sm:text-base dark:text-[#F1E9FF]/75">
              Your favourite tools are stored locally in your browser for instant access—no account required.
            </p>
          </div>

          {savedTools.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#A65A2E]/35 bg-white px-4 py-2 text-xs font-extrabold text-[#713A24] transition hover:bg-[#FFF3DF] dark:bg-[#1E1433] dark:text-[#F5D6A6]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear All ({savedTools.length})
            </button>
          )}
        </div>

        {savedTools.length === 0 ? (
          <div className="rtb-card mx-auto max-w-xl rounded-3xl px-6 py-14 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F1E9FF] text-[#7652C8] dark:bg-[#2E204A] dark:text-[#B99AF7]">
              <Heart className="h-8 w-8" />
            </div>
            <h2 className="mt-4 text-xl font-extrabold text-[#24183B] dark:text-white">
              No saved tools yet
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#24183B]/70 dark:text-[#F1E9FF]/70">
              Tap the heart icon on any calculator, converter, or device utility to keep it handy
              here.
            </p>
            <Link
              to="/tools"
              className="rtb-bronze-btn mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold text-white"
            >
              <span>Explore Tech Tools</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {savedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
