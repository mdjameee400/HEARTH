import React from 'react';
import { Heart, Plus } from 'lucide-react';
import { CategorySlug, HEADER_NAV_CATEGORIES, Product } from '../data/catalog';
import { ProductVectorArt } from './VectorIllustrations';

interface ProductGridProps {
  products: Product[];
  activeCategory: CategorySlug;
  onlyNewArrivals: boolean;
  viewAll: boolean;
  searchQuery: string;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onSelectCategory: (cat: CategorySlug) => void;
  onToggleViewAll: () => void;
  onResetFilters: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  activeCategory,
  onlyNewArrivals,
  viewAll,
  searchQuery,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onQuickAdd,
  onSelectCategory,
  onToggleViewAll,
  onResetFilters,
}) => {
  const isFiltered =
    activeCategory !== 'ALL' || onlyNewArrivals || viewAll || searchQuery.trim() !== '';

  const sectionHeading = searchQuery.trim()
    ? `SEARCH RESULTS (${products.length})`
    : onlyNewArrivals
      ? 'NEW COLLECTION 2026'
      : activeCategory !== 'ALL'
        ? activeCategory
        : viewAll
          ? 'ALL HEARTH WINTER'
          : 'BEST OF HEARTH';

  return (
    <section
      id="catalog-section"
      aria-label="Hearth winter products"
      className="bg-[#F5F5F3] pt-12 pb-16 md:pt-[56px] md:pb-[72px] px-5 sm:px-10 lg:px-16"
    >
      {/* Section Heading Row */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6 md:mb-8">
        <h2 className="font-display vector-title-shadow text-[24px] sm:text-[28px] font-bold tracking-[0.04em] text-[#0D0D0D]">
          {sectionHeading}
        </h2>

        <div className="flex items-center gap-5">
          {isFiltered && (
            <button
              type="button"
              onClick={onResetFilters}
              className="font-display text-[11px] font-semibold tracking-[0.08em] text-[#666664] hover:text-[#0D0D0D] transition-colors"
            >
              SHOW BESTSELLERS
            </button>
          )}
          <button
            type="button"
            onClick={onToggleViewAll}
            className="font-display text-[12px] font-semibold tracking-[0.08em] text-[#0D0D0D] border-b-2 border-[#0D0D0D] pb-0.5 hover:opacity-65 transition-opacity"
          >
            {viewAll && activeCategory === 'ALL' && !onlyNewArrivals ? 'SHOW 4 FEATURED' : 'VIEW ALL'}
          </button>
        </div>
      </div>

      {/* Category Switcher Tabs */}
      {isFiltered && (
        <div className="flex flex-wrap items-center gap-3 pb-7 border-b-2 border-[#0D0D0D]/10 mb-8 text-[11px] font-display font-semibold tracking-[0.08em]">
          <button
            type="button"
            onClick={() => onSelectCategory('ALL')}
            className={`px-4 py-1.5 border-2 border-[#0D0D0D] transition-all ${
              activeCategory === 'ALL' && !onlyNewArrivals
                ? 'bg-[#0D0D0D] text-[#ECECE7] shadow-[2px_2px_0_rgba(13,13,13,0.3)]'
                : 'bg-[#ECECE7] text-[#0D0D0D] hover:bg-white'
            }`}
          >
            ALL WINTER
          </button>
          {HEADER_NAV_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-1.5 border-2 border-[#0D0D0D] transition-all ${
                activeCategory === cat
                  ? 'bg-[#0D0D0D] text-[#ECECE7] shadow-[2px_2px_0_rgba(13,13,13,0.3)]'
                  : 'bg-[#ECECE7] text-[#0D0D0D] hover:bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="py-16 text-center bg-[#ECECE7] border-2 border-[#0D0D0D] shadow-[5px_5px_0_#0D0D0D]">
          <p className="font-display text-[16px] text-[#0D0D0D] font-semibold">
            No garments found matching your current selection.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 font-display bg-[#0D0D0D] text-[#ECECE7] text-[12px] font-semibold tracking-[0.08em] px-6 py-3 hover:bg-[#262624] transition-colors"
          >
            RESET FILTERS
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="group transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="relative aspect-[3/4] bg-[#E8E7E2] group-hover:bg-[#E1E0DA] border-2 border-[#0D0D0D] shadow-[4px_4px_0_#0D0D0D] group-hover:shadow-[6px_6px_0_#0D0D0D] transition-all overflow-hidden">
                  {/* Top-Left Cartoon Vector Category Stamp */}
                  <span className="font-display absolute left-3 top-3 text-[10px] font-semibold tracking-[0.12em] text-[#0D0D0D] bg-[#F5F5F3] border border-[#0D0D0D] px-2 py-0.5 z-10 pointer-events-none">
                    {product.category}
                  </span>

                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    className="w-full h-full block text-left p-2 pt-5"
                    aria-label={`Quick view ${product.name}`}
                  >
                    <ProductVectorArt
                      productId={product.id}
                      className="transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </button>

                  {/* Circular Top-Right Wishlist Button */}
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                    className="absolute right-3 top-3 w-10 h-10 rounded-full bg-white hover:bg-[#ECECE7] border-2 border-[#0D0D0D] flex items-center justify-center shadow-[2px_2px_0_#0D0D0D] transition-transform active:scale-95 z-10"
                  >
                    <Heart
                      size={16}
                      strokeWidth={2}
                      className="text-[#0D0D0D]"
                      fill={isWishlisted ? '#0D0D0D' : 'none'}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Hover Quick-View & Quick-Add Bar */}
                  <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 hidden sm:flex gap-2 z-10">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="font-display flex-1 bg-white hover:bg-[#ECECE7] border-2 border-[#0D0D0D] text-[#0D0D0D] text-[11px] font-semibold tracking-[0.06em] py-2 text-center transition-colors"
                    >
                      QUICK VIEW
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      aria-label={`Quick add ${product.name} to bag`}
                      className="bg-[#0D0D0D] hover:bg-[#262624] border-2 border-[#0D0D0D] text-[#ECECE7] px-3 py-2 inline-flex items-center justify-center transition-colors"
                    >
                      <Plus size={15} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>

                {/* Metadata Below Card */}
                <button
                  type="button"
                  onClick={() => onQuickView(product)}
                  className="w-full text-left block mt-4"
                >
                  <div className="flex items-baseline justify-between gap-2 text-[14px] text-[#0D0D0D]">
                    <span className="font-display font-semibold tracking-[0.01em] group-hover:underline underline-offset-4">
                      {product.name}
                    </span>
                    <span className="font-display tabular-nums font-bold">${product.price}</span>
                  </div>
                  <div className="text-[12px] font-semibold text-[#666664] mt-0.5">
                    {product.materialNote}
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
