import { Link } from 'react-router-dom';
import { Mail, ShieldCheck } from 'lucide-react';
import { getCategoriesWithCounts, getPublishedTools, SITE_CONFIG } from '../data';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const categories = getCategoriesWithCounts().slice(0, 6);
  const popularTools = getPublishedTools()
    .filter((t) => t.popular)
    .slice(0, 6);

  return (
    <footer className="mt-16 w-full max-w-full border-t border-[#7652C8]/15 bg-gradient-to-b from-white to-[#F1E9FF]/55 dark:border-[#B99AF7]/15 dark:from-[#160E26] dark:to-[#110B1F]">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo showSubtitle className="justify-start" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#A65A2E] dark:text-[#F5D6A6]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#24183B]/75 dark:text-[#F1E9FF]/75">
              Fast, accurate, privacy-friendly browser tools for phones, laptops, networks, storage,
              battery, converters, and everyday digital needs.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#7652C8] dark:text-[#B99AF7]">
              <Mail className="h-4 w-4 shrink-0" />
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="break-all hover:underline"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#7652C8]/20 bg-white px-3 py-1 text-[11px] font-bold text-[#24183B] dark:border-[#B99AF7]/20 dark:bg-[#1E1433] dark:text-[#F1E9FF]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#A65A2E] dark:text-[#F5D6A6]" />
              <span>100% Browser-Side Tools</span>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/categories"
                  className="font-bold text-[#7652C8] hover:underline dark:text-[#B99AF7]"
                >
                  View All Categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]">
              Popular Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/tools/${tool.slug}`}
                    className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/tools"
                  className="font-bold text-[#A65A2E] hover:underline dark:text-[#F5D6A6]"
                >
                  Explore All Tools →
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform & Trust */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/countries" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                  Browse by Country
                </Link>
              </li>
              <li>
                <Link to="/saved" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                  Saved Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#7652C8]/15 pt-6 text-xs text-[#24183B]/65 sm:flex-row dark:border-[#B99AF7]/15 dark:text-[#F1E9FF]/65">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} <strong className="text-[#24183B] dark:text-white">{SITE_CONFIG.shortName}</strong> · Founded by{' '}
            <strong>{SITE_CONFIG.founder}</strong> · Part of{' '}
            <a
              href="https://rajtoolbox.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#7652C8] hover:underline dark:text-[#B99AF7]"
            >
              {SITE_CONFIG.parentBrand}
            </a>
          </p>
          <div className="flex items-center gap-4">
            <a href="/sitemap.xml" className="font-semibold hover:text-[#A65A2E] dark:hover:text-[#F5D6A6]">
              Sitemap
            </a>
            <a href="/robots.txt" className="font-semibold hover:text-[#A65A2E] dark:hover:text-[#F5D6A6]">
              Robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
