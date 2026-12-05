interface BrandWordmarkProps {
  variant?: 'onLight' | 'onDark';
  showMark?: boolean;
  className?: string;
}

export function BrandWordmark({
  variant = 'onLight',
  showMark = false,
  className = '',
}: BrandWordmarkProps) {
  const isDark = variant === 'onDark';

  return (
    <span
      className={`inline-flex items-center gap-2.5 font-bold tracking-tight whitespace-nowrap shrink-0 select-none ${
        isDark ? 'text-white' : 'text-[#1D1935]'
      } ${className}`}
      style={{ fontFamily: 'var(--lonka-font-display)' }}
    >
      {showMark && (
        <svg
          width="30"
          height="30"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="h-7 w-7 shrink-0"
        >
          <rect width="64" height="64" rx="16" fill={isDark ? '#292440' : '#1D1935'} />
          <path
            d="M18 18V46H34"
            stroke="#FFFFFF"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="22" r="5" fill="#159EA8" />
          <path
            d="M36 32C40.4183 32 44 28.4183 44 24"
            stroke="#159EA8"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      )}
      <span className="inline-flex items-baseline">
        <span>LONKA</span>
        <span className={isDark ? 'text-[#4CD2DC]' : 'text-[#08747D]'}>TECH</span>
      </span>
    </span>
  );
}
