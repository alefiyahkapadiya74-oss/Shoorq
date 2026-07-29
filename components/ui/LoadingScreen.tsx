'use client';

import { useEffect, useState } from 'react';
import ShrooqLogo from '@/components/ui/ShrooqLogo';

export default function LoadingScreen({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isHidden, setIsHidden] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    const steps = [
      { target: 30, delay: 150 },
      { target: 60, delay: 500 },
      { target: 85, delay: 900 },
      { target: 100, delay: 1200 },
    ];

    const timers: ReturnType<typeof setTimeout>[] = [];

    steps.forEach(({ target, delay }) => {
      const t = setTimeout(() => {
        setProgress(target);
      }, delay);
      timers.push(t);
    });

    const hideTimer = setTimeout(() => {
      setIsHidden(true);
      if (onComplete) onComplete();
    }, 2200);
    timers.push(hideTimer);

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  if (!isMounted) return null;

  return (
    <div
      className="loading-screen"
      style={{
        opacity: isHidden ? 0 : 1,
        visibility: isHidden ? 'hidden' : 'visible',
        pointerEvents: isHidden ? 'none' : 'all',
        transition: 'opacity 0.9s ease, visibility 0.9s ease',
      }}
      aria-hidden={isHidden}
    >
      {/* Ambient glowing orbs */}
      <div
        className="orb orb-sage animate-pulse-glow"
        style={{ width: 500, height: 500, top: '-8%', right: '-5%', opacity: 0.1 }}
      />
      <div
        className="orb orb-rose animate-pulse-glow"
        style={{ width: 300, height: 300, bottom: '-5%', left: '-6%', opacity: 0.07, animationDelay: '2s' }}
      />

      {/* Centred Brand Content */}
      <div
        className="flex flex-col items-center gap-8"
        style={{ animation: 'logo-reveal 0.8s ease-out 0.15s both' }}
      >
        {/* Official SHROOQ Logo — large version */}
        <div
          className="p-6 rounded-3xl"
          style={{
            background: 'rgba(127, 174, 154, 0.06)',
            border: '1px solid rgba(127, 174, 154, 0.18)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <ShrooqLogo variant="light" size="xl" showAddress />
        </div>

        {/* Tagline */}
        <p
          className="text-xs tracking-[0.3em] uppercase text-center"
          style={{ color: 'rgba(127, 174, 154, 0.6)' }}
        >
          Premier Corporate Services — Dubai, UAE
        </p>

        {/* Progress Bar */}
        <div className="flex flex-col items-center gap-2 w-48">
          <div className="loading-progress w-full">
            <div
              className="loading-progress-fill"
              style={{ width: `${progress}%`, transition: 'width 0.4s ease' }}
            />
          </div>
          <span
            className="text-xs font-mono tabular-nums"
            style={{ color: 'rgba(127, 174, 154, 0.45)' }}
          >
            {progress}%
          </span>
        </div>
      </div>

      {/* Bottom tagline */}
      <div
        className="absolute bottom-8 text-center"
        style={{
          color: 'rgba(250, 250, 247, 0.25)',
          fontSize: '0.65rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          animation: 'logo-reveal 0.8s ease-out 0.5s both',
        }}
      >
        P.O. Box: 235358 | Dubai — U.A.E
      </div>
    </div>
  );
}
