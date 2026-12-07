import React, { useEffect, useState } from 'react';

export const HearthLogoMark: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect width="64" height="64" rx="16" fill="#0D0D0D" />
    <path
      d="M17 16 V48 M47 16 V48 M17 31 C22 25.5, 42 25.5, 47 31"
      fill="none"
      stroke="#ECECE7"
      strokeWidth="6.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M32 36.5 C34.8 39.8, 35.4 43.8, 32 46.5 C28.6 43.8, 29.2 39.8, 32 36.5 Z"
      fill="#ECECE7"
      className="hearth-flame-pulse"
    />
  </svg>
);

export const Preloader: React.FC = () => {
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const fadeDelay = prefersReduced ? 120 : 1050;
    const unmountDelay = prefersReduced ? 320 : 1500;

    const fadeTimer = window.setTimeout(() => setExiting(true), fadeDelay);
    const removeTimer = window.setTimeout(() => setMounted(false), unmountDelay);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-label="Loading Hearth & Hollow Winter"
      className={`fixed inset-0 z-50 bg-[#ECECE7] flex flex-col items-center justify-center px-6 select-none transition-all duration-400 ease-out ${
        exiting ? 'opacity-0 pointer-events-none scale-[1.01]' : 'opacity-100 scale-100'
      }`}
    >
      <div className="flex flex-col items-center">
        {/* Vector Orbit Stitch + Hearth Logo Emblem */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg
            viewBox="0 0 112 112"
            className="absolute inset-0 w-full h-full hearth-spin-slow"
            aria-hidden="true"
          >
            {/* Dashed winter wool stitch orbit */}
            <circle
              cx="56"
              cy="56"
              r="50"
              fill="none"
              stroke="#0D0D0D"
              strokeWidth="2"
              strokeDasharray="10 8"
              strokeLinecap="round"
              opacity="0.22"
            />
            {/* Minimal vector directional accent */}
            <circle cx="56" cy="6" r="3" fill="#0D0D0D" />
          </svg>

          <div className="hearth-float-emblem">
            <HearthLogoMark className="w-16 h-16 shadow-[0_10px_24px_rgba(13,13,13,0.12)]" />
          </div>
        </div>

        {/* Clean Vector Wordmark */}
        <div className="font-display text-[28px] sm:text-[32px] font-bold tracking-[0.06em] text-[#0D0D0D] mt-5 leading-none">
          HEARTH
        </div>

        {/* Minimalist Hairline Progress Track */}
        <div className="w-36 h-[3px] bg-[#0D0D0D]/12 rounded-full overflow-hidden mt-4">
          <div className="h-full bg-[#0D0D0D] rounded-full hearth-progress-fill" />
        </div>
      </div>
    </div>
  );
};
