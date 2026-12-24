import { Link } from 'react-router-dom';
import { ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="mt-16 w-full max-w-full border-t border-[#7652C8]/15 bg-gradient-to-b from-white to-[#F1E9FF]/55 dark:border-[#B99AF7]/15 dark:from-[#160E26] dark:to-[#110B1F]">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          {/* Brand */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-2">
            <BrandLogo showSubtitle className="justify-start" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#A65A2E] dark:text-[#F5D6A6]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#24183B]/75 dark:text-[#F1E9FF]/75">
              Fast, accurate, browser-based tools and practical technology guides built for phone,
              laptop, and everyday digital needs.
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#7652C8]/20 bg-white px-3 py-1 text-[11px] font-bold text-[#24183B] dark:border-[#B99AF7]/20 dark:bg-[#1E1433] dark:text-[#F1E9FF]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#A65A2E] dark:text-[#F5D6A6]" />
              <span>Part of {SITE_CONFIG.parentBrand}</span>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tools" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                  Tools
                </Link>
              </li>
              <li>
                <Link to="/categories" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/guides/" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                  Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Founder & Our Network */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]">
                Founder
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/about/" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/about-founder/" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                    About Founder
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]">
                Our Network
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.parentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]"
                  >
                    <span>RajToolBox Network</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </li>
                <li>
                  <Link to="/about/#network" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                    Explore All Websites
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/contact/" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="inline-flex items-center gap-1.5 break-all font-semibold text-[#7652C8] hover:underline dark:text-[#B99AF7]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span>{SITE_CONFIG.contactEmail}</span>
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={SITE_CONFIG.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#A65A2E] hover:underline dark:text-[#F5D6A6]"
                >
                  Parent: www.rajtoolbox.com →
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#713A24] dark:text-[#F5D6A6]">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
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
              <li>
                <Link to="/saved" className="font-medium text-[#24183B]/80 transition hover:text-[#7652C8] dark:text-[#F1E9FF]/80 dark:hover:text-[#F5D6A6]">
                  Saved Tools
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#7652C8]/15 pt-6 text-xs text-[#24183B]/70 sm:flex-row dark:border-[#B99AF7]/15 dark:text-[#F1E9FF]/70">
          <p className="text-center sm:text-left font-medium">
            {SITE_CONFIG.copyrightText}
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
