import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AdsterraSocialBar } from './ads/AdsterraUnits';
import { BottomNav } from './BottomNav';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-[#FAF7FF] pb-24 text-[#24183B] sm:pb-28 dark:bg-[#160E26] dark:text-[#F1E9FF]">
      <Header />
      <main key={pathname} className="w-full min-w-0 flex-1 animate-rtb-enter">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <AdsterraSocialBar />
    </div>
  );
}
