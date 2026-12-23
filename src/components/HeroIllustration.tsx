/**
 * Layered 3D SVG + CSS Hero Illustration depicting laptop, smartphone, tablet,
 * smartwatch, headphones, earbuds, and calculator in the Bronze + Lavender palette.
 * Uses GPU-only transform float animations and zero overflow on mobile.
 */
export function HeroIllustration() {
  return (
    <div
      className="relative mx-auto w-full max-w-[460px] select-none overflow-hidden rounded-3xl p-2 sm:p-4"
      aria-label="3D illustration of laptop, smartphone, tablet, smartwatch, headphones, and calculator"
      role="img"
    >
      {/* Glowing champagne + lavender halo */}
      <div
        className="pointer-events-none absolute inset-4 rounded-full opacity-75 blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 45% 42%, rgba(185,154,247,0.55) 0%, rgba(245,214,166,0.45) 48%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 460 320"
        className="relative z-10 h-auto w-full drop-shadow-[0_18px_28px_rgba(36,24,59,0.16)]"
        fill="none"
      >
        <defs>
          <linearGradient id="h-platform" x1="40" y1="265" x2="420" y2="265" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E6D5FF" />
            <stop offset="0.5" stopColor="#FFF5E6" />
            <stop offset="1" stopColor="#E2BE9C" />
          </linearGradient>
          <linearGradient id="h-lap-screen" x1="120" y1="55" x2="310" y2="195" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F1E9FF" />
            <stop offset="0.45" stopColor="#B99AF7" />
            <stop offset="1" stopColor="#5D35A8" />
          </linearGradient>
          <linearGradient id="h-lap-body" x1="100" y1="200" x2="325" y2="235" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F5EEFF" />
            <stop offset="0.55" stopColor="#C88962" />
            <stop offset="1" stopColor="#713A24" />
          </linearGradient>
          <linearGradient id="h-phone-scr" x1="305" y1="68" x2="395" y2="235" gradientUnits="userSpaceOnUse">
            <stop stopColor="#DFCAFF" />
            <stop offset="0.5" stopColor="#7652C8" />
            <stop offset="1" stopColor="#3B1E6E" />
          </linearGradient>
          <linearGradient id="h-bronze" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#F5D6A6" />
            <stop offset="0.45" stopColor="#C88962" />
            <stop offset="1" stopColor="#713A24" />
          </linearGradient>
          <linearGradient id="h-lav" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#E6D8FF" />
            <stop offset="0.55" stopColor="#9570E2" />
            <stop offset="1" stopColor="#58349D" />
          </linearGradient>
        </defs>

        {/* Pedestal / Base shadows */}
        <ellipse cx="235" cy="272" rx="185" ry="26" fill="url(#h-platform)" stroke="#F5D6A6" strokeWidth="2" />
        <ellipse cx="235" cy="278" rx="170" ry="18" fill="#7652C8" fillOpacity="0.1" />

        {/* Back Tablet card */}
        <g className="animate-rtb-float-alt">
          <rect x="64" y="92" width="84" height="114" rx="12" fill="url(#h-bronze)" stroke="#FFF2DD" strokeWidth="2" transform="rotate(-10 64 92)" />
          <rect x="70" y="98" width="72" height="102" rx="8" fill="#2B1A4A" transform="rotate(-10 64 92)" />
          <rect x="76" y="108" width="60" height="30" rx="5" fill="#B99AF7" fillOpacity="0.7" transform="rotate(-10 64 92)" />
          <rect x="76" y="145" width="27" height="20" rx="4" fill="#F5D6A6" fillOpacity="0.85" transform="rotate(-10 64 92)" />
          <rect x="109" y="145" width="27" height="20" rx="4" fill="#C88962" fillOpacity="0.85" transform="rotate(-10 64 92)" />
        </g>

        {/* Center Modern 3D Laptop */}
        <g className="animate-rtb-float">
          <rect x="122" y="56" width="198" height="140" rx="14" fill="url(#h-bronze)" stroke="#FFF5E6" strokeWidth="2.5" />
          <rect x="130" y="64" width="182" height="124" rx="9" fill="#1F1238" />
          <rect x="135" y="69" width="172" height="114" rx="6" fill="url(#h-lap-screen)" />
          {/* Screen glossy wave */}
          <path d="M135 128 C178 90, 232 152, 307 104 L307 183 L135 183 Z" fill="#FFFFFF" fillOpacity="0.22" />
          <path d="M135 148 C185 112, 240 165, 307 126 L307 183 L135 183 Z" fill="#713A24" fillOpacity="0.25" />
          {/* Mini UI inside laptop */}
          <rect x="148" y="84" width="68" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="148" y="102" width="44" height="32" rx="6" fill="#FFFFFF" fillOpacity="0.72" />
          <rect x="200" y="102" width="44" height="32" rx="6" fill="#F5D6A6" fillOpacity="0.8" />
          <rect x="252" y="102" width="40" height="32" rx="6" fill="#FFFFFF" fillOpacity="0.58" />
          {/* Keyboard base */}
          <path d="M98 202 H344 L362 246 C364 252 359 258 353 258 H89 C83 258 78 252 80 246 Z" fill="url(#h-lap-body)" stroke="#FFF2DD" strokeWidth="1.5" />
          <path d="M126 210 H316 L326 234 H116 Z" fill="#2B1A4A" fillOpacity="0.35" />
          <rect x="192" y="239" width="58" height="13" rx="3" fill="#FFF7EB" fillOpacity="0.55" />
        </g>

        {/* Right Modern Smartphone */}
        <g className="animate-rtb-float-alt">
          <rect x="314" y="64" width="90" height="176" rx="18" fill="url(#h-bronze)" stroke="#FFF5E6" strokeWidth="2.5" />
          <rect x="320" y="70" width="78" height="164" rx="13" fill="#1E1236" />
          <rect x="323" y="73" width="72" height="158" rx="11" fill="url(#h-phone-scr)" />
          <rect x="345" y="78" width="28" height="6" rx="3" fill="#1A102E" />
          <path d="M323 145 C348 118, 368 175, 395 130 L395 231 L323 231 Z" fill="#F5D6A6" fillOpacity="0.28" />
          <rect x="333" y="102" width="52" height="26" rx="6" fill="#FFFFFF" fillOpacity="0.82" />
          <circle cx="344" cy="146" r="9" fill="#F5D6A6" />
          <circle cx="372" cy="146" r="9" fill="#B99AF7" />
          <circle cx="344" cy="172" r="9" fill="#C88962" />
          <circle cx="372" cy="172" r="9" fill="#FFFFFF" fillOpacity="0.85" />
        </g>

        {/* Front Left Smartwatch */}
        <g className="animate-rtb-float">
          <rect x="64" y="176" width="24" height="82" rx="8" fill="#C88962" stroke="#F5D6A6" strokeWidth="1.5" />
          <rect x="47" y="191" width="58" height="58" rx="16" fill="url(#h-bronze)" stroke="#FFF5E6" strokeWidth="2" />
          <rect x="53" y="197" width="46" height="46" rx="12" fill="#211338" />
          <text x="76" y="218" textAnchor="middle" fill="#F5D6A6" fontSize="12" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">10</text>
          <text x="76" y="232" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">08</text>
        </g>

        {/* Front Center-Right 3D Calculator */}
        <g className="animate-rtb-float-alt">
          <rect x="218" y="196" width="76" height="82" rx="14" fill="url(#h-lav)" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="228" y="206" width="56" height="20" rx="5" fill="#1F1238" />
          <text x="278" y="220" textAnchor="end" fill="#F5D6A6" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace">128.5</text>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={229 + c * 19}
                y={233 + r * 13}
                width="14"
                height="9"
                rx="3"
                fill={c === 2 ? '#F5D6A6' : '#FFFFFF'}
                fillOpacity={c === 2 ? 0.96 : 0.85}
              />
            )),
          )}
        </g>

        {/* Floating Mini Tech Badges */}
        <g className="animate-rtb-float">
          <circle cx="110" cy="52" r="18" fill="url(#h-lav)" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M104 52h12M110 46v12" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </g>
        <g className="animate-rtb-float-alt">
          <circle cx="316" cy="36" r="15" fill="url(#h-bronze)" stroke="#FFF5E6" strokeWidth="2" />
          <path d="M310 38a6 6 0 0 1 12 0" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="316" cy="40" r="1.8" fill="#FFFFFF" />
        </g>
        <g className="animate-rtb-float">
          <circle cx="418" cy="112" r="14" fill="url(#h-lav)" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M412 112l4 4 8-8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}
