export function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle geometric polygon network */}
      <svg
        className="absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 1240 540"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="lonkaGridFade" x1="0" y1="0" x2="1240" y2="540" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DC0000" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#DC0000" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <polygon points="80,40 310,120 190,290" stroke="url(#lonkaGridFade)" strokeWidth="1" />
        <polygon points="310,120 560,60 440,260" stroke="url(#lonkaGridFade)" strokeWidth="1" />
        <polygon points="190,290 440,260 330,450" stroke="url(#lonkaGridFade)" strokeWidth="1" />
        <polygon points="780,70 1040,140 910,310" stroke="url(#lonkaGridFade)" strokeWidth="1" />
        <polygon points="1040,140 1200,320 910,310" stroke="url(#lonkaGridFade)" strokeWidth="1" />
        <polygon points="910,310 1120,480 760,440" stroke="url(#lonkaGridFade)" strokeWidth="1" />
        <line x1="440" y1="260" x2="780" y2="70" stroke="url(#lonkaGridFade)" strokeWidth="0.9" />
        <line x1="440" y1="260" x2="910" y2="310" stroke="url(#lonkaGridFade)" strokeWidth="0.9" />
        <circle cx="80" cy="40" r="3.5" fill="#DC0000" fillOpacity="0.8" />
        <circle cx="310" cy="120" r="4" fill="#DC0000" fillOpacity="0.6" />
        <circle cx="190" cy="290" r="3" fill="#FFFFFF" fillOpacity="0.4" />
        <circle cx="440" cy="260" r="3.5" fill="#DC0000" fillOpacity="0.65" />
        <circle cx="780" cy="70" r="3.5" fill="#FFFFFF" fillOpacity="0.45" />
        <circle cx="1040" cy="140" r="4" fill="#DC0000" fillOpacity="0.8" />
        <circle cx="910" cy="310" r="3.5" fill="#DC0000" fillOpacity="0.6" />
      </svg>

      {/* Crimson red angular corner accents */}
      <svg
        className="absolute -top-6 -right-6 h-48 w-48 sm:h-64 sm:w-64 opacity-80"
        viewBox="0 0 240 240"
        fill="none"
      >
        <path d="M240 0L128 0L240 112V0Z" fill="#DC0000" fillOpacity="0.22" />
        <path d="M240 0L178 0L240 62V0Z" fill="#DC0000" fillOpacity="0.35" />
      </svg>

      <svg
        className="absolute -bottom-6 -left-6 h-40 w-40 sm:h-52 sm:w-52 opacity-75"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path d="M0 200L110 200L0 90V200Z" fill="#DC0000" fillOpacity="0.18" />
        <path d="M0 200L60 200L0 140V200Z" fill="#DC0000" fillOpacity="0.28" />
      </svg>
    </div>
  );
}
