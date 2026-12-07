import React from 'react';
import { BadgeCheck, Lock, Package, Truck } from 'lucide-react';
import {
  CATEGORY_STRIP_ITEMS,
  CategorySlug,
  TRUST_BADGES,
} from '../data/catalog';
import { ProductVectorArt, WarmVibesVectorBanner } from './VectorIllustrations';

interface EditorialSectionsProps {
  onSelectCategory: (cat: CategorySlug) => void;
  onExploreCollection: () => void;
}

const CATEGORY_VECTOR_MAP: Record<Exclude<CategorySlug, 'ALL'>, string> = {
  OUTERWEAR: 'alpine-wool-coat',
  KNITWEAR: 'hollow-cable-knit',
  ACCESSORIES: 'drift-wool-scarf',
  BOTTOMS: 'wide-leg-wool-trousers',
};

const renderTrustIcon = (icon: 'truck' | 'package' | 'quality' | 'lock') => {
  const props = { size: 36, strokeWidth: 1.75, className: 'shrink-0 text-[#0D0D0D]', 'aria-hidden': true as const };
  switch (icon) {
    case 'truck':
      return <Truck {...props} />;
    case 'package':
      return <Package {...props} />;
    case 'quality':
      return <BadgeCheck {...props} />;
    case 'lock':
      return <Lock {...props} />;
  }
};

export const EditorialSections: React.FC<EditorialSectionsProps> = ({
  onSelectCategory,
  onExploreCollection,
}) => {
  return (
    <>
      {/* Dark 3-Column Category Strip (#0D0D0D) with Cartoon Vector Portraits */}
      <section
        aria-label="Featured winter departments"
        className="bg-[#0D0D0D] text-[#ECECE7] py-8 md:py-[34px] px-5 sm:px-10 lg:px-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {CATEGORY_STRIP_ITEMS.map((cat) => (
            <div key={cat.id} className="flex items-center gap-5 lg:gap-6 group">
              <button
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="w-[96px] h-[126px] lg:w-[100px] lg:h-[132px] bg-[#E8E7E2] border-2 border-[#ECECE7]/85 shadow-[4px_4px_0_rgba(236,236,231,0.22)] shrink-0 overflow-hidden p-1 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-label={`Shop ${cat.name}`}
              >
                <ProductVectorArt
                  productId={CATEGORY_VECTOR_MAP[cat.id]}
                  className="transition-transform duration-300 group-hover:scale-105"
                />
              </button>

              <div className="min-w-0">
                <h2 className="font-display text-[18px] lg:text-[20px] font-semibold tracking-[0.06em] text-[#ECECE7]">
                  {cat.name}
                </h2>
                <p className="text-[12px] leading-[1.6] text-[#B8B8B3] mt-1.5 mb-3.5 max-w-[175px]">
                  {cat.blurb}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="font-display text-[11px] font-semibold tracking-[0.08em] text-[#ECECE7] border-b-2 border-[#ECECE7] pb-0.5 hover:opacity-70 transition-opacity inline-flex items-center gap-1.5"
                >
                  <span>{cat.cta}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mid-Page Editorial Banner (#C9C9C7 Stone Grey) with Cartoon Vector Character */}
      <section
        aria-label="Winter Season Warm Vibes"
        className="relative w-full md:h-[440px] bg-[#C9C9C7] text-[#0D0D0D] overflow-hidden"
      >
        {/* Right-Anchored Cartoon Editorial Illustration */}
        <div className="md:absolute md:inset-y-0 md:right-0 md:w-[65%] h-[280px] sm:h-[340px] md:h-full flex items-end justify-center md:justify-end">
          <WarmVibesVectorBanner className="max-w-[640px] h-full" />
        </div>

        {/* Left Editorial Typography */}
        <div className="relative z-10 px-5 sm:px-10 lg:px-16 pb-10 pt-2 md:py-0 md:h-full flex flex-col justify-center max-w-lg">
          <div className="font-display text-[12px] font-semibold tracking-[0.26em] text-[#0D0D0D]">
            WINTER SEASON
          </div>
          <h2 className="font-display vector-title-shadow text-[48px] sm:text-[64px] lg:text-[74px] font-bold leading-[0.94] tracking-[-0.02em] mt-4 mb-4 text-[#0D0D0D]">
            WARM
            <br />
            VIBES
          </h2>
          <p className="text-[14px] sm:text-[15px] font-semibold leading-[1.55] text-[#2A2A28] mb-6 max-w-[230px]">
            Discover everything cosy and now.
          </p>
          <div>
            <button
              type="button"
              onClick={onExploreCollection}
              className="font-display inline-block bg-[#0D0D0D] text-[#ECECE7] border-2 border-[#0D0D0D] text-[12px] font-semibold tracking-[0.08em] px-8 sm:px-9 py-3.5 shadow-[4px_4px_0_rgba(13,13,13,0.22)] hover:-translate-y-0.5 transition-transform"
            >
              EXPLORE COLLECTION
            </button>
          </div>
        </div>
      </section>

      {/* Trust & Guarantee Bar (#E5E5E5 Light Neutral) */}
      <section
        aria-label="Customer guarantees"
        className="bg-[#E5E5E5] text-[#0D0D0D] py-10 md:py-[44px] px-5 sm:px-10 lg:px-16 border-b border-[#0D0D0D]/10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-6">
          {TRUST_BADGES.map((badge) => (
            <div key={badge.id} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#F5F5F3] border-2 border-[#0D0D0D] flex items-center justify-center shrink-0 shadow-[2px_2px_0_#0D0D0D]">
                {renderTrustIcon(badge.icon)}
              </div>
              <div>
                <div className="font-display text-[13px] font-semibold tracking-[0.05em] text-[#0D0D0D]">
                  {badge.title}
                </div>
                <div className="text-[12px] font-medium text-[#4E4E4B] mt-0.5">
                  {badge.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
