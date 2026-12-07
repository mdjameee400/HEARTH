import { useEffect, useMemo, useState } from 'react';
import {
  CartItem,
  CategorySlug,
  INITIAL_ORDERS,
  OrderRecord,
  PRODUCTS,
  Product,
} from './data/catalog';
import { StoreHeader } from './components/StoreHeader';
import { HeroSection } from './components/HeroSection';
import { EditorialSections } from './components/EditorialSections';
import { ProductGrid } from './components/ProductGrid';
import {
  CartDrawer,
  QuickViewModal,
  UtilityModal,
  WishlistDrawer,
} from './components/StoreOverlays';
import { StoreFooter } from './components/StoreFooter';

const STORAGE_CART = 'hearth_winter_cart_v1';
const STORAGE_WISHLIST = 'hearth_winter_wishlist_v1';
const STORAGE_ORDERS = 'hearth_winter_orders_v1';
const STORAGE_USER = 'hearth_winter_user_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('ALL');
  const [onlyNewArrivals, setOnlyNewArrivals] = useState(false);
  const [viewAll, setViewAll] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WISHLIST);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDERS);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [loggedInUser, setLoggedInUser] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_USER);
    } catch {
      return null;
    }
  });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [utilityTab, setUtilityTab] = useState<'track' | 'help' | 'app' | 'login' | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const showToast = (msg: string) => setToastMsg(msg);

  const scrollToCatalog = () => {
    window.setTimeout(() => {
      document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  };

  const handleSelectCategory = (cat: CategorySlug) => {
    setActiveCategory(cat);
    setOnlyNewArrivals(false);
    setViewAll(true);
    setSearchQuery('');
    scrollToCatalog();
  };

  const handleExploreNewIn = () => {
    setActiveCategory('ALL');
    setOnlyNewArrivals(true);
    setViewAll(true);
    setSearchQuery('');
    scrollToCatalog();
  };

  const handleResetHome = () => {
    setActiveCategory('ALL');
    setOnlyNewArrivals(false);
    setViewAll(false);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setActiveCategory('ALL');
    setOnlyNewArrivals(false);
    setViewAll(false);
    setSearchQuery('');
  };

  const handleToggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed ${product.name} from Wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved ${product.name} to Wishlist`);
      return [...prev, productId];
    });
  };

  const handleAddToCart = (product: Product, size?: string) => {
    const chosenSize = size ?? product.sizes[Math.min(1, product.sizes.length - 1)] ?? product.sizes[0];
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id && i.size === chosenSize);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id && i.size === chosenSize
            ? { ...i, quantity: i.quantity + 1 }
            : i,
        );
      }
      return [...prev, { productId: product.id, size: chosenSize, quantity: 1 }];
    });
    showToast(`Added ${product.name} (${chosenSize}) to Bag`);
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (productId: string, size: string) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.size === size)));
  };

  const handlePlaceOrder = (customerName: string): OrderRecord => {
    const summary = cart
      .map((ci) => {
        const p = PRODUCTS.find((prod) => prod.id === ci.productId);
        return p ? `${p.name} (${ci.size}${ci.quantity > 1 ? ` ×${ci.quantity}` : ''})` : '';
      })
      .filter(Boolean)
      .join(', ');

    const subtotal = cart.reduce((sum, ci) => {
      const p = PRODUCTS.find((prod) => prod.id === ci.productId);
      return sum + (p ? p.price * ci.quantity : 0);
    }, 0);
    const total = subtotal + (subtotal >= 250 ? 0 : 18);

    const orderNum = `HH-2026-${Math.floor(100 + Math.random() * 899)}`;
    const record: OrderRecord = {
      orderNumber: orderNum,
      placedAt: 'Today',
      status: `Preparing Shipment for ${customerName}`,
      eta: 'Estimated 2–3 Business Days',
      itemsSummary: summary,
      total,
    };

    setOrders((prev) => [record, ...prev]);
    setCart([]);
    return record;
  };

  const handleLogin = (name: string) => {
    setLoggedInUser(name);
    try {
      localStorage.setItem(STORAGE_USER, name);
    } catch {
      // Ignore storage error
    }
    showToast(`Welcome back, ${name}`);
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    try {
      localStorage.removeItem(STORAGE_USER);
    } catch {
      // Ignore storage error
    }
    showToast('Signed out');
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.materialNote.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  const visibleProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) return searchResults;

    if (!viewAll && activeCategory === 'ALL' && !onlyNewArrivals) {
      return PRODUCTS.filter((p) => p.isBestSeller);
    }

    return PRODUCTS.filter((p) => {
      if (activeCategory !== 'ALL' && p.category !== activeCategory) return false;
      if (onlyNewArrivals && !p.isNewArrival) return false;
      return true;
    });
  }, [activeCategory, onlyNewArrivals, viewAll, searchQuery, searchResults]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  return (
    <div className="min-h-screen w-full bg-[#E6E6E1]">
      <div className="w-full max-w-[1440px] mx-auto bg-[#ECECE7] shadow-[0_0_40px_rgba(0,0,0,0.06)]">
        <StoreHeader
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          onResetHome={handleResetHome}
          cartCount={cartCount}
          wishlistCount={wishlistIds.length}
          searchOpen={searchOpen}
          onToggleSearch={() => setSearchOpen((o) => !o)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchResults={searchResults}
          onQuickView={(p) => setQuickViewProduct(p)}
          onOpenCart={() => setCartOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenUtility={(tab) => setUtilityTab(tab)}
          mobileNavOpen={mobileNavOpen}
          onToggleMobileNav={() => setMobileNavOpen((o) => !o)}
          loggedInUser={loggedInUser}
        />

        <main>
          <HeroSection
            onShopNow={() => {
              setViewAll(true);
              setActiveCategory('ALL');
              setOnlyNewArrivals(false);
              scrollToCatalog();
            }}
            onExploreNewIn={handleExploreNewIn}
          />

          <EditorialSections
            onSelectCategory={handleSelectCategory}
            onExploreCollection={handleExploreNewIn}
          />

          <ProductGrid
            products={visibleProducts}
            activeCategory={activeCategory}
            onlyNewArrivals={onlyNewArrivals}
            viewAll={viewAll}
            searchQuery={searchQuery}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={(p) => setQuickViewProduct(p)}
            onQuickAdd={(p) => handleAddToCart(p)}
            onSelectCategory={handleSelectCategory}
            onToggleViewAll={() => {
              if (viewAll && activeCategory === 'ALL' && !onlyNewArrivals) {
                handleResetFilters();
              } else {
                setActiveCategory('ALL');
                setOnlyNewArrivals(false);
                setViewAll(true);
              }
            }}
            onResetFilters={handleResetFilters}
          />
        </main>

        <StoreFooter
          onSelectCategory={handleSelectCategory}
          onExploreNewIn={handleExploreNewIn}
          onOpenUtility={(tab) => setUtilityTab(tab)}
          onResetHome={handleResetHome}
        />
      </div>

      {/* Interactive Modals & Drawers */}
      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
        onBrowseCatalog={() => {
          handleResetFilters();
          scrollToCatalog();
        }}
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlistIds}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToBag={(p) => {
          handleAddToCart(p);
          setWishlistOpen(false);
          setCartOpen(true);
        }}
        onQuickView={(p) => setQuickViewProduct(p)}
      />

      <UtilityModal
        tab={utilityTab}
        orders={orders}
        loggedInUser={loggedInUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
        onClose={() => setUtilityTab(null)}
      />

      {/* Non-blocking Toast */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 bg-[#0D0D0D] text-[#ECECE7] text-[12px] tracking-[0.04em] px-5 py-3.5 shadow-xl flex items-center gap-4"
        >
          <span>{toastMsg}</span>
          {toastMsg.includes('Bag') && (
            <button
              type="button"
              onClick={() => {
                setToastMsg(null);
                setCartOpen(true);
              }}
              className="underline underline-offset-4 text-[11px] font-semibold tracking-[0.08em]"
            >
              VIEW BAG
            </button>
          )}
        </div>
      )}
    </div>
  );
}
