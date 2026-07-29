'use client';

interface ShrooqLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'full';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showAddress?: boolean;
}

export default function ShrooqLogo({
  className = '',
  variant = 'light',
  size = 'md',
  showAddress = false,
}: ShrooqLogoProps) {
  const sizeMap = {
    sm: { icon: 28, title: 'text-xs', subtitle: 'text-[0.55rem]', box: 'py-0.5' },
    md: { icon: 38, title: 'text-base', subtitle: 'text-[0.65rem]', box: 'py-1' },
    lg: { icon: 52, title: 'text-xl', subtitle: 'text-[0.75rem]', box: 'py-1.5' },
    xl: { icon: 68, title: 'text-3xl', subtitle: 'text-[0.85rem]', box: 'py-2' },
  };

  const currentSize = sizeMap[size];

  const textColor = variant === 'dark' ? '#222831' : '#FAFAF7';
  const subtitleColor = variant === 'dark' ? 'rgba(34,40,49,0.7)' : 'rgba(127,174,154,0.85)';
  const arabicColor = variant === 'dark' ? '#2F5D62' : '#7FAE9A';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Official Rose Emblem SVG */}
      <div className="relative flex-shrink-0 flex items-center justify-center">
        <svg
          width={currentSize.icon}
          height={currentSize.icon}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-md"
        >
          {/* Outer circle backdrop */}
          <circle cx="50" cy="50" r="48" fill={variant === 'dark' ? 'rgba(47,93,98,0.06)' : 'rgba(255,255,255,0.08)'} stroke={variant === 'dark' ? 'rgba(47,93,98,0.2)' : 'rgba(127,174,154,0.3)'} strokeWidth="1.5" />
          
          {/* Dual Green Leaves (Lower arc) */}
          <path
            d="M 28 65 C 20 48, 35 32, 48 42 C 38 52, 35 62, 28 65 Z"
            fill="#7FAE9A"
          />
          <path
            d="M 72 65 C 80 48, 65 32, 52 42 C 62 52, 65 62, 72 65 Z"
            fill="#2F5D62"
          />

          {/* Red Rose Spiral (Upper emblem) */}
          <circle cx="50" cy="32" r="16" fill="#C96B7C" />
          <path
            d="M 50 20 C 58 20, 62 26, 60 32 C 58 38, 50 42, 44 38 C 38 34, 40 26, 48 24 C 54 22, 56 28, 52 32 C 48 34, 46 30, 50 28"
            stroke="#FAFAF7"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col justify-center leading-none">
        {/* Arabic Brand Header */}
        <div
          className="font-bold tracking-normal font-arabic mb-0.5"
          style={{
            color: arabicColor,
            fontFamily: 'var(--font-cairo, serif)',
            fontSize: size === 'sm' ? '0.75rem' : size === 'md' ? '0.95rem' : size === 'lg' ? '1.25rem' : '1.65rem',
          }}
        >
          شــــروق
        </div>

        {/* English Brand Header */}
        <div
          className={`font-black tracking-[0.18em] uppercase ${currentSize.title}`}
          style={{ color: textColor, fontFamily: 'var(--font-manrope, sans-serif)' }}
        >
          SHROOQ
        </div>

        {/* Subtitle */}
        <div
          className={`font-semibold tracking-[0.2em] uppercase mt-0.5 ${currentSize.subtitle}`}
          style={{ color: subtitleColor }}
        >
          BUSINESS MANAGEMENT LLC
        </div>

        {showAddress && (
          <div
            className="text-[0.6rem] font-mono tracking-wider mt-1 pt-1 border-t"
            style={{
              color: variant === 'dark' ? 'rgba(34,40,49,0.5)' : 'rgba(250,250,247,0.4)',
              borderColor: variant === 'dark' ? 'rgba(34,40,49,0.1)' : 'rgba(127,174,154,0.15)',
            }}
          >
            P.O. Box: 235358 | Dubai - U.A.E
          </div>
        )}
      </div>
    </div>
  );
}
