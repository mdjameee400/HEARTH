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
      className="w-full bg-[#F5F5F3] pt-12 pb-16 md:pt-[56px] md:pb-[72px] px-5 sm:px-10 lg:px-16 xl:px-20"
    >
      {/* Section Heading Row */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6 md:mb-8">
        <h2 className="font-display text-[24px] sm:text-[28px] font-bold tracking-[0.04em] text-[#0D0D0D]">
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
            className="font-display text-[12px] font-semibold tracking-[0.08em] text-[#0D0D0D] border-b border-[#0D0D0D] pb-0.5 hover:opacity-65 transition-opacity"
          >
            {viewAll && activeCategory === 'ALL' && !onlyNewArrivals ? 'SHOW 4 FEATURED' : 'VIEW ALL'}
          </button>
        </div>
      </div>

      {/* Category Switcher Tabs */}
      {isFiltered && (
        <div className="flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#0D0D0D]/10 mb-8 text-[11px] font-display font-semibold tracking-[0.08em]">
          <button
            type="button"
            onClick={() => onSelectCategory('ALL')}
            className={`px-4 py-1.5 border transition-colors ${
              activeCategory === 'ALL' && !onlyNewArrivals
                ? 'bg-[#0D0D0D] text-[#ECECE7] border-[#0D0D0D]'
                : 'bg-transparent text-[#0D0D0D] border-[#0D0D0D]/20 hover:border-[#0D0D0D]'
            }`}
          >
            ALL WINTER
          </button>
          {HEADER_NAV_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-1.5 border transition-colors ${
                activeCategory === cat
                  ? 'bg-[#0D0D0D] text-[#ECECE7] border-[#0D0D0D]'
                  : 'bg-transparent text-[#0D0D0D] border-[#0D0D0D]/20 hover:border-[#0D0D0D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="py-16 text-center bg-[#ECECE7] border border-[#0D0D0D]/15">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {products.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="group transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[3/4] bg-[#E8E7E2] group-hover:bg-[#E1E0DA] transition-colors overflow-hidden">
                  <button
                    type="button"
                    onClick={() => onQuickView(product)}
                    className="w-full h-full block text-left p-4"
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
                    className="absolute right-3.5 top-3.5 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition-transform active:scale-95 z-10"
                  >
                    <Heart
                      size={16}
                      strokeWidth={1.9}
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
                      className="font-display flex-1 bg-white/95 hover:bg-white text-[#0D0D0D] text-[11px] font-semibold tracking-[0.06em] py-2.5 text-center transition-colors"
                    >
                      QUICK VIEW
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(product)}
                      aria-label={`Quick add ${product.name} to bag`}
                      className="bg-[#0D0D0D] hover:bg-[#262624] text-[#ECECE7] px-3.5 py-2.5 inline-flex items-center justify-center transition-colors"
                    >
                      <Plus size={15} strokeWidth={2.4} />
                    </button>
                  </div>
                </div>

                {/* Metadata Below Card */}
                <button
                  type="button"
                  onClick={() => onQuickView(product)}
                  className="w-full text-left block mt-3.5"
                >
                  <div className="flex items-baseline justify-between gap-2 text-[14px] text-[#0D0D0D]">
                    <span className="font-display font-semibold tracking-[0.01em] group-hover:underline underline-offset-4">
                      {product.name}
                    </span>
                    <span className="font-display tabular-nums font-bold">${product.price}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#666664] mt-0.5">
                    <span>{product.materialNote}</span>
                    <span aria-hidden="true">·</span>
                    <span className="uppercase text-[11px] tracking-[0.04em]">{product.category}</span>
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
