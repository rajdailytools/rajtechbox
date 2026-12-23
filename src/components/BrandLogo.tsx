import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig';

interface BrandLogoProps {
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg';
  asLink?: boolean;
  className?: string;
}

export function BrandLogo({
  showSubtitle = false,
  size = 'md',
  asLink = true,
  className = '',
}: BrandLogoProps) {
  const iconBox =
    size === 'sm'
      ? 'h-8 w-8 rounded-lg'
      : size === 'lg'
        ? 'h-11 w-11 rounded-xl'
        : 'h-8 w-8 rounded-xl sm:h-10 sm:w-10';

  const wordClass =
    size === 'sm'
      ? 'text-[17px]'
      : size === 'lg'
        ? 'text-2xl sm:text-[28px]'
        : 'text-[17px] min-[390px]:text-[20px] sm:text-[25px]';

  const inner = (
    <span className="inline-flex min-w-0 items-center gap-1.5 sm:gap-2.5">
      {/* 3D Bronze Laptop / Device Icon */}
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-b from-[#DF9E72] via-[#A65A2E] to-[#6E351F] shadow-md ring-1 ring-[#F5D6A6]/70 ${iconBox}`}
        style={{
          boxShadow:
            'inset 0 1px 0 rgba(255,241,218,0.65), 0 4px 10px rgba(113,58,36,0.3)',
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 28 28" className="h-[72%] w-[72%]" fill="none">
          <rect
            x="5"
            y="6"
            width="18"
            height="12"
            rx="2.2"
            fill="#FFF7EB"
            fillOpacity="0.92"
            stroke="#5D2B16"
            strokeWidth="1.2"
          />
          <rect x="7" y="8" width="14" height="8" rx="1" fill="url(#rtb-scr)" />
          <path
            d="M3 19.5C3 18.8 3.6 18.2 4.3 18.2H23.7C24.4 18.2 25 18.8 25 19.5C25 20.6 24.1 21.5 23 21.5H5C3.9 21.5 3 20.6 3 19.5Z"
            fill="#F5D6A6"
            stroke="#5D2B16"
            strokeWidth="1.1"
          />
          <defs>
            <linearGradient id="rtb-scr" x1="7" y1="8" x2="21" y2="16" gradientUnits="userSpaceOnUse">
              <stop stopColor="#B99AF7" />
              <stop offset="1" stopColor="#7652C8" />
            </linearGradient>
          </defs>
        </svg>
      </span>

      {/* Wordmark + Optional Subtitle */}
      <span className="flex min-w-0 flex-col leading-none">
        <span className={`truncate font-extrabold tracking-tight ${wordClass}`}>
          <span className="text-[#7652C8] dark:text-[#C5A9FF]">{SITE_CONFIG.brandPrefix}</span>
          <span className="text-[#A65A2E] dark:text-[#F5D6A6]">{SITE_CONFIG.brandMiddle}</span>
          <span className="text-[#7652C8] dark:text-[#C5A9FF]">{SITE_CONFIG.brandSuffix}</span>
        </span>
        {showSubtitle && (
          <span className="mt-0.5 hidden truncate text-[8.5px] font-bold tracking-[0.14em] text-[#713A24]/90 min-[410px]:block sm:text-[9.5px] dark:text-[#F5D6A6]/80">
            {SITE_CONFIG.subtitle}
          </span>
        )}
      </span>
    </span>
  );

  if (!asLink) {
    return <span className={`inline-flex min-w-0 max-w-full items-center ${className}`}>{inner}</span>;
  }

  return (
    <Link
      to="/"
      className={`inline-flex min-w-0 max-w-full items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7652C8] ${className}`}
      aria-label="RajTechBox Home"
    >
      {inner}
    </Link>
  );
}
