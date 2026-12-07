import React, { useEffect, useState } from 'react';
import { Check, Heart, Minus, Plus, ShoppingBag, Smartphone, Trash2, Truck, X } from 'lucide-react';
import {
  CartItem,
  FREE_DELIVERY_THRESHOLD,
  OrderRecord,
  PRODUCTS,
  Product,
} from '../data/catalog';
import { ProductVectorArt } from './VectorIllustrations';

interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
  onToggleWishlist: (productId: string) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[Math.min(1, product.sizes.length - 1)] ?? product.sizes[0]);
    }
  }, [product]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} quick view`}
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#F5F5F3] text-[#0D0D0D] w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl border border-[#0D0D0D]/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="aspect-[3/4] bg-[#E8E7E2] relative overflow-hidden p-4 border-b md:border-b-0 md:border-r border-[#0D0D0D]/10">
          <ProductVectorArt productId={product.id} />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <span className="text-[11px] font-medium tracking-[0.2em] text-[#666664]">
                {product.category}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick view"
                className="p-1 text-[#0D0D0D] hover:opacity-65 transition-opacity"
              >
                <X size={20} strokeWidth={1.6} />
              </button>
            </div>

            <h3 className="font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.01em] mt-2">
              {product.name}
            </h3>
            <div className="text-[17px] font-medium tabular-nums mt-1">${product.price}</div>
            <div className="text-[12px] text-[#666664] mt-1">{product.materialNote}</div>

            <p className="text-[13px] leading-[1.65] text-[#2A2A28] mt-5">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.08em]">
                <span>SELECT SIZE</span>
                <span className="text-[#666664] font-normal">TRUE TO SIZE</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-2.5">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] px-3 py-2 text-[12px] font-medium border transition-colors ${
                        active
                          ? 'bg-[#0D0D0D] text-[#ECECE7] border-[#0D0D0D]'
                          : 'bg-transparent text-[#0D0D0D] border-[#0D0D0D]/25 hover:border-[#0D0D0D]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedSize || product.sizes[0]);
                onClose();
              }}
              className="flex-1 bg-[#0D0D0D] text-[#ECECE7] text-[12px] font-semibold tracking-[0.1em] py-4 hover:bg-[#262624] transition-colors"
            >
              ADD TO CART — ${product.price}
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className="w-12 border border-[#0D0D0D]/25 hover:border-[#0D0D0D] flex items-center justify-center transition-colors"
            >
              <Heart
                size={18}
                strokeWidth={1.6}
                fill={isWishlisted ? '#0D0D0D' : 'none'}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onPlaceOrder: (customerName: string) => OrderRecord;
  onBrowseCatalog: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onBrowseCatalog,
}) => {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!open) {
      setCheckoutOpen(false);
      setConfirmedOrder(null);
    }
  }, [open]);

  if (!open) return null;

  const detailedItems = items
    .map((ci) => {
      const product = PRODUCTS.find((p) => p.id === ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((entry): entry is CartItem & { product: Product } => entry !== null);

  const subtotal = detailedItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const shippingFee = detailedItems.length === 0 || qualifiesFreeDelivery ? 0 : 18;
  const grandTotal = subtotal + shippingFee;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const record = onPlaceOrder(customerName.trim() || 'Winter Member');
    setConfirmedOrder(record);
    setCheckoutOpen(false);
    setCustomerName('');
    setCustomerAddress('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#F5F5F3] text-[#0D0D0D] h-full flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#0D0D0D]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={18} strokeWidth={1.6} />
            <span className="text-[12px] font-semibold tracking-[0.1em]">
              SHOPPING BAG ({detailedItems.reduce((acc, i) => acc + i.quantity, 0)})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="p-1 hover:opacity-65"
          >
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        {detailedItems.length > 0 && !confirmedOrder && (
          <div className="px-6 py-3 bg-[#ECECE7] border-b border-[#0D0D0D]/10">
            <div className="text-[11px] tracking-[0.04em] text-[#0D0D0D] flex items-center justify-between">
              <span>
                {qualifiesFreeDelivery
                  ? 'Complimentary winter express delivery unlocked.'
                  : `Add $${remainingForFreeDelivery} more for free delivery.`}
              </span>
              <span className="tabular-nums font-medium">
                {Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100))}%
              </span>
            </div>
            <div className="w-full h-1 bg-[#D6D6D0] mt-2 overflow-hidden">
              <div
                className="h-full bg-[#0D0D0D] transition-all duration-300"
                style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100)}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrder ? (
            <div className="py-10 text-left space-y-4">
              <div className="w-10 h-10 bg-[#0D0D0D] text-[#ECECE7] flex items-center justify-center">
                <Check size={20} strokeWidth={2} />
              </div>
              <div className="text-[11px] tracking-[0.2em] text-[#666664]">ORDER CONFIRMED</div>
              <h3 className="font-display text-[22px] font-semibold">
                Thank you for ordering from Hearth.
              </h3>
              <p className="text-[13px] text-[#4E4E4B] leading-[1.6]">
                Order <span className="font-semibold text-[#0D0D0D]">{confirmedOrder.orderNumber}</span> is
                now preparing for winter dispatch. You can review its live status anytime via Track Order.
              </p>
              <div className="bg-[#ECECE7] p-4 text-[12px] space-y-1.5 border border-[#0D0D0D]/10">
                <div className="flex justify-between">
                  <span className="text-[#666664]">Items</span>
                  <span className="font-medium text-right max-w-[220px]">{confirmedOrder.itemsSummary}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#666664]">Total Paid</span>
                  <span className="font-semibold tabular-nums">${confirmedOrder.total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#666664]">Estimated Arrival</span>
                  <span>{confirmedOrder.eta}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full bg-[#0D0D0D] text-[#ECECE7] text-[11px] font-semibold tracking-[0.1em] py-4 mt-2 hover:bg-[#262624]"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          ) : detailedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag size={36} strokeWidth={1.2} className="text-[#666664] mb-4" />
              <div className="text-[15px] font-medium">Your Hearth bag is empty.</div>
              <p className="text-[13px] text-[#666664] mt-1.5 max-w-[240px]">
                Explore brushed wool coats, heavyweight merino knits, and winter accessories.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCatalog();
                }}
                className="mt-6 bg-[#0D0D0D] text-[#ECECE7] text-[11px] font-semibold tracking-[0.1em] px-7 py-3.5 hover:bg-[#262624]"
              >
                EXPLORE BESTSELLERS
              </button>
            </div>
          ) : checkoutOpen ? (
            <form onSubmit={handleConfirm} className="space-y-4">
              <div className="text-[12px] font-semibold tracking-[0.08em]">DELIVERY DETAILS</div>
              <div>
                <label className="block text-[11px] tracking-[0.06em] text-[#666664] mb-1.5">
                  FULL NAME
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full border border-[#0D0D0D]/25 bg-white px-3.5 py-2.5 text-[13px] focus:outline-none focus:border-[#0D0D0D]"
                />
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.06em] text-[#666664] mb-1.5">
                  SHIPPING ADDRESS
                </label>
                <input
                  type="text"
                  required
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="240 Mercer St, New York, NY 10012"
                  className="w-full border border-[#0D0D0D]/25 bg-white px-3.5 py-2.5 text-[13px] focus:outline-none focus:border-[#0D0D0D]"
                />
              </div>
              <div className="bg-[#ECECE7] p-3.5 text-[12px] space-y-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="tabular-nums">${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Winter Express Shipping</span>
                  <span className="tabular-nums">{shippingFee === 0 ? 'FREE' : `$${shippingFee}`}</span>
                </div>
                <div className="flex justify-between font-semibold pt-1.5 border-t border-[#0D0D0D]/10">
                  <span>Total</span>
                  <span className="tabular-nums">${grandTotal}</span>
                </div>
              </div>
              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="px-4 py-3.5 border border-[#0D0D0D]/25 text-[11px] font-semibold tracking-[0.08em]"
                >
                  BACK
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#0D0D0D] text-[#ECECE7] text-[11px] font-semibold tracking-[0.1em] py-3.5 hover:bg-[#262624]"
                >
                  PLACE ORDER — ${grandTotal}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-5">
              {detailedItems.map((item) => (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="flex gap-4 pb-5 border-b border-[#0D0D0D]/10"
                >
                  <div className="w-20 h-26 bg-[#E8E7E2] border border-[#0D0D0D]/10 shrink-0 overflow-hidden p-1">
                    <ProductVectorArt productId={item.product.id} />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between gap-2 text-[13px] font-medium">
                        <span className="truncate">{item.product.name}</span>
                        <span className="tabular-nums">${item.product.price * item.quantity}</span>
                      </div>
                      <div className="text-[11px] text-[#666664] mt-0.5">
                        Size: {item.size} · {item.product.materialNote}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#0D0D0D]/20 bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.size, -1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 hover:bg-[#ECECE7]"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-[12px] tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.size, 1)}
                          aria-label="Increase quantity"
                          className="p-1.5 hover:bg-[#ECECE7]"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.size)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#666664] hover:text-[#0D0D0D] p-1"
                      >
                        <Trash2 size={15} strokeWidth={1.6} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {detailedItems.length > 0 && !checkoutOpen && !confirmedOrder && (
          <div className="p-6 border-t border-[#0D0D0D]/10 bg-[#ECECE7] space-y-3">
            <div className="flex justify-between text-[13px]">
              <span className="text-[#666664]">Subtotal</span>
              <span className="font-semibold tabular-nums">${subtotal}</span>
            </div>
            <div className="flex justify-between text-[12px] text-[#666664]">
              <span>Delivery</span>
              <span>{qualifiesFreeDelivery ? 'FREE' : '$18 (Free over $250)'}</span>
            </div>
            <button
              type="button"
              onClick={() => setCheckoutOpen(true)}
              className="w-full bg-[#0D0D0D] text-[#ECECE7] text-[12px] font-semibold tracking-[0.1em] py-4 hover:bg-[#262624] transition-colors"
            >
              CHECKOUT — ${grandTotal}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToBag: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  wishlistIds,
  onClose,
  onRemove,
  onMoveToBag,
  onQuickView,
}) => {
  if (!open) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved wishlist"
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#F5F5F3] text-[#0D0D0D] h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#0D0D0D]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart size={18} strokeWidth={1.6} />
            <span className="text-[12px] font-semibold tracking-[0.1em]">
              SAVED WISHLIST ({savedProducts.length})
            </span>
          </div>
          <button type="button" onClick={onClose} aria-label="Close wishlist" className="p-1 hover:opacity-65">
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Heart size={36} strokeWidth={1.2} className="text-[#666664] mb-4" />
              <div className="text-[15px] font-medium">No saved garments yet.</div>
              <p className="text-[13px] text-[#666664] mt-1.5 max-w-[240px]">
                Tap the heart icon on any Hearth winter piece to save it here.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {savedProducts.map((item) => (
                <div key={item.id} className="flex gap-4 pb-5 border-b border-[#0D0D0D]/10">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onQuickView(item);
                    }}
                    className="w-20 h-26 bg-[#E8E7E2] border border-[#0D0D0D]/10 shrink-0 overflow-hidden p-1"
                  >
                    <ProductVectorArt productId={item.id} />
                  </button>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between gap-2 text-[13px] font-medium">
                        <span className="truncate">{item.name}</span>
                        <span className="tabular-nums">${item.price}</span>
                      </div>
                      <div className="text-[11px] text-[#666664] mt-0.5">{item.materialNote}</div>
                    </div>

                    <div className="flex items-center justify-between gap-3 mt-3">
                      <button
                        type="button"
                        onClick={() => onMoveToBag(item)}
                        className="flex-1 bg-[#0D0D0D] text-[#ECECE7] text-[10px] font-semibold tracking-[0.08em] py-2.5 hover:bg-[#262624]"
                      >
                        MOVE TO BAG
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="text-[11px] text-[#666664] hover:text-[#0D0D0D] px-2"
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface UtilityModalProps {
  tab: 'track' | 'help' | 'app' | 'login' | null;
  orders: OrderRecord[];
  loggedInUser: string | null;
  onLogin: (name: string) => void;
  onLogout: () => void;
  onClose: () => void;
}

export const UtilityModal: React.FC<UtilityModalProps> = ({
  tab,
  orders,
  loggedInUser,
  onLogin,
  onLogout,
  onClose,
}) => {
  const [orderLookup, setOrderLookup] = useState('HH-2026-841');
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');

  if (!tab) return null;

  const matchedOrder = orders.find(
    (o) => o.orderNumber.toLowerCase() === orderLookup.trim().toLowerCase(),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#F5F5F3] text-[#0D0D0D] w-full max-w-lg p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#0D0D0D]/10 pb-4 mb-6">
          <h3 className="text-[13px] font-semibold tracking-[0.14em] uppercase">
            {tab === 'track' && 'TRACK YOUR ORDER'}
            {tab === 'help' && 'CUSTOMER CARE & RETURNS'}
            {tab === 'app' && 'HEARTH COMPANION PASS'}
            {tab === 'login' && (loggedInUser ? 'MEMBER PROFILE' : 'SIGN IN TO HEARTH')}
          </h3>
          <button type="button" onClick={onClose} aria-label="Close dialog" className="p-1 hover:opacity-65">
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        {tab === 'track' && (
          <div className="space-y-5">
            <div>
              <label className="block text-[11px] tracking-[0.06em] text-[#666664] mb-1.5">
                ORDER REFERENCE NUMBER
              </label>
              <input
                type="text"
                value={orderLookup}
                onChange={(e) => setOrderLookup(e.target.value)}
                placeholder="e.g. HH-2026-841"
                className="w-full border border-[#0D0D0D]/25 bg-white px-3.5 py-2.5 text-[13px] focus:outline-none focus:border-[#0D0D0D]"
              />
            </div>

            {matchedOrder ? (
              <div className="bg-[#ECECE7] p-4 space-y-2 text-[13px]">
                <div className="flex items-center justify-between font-semibold">
                  <span>{matchedOrder.orderNumber}</span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.06em]">
                    <Truck size={14} /> {matchedOrder.status}
                  </span>
                </div>
                <div className="text-[12px] text-[#4E4E4B]">Items: {matchedOrder.itemsSummary}</div>
                <div className="text-[12px] text-[#666664]">
                  Placed {matchedOrder.placedAt} · {matchedOrder.eta}
                </div>
              </div>
            ) : (
              <p className="text-[13px] text-[#666664]">
                No order matched “{orderLookup}”. Try sample reference <span className="font-semibold text-[#0D0D0D]">HH-2026-841</span>.
              </p>
            )}
          </div>
        )}

        {tab === 'help' && (
          <div className="space-y-4 text-[13px] leading-[1.6] text-[#2A2A28]">
            <div>
              <div className="font-semibold text-[#0D0D0D]">Winter Express Delivery</div>
              <p>Complimentary express courier shipping on all orders above $250. Standard orders ship flat-rate $18 within 2–4 business days.</p>
            </div>
            <div>
              <div className="font-semibold text-[#0D0D0D]">30-Day Hassle-Free Returns</div>
              <p>Unworn winter garments with original tags may be returned or exchanged within 30 days using the prepaid label inside your parcel.</p>
            </div>
            <div>
              <div className="font-semibold text-[#0D0D0D]">Wool & Merino Care</div>
              <p>Air brushed wool outerwear between wears. Hand wash heavyweight merino knits cold with pH-neutral wool wash and dry flat.</p>
            </div>
          </div>
        )}

        {tab === 'app' && (
          <div className="space-y-4 text-[13px] leading-[1.6]">
            <div className="flex items-center gap-4 bg-[#ECECE7] p-4">
              <div className="w-12 h-12 bg-[#0D0D0D] text-[#ECECE7] flex items-center justify-center shrink-0">
                <Smartphone size={22} strokeWidth={1.5} />
              </div>
              <div>
                <div className="font-semibold text-[#0D0D0D]">Hearth Winter Archive App</div>
                <div className="text-[12px] text-[#666664]">
                  Early access to Winter 2026 drops, garment care alerts, and instant bag sync.
                </div>
              </div>
            </div>
            <p className="text-[#4E4E4B]">
              Available on iOS and Android. Search <span className="font-semibold text-[#0D0D0D]">Hearth &amp; Hollow</span> in your device store for lookbook previews and instant order tracking.
            </p>
          </div>
        )}

        {tab === 'login' && (
          loggedInUser ? (
            <div className="space-y-4 text-[13px]">
              <p>Signed in as <span className="font-semibold">{loggedInUser}</span>.</p>
              <div className="bg-[#ECECE7] p-4 text-[12px] space-y-1">
                <div className="font-semibold text-[#0D0D0D]">Recent Orders ({orders.length})</div>
                {orders.map((o) => (
                  <div key={o.orderNumber} className="flex justify-between text-[#4E4E4B]">
                    <span>{o.orderNumber}</span>
                    <span className="tabular-nums">${o.total}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full border border-[#0D0D0D] py-3 text-[11px] font-semibold tracking-[0.1em] hover:bg-[#0D0D0D] hover:text-[#ECECE7] transition-colors"
              >
                SIGN OUT
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onLogin(nameInput.trim() || emailInput.split('@')[0] || 'Member');
                onClose();
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-[11px] tracking-[0.06em] text-[#666664] mb-1.5">NAME</label>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Clara Vance"
                  className="w-full border border-[#0D0D0D]/25 bg-white px-3.5 py-2.5 text-[13px] focus:outline-none focus:border-[#0D0D0D]"
                />
              </div>
              <div>
                <label className="block text-[11px] tracking-[0.06em] text-[#666664] mb-1.5">EMAIL</label>
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="clara@hearthwinter.com"
                  className="w-full border border-[#0D0D0D]/25 bg-white px-3.5 py-2.5 text-[13px] focus:outline-none focus:border-[#0D0D0D]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#0D0D0D] text-[#ECECE7] text-[11px] font-semibold tracking-[0.1em] py-4 hover:bg-[#262624]"
              >
                SIGN IN
              </button>
            </form>
          )
        )}
      </div>
    </div>
  );
};
