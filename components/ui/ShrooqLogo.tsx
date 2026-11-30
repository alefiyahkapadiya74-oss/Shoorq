'use client';

interface ShrooqLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'full';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showAddress?: boolean;
}

export default function ShrooqLogo({
  className = '',
  variant = 'dark',
  size = 'md',
  showAddress = false,
}: ShrooqLogoProps) {
  const sizeMap = {
    sm: { title: 'text-sm', arabic: 'text-xs', rule: 'h-4' },
    md: { title: 'text-lg', arabic: 'text-sm', rule: 'h-5' },
    lg: { title: 'text-2xl', arabic: 'text-base', rule: 'h-7' },
    xl: { title: 'text-4xl', arabic: 'text-xl', rule: 'h-9' },
  };

  const currentSize = sizeMap[size];
  const isDarkText = variant === 'dark';

  const textColor = isDarkText ? '#222831' : '#FAFAF7';
  const arabicColor = isDarkText ? '#2F5D62' : '#7FAE9A';
  const ruleColor = isDarkText ? 'rgba(47, 93, 98, 0.25)' : 'rgba(127, 174, 154, 0.35)';

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <div className="flex items-center gap-3">
        <span
          className={`font-black tracking-[0.28em] uppercase leading-none ${currentSize.title}`}
          style={{ color: textColor, fontFamily: 'var(--font-manrope, sans-serif)' }}
        >
          SHROOQ
        </span>

        <span
          className={`w-px ${currentSize.rule} flex-shrink-0`}
          style={{ background: ruleColor }}
          aria-hidden="true"
        />

        <span
          className={`font-semibold tracking-normal leading-none ${currentSize.arabic}`}
          style={{ color: arabicColor, fontFamily: 'var(--font-cairo, serif)' }}
        >
          شروق
        </span>
      </div>

      {showAddress && (
        <span
          className="text-[0.6rem] font-mono tracking-wider mt-1.5 pt-1.5 border-t"
          style={{
            color: isDarkText ? 'rgba(34,40,49,0.55)' : 'rgba(250,250,247,0.5)',
            borderColor: isDarkText ? 'rgba(47,93,98,0.14)' : 'rgba(127,174,154,0.2)',
          }}
        >
          P.O. Box: 235358 · Dubai, U.A.E
        </span>
      )}
    </div>
  );
}
