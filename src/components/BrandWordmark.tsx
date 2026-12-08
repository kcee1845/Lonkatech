import { useId } from 'react';

interface BrandWordmarkProps {
  variant?: 'onLight' | 'onDark';
  showMark?: boolean;
  className?: string;
}

const HEX_SPHERE_PATH =
  'M31.9,21.1L27.6,26.0L22.2,26.0L22.4,21.1L27.4,17.0L31.4,17.0Z ' +
  'M27.8,40.4L23.4,46.9L16.4,46.9L14.4,40.4L19.2,34.2L25.4,34.2Z ' +
  'M26.3,64.0L22.6,71.0L15.3,71.0L11.6,64.0L15.3,57.0L22.6,57.0Z ' +
  'M27.8,87.6L25.4,93.8L19.2,93.8L14.4,87.6L16.4,81.1L23.4,81.1Z ' +
  'M31.9,106.9L31.4,111.0L27.4,111.0L22.4,106.9L22.2,102.0L27.6,102.0Z ' +
  'M47.1,29.9L44.1,35.8L37.1,35.8L34.3,29.9L37.9,24.6L43.7,24.6Z ' +
  'M48.3,51.9L44.4,58.8L36.3,58.8L32.5,51.9L36.6,45.1L44.3,45.1Z ' +
  'M48.3,76.1L44.3,82.9L36.6,82.9L32.5,76.1L36.3,69.2L44.4,69.2Z ' +
  'M47.1,98.1L43.7,103.4L37.9,103.4L34.3,98.1L37.1,92.2L44.1,92.2Z ' +
  'M59.8,21.1L59.6,26.0L54.1,26.0L50.0,21.1L50.9,17.0L55.0,17.0Z ' +
  'M67.0,40.4L64.8,46.9L57.6,46.9L53.3,40.4L55.9,34.2L62.3,34.2Z ' +
  'M69.6,64.0L65.8,71.0L58.3,71.0L54.5,64.0L58.3,57.0L65.8,57.0Z ' +
  'M67.0,87.6L62.3,93.8L55.9,93.8L53.3,87.6L57.6,81.1L64.8,81.1Z ' +
  'M59.8,106.9L55.0,111.0L50.9,111.0L50.0,106.9L54.1,102.0L59.6,102.0Z ' +
  'M77.2,29.9L78.1,35.8L73.1,35.8L68.0,29.9L67.6,24.6L71.7,24.6Z ' +
  'M85.3,51.9L83.6,58.8L77.8,58.8L74.0,51.9L75.9,45.1L81.3,45.1Z ' +
  'M85.3,76.1L81.3,82.9L75.9,82.9L74.0,76.1L77.8,69.2L83.6,69.2Z ' +
  'M77.2,98.1L71.7,103.4L67.6,103.4L68.0,98.1L73.1,92.2L78.1,92.2Z ' +
  'M91.1,40.4L92.5,46.9L89.4,46.9L85.4,40.4L84.2,34.2L86.9,34.2Z ' +
  'M96.2,64.0L94.6,71.0L91.4,71.0L89.8,64.0L91.4,57.0L94.6,57.0Z ' +
  'M91.1,87.6L86.9,93.8L84.2,93.8L85.4,87.6L89.4,81.1L92.5,81.1Z';

const HEX_BRIDGES_PATH =
  'M27.0,21.1L40.7,29.9 M18.7,64.0L40.4,76.1 M18.7,64.0L40.4,51.9 M27.0,106.9L40.7,98.1 ' +
  'M40.7,29.9L60.4,40.4 M40.7,29.9L55.0,21.1 M40.4,51.9L62.3,64.0 M40.4,51.9L60.4,40.4 ' +
  'M40.4,51.9L40.7,29.9 M40.4,76.1L60.4,87.6 M40.4,76.1L62.3,64.0 M40.4,76.1L40.4,51.9 ' +
  'M40.7,98.1L55.0,106.9 M40.7,98.1L60.4,87.6 M40.7,98.1L40.4,76.1 M55.0,21.1L72.9,29.9 ' +
  'M60.4,40.4L80.0,51.9 M60.4,40.4L72.9,29.9 M60.4,40.4L55.0,21.1 M62.3,64.0L80.0,76.1 ' +
  'M62.3,64.0L80.0,51.9 M62.3,64.0L60.4,40.4 M60.4,87.6L72.9,98.1 M60.4,87.6L80.0,76.1 ' +
  'M60.4,87.6L62.3,64.0 M55.0,106.9L72.9,98.1 M55.0,106.9L60.4,87.6 M80.0,51.9L72.9,29.9 ' +
  'M80.0,76.1L80.0,51.9 M72.9,98.1L80.0,76.1';

export function BrandWordmark({
  variant = 'onLight',
  showMark = true,
  className = '',
}: BrandWordmarkProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `lonka-grad-${uid}`;
  const maskId = `lonka-mask-${uid}`;
  const isDark = variant === 'onDark';

  return (
    <span
      className={`inline-flex items-center gap-2.5 font-extrabold tracking-tight whitespace-nowrap shrink-0 select-none ${className}`}
      style={{ fontFamily: '"M PLUS Rounded 1c", "Plus Jakarta Sans", ui-rounded, sans-serif' }}
    >
      {showMark && (
        <svg
          width="38"
          height="38"
          viewBox="6 10 96 108"
          fill="none"
          aria-hidden="true"
          className="h-9 w-9 shrink-0"
        >
          <defs>
            <linearGradient id={gradId} x1="10" y1="64" x2="96" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={isDark ? '#FF3333' : '#DC0000'} />
              <stop offset="52%" stopColor={isDark ? '#D84848' : '#96171A'} />
              <stop offset="100%" stopColor={isDark ? '#E5E7EB' : '#3D4043'} />
            </linearGradient>
            <mask id={maskId}>
              <rect x="0" y="0" width="128" height="128" fill="#FFFFFF" />
              <path d={HEX_SPHERE_PATH} fill="#000000" stroke="#000000" strokeWidth="1.2" />
            </mask>
          </defs>
          <path
            d={HEX_BRIDGES_PATH}
            stroke={`url(#${gradId})`}
            strokeWidth="4.6"
            strokeLinecap="round"
            mask={`url(#${maskId})`}
          />
          <path
            d={HEX_SPHERE_PATH}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="4.4"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <span className="inline-flex items-baseline text-[1.3em] leading-none tracking-[-0.02em]">
        <span className={isDark ? 'text-white' : 'text-[#3D4043]'}>Lonka</span>
        <span className={isDark ? 'text-[#FF3B3B]' : 'text-[#DC0000]'}>tech</span>
      </span>
    </span>
  );
}
