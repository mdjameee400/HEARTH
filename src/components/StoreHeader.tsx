import React, { useEffect, useState } from 'react';
import { Heart, Search, ShoppingBag, User, X } from 'lucide-react';
import { CategorySlug, HEADER_NAV_CATEGORIES, Product } from '../data/catalog';
import { ProductVectorArt } from './VectorIllustrations';

interface StoreHeaderProps {
  activeCategory: CategorySlug;
  onSelectCategory: (cat: CategorySlug) => void;
  onResetHome: () => void;
  cartCount: number;
  wishlistCount: number;
  searchOpen: boolean;
  onToggleSearch: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  searchResults: Product[];
  onQuickView: (product: Product) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenUtility: (tab: 'track' | 'help' | 'login') => void;
  mobileNavOpen: boolean;
  onToggleMobileNav: () => void;
  loggedInUser: string | null;
}

const VectorHamburgerIcon: React.FC<{ open: boolean }> = ({ open }) => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    {open ? (
      <>
        <path d="M5 5L19 19" stroke="#0D0D0D" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M19 5L5 19" stroke="#0D0D0D" strokeWidth="2.8" strokeLinecap="round" />
      </>
    ) : (
      <>
        <path d="M4 6.5H20" stroke="#0D0D0D" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M4 12H16.5" stroke="#0D0D0D" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M4 17.5H20" stroke="#0D0D0D" strokeWidth="2.8" strokeLinecap="round" />
      </>
    )}
  </svg>
);

export const StoreHeader: React.FC<StoreHeaderProps> = ({
  activeCategory,
  onSelectCategory,
  onResetHome,
  cartCount,
  wishlistCount,
  searchOpen,
  onToggleSearch,
  searchQuery,
  onSearchChange,
  searchResults,
  onQuickView,
  onOpenCart,
  onOpenWishlist,
  onOpenUtility,
  mobileNavOpen,
  onToggleMobileNav,
  loggedInUser,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Full-Width Top Utility Headline Bar */}
      <div className="w-full bg-[#0D0D0D] text-[#ECECE7] h-9 px-3.5 sm:px-10 lg:px-16 xl:px-20 flex items-center justify-between gap-3 font-display text-[10px] sm:text-[11px] tracking-[0.08em] font-semibold">
        <span className="truncate">FREE DELIVERY ON ORDERS ABOVE $250</span>
        <div className="hidden sm:flex items-center gap-3 md:gap-4 shrink-0 whitespace-nowrap">
          <button
            type="button"
            onClick={() => onOpenUtility('track')}
            className="hover:opacity-70 transition-opacity"
          >
            TRACK ORDER
          </button>
          <span className="text-white/30" aria-hidden="true">|</span>
          <button
            type="button"
            onClick={() => onOpenUtility('help')}
            className="hover:opacity-70 transition-opacity"
          >
            HELP
          </button>
        </div>
        <button
          type="button"
          onClick={() => onOpenUtility('track')}
          className="sm:hidden text-[10px] underline underline-offset-4 shrink-0 whitespace-nowrap"
        >
          TRACK ORDER
        </button>
      </div>

      {/* Sticky Editorial Header — Floats Down as Rounded Blurry Glass Bar on Scroll */}
      <header
        className={`sticky top-0 z-40 w-full pointer-events-none transition-all duration-300 ease-out ${
          isScrolled ? 'pt-3 sm:pt-3.5 px-3 sm:px-8 lg:px-14 xl:px-20' : 'pt-0 px-0'
        }`}
      >
        <div
          className={`pointer-events-auto w-full transition-all duration-300 ease-out overflow-hidden ${
            isScrolled
              ? 'rounded-2xl sm:rounded-[20px] bg-[#ECECE7]/68 backdrop-blur-xl backdrop-saturate-150 border border-[#0D0D0D]/12 shadow-[0_12px_32px_rgba(13,13,13,0.10)]'
              : 'rounded-none bg-[#ECECE7] border-b border-transparent'
          }`}
        >
          {/* Navigation Row — Collision-Free Across 320px Mobile, Tablet, Laptop, Desktop */}
          <div
            className={`w-full grid grid-cols-[auto_1fr_auto] sm:grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3 transition-all duration-300 ease-out ${
              isScrolled
                ? 'h-[58px] sm:h-[64px] lg:h-[72px] px-3 sm:px-7 lg:px-10'
                : 'h-[70px] sm:h-[78px] lg:h-[86px] px-3.5 sm:px-10 lg:px-16 xl:px-20'
            }`}
          >
          {/* Left Navigation / Custom Cartoon Vector Hamburger */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={onToggleMobileNav}
              aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 bg-white/80 hover:bg-white border border-[#0D0D0D]/25 rounded-lg flex items-center justify-center transition-colors shrink-0"
            >
              <VectorHamburgerIcon open={mobileNavOpen} />
            </button>

            <nav
              aria-label="Primary categories"
              className="hidden lg:flex items-center gap-3.5 xl:gap-7 font-display text-[11.5px] xl:text-[13px] font-semibold tracking-[0.07em] text-[#0D0D0D] whitespace-nowrap"
            >
              {HEADER_NAV_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className={`pb-0.5 transition-opacity hover:opacity-65 ${
                      isActive ? 'border-b-2 border-[#0D0D0D]' : 'border-b-2 border-transparent'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Center Wordmark */}
          <button
            type="button"
            onClick={onResetHome}
            className="font-display vector-title-shadow text-[22px] sm:text-[34px] lg:text-[40px] font-bold tracking-[0.04em] text-[#0D0D0D] leading-none hover:opacity-80 transition-opacity whitespace-nowrap justify-self-center px-1"
          >
            HEARTH
          </button>

          {/* Right Actions — Collision-Free Icons + Always-Single-Line CART (0) */}
          <div className="flex items-center justify-end gap-1 sm:gap-3 xl:gap-5 font-display text-[12px] font-semibold tracking-[0.06em] text-[#0D0D0D] whitespace-nowrap shrink-0">
            <button
              type="button"
              onClick={onToggleSearch}
              aria-label="Search catalog"
              className="flex items-center gap-1.5 p-1.5 sm:p-2 xl:px-2.5 xl:py-1.5 rounded-md hover:bg-white/75 transition-colors shrink-0"
            >
              <Search size={18} strokeWidth={2.2} aria-hidden="true" />
              <span className="hidden xl:inline">SEARCH</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenUtility('login')}
              aria-label="Account login"
              className="hidden sm:flex items-center gap-1.5 p-2 xl:px-2.5 xl:py-1.5 rounded-md hover:bg-white/75 transition-colors shrink-0"
            >
              <User size={18} strokeWidth={2.2} aria-hidden="true" />
              <span className="hidden xl:inline">{loggedInUser ? loggedInUser.toUpperCase() : 'LOGIN'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Wishlist (${wishlistCount})`}
              className="flex items-center gap-1.5 p-1.5 sm:p-2 xl:px-2.5 xl:py-1.5 rounded-md hover:bg-white/75 transition-colors relative shrink-0"
            >
              <Heart
                size={18}
                strokeWidth={2.2}
                fill={wishlistCount > 0 ? '#0D0D0D' : 'none'}
                aria-hidden="true"
              />
              <span className="hidden xl:inline">
                WISHLIST{wishlistCount > 0 ? ` (${wishlistCount})` : ''}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag (${cartCount})`}
              className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-md bg-white/85 hover:bg-white border border-[#0D0D0D]/20 hover:border-[#0D0D0D] transition-colors tabular-nums shrink-0 whitespace-nowrap"
            >
              <ShoppingBag size={16} strokeWidth={2.2} aria-hidden="true" />
              <span className="hidden sm:inline">CART ({cartCount})</span>
              <span className="sm:hidden text-[11px]">({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Slide-Down Drawer Nav */}
        {mobileNavOpen && (
          <div
            className={`lg:hidden border-t border-[#0D0D0D]/12 px-4 sm:px-6 py-5 space-y-4 font-display ${
              isScrolled ? 'bg-transparent' : 'bg-[#ECECE7]'
            }`}
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[13px] font-semibold tracking-[0.07em]">
              {HEADER_NAV_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat);
                    onToggleMobileNav();
                  }}
                  className={`text-left py-2.5 px-3 border-2 border-[#0D0D0D] transition-colors ${
                    activeCategory === cat
                      ? 'bg-[#0D0D0D] text-[#ECECE7]'
                      : 'bg-white text-[#0D0D0D] shadow-[2px_2px_0_#0D0D0D]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between pt-2 text-[11px] font-semibold tracking-[0.06em] text-[#666664]">
              <button type="button" onClick={() => onOpenUtility('login')}>
                {loggedInUser ? `ACCOUNT (${loggedInUser.toUpperCase()})` : 'LOGIN'}
              </button>
              <button type="button" onClick={() => onOpenUtility('track')}>TRACK ORDER</button>
              <button type="button" onClick={() => onOpenUtility('help')}>HELP</button>
            </div>
          </div>
        )}

        {/* Slide-Down Search Panel */}
        {searchOpen && (
          <div
            className={`border-t border-[#0D0D0D]/12 px-4 sm:px-6 lg:px-10 py-5 max-h-[75vh] overflow-y-auto ${
              isScrolled ? 'bg-[#F5F5F3]/75' : 'border-b border-[#0D0D0D]/15 bg-[#F5F5F3]'
            }`}
          >
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 border-b-2 border-[#0D0D0D] pb-2.5">
                <Search size={18} strokeWidth={2.2} className="text-[#0D0D0D]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search coats, merino knits, scarves, trousers..."
                  className="w-full bg-transparent text-[14px] font-semibold text-[#0D0D0D] placeholder:text-[#666664] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="font-display text-[11px] font-semibold tracking-[0.08em] text-[#666664] hover:text-[#0D0D0D]"
                  >
                    CLEAR
                  </button>
                )}
                <button
                  type="button"
                  onClick={onToggleSearch}
                  aria-label="Close search"
                  className="p-1 hover:opacity-65"
                >
                  <X size={18} strokeWidth={2.2} />
                </button>
              </div>

              {searchQuery.trim() !== '' && (
                <div className="mt-4">
                  {searchResults.length === 0 ? (
                    <p className="text-[13px] text-[#666664] py-2">
                      No winter garments matched “{searchQuery}”. Try “wool”, “knit”, or “coat”.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                      {searchResults.slice(0, 4).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onQuickView(item);
                            onToggleSearch();
                          }}
                          className="flex items-center gap-3 text-left bg-[#ECECE7] border border-[#0D0D0D] p-2 hover:bg-white transition-colors shadow-[2px_2px_0_#0D0D0D]"
                        >
                          <div className="w-12 h-16 bg-[#E2E1DC] shrink-0 overflow-hidden p-0.5 border border-[#0D0D0D]/20">
                            <ProductVectorArt productId={item.id} />
                          </div>
                          <div className="min-w-0">
                            <div className="font-display text-[12px] font-semibold text-[#0D0D0D] truncate">{item.name}</div>
                            <div className="text-[11px] text-[#666664]">{item.materialNote}</div>
                            <div className="font-display text-[12px] font-bold tabular-nums mt-0.5">${item.price}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
        </div>
      </header>
    </>
  );
};
