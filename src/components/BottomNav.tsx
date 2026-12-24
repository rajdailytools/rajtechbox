import { Link, useLocation } from 'react-router-dom';
import { Bookmark, BookOpen, Home, Info, LayoutGrid, Wrench } from 'lucide-react';
import { useBookmarks } from '../hooks/useBookmarks';

const TABS = [
  { label: 'Home', to: '/', icon: Home, match: (p: string) => p === '/' },
  {
    label: 'Tools',
    to: '/tools',
    icon: Wrench,
    match: (p: string) => p === '/tools' || p.startsWith('/tools/'),
  },
  {
    label: 'Categories',
    to: '/categories',
    icon: LayoutGrid,
    match: (p: string) => p === '/categories' || p.startsWith('/category/'),
  },
  {
    label: 'Guides',
    to: '/guides/',
    icon: BookOpen,
    match: (p: string) => p === '/guides' || p.startsWith('/guides/'),
  },
  {
    label: 'About',
    to: '/about/',
    icon: Info,
    match: (p: string) =>
      p === '/about' ||
      p === '/about/' ||
      p === '/about-founder' ||
      p === '/about-founder/',
  },
  {
    label: 'Saved',
    to: '/saved',
    icon: Bookmark,
    match: (p: string) => p === '/saved',
  },
] as const;

export function BottomNav() {
  const { pathname } = useLocation();
  const { bookmarks } = useBookmarks();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-2 pb-safe pt-2 sm:px-4">
      <nav
        aria-label="Primary bottom navigation"
        className="rtb-bottom-nav pointer-events-auto mb-2 grid w-full max-w-3xl grid-cols-6 items-center gap-0.5 rounded-full p-1.5 sm:mb-3 sm:gap-1"
      >
        {TABS.map((tab) => {
          const active = tab.match(pathname);
          const Icon = tab.icon;
          const isSaved = tab.label === 'Saved';
          return (
            <Link
              key={tab.to}
              to={tab.to}
              aria-current={active ? 'page' : undefined}
              className={`relative flex min-w-0 flex-col items-center justify-center rounded-full px-0.5 py-2 text-center transition-all duration-200 sm:px-1 sm:py-2.5 ${
                active
                  ? 'rtb-bottom-nav-active text-white'
                  : 'text-[#F1E9FF]/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="relative inline-flex">
                <Icon className="h-[17px] w-[17px] shrink-0 sm:h-5 sm:w-5" />
                {isSaved && bookmarks.length > 0 && !active && (
                  <span className="absolute -right-2 -top-1 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#F5D6A6] px-1 text-[9px] font-extrabold leading-none text-[#713A24] tabular-nums">
                    {bookmarks.length > 9 ? '9+' : bookmarks.length}
                  </span>
                )}
              </span>
              <span className="mt-0.5 max-w-full truncate text-[9.5px] font-bold leading-tight tracking-tight min-[390px]:text-[10px] sm:text-[11px]">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
