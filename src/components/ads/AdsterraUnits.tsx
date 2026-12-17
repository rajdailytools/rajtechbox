import { memo, useEffect, useMemo, useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import {
  ADSTERRA_BANNERS,
  ADSTERRA_NATIVE_BANNER,
  ADSTERRA_SMARTLINK_URL,
  ADSTERRA_SOCIAL_BAR_SRC,
  type AdsterraBannerSpec,
} from './adsterraConfig';

function buildIsolatedBannerSrcDoc(spec: AdsterraBannerSpec): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: ${spec.width}px;
    height: ${spec.height}px;
    overflow: hidden;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
<script>
  atOptions = {
    'key' : '${spec.key}',
    'format' : '${spec.format}',
    'height' : ${spec.height},
    'width' : ${spec.width},
    'params' : {}
  };
</script>
<script data-cfasync="false" src="${spec.scriptSrc}"></script>
</body>
</html>`;
}

interface AdsterraBannerProps {
  unit: AdsterraBannerSpec['id'];
  className?: string;
}

/**
 * Isolated Adsterra Banner renderer.
 * Renders each banner in its own scoped iframe document so global `atOptions`
 * never collides across simultaneous banners and exact dimensions are preserved
 * without layout shift or duplicate script execution.
 */
const AdsterraIsolatedBanner = memo(function AdsterraIsolatedBanner({
  unit,
  className = '',
}: AdsterraBannerProps) {
  const spec = ADSTERRA_BANNERS[unit];
  const srcDoc = useMemo(() => buildIsolatedBannerSrcDoc(spec), [spec]);

  return (
    <aside
      aria-label={spec.label}
      data-adsterra-unit={spec.id}
      className={`flex w-full max-w-full flex-col items-center justify-center overflow-hidden ${className}`}
    >
      <span className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
        Advertisement
      </span>
      <div
        className="flex max-w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200/70 bg-white/80 dark:border-slate-800/80 dark:bg-[#0D1E38]/70"
        style={{
          width: `${spec.width}px`,
          maxWidth: '100%',
          minHeight: `${spec.height}px`,
          height: `${spec.height}px`,
        }}
      >
        <iframe
          title={spec.label}
          srcDoc={srcDoc}
          width={spec.width}
          height={spec.height}
          scrolling="no"
          frameBorder={0}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block border-0 bg-transparent"
          style={{
            width: `${spec.width}px`,
            height: `${spec.height}px`,
            maxWidth: '100%',
          }}
        />
      </div>
    </aside>
  );
});

/** 1. Desktop Sidebar 160x300 Banner — mounts only on desktop (>= 1280px) */
export function AdsterraBanner160x300({ className = '' }: { className?: string }) {
  const isDesktopSidebar = useMediaQuery('(min-width: 1280px)');
  if (!isDesktopSidebar) return null;
  return <AdsterraIsolatedBanner unit="160x300" className={className} />;
}

/** 2. Long Desktop Sidebar 160x600 Banner — mounts only on desktop (>= 1280px) */
export function AdsterraBanner160x600({ className = '' }: { className?: string }) {
  const isDesktopSidebar = useMediaQuery('(min-width: 1280px)');
  if (!isDesktopSidebar) return null;
  return <AdsterraIsolatedBanner unit="160x600" className={className} />;
}

/** 3. Content 300x250 Banner — fits desktop and mobile cleanly */
export function AdsterraBanner300x250({ className = '' }: { className?: string }) {
  return <AdsterraIsolatedBanner unit="300x250" className={className} />;
}

/** 4. Mobile-Friendly 320x50 Banner — mounts only on mobile (< 768px), prevents horizontal overflow */
export function AdsterraBanner320x50({ className = '' }: { className?: string }) {
  const isMobile = useMediaQuery('(max-width: 767px)');
  if (!isMobile) return null;
  return <AdsterraIsolatedBanner unit="320x50" className={className} />;
}

/** 5. Desktop/Tablet Horizontal 468x60 Banner — mounts when width permits (>= 768px, or 768–1023px when paired with 728x90) */
export function AdsterraBanner468x60({
  className = '',
  tabletOnly = false,
}: {
  className?: string;
  tabletOnly?: boolean;
}) {
  const query = tabletOnly
    ? '(min-width: 768px) and (max-width: 1023px)'
    : '(min-width: 768px)';
  const matches = useMediaQuery(query);
  if (!matches) return null;
  return <AdsterraIsolatedBanner unit="468x60" className={className} />;
}

/** 6. Wide Desktop 728x90 Leaderboard Banner — mounts only on wide desktop screens (>= 1024px) */
export function AdsterraBanner728x90({ className = '' }: { className?: string }) {
  const isWideDesktop = useMediaQuery('(min-width: 1024px)');
  if (!isWideDesktop) return null;
  return <AdsterraIsolatedBanner unit="728x90" className={className} />;
}

/**
 * 6. Adsterra Native Banner
 * Preserves exact container ID `container-c7ac9195c64f2ad046c036d13ae268ac`,
 * `async`, `fetchpriority="high"`, and `data-cfasync="false"`.
 * Prevents duplicate script injection.
 */
export function AdsterraNativeBanner({ className = '' }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${ADSTERRA_NATIVE_BANNER.scriptSrc}"]`,
    );
    if (existing) {
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = ADSTERRA_NATIVE_BANNER.scriptSrc;
    script.dataset.adsterraNative = 'true';

    const parent = hostRef.current ?? document.body;
    parent.prepend(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <aside
      ref={hostRef}
      aria-label="Sponsored content"
      data-adsterra-unit="native-banner"
      className={`w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-xs dark:border-slate-800 dark:bg-[#0D1E38]/80 ${className}`}
    >
      <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
        Sponsored Recommendations
      </div>
      <div
        id={ADSTERRA_NATIVE_BANNER.containerId}
        className="min-h-[90px] w-full overflow-hidden"
      />
    </aside>
  );
}

/**
 * 7. Adsterra Smartlink
 * Optional, clearly labeled sponsored external link.
 * Never auto-redirects or triggers automatic clicks. Preserves exact URL.
 */
export function AdsterraSmartlinkCard({
  title = 'Explore Featured Developer Partner Offer',
  description = 'Optional sponsored technology partner link supporting free browser-based tools on RajTechBox.online.',
  ctaLabel = 'Visit Sponsored Partner',
  className = '',
}: {
  title?: string;
  description?: string;
  ctaLabel?: string;
  className?: string;
}) {
  return (
    <aside
      aria-label="Sponsored partner link"
      data-adsterra-unit="smartlink"
      className={`flex w-full max-w-full min-w-0 flex-col justify-between gap-4 rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#0D1E38] ${className}`}
    >
      <div className="min-w-0">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#7C3AED] dark:text-violet-400">
          Sponsored Link
        </div>
        <h3 className="mt-1 text-base font-bold text-[#172554] dark:text-white">{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {description}
        </p>
      </div>
      <a
        href={ADSTERRA_SMARTLINK_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="inline-flex w-full max-w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-[#2563EB]/30 bg-blue-50/70 px-4 py-2.5 text-xs font-bold text-[#2563EB] transition hover:bg-[#2563EB] hover:text-white sm:w-auto dark:border-[#06B6D4]/40 dark:bg-[#13294B] dark:text-[#06B6D4] dark:hover:bg-[#06B6D4] dark:hover:text-[#071426]"
      >
        <span>{ctaLabel}</span>
        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
      </a>
    </aside>
  );
}

declare global {
  interface Window {
    __rajtechboxAdsterraSocialBarLoaded?: boolean;
  }
}

/**
 * 8. Adsterra Social Bar
 * Global layout script — executes strictly once per session with duplicate guard
 * and exact `data-cfasync="false"` attribute.
 */
export function AdsterraSocialBar() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (
      window.__rajtechboxAdsterraSocialBarLoaded ||
      document.querySelector(`script[src="${ADSTERRA_SOCIAL_BAR_SRC}"]`)
    ) {
      return;
    }

    window.__rajtechboxAdsterraSocialBarLoaded = true;
    const script = document.createElement('script');
    script.setAttribute('data-cfasync', 'false');
    script.src = ADSTERRA_SOCIAL_BAR_SRC;
    script.async = true;
    script.dataset.adsterraSocialBar = 'true';
    document.body.appendChild(script);
  }, []);

  return null;
}
