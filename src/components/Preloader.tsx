import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      setProgress(100);
      const quickTimer = window.setTimeout(() => {
        setIsVisible(false);
        onComplete();
      }, 150);
      return () => window.clearTimeout(quickTimer);
    }

    let cancelled = false;
    let current = 12;
    setProgress(current);

    const updateProgress = (target: number) => {
      if (cancelled) return;
      current = Math.max(current, target);
      setProgress(current);
    };

    const waitForWindowLoad = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') {
        resolve();
      } else {
        window.addEventListener('load', () => resolve(), { once: true });
      }
    });

    const waitForFonts =
      'fonts' in document
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    const waitForHeroPhoto = new Promise<void>((resolve) => {
      const img = new Image();
      img.src = '/images/aravind-profile.jpg';
      if (img.complete) {
        resolve();
      } else {
        img.onload = () => resolve();
        img.onerror = () => resolve();
      }
    });

    const progressTicker = window.setInterval(() => {
      if (current < 88) {
        current = Math.min(88, current + 9);
        setProgress(current);
      }
    }, 65);

    Promise.all([
      waitForFonts.then(() => updateProgress(55)),
      waitForHeroPhoto.then(() => updateProgress(78)),
      waitForWindowLoad.then(() => updateProgress(94)),
    ]).then(() => {
      if (cancelled) return;
      window.clearInterval(progressTicker);
      setProgress(100);
      window.setTimeout(() => {
        if (!cancelled) {
          setIsVisible(false);
          onComplete();
        }
      }, 280);
    });

    return () => {
      cancelled = true;
      window.clearInterval(progressTicker);
    };
  }, [onComplete, prefersReducedMotion]);

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReducedMotion ? 0.15 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6"
          role="status"
          aria-live="polite"
          aria-label="Loading Aravind R Portfolio"
        >
          {/* Subtle red atmospheric glow */}
          <div
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#FF2020]/8 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-center">
            {/* Circular Progress + Animated AR Monogram */}
            <div className="relative flex h-32 w-32 items-center justify-center">
              <svg
                className="absolute inset-0 h-full w-full -rotate-90"
                viewBox="0 0 120 120"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="none"
                  stroke="#E5E5E5"
                  strokeWidth="3"
                />
                <circle
                  cx="60"
                  cy="60"
                  r={radius}
                  fill="none"
                  stroke="#D50000"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-[stroke-dashoffset] duration-150 ease-out"
                />
              </svg>

              {/* Animated AR Monogram */}
              <svg
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12"
                aria-hidden="true"
              >
                <motion.path
                  d="M7 30L14.2 10H17.2L20.5 19.5"
                  stroke="#111111"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                />
                <motion.path
                  d="M10.2 23H18.4"
                  stroke="#D50000"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.35, delay: 0.12, ease: 'easeOut' }}
                />
                <motion.path
                  d="M21.5 30V10H27.8C30.8 10 32.8 11.8 32.8 14.6C32.8 17.4 30.8 19.2 27.8 19.2H21.5"
                  stroke="#D50000"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
                />
                <motion.path
                  d="M27.2 19.2L33 30"
                  stroke="#111111"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.35, delay: 0.2, ease: 'easeOut' }}
                />
              </svg>
            </div>

            <div className="mt-6 text-center">
              <p className="font-heading text-lg font-bold tracking-[0.22em] text-[#111111]">
                ARAVIND R
              </p>
              <p className="mt-2 font-mono text-[11px] font-medium tracking-[0.18em] text-[#D50000]">
                BUILDING IDEAS. ENGINEERING THE FUTURE.
              </p>
            </div>

            {/* Minimal progress bar & numeric readout */}
            <div className="mt-5 flex w-48 items-center gap-3">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#F5F5F5]">
                <div
                  className="h-full rounded-full bg-[#D50000] transition-[width] duration-150 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="w-9 text-right font-mono text-[11px] font-medium text-[#666666]">
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
