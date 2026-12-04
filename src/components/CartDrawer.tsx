import { useEffect, useState } from 'react';
import { BRAND_CONFIG } from '../data/brand';
import {
  BUNDLE_TIERS,
  calculateBundleDiscount,
  type CartItem,
} from '../data/catalog';
import { Button } from './Button';
import { VialImage } from './VialImage';

export interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onBrowseCatalogue?: () => void;
}

const FREE_SHIPPING_THRESHOLD = 250;
const STANDARD_SHIPPING_CAD = 18;

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseCatalogue,
}: CartDrawerProps) {
  const [checkoutSubmitted, setCheckoutSubmitted] = useState(false);

  useEffect(() => {
    setCheckoutSubmitted(false);
  }, [items]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const totalVials = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const discountRate = calculateBundleDiscount(totalVials);
  const discountAmount = subtotal * discountRate;
  const discountedSubtotal = subtotal - discountAmount;

  const qualifiesForFreeShipping = discountedSubtotal >= FREE_SHIPPING_THRESHOLD;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - discountedSubtotal,
  );
  const estimatedShipping =
    totalVials === 0 ? 0 : qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_CAD;
  const orderTotal = discountedSubtotal + estimatedShipping;

  const sortedTiers = [...BUNDLE_TIERS].sort((a, b) => a.minVials - b.minVials);
  const activeTier = [...sortedTiers]
    .reverse()
    .find((tier) => totalVials >= tier.minVials);
  const nextTier = sortedTiers.find((tier) => totalVials < tier.minVials);

  let bundleStatusMessage: string;
  if (totalVials === 0 && nextTier) {
    bundleStatusMessage = `Add ${nextTier.minVials} vials for ${nextTier.discountLabel} (${nextTier.vialsLabel})`;
  } else if (!activeTier && nextTier) {
    const needed = nextTier.minVials - totalVials;
    bundleStatusMessage = `Add ${needed} more ${needed === 1 ? 'vial' : 'vials'} for ${nextTier.discountLabel} (${nextTier.vialsLabel})`;
  } else if (activeTier && nextTier) {
    const needed = nextTier.minVials - totalVials;
    bundleStatusMessage = `${activeTier.discountLabel.replace(' off', '')} bundle discount active — add ${needed} more for ${nextTier.discountLabel}`;
  } else if (activeTier) {
    bundleStatusMessage = `${activeTier.discountLabel.replace(' off', '')} maximum bundle discount active`;
  } else {
    bundleStatusMessage = 'Mix any compounds for automatic bundle savings';
  }

  const maxBundleVials = sortedTiers[sortedTiers.length - 1]?.minVials ?? 10;
  const bundleProgressPct = Math.min(100, (totalVials / maxBundleVials) * 100);
  const shippingProgressPct = Math.min(
    100,
    (discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100,
  );

  const handleBrowse = () => {
    setCheckoutSubmitted(false);
    onClose();
    onBrowseCatalogue?.();
  };

  const handleClear = () => {
    setCheckoutSubmitted(false);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#061a3f]/40 backdrop-blur-[2px] flex justify-end"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Research cart"
        className="w-full max-w-[440px] h-full bg-white border-l border-[#ece0fa] flex flex-col"
        style={{ boxShadow: 'var(--shadow-coa)' }}
      >
        <div className="px-6 py-5 border-b border-[#ece0fa] flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[10px] bg-[#fbfaff] border border-[#ece0fa] flex items-center justify-center shrink-0">
              <img
                src="/assets/icons/bag-header.svg"
                alt=""
                aria-hidden="true"
                className="w-[18px] h-[18px]"
              />
            </div>
            <div>
              <h2 className="text-[18px] font-bold leading-[1.2] text-[#061a3f]">
                Research cart
              </h2>
              <p className="text-[13px] font-normal text-[#51607a]">
                {totalVials} {totalVials === 1 ? 'vial' : 'vials'} selected
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close research cart"
            className="w-9 h-9 rounded-[10px] border border-[#ece0fa] text-[#0b1b3a] hover:border-[#c293fc] hover:text-[#5c0ac0] flex items-center justify-center text-[18px] font-bold leading-none cursor-pointer transition-colors"
          >
            ×
          </button>
        </div>

        <div className="px-6 py-4 bg-[#fbfaff] border-b border-[#ece0fa] flex flex-col gap-3 shrink-0">
          <div className="rounded-[12px] bg-white border border-[#ece0fa] p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[1.1px] text-[#5c0ac0]">
                Bundle progress
              </span>
              <span className="text-[12px] font-bold text-[#061a3f]">
                {discountRate > 0
                  ? `${Math.round(discountRate * 100)}% off active`
                  : 'Up to 20% off'}
              </span>
            </div>
            <p className="text-[13px] font-semibold text-[#0b1b3a]">
              {bundleStatusMessage}
            </p>
            <div className="w-full h-1.5 rounded-full bg-[#ece0fa] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#5c0ac0] transition-all duration-200"
                style={{ width: `${bundleProgressPct}%` }}
              />
            </div>
          </div>

          <div className="rounded-[12px] bg-white border border-[#ece0fa] p-3 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <img
                src="/assets/icons/truck-trust.svg"
                alt=""
                aria-hidden="true"
                className="w-4 h-4 shrink-0"
              />
              <p className="text-[13px] font-semibold text-[#0b1b3a] flex-1">
                {totalVials === 0
                  ? `Free tracked Xpresspost shipping over $${FREE_SHIPPING_THRESHOLD} CAD`
                  : qualifiesForFreeShipping
                    ? 'Free tracked Canada Post Xpresspost unlocked'
                    : `Add $${remainingForFreeShipping.toFixed(2)} CAD more for free tracked shipping`}
              </p>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#d6e4f5] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#12b76a] transition-all duration-200"
                style={{ width: `${shippingProgressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
          {items.length === 0 ? (
            <div className="my-auto rounded-[16px] border border-[#ece0fa] bg-[#fbfaff] p-8 flex flex-col items-center text-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white border border-[#ece0fa] flex items-center justify-center">
                <img
                  src="/assets/icons/bag-header.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-5 h-5"
                />
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[17px] font-bold text-[#061a3f]">
                  Your research cart is empty
                </p>
                <p className="text-body-s text-[#51607a]">
                  Add compounds from the catalog to unlock automatic 3+/5+/10+ vial bundle pricing.
                </p>
              </div>
              <Button variant="dark" shape="pill" onClick={handleBrowse}>
                Browse catalogue
              </Button>
            </div>
          ) : (
            items.map((item) => {
              const lineTotal = item.product.price * item.quantity;
              return (
                <div
                  key={item.product.id}
                  className="rounded-[16px] border border-[#ece0fa] bg-white p-3.5 flex items-start gap-3.5"
                >
                  <div className="w-[56px] h-[56px] rounded-[12px] bg-[#fbfaff] border border-[#ece0fa] overflow-hidden shrink-0 flex items-center justify-center">
                    <VialImage
                      size="bundle"
                      alt={item.product.name}
                      className="w-[56px]! h-[56px]!"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[15px] font-bold leading-[1.25] text-[#061a3f] truncate">
                          {item.product.name}
                        </p>
                        <p className="text-[12px] font-normal text-[#51607a] truncate">
                          {item.product.subtitle} · ${item.product.price.toFixed(2)} each
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-[12px] font-semibold text-[#51607a] hover:text-[#5c0ac0] cursor-pointer shrink-0"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-[10px] border border-[#ece0fa] bg-[#fbfaff] overflow-hidden">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[16px] font-bold text-[#061a3f] hover:bg-[#ece0fa]/60 cursor-pointer transition-colors"
                        >
                          -
                        </button>
                        <span className="min-w-8 text-center text-[14px] font-bold text-[#061a3f]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          aria-label={`Increase quantity of ${item.product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[16px] font-bold text-[#061a3f] hover:bg-[#ece0fa]/60 cursor-pointer transition-colors"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-[16px] font-extrabold text-[#061a3f] whitespace-nowrap">
                        ${lineTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#ece0fa] bg-[#fbfaff] flex flex-col gap-3 shrink-0">
            {checkoutSubmitted ? (
              <div className="rounded-[14px] border border-[#12b76a]/40 bg-white p-4 flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <img
                    src="/assets/icons/check-coa.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-4 h-4 shrink-0"
                  />
                  <p className="text-[15px] font-bold text-[#061a3f]">
                    Sample order reserved · {BRAND_CONFIG.lotPrefix}-ORD-2026
                  </p>
                </div>
                <p className="text-[13px] leading-[1.5] text-[#51607a]">
                  Order total{' '}
                  <span className="font-bold text-[#061a3f]">
                    ${orderTotal.toFixed(2)} CAD
                  </span>{' '}
                  {discountRate > 0
                    ? `(saved $${discountAmount.toFixed(2)} with ${Math.round(discountRate * 100)}% bundle discount). `
                    : '. '}
                  {qualifiesForFreeShipping
                    ? 'Free tracked Canada Post Xpresspost shipping applied.'
                    : `Standard tracked Xpresspost shipping ($${estimatedShipping.toFixed(2)} CAD) applied.`}
                </p>
                <p className="text-[12px] text-[#51607a]">
                  Questions or batch documentation requests:{' '}
                  <a
                    href={`mailto:${BRAND_CONFIG.supportEmail}`}
                    className="font-semibold text-[#5c0ac0] hover:underline"
                  >
                    {BRAND_CONFIG.supportEmail}
                  </a>
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <Button
                    variant="secondary"
                    size="sm"
                    fullWidth
                    onClick={handleBrowse}
                  >
                    Continue browsing
                  </Button>
                  <Button
                    variant="outline-lilac"
                    size="sm"
                    onClick={handleClear}
                  >
                    Clear cart
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-1.5 text-[14px]">
                  <div className="flex items-center justify-between text-[#51607a]">
                    <span>Subtotal ({totalVials} vials)</span>
                    <span className="font-semibold text-[#0b1b3a]">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>

                  {discountRate > 0 && (
                    <div className="flex items-center justify-between text-[#12b76a] font-semibold">
                      <span>
                        Bundle discount ({Math.round(discountRate * 100)}% off)
                      </span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[#51607a]">
                    <span>Tracked Xpresspost shipping</span>
                    <span className="font-semibold text-[#0b1b3a]">
                      {qualifiesForFreeShipping
                        ? 'Free'
                        : `$${estimatedShipping.toFixed(2)} CAD`}
                    </span>
                  </div>

                  <div className="pt-2 mt-1 border-t border-[#ece0fa] flex items-center justify-between text-[16px] font-extrabold text-[#061a3f]">
                    <span>Estimated total</span>
                    <span>${orderTotal.toFixed(2)} CAD</span>
                  </div>
                </div>

                <Button
                  variant="dark"
                  shape="pill"
                  fullWidth
                  onClick={() => setCheckoutSubmitted(true)}
                >
                  Proceed to sample checkout
                </Button>

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handleBrowse}
                    className="text-[13px] font-semibold text-[#5c0ac0] hover:underline cursor-pointer"
                  >
                    Continue browsing
                  </button>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="text-[13px] font-semibold text-[#51607a] hover:text-[#061a3f] cursor-pointer"
                  >
                    Clear cart
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
