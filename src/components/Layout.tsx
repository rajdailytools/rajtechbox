import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AdsterraSocialBar } from './ads/AdsterraUnits';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F8FF] text-[#172554] dark:bg-[#071426] dark:text-slate-100">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <AdsterraSocialBar />
    </div>
  );
}
