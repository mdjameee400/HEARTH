import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface StoreFooterProps {
  onOpenUtility: (tab: 'track' | 'help' | 'app' | 'login') => void;
}

export const StoreFooter: React.FC<StoreFooterProps> = ({ onOpenUtility }) => {
  return (
    <footer className="w-full bg-white px-5 sm:px-10 lg:px-16 xl:px-20 pt-10 sm:pt-14 pb-6 text-[#0D0D0D]">
      {/* Clean Rounded Light-Grey Editorial Card */}
      <div className="bg-[#EFEFEC] rounded-[32px] sm:rounded-[44px] border border-[#0D0D0D]/8 overflow-hidden pt-10 sm:pt-14">
        {/* Clean Action Links Row */}
        <div className="px-6 sm:px-12 lg:px-16 pb-8 sm:pb-12 flex flex-wrap items-center justify-center sm:justify-end gap-8 sm:gap-12">
          <button
            type="button"
            onClick={() => onOpenUtility('track')}
            className="group text-left"
          >
            <div className="font-display text-[17px] font-semibold text-[#0D0D0D] inline-flex items-center gap-2 group-hover:opacity-75 transition-opacity">
              <span>Track Your Order</span>
              <span className="w-5 h-5 rounded-full bg-[#E5482E] text-white inline-flex items-center justify-center">
                <ArrowUpRight size={13} strokeWidth={2.4} />
              </span>
            </div>
            <div className="text-[12px] text-[#666664] mt-0.5">
              Live winter delivery status
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenUtility('help')}
            className="group text-left"
          >
            <div className="font-display text-[17px] font-semibold text-[#0D0D0D] inline-flex items-center gap-2 group-hover:opacity-75 transition-opacity">
              <span>Customer Care</span>
              <span className="w-5 h-5 rounded-full bg-[#0D0D0D] text-white inline-flex items-center justify-center">
                <ArrowUpRight size={13} strokeWidth={2.4} />
              </span>
            </div>
            <div className="text-[12px] text-[#666664] mt-0.5">
              30-day returns &amp; sizing
            </div>
          </button>
        </div>

        {/* Centered Monumental Cropped Wordmark */}
        <div
          aria-hidden="true"
          className="font-display font-bold lowercase text-[#0D0D0D] text-center tracking-[-0.045em] leading-[0.68] select-none px-4 sm:px-8 text-[clamp(5.8rem,23vw,21rem)] translate-y-[10%]"
        >
          hearth
        </div>
      </div>

      {/* Minimal Clean Bottom Strip */}
      <div className="px-4 sm:px-6 pt-5 pb-1 flex items-center justify-between gap-3 text-[11px] text-[#666664]">
        <span>Hearth ©2026</span>
        <button
          type="button"
          onClick={() => onOpenUtility('help')}
          className="hover:text-[#0D0D0D] transition-colors"
        >
          Shipping &amp; Privacy Policy
        </button>
      </div>
    </footer>
  );
};
