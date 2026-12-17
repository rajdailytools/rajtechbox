import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  asLink?: boolean;
}

export function BrandLogo({ size = 'md', asLink = true }: BrandLogoProps) {
  const iconBoxClass =
    size === 'sm'
      ? 'h-8 w-8 rounded-lg'
      : size === 'lg'
        ? 'h-10 w-10 rounded-xl sm:h-11 sm:w-11'
        : 'h-8 w-8 rounded-xl sm:h-9 sm:w-9';
  const textClass =
    size === 'sm'
      ? 'text-base sm:text-lg'
      : size === 'lg'
        ? 'text-xl sm:text-2xl'
        : 'text-lg sm:text-xl';

  const content = (
    <span className="inline-flex min-w-0 shrink-0 items-center gap-2 whitespace-nowrap sm:gap-2.5">
      <span
        className={`flex shrink-0 items-center justify-center bg-gradient-to-br from-[#2563EB] via-[#06B6D4] to-[#7C3AED] text-white shadow-sm ${iconBoxClass}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 5.5V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5v1" />
          <rect x="3" y="6" width="18" height="14" rx="3" />
          <path d="M9.5 11.5L7.5 13.5l2 2" />
          <path d="M14.5 11.5l2 2-2 2" />
          <path d="M12.6 10.8l-1.2 5.4" />
        </svg>
      </span>
      <span className={`font-extrabold tracking-tight ${textClass}`}>
        <span className="text-[#172554] dark:text-white">{SITE_CONFIG.brandPrefix}</span>
        <span className="text-[#2563EB] dark:text-[#06B6D4]">{SITE_CONFIG.brandAccent}</span>
      </span>
    </span>
  );

  if (!asLink) return content;

  return (
    <Link to="/" className="inline-flex min-w-0 shrink-0 items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]">
      {content}
    </Link>
  );
}
