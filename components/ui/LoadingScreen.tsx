'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ShrooqLogo from '@/components/ui/ShrooqLogo';

export default function LoadingScreen({ onComplete }: { onComplete?: () => void }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const start = performance.now();
    const duration = 900;
    let rafId: number;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      setVisible(false);
      onCompleteRef.current?.();
    };

    const tick = (now: number) => {
      if (finished) return;
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(finish, 150);
      }
    };

    rafId = requestAnimationFrame(tick);
    // Guaranteed fallback in case requestAnimationFrame is throttled
    const fallbackTimer = setTimeout(finish, 1300);

    return () => {
      finished = true;
      cancelAnimationFrame(rafId);
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-curtain"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center px-6"
          style={{
            background: 'linear-gradient(160deg, #FAFAF7 0%, #F0F2EE 100%)',
          }}
          aria-hidden={!visible}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-6"
          >
            <ShrooqLogo variant="dark" size="xl" />

            <div className="w-48 h-[1.5px] bg-teal/15 overflow-hidden rounded-full">
              <div
                className="h-full bg-teal transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-teal/75">
              Corporate Advisory · Dubai
            </p>
          </motion.div>

          <div className="absolute bottom-8 text-[10px] font-mono tracking-[0.24em] uppercase text-charcoal/40">
            P.O. Box: 235358 · Dubai, U.A.E
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
