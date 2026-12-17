import { Link } from 'react-router-dom';
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { getCategoriesWithCounts, getPublishedTools, SITE_CONFIG } from '../data';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const topCategories = getCategoriesWithCounts().slice(0, 6);
  const popularTools = getPublishedTools()
    .filter((t) => t.popular)
    .slice(0, 6);

  return (
    <footer className="w-full max-w-full border-t border-slate-200/90 bg-white text-slate-600 dark:border-slate-800 dark:bg-[#071426] dark:text-slate-300">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column (matches RajToolBox Screenshot 5) */}
          <div className="min-w-0 space-y-4 lg:col-span-4">
            <BrandLogo size="lg" />
            <p className="text-sm font-semibold text-[#172554] dark:text-white">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Free, fast, and privacy-focused online developer tools built to simplify coding,
              formatting, encoding, and everyday technical tasks. All utilities run locally in your
              browser.
            </p>

            <div className="space-y-2.5 pt-2 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="flex min-w-0 items-center gap-2.5 break-all text-[#172554] underline decoration-slate-300 underline-offset-4 transition hover:text-[#2563EB] dark:text-slate-200 dark:hover:text-[#06B6D4]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#06B6D4]" />
                <span>{SITE_CONFIG.contactEmail}</span>
              </a>
              <div className="flex items-center gap-2.5 text-slate-600 dark:text-slate-300">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#06B6D4]" />
                <span>
                  Owner / Founder: <strong className="font-semibold text-[#172554] dark:text-white">{SITE_CONFIG.founder}</strong>
                </span>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Parent Brand: {SITE_CONFIG.parentBrand}
              </p>
            </div>
          </div>

          {/* Categories Column */}
          <div className="min-w-0 lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#06B6D4]">
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {topCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="transition hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] transition hover:text-blue-700 dark:text-[#06B6D4]"
                >
                  <span>View All Categories</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools Column */}
          <div className="min-w-0 lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#06B6D4]">
              Popular Tools
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/tools/${tool.slug}`}
                    className="transition hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] transition hover:text-blue-700 dark:text-[#06B6D4]"
                >
                  <span>Explore All Tools</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Trust Column */}
          <div className="min-w-0 lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#06B6D4]">
              Information
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/articles" className="transition hover:text-[#2563EB] dark:hover:text-[#06B6D4]">
                  Guides & Articles
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-[#2563EB] dark:hover:text-[#06B6D4]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#2563EB] dark:hover:text-[#06B6D4]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="transition hover:text-[#2563EB] dark:hover:text-[#06B6D4]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="transition hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="transition hover:text-[#2563EB] dark:hover:text-[#06B6D4]">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} · Part of {SITE_CONFIG.parentBrand}. Founded by{' '}
            {SITE_CONFIG.founder}.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="/sitemap.xml"
              className="transition hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
            >
              XML Sitemap
            </a>
            <a
              href="/robots.txt"
              className="transition hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
            >
              Robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
