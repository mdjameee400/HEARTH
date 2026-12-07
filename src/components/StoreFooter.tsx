import React from 'react';
import { CategorySlug, HEADER_NAV_CATEGORIES } from '../data/catalog';

interface StoreFooterProps {
  onSelectCategory: (cat: CategorySlug) => void;
  onOpenUtility: (tab: 'track' | 'help' | 'app' | 'login') => void;
  onResetHome: () => void;
}

export const StoreFooter: React.FC<StoreFooterProps> = ({
  onSelectCategory,
  onOpenUtility,
  onResetHome,
}) => {
  return (
    <footer className="bg-[#0D0D0D] text-[#ECECE7] px-5 sm:px-10 lg:px-16 py-12 border-t border-white/10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <button
            type="button"
            onClick={onResetHome}
            className="font-display text-[26px] font-bold tracking-[0.04em] hover:opacity-75 transition-opacity"
          >
            HEARTH
          </button>
          <p className="text-[12px] text-[#9A9A95] mt-2 max-w-xs">
            Hearth &amp; Hollow Winter — Architectural cold-weather outerwear, merino knitwear, and essentials.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3 text-[11px] tracking-[0.08em] text-[#ECECE7]/85">
          {HEADER_NAV_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className="hover:text-white transition-colors"
            >
              {cat}
            </button>
          ))}
          <button type="button" onClick={() => onOpenUtility('track')} className="hover:text-white">
            TRACK ORDER
          </button>
          <button type="button" onClick={() => onOpenUtility('help')} className="hover:text-white">
            HELP
          </button>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-[11px] text-[#7A7A75] tracking-[0.04em]">
        <span>© 2026 HEARTH &amp; HOLLOW WINTER. ALL RIGHTS RESERVED.</span>
        <span>FREE DELIVERY ON ORDERS ABOVE $250</span>
      </div>
    </footer>
  );
};
