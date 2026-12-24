import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { DRAWER_NAVIGATION, TOP_CATEGORY_SHORTCUTS } from '../data/siteConfig';
import { useBookmarks } from '../hooks/useBookmarks';
import { useTheme } from '../hooks/useTheme';
import { BrandLogo } from './BrandLogo';
import { CircularMedallion } from './CircularMedallion';
import { SearchBar } from './SearchBar';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { bookmarks } = useBookmarks();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full max-w-full border-b border-[#7652C8]/15 rtb-header-surface">
        {/* Main Single Responsive Header Row */}
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-3 sm:h-[74px] sm:gap-4 sm:px-6 lg:px-8">
          {/* Left: 3D Bronze Menu Button */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              className="rtb-bronze-btn flex h-10 w-10 items-center justify-center rounded-2xl text-white sm:h-11 sm:w-11"
            >
              {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Center: Single Brand Logo (never duplicated) */}
          <div className="flex min-w-0 flex-1 items-center justify-center">
            <BrandLogo showSubtitle className="max-w-full" />
          </div>

          {/* Right: Circular Search, Saved Heart, Light/Dark Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open tool search"
              className="rtb-lavender-btn flex h-9 w-9 items-center justify-center rounded-full text-white sm:h-10 sm:w-10"
            >
              <Search className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </button>

            <Link
              to="/saved"
              aria-label={
                bookmarks.length > 0
                  ? `Saved tools (${bookmarks.length})`
                  : 'Saved tools'
              }
              className="rtb-lavender-btn relative flex h-9 w-9 items-center justify-center rounded-full text-white sm:h-10 sm:w-10"
            >
              <Heart className={`h-4 w-4 sm:h-[18px] sm:w-[18px] ${bookmarks.length > 0 ? 'fill-[#F5D6A6] text-[#F5D6A6]' : ''}`} />
              {bookmarks.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border border-white bg-[#A65A2E] px-1 text-[10px] font-extrabold leading-none text-white tabular-nums">
                  {bookmarks.length > 99 ? '99+' : bookmarks.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C88962]/45 bg-gradient-to-b from-[#FFFFFF] to-[#F5D6A6]/60 text-[#713A24] shadow-[0_4px_12px_rgba(166,90,46,0.2),inset_0_1px_0_rgba(255,255,255,0.9)] transition hover:scale-105 sm:h-10 sm:w-10 dark:border-[#F5D6A6]/40 dark:from-[#3A2218] dark:to-[#241610] dark:text-[#F5D6A6]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 sm:h-[18px] sm:w-[18px]" /> : <Moon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />}
            </button>
          </div>
        </div>

        {/* Top Horizontally Scrollable Category Shortcut Pills */}
        <div className="border-t border-[#7652C8]/10 bg-white/55 dark:border-[#B99AF7]/10 dark:bg-[#160E26]/65">
          <div className="mx-auto flex w-full max-w-7xl items-center gap-2 overflow-x-auto px-3 py-2 no-scrollbar sm:px-6 lg:px-8">
            {TOP_CATEGORY_SHORTCUTS.map((shortcut) => {
              const active = pathname === shortcut.to;
              return (
                <Link
                  key={shortcut.to}
                  to={shortcut.to}
                  className={`rtb-pill-shortcut inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold whitespace-nowrap transition sm:px-3.5 ${
                    active
                      ? '!border-[#A65A2E]/60 !bg-gradient-to-r !from-[#F5D6A6]/55 !to-[#FFFFFF] !text-[#713A24] dark:!from-[#3A2218] dark:!to-[#24183B] dark:!text-[#F5D6A6]'
                      : 'text-[#24183B] hover:-translate-y-0.5 hover:border-[#7652C8]/40 dark:text-[#F1E9FF]'
                  }`}
                >
                  <CircularMedallion
                    iconName={shortcut.iconName}
                    tone={shortcut.tone}
                    size="xs"
                  />
                  <span>{shortcut.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          className="fixed inset-0 z-50 flex"
        >
          <div
            className="fixed inset-0 bg-[#24183B]/45 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <nav className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-[#7652C8]/20 bg-[#FAF7FF] p-5 shadow-2xl dark:border-[#B99AF7]/20 dark:bg-[#160E26]">
            <div className="flex items-center justify-between border-b border-[#7652C8]/15 pb-4">
              <span className="text-base font-extrabold text-[#24183B] dark:text-white">
                Explore <span className="rtb-bronze-text">RajTechBox</span>
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#7652C8]/20 bg-white text-[#7652C8] dark:bg-[#1E1433] dark:text-[#B99AF7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex-1 space-y-1 overflow-y-auto pr-1 pb-24">
              {DRAWER_NAVIGATION.map((item) => {
                const normPath = pathname.replace(/\/+$/, '') || '/';
                const normTo = item.to.replace(/\/+$/, '') || '/';
                const isActive = normPath === normTo;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-bold transition ${
                      isActive
                        ? 'rtb-bronze-btn text-white'
                        : 'text-[#24183B] hover:bg-[#F1E9FF] hover:text-[#7652C8] dark:text-[#F1E9FF] dark:hover:bg-[#24183B]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={toggleTheme}
                className="mt-4 flex w-full items-center justify-between rounded-2xl border border-[#7652C8]/20 bg-white px-4 py-2.5 text-sm font-bold text-[#24183B] dark:border-[#B99AF7]/20 dark:bg-[#1E1433] dark:text-white"
              >
                <span>{theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
                {theme === 'dark' ? <Sun className="h-4 w-4 text-[#F5D6A6]" /> : <Moon className="h-4 w-4 text-[#7652C8]" />}
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search RajTechBox tools"
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#24183B]/50 px-4 pt-20 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl border border-[#7652C8]/20 bg-[#FAF7FF] p-5 shadow-2xl dark:border-[#B99AF7]/25 dark:bg-[#160E26]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-extrabold text-[#24183B] dark:text-white">
                Search All Tech Tools
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#7652C8]/20 bg-white text-[#7652C8] dark:bg-[#1E1433] dark:text-[#B99AF7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <SearchBar autoFocus onSelect={() => setSearchOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
