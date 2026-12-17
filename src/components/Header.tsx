import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { MAIN_NAVIGATION } from '../data/siteConfig';
import { useTheme } from '../hooks/useTheme';
import { BrandLogo } from './BrandLogo';
import { SearchBar } from './SearchBar';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const primaryLinks = MAIN_NAVIGATION.filter((item) => item.primaryNav);
  const secondaryLinks = MAIN_NAVIGATION.filter((item) => !item.primaryNav);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchModalOpen(false);
    setMoreMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchModalOpen(false);
        setMobileMenuOpen(false);
        setMoreMenuOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    const handleOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full max-w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#071426]/95">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            {primaryLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#2563EB] dark:text-[#06B6D4]'
                      : 'text-[#172554]/80 hover:text-[#2563EB] dark:text-slate-300 dark:hover:text-[#06B6D4]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Clean More dropdown for Text, Data, Security, About, Contact */}
            <div ref={moreRef} className="relative">
              <button
                type="button"
                aria-expanded={moreMenuOpen}
                onClick={() => setMoreMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-sm font-semibold text-[#172554]/80 transition-colors hover:text-[#2563EB] dark:text-slate-300 dark:hover:text-[#06B6D4]"
              >
                <span>More</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${moreMenuOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {moreMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 shadow-xl shadow-blue-950/10 dark:border-slate-800 dark:bg-[#0D1E38]">
                  {secondaryLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-4 py-2.5 text-sm font-medium text-[#172554] transition hover:bg-[#F4F8FF] hover:text-[#2563EB] dark:text-slate-200 dark:hover:bg-[#071426] dark:hover:text-[#06B6D4]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Controls (RajToolBox Rounded Square Icon Buttons) */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              aria-label="Open global tool search"
              title="Search tools (Ctrl+K)"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-[#2563EB] shadow-xs transition hover:border-[#2563EB]/50 hover:bg-[#F4F8FF] sm:h-10 sm:w-10 dark:border-slate-700 dark:bg-[#0D1E38] dark:text-[#06B6D4] dark:hover:border-[#06B6D4]"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-[#2563EB] shadow-xs transition hover:border-[#2563EB]/50 hover:bg-[#F4F8FF] sm:h-10 sm:w-10 dark:border-slate-700 dark:bg-[#0D1E38] dark:text-[#06B6D4] dark:hover:border-[#06B6D4]"
            >
              {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-[#172554] shadow-xs transition hover:border-[#2563EB]/50 hover:bg-[#F4F8FF] sm:h-10 sm:w-10 lg:hidden dark:border-slate-700 dark:bg-[#0D1E38] dark:text-white"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation (All 11 Required Links) */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="w-full max-w-full border-t border-slate-200 bg-white px-3 pb-5 pt-3 sm:px-4 lg:hidden dark:border-slate-800 dark:bg-[#071426]"
          >
            <div className="mb-3 w-full min-w-0">
              <SearchBar
                variant="compact"
                placeholder="Search tools..."
                onNavigate={() => setMobileMenuOpen(false)}
              />
            </div>
            <div className="grid grid-cols-1 gap-1.5 min-[360px]:grid-cols-2 sm:grid-cols-3">
              {MAIN_NAVIGATION.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `min-w-0 truncate rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-[#06B6D4]'
                        : 'text-[#172554] hover:bg-[#F4F8FF] dark:text-slate-200 dark:hover:bg-[#0D1E38]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Global Search Modal */}
      {searchModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#071426]/60 px-4 pt-20 backdrop-blur-xs"
          onClick={() => setSearchModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-[#0D1E38]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-bold text-[#172554] dark:text-white">
                Search RajTechBox Tools
              </span>
              <button
                type="button"
                onClick={() => setSearchModalOpen(false)}
                aria-label="Close search modal"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <SearchBar
              variant="hero"
              autoFocus
              onNavigate={() => setSearchModalOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
