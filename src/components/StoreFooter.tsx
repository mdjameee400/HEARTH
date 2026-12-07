import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CloudSnow,
  Compass,
  Instagram,
  Layers,
  Sparkles,
} from 'lucide-react';
import { CategorySlug, HEADER_NAV_CATEGORIES } from '../data/catalog';

interface StoreFooterProps {
  onSelectCategory: (cat: CategorySlug) => void;
  onExploreNewIn: () => void;
  onOpenUtility: (tab: 'track' | 'help' | 'app' | 'login') => void;
  onResetHome: () => void;
}

export const StoreFooter: React.FC<StoreFooterProps> = ({
  onSelectCategory,
  onExploreNewIn,
  onOpenUtility,
  onResetHome,
}) => {
  return (
    <footer className="bg-white px-4 sm:px-8 lg:px-10 pt-10 sm:pt-14 pb-6 text-[#0D0D0D]">
      {/* Large Rounded Architectural Editorial Surface */}
      <div className="bg-[#EFEFEC] rounded-[32px] sm:rounded-[44px] border border-[#0D0D0D]/8 overflow-hidden pt-10 sm:pt-14 lg:pt-16">
        {/* Top 4-Column Row */}
        <div className="px-6 sm:px-12 lg:px-16 pb-8 sm:pb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* Column 1: Brand Statement */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={onResetHome}
              className="text-left font-display text-[18px] sm:text-[20px] font-semibold leading-[1.32] tracking-[-0.01em] text-[#0D0D0D] max-w-[270px] hover:opacity-75 transition-opacity"
            >
              Hearth &amp; Hollow crafts winter wool &amp; merino essentials
            </button>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <div className="font-display text-[12px] font-semibold tracking-[0.04em] text-[#0D0D0D] mb-3.5">
              Explore
            </div>
            <ul className="space-y-2 text-[12px] text-[#666664]">
              {HEADER_NAV_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="hover:text-[#0D0D0D] transition-colors capitalize"
                  >
                    {cat.toLowerCase()}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onExploreNewIn}
                  className="hover:text-[#0D0D0D] transition-colors"
                >
                  New Collection
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Connect / Archive Links */}
          <div className="lg:col-span-3">
            <div className="font-display text-[12px] font-semibold tracking-[0.04em] text-[#0D0D0D] mb-3.5">
              Follow us
            </div>
            <div className="grid grid-cols-2 gap-2 max-w-[240px]">
              <button
                type="button"
                onClick={onExploreNewIn}
                className="flex items-center gap-1.5 bg-white border border-[#0D0D0D]/12 hover:border-[#0D0D0D] rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-[#0D0D0D] transition-colors"
              >
                <Sparkles size={12} strokeWidth={2} className="shrink-0" />
                <span className="truncate">@hearthwinter</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenUtility('app')}
                className="flex items-center gap-1.5 bg-white border border-[#0D0D0D]/12 hover:border-[#0D0D0D] rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-[#0D0D0D] transition-colors"
              >
                <Instagram size={12} strokeWidth={2} className="shrink-0" />
                <span className="truncate">Instagram</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('KNITWEAR')}
                className="flex items-center gap-1.5 bg-white border border-[#0D0D0D]/12 hover:border-[#0D0D0D] rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-[#0D0D0D] transition-colors"
              >
                <Layers size={12} strokeWidth={2} className="shrink-0" />
                <span className="truncate">Lookbook</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenUtility('help')}
                className="flex items-center gap-1.5 bg-white border border-[#0D0D0D]/12 hover:border-[#0D0D0D] rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-[#0D0D0D] transition-colors"
              >
                <BookOpen size={12} strokeWidth={2} className="shrink-0" />
                <span className="truncate">Wool Care</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenUtility('track')}
                className="flex items-center gap-1.5 bg-white border border-[#0D0D0D]/12 hover:border-[#0D0D0D] rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-[#0D0D0D] transition-colors"
              >
                <Compass size={12} strokeWidth={2} className="shrink-0" />
                <span className="truncate">Dispatch</span>
              </button>
            </div>
          </div>

          {/* Column 4: Direct Actions with Circular Arrow Badges */}
          <div className="lg:col-span-3 space-y-5">
            <button
              type="button"
              onClick={() => onOpenUtility('track')}
              className="group text-left block"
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
              className="group text-left block"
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
        </div>

        {/* Giant Cropped Lowercase Wordmark Anchored to Bottom Rounded Edge */}
        <div
          aria-hidden="true"
          className="font-display font-bold lowercase text-[#0D0D0D] tracking-[-0.045em] leading-[0.68] select-none px-4 sm:px-8 text-[clamp(6rem,23.5vw,21.5rem)] translate-y-[10%]"
        >
          hearth
        </div>
      </div>

      {/* Clean White Bottom Sub-Footer Metadata Strip */}
      <div className="px-4 sm:px-6 pt-5 pb-1 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#666664]">
        <div className="flex items-center gap-4">
          <span>Hearth ©2026</span>
          <button
            type="button"
            onClick={() => onOpenUtility('help')}
            className="hover:text-[#0D0D0D] transition-colors"
          >
            Shipping &amp; Privacy Policy
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span>Winter Studio</span>
          <span>Free Delivery Over $250</span>
          <span className="inline-flex items-center gap-1 text-[#0D0D0D] font-medium">
            -4°C <CloudSnow size={14} strokeWidth={1.8} />
          </span>
        </div>
      </div>
    </footer>
  );
};
