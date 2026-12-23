interface CountryFlagProps {
  code: string;
  className?: string;
}

/**
 * Crisp inline SVG flags for all 10 supported countries so they render cleanly
 * across Windows, Linux, Android, and macOS (never as fallback letter codes).
 */
export function CountryFlag({ code, className = 'h-6 w-9' }: CountryFlagProps) {
  const upper = code.toUpperCase();
  const baseClass = `inline-block shrink-0 overflow-hidden rounded-md shadow-xs ring-1 ring-black/10 ${className}`;

  switch (upper) {
    case 'IN':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="36" height="8" fill="#FF9933" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#138808" />
          <circle cx="18" cy="12" r="2.8" fill="none" stroke="#000080" strokeWidth="0.9" />
          <circle cx="18" cy="12" r="0.8" fill="#000080" />
        </svg>
      );
    case 'US':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          {[0, 4, 8, 12, 16, 20].map((y) => (
            <rect key={y} y={y} width="36" height="2" fill="#B22234" />
          ))}
          <rect y="22" width="36" height="2" fill="#B22234" />
          <rect width="15" height="12.8" fill="#3C3B6E" />
          <g fill="#FFFFFF">
            <circle cx="3" cy="3" r="0.8" /><circle cx="7.5" cy="3" r="0.8" /><circle cx="12" cy="3" r="0.8" />
            <circle cx="5.2" cy="6.4" r="0.8" /><circle cx="9.8" cy="6.4" r="0.8" />
            <circle cx="3" cy="9.8" r="0.8" /><circle cx="7.5" cy="9.8" r="0.8" /><circle cx="12" cy="9.8" r="0.8" />
          </g>
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#FFFFFF" strokeWidth="4.2" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#C8102E" strokeWidth="2" />
          <path d="M18 0V24M0 12H36" stroke="#FFFFFF" strokeWidth="6.4" />
          <path d="M18 0V24M0 12H36" stroke="#C8102E" strokeWidth="3.6" />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="9" height="24" fill="#FF0000" />
          <rect x="9" width="18" height="24" fill="#FFFFFF" />
          <rect x="27" width="9" height="24" fill="#FF0000" />
          <path d="M18 5.2l1.2 3.1 2.2-.8-.8 2.4 2.4 1.3-2.6 1.5.5 2-2.2-.4V18h-1.4v-3.7l-2.2.4.5-2-2.6-1.5 2.4-1.3-.8-2.4 2.2.8L18 5.2z" fill="#FF0000" />
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="36" height="24" fill="#00008B" />
          <g>
            <path d="M0 0L16 11M16 0L0 11" stroke="#FFFFFF" strokeWidth="2.4" />
            <path d="M0 0L16 11M16 0L0 11" stroke="#FF0000" strokeWidth="1" />
            <path d="M8 0V11M0 5.5H16" stroke="#FFFFFF" strokeWidth="3.4" />
            <path d="M8 0V11M0 5.5H16" stroke="#FF0000" strokeWidth="1.8" />
          </g>
          <g fill="#FFFFFF">
            <circle cx="8" cy="17.5" r="2" />
            <circle cx="27" cy="6.5" r="1.2" />
            <circle cx="31.5" cy="10.5" r="1.2" />
            <circle cx="27" cy="14" r="1.2" />
            <circle cx="22.5" cy="11.5" r="1.2" />
            <circle cx="29" cy="18" r="1" />
          </g>
        </svg>
      );
    case 'DE':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="36" height="8" fill="#111111" />
          <rect y="8" width="36" height="8" fill="#DD0000" />
          <rect y="16" width="36" height="8" fill="#FFCE00" />
        </svg>
      );
    case 'FR':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="12" height="24" fill="#0055A4" />
          <rect x="12" width="12" height="24" fill="#FFFFFF" />
          <rect x="24" width="12" height="24" fill="#EF4135" />
        </svg>
      );
    case 'AE':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect x="9" width="27" height="8" fill="#00732F" />
          <rect x="9" y="8" width="27" height="8" fill="#FFFFFF" />
          <rect x="9" y="16" width="27" height="8" fill="#000000" />
          <rect width="9" height="24" fill="#FF0000" />
        </svg>
      );
    case 'SG':
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="36" height="12" fill="#EF3340" />
          <rect y="12" width="36" height="12" fill="#FFFFFF" />
          <circle cx="9.2" cy="6" r="3.8" fill="#FFFFFF" />
          <circle cx="10.8" cy="6" r="3.4" fill="#EF3340" />
          <g fill="#FFFFFF">
            <circle cx="12.6" cy="4.2" r="0.7" />
            <circle cx="14.5" cy="5.5" r="0.7" />
            <circle cx="13.8" cy="7.8" r="0.7" />
            <circle cx="11.6" cy="7.8" r="0.7" />
            <circle cx="11" cy="5.5" r="0.7" />
          </g>
        </svg>
      );
    case 'JP':
    default:
      return (
        <svg viewBox="0 0 36 24" className={baseClass} aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="6" fill="#BC002D" />
        </svg>
      );
  }
}
