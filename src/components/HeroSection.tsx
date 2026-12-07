import React from 'react';
import { HeroVectorModel } from './VectorIllustrations';

interface HeroSectionProps {
  onShopNow: () => void;
  onExploreNewIn: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onShopNow, onExploreNewIn }) => {
  return (
    <section
      aria-label="Winter collection hero"
      className="relative w-full h-[540px] sm:h-[640px] lg:h-[750px] overflow-hidden bg-[radial-gradient(circle_at_50%_46%,#F3F3EE_0%,#ECECE7_62%,#E0E0DA_100%)]"
    >
      {/* Top-Left Vector Editorial Kicker */}
      <div className="absolute left-5 sm:left-10 lg:left-16 top-7 sm:top-10 lg:top-11 z-10 font-display vector-title-shadow text-[13px] sm:text-[14px] font-bold tracking-[0.2em] leading-[1.75] text-[#0D0D0D]">
        <div>WINTER</div>
        <div>THAT HOLDS</div>
        <div>YOU.</div>
        <div className="w-9 h-[3px] bg-[#0D0D0D] mt-2" />
      </div>

      {/* Oversized Cartoon Vector Wordmark Layered Cleanly Behind Hero Model */}
      <div
        aria-hidden="true"
        className="font-display vector-hero-wordmark absolute inset-x-0 top-[33%] sm:top-[29%] lg:top-[28%] text-center font-bold uppercase text-[#0D0D0D] leading-[0.86] tracking-[-0.03em] select-none z-[1] text-[clamp(4.4rem,18.5vw,16.5rem)]"
      >
        HEARTH
      </div>

      {/* Centered Transparent Cartoon Vector Full-Body Striding Model */}
      <div className="absolute inset-x-0 top-5 sm:top-6 lg:top-7 bottom-7 sm:bottom-9 lg:bottom-11 flex items-end justify-center pointer-events-none z-[2]">
        <HeroVectorModel className="max-h-full max-w-[90%]" />
      </div>

      {/* Bottom-Left CTAs */}
      <div className="absolute left-5 sm:left-10 lg:left-16 bottom-7 sm:bottom-11 lg:bottom-14 flex flex-wrap items-center gap-5 sm:gap-6 z-10">
        <button
          type="button"
          onClick={onShopNow}
          className="font-display bg-[#0D0D0D] text-[#ECECE7] border-2 border-[#0D0D0D] text-[12px] sm:text-[13px] font-semibold tracking-[0.1em] px-7 sm:px-9 py-3 sm:py-3.5 shadow-[4px_4px_0_rgba(13,13,13,0.22)] hover:-translate-y-0.5 active:translate-y-0 transition-transform"
        >
          SHOP NOW
        </button>
        <button
          type="button"
          onClick={onExploreNewIn}
          className="font-display text-[12px] font-bold tracking-[0.1em] text-[#0D0D0D] border-b-2 border-[#0D0D0D] pb-1 hover:opacity-65 transition-opacity"
        >
          EXPLORE NEW IN
        </button>
      </div>

      {/* Bottom-Right Seasonal Kicker */}
      <div className="hidden sm:block absolute right-6 sm:right-10 lg:right-16 bottom-9 lg:bottom-14 z-10 font-display vector-title-shadow text-[12px] font-bold tracking-[0.22em] leading-[1.9] text-[#0D0D0D]">
        <div>NEW</div>
        <div>COLLECTION</div>
        <div>2026</div>
        <div className="w-9 h-[3px] bg-[#0D0D0D] mt-2" />
      </div>
    </section>
  );
};
