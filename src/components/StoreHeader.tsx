import React, { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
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
  onOpenUtility: (tab: 'track' | 'help' | 'app' | 'login') => void;
  mobileNavOpen: boolean;
  onToggleMobileNav: () => void;
  loggedInUser: string | null;
}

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
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top Utility Bar (36px Obsidian) — Vector Display Typography */}
      <div className="w-full bg-[#0D0D0D] text-[#ECECE7] h-9 px-4 sm:px-6 lg:px-10 flex items-center justify-between font-display text-[11px] tracking-[0.08em] font-semibold">
        <span className="truncate">FREE DELIVERY ON ORDERS ABOVE $250</span>
        <div className="hidden sm:flex items-center gap-3 md:gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onOpenUtility('app')}
            className="hover:opacity-70 transition-opacity"
          >
            DOWNLOAD APP
          </button>
          <span className="text-white/30" aria-hidden="true">|</span>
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
          className="sm:hidden text-[10px] underline underline-offset-4 shrink-0"
        >
          TRACK ORDER
        </button>
      </div>

      {/* Sticky Main Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          isScrolled
            ? 'bg-[#ECECE7]/95 backdrop-blur-md border-b-2 border-[#0D0D0D]/15 shadow-[0_6px_20px_rgba(13,13,13,0.06)]'
            : 'bg-[#ECECE7] border-b-2 border-transparent'
        }`}
      >
        {/* Main Navigation Row (92px Desktop / 72px Mobile) */}
        <div className="h-[72px] lg:h-[92px] px-4 sm:px-6 lg:px-10 grid grid-cols-[1fr_auto_1fr] items-center">
          {/* Left Navigation — Cartoon Vector Display Font */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={onToggleMobileNav}
              aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden p-1.5 -ml-1.5 text-[#0D0D0D] hover:opacity-70 transition-opacity"
            >
              {mobileNavOpen ? <X size={22} strokeWidth={2.2} /> : <Menu size={22} strokeWidth={2.2} />}
            </button>

            <nav
              aria-label="Primary categories"
              className="hidden lg:flex items-center gap-6 xl:gap-8 font-display text-[13px] font-semibold tracking-[0.07em] text-[#0D0D0D]"
            >
              {HEADER_NAV_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className={`pb-0.5 transition-all hover:opacity-65 ${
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
            className="font-display vector-title-shadow text-[28px] sm:text-[36px] lg:text-[42px] font-bold tracking-[0.04em] text-[#0D0D0D] leading-none hover:opacity-80 transition-opacity"
          >
            HEARTH
          </button>

          {/* Right Actions — Bold Vector Icons + Fredoka Display Typography */}
          <div className="flex items-center justify-end gap-3.5 sm:gap-5 xl:gap-6 font-display text-[12px] font-semibold tracking-[0.06em] text-[#0D0D0D]">
            <button
              type="button"
              onClick={onToggleSearch}
              aria-label="Search catalog"
              className="flex items-center gap-1.5 px-2 py-1 border border-transparent hover:border-[#0D0D0D] hover:bg-white/75 transition-all"
            >
              <Search size={18} strokeWidth={2.1} aria-hidden="true" />
              <span className="hidden md:inline">SEARCH</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenUtility('login')}
              aria-label="Account login"
              className="hidden sm:flex items-center gap-1.5 px-2 py-1 border border-transparent hover:border-[#0D0D0D] hover:bg-white/75 transition-all"
            >
              <User size={18} strokeWidth={2.1} aria-hidden="true" />
              <span className="hidden md:inline">{loggedInUser ? loggedInUser.toUpperCase() : 'LOGIN'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Wishlist (${wishlistCount})`}
              className="flex items-center gap-1.5 px-2 py-1 border border-transparent hover:border-[#0D0D0D] hover:bg-white/75 transition-all relative"
            >
              <Heart
                size={18}
                strokeWidth={2.1}
                fill={wishlistCount > 0 ? '#0D0D0D' : 'none'}
                aria-hidden="true"
              />
              <span className="hidden md:inline">
                WISHLIST{wishlistCount > 0 ? ` (${wishlistCount})` : ''}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag (${cartCount})`}
              className="flex items-center gap-1.5 px-2.5 py-1 border-2 border-[#0D0D0D] bg-white shadow-[2px_2px_0_#0D0D0D] hover:-translate-y-0.5 transition-transform tabular-nums"
            >
              <ShoppingBag size={17} strokeWidth={2.1} aria-hidden="true" />
              <span className="hidden sm:inline">CART ({cartCount})</span>
              <span className="sm:hidden">({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {mobileNavOpen && (
          <div className="lg:hidden border-t-2 border-[#0D0D0D]/15 bg-[#ECECE7] px-4 py-5 space-y-4 font-display">
            <div className="grid grid-cols-2 gap-3 text-[13px] font-semibold tracking-[0.07em]">
              {HEADER_NAV_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat);
                    onToggleMobileNav();
                  }}
                  className={`text-left py-2 border-b-2 ${
                    activeCategory === cat ? 'border-[#0D0D0D]' : 'border-[#0D0D0D]/15'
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
              <button type="button" onClick={() => onOpenUtility('help')}>HELP</button>
              <button type="button" onClick={() => onOpenUtility('app')}>DOWNLOAD APP</button>
            </div>
          </div>
        )}

        {/* Slide-Down Search Panel */}
        {searchOpen && (
          <div className="border-t-2 border-b-2 border-[#0D0D0D] bg-[#F5F5F3] px-4 sm:px-6 lg:px-10 py-5 max-h-[75vh] overflow-y-auto">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-3 border-b-2 border-[#0D0D0D] pb-2.5">
                <Search size={18} strokeWidth={2.1} className="text-[#0D0D0D]" />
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
                  <X size={18} strokeWidth={2.1} />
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
      </header>
    </>
  );
};
