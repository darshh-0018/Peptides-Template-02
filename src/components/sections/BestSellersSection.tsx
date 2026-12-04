import {
  BEST_SELLER_TABS,
  BEST_SELLERS_SECTION,
  type BestSellerTab,
  type BundleTier,
  type Product,
} from '../../data/catalog';
import { Button } from '../Button';
import { ProductCard } from '../ProductCard';

export interface BestSellersSectionProps {
  products: Product[];
  activeTab: BestSellerTab | 'Lab supplies';
  onTabChange: (tab: BestSellerTab) => void;
  showAllProducts: boolean;
  onToggleShowAll: () => void;
  searchQuery: string;
  onClearSearch?: () => void;
  onAddToCart: (product: Product) => void;
  recentAddedId: string | null;
  activeBundleTier?: BundleTier | null;
  cartCount?: number;
  onDismissBundle?: () => void;
  onOpenCart?: () => void;
}

export function BestSellersSection({
  products,
  activeTab,
  onTabChange,
  showAllProducts,
  onToggleShowAll,
  searchQuery,
  onClearSearch,
  onAddToCart,
  recentAddedId,
  activeBundleTier = null,
  cartCount = 0,
  onDismissBundle,
  onOpenCart,
}: BestSellersSectionProps) {
  const trimmedQuery = searchQuery.trim();
  const hasFilterChip = activeTab === 'Lab supplies' || trimmedQuery !== '';
  const bundleRemaining = activeBundleTier
    ? Math.max(0, activeBundleTier.minVials - cartCount)
    : 0;

  const handleResetFilters = () => {
    if (activeTab !== 'All') {
      onTabChange('All');
    }
    onClearSearch?.();
  };

  return (
    <section id="best-sellers" className="w-full bg-white">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px]! py-16 md:py-20 min-[1440px]:py-[112px]! flex flex-col items-start gap-6 sm:gap-[32px]">
        <div className="w-full max-w-[1200px] flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.6px] font-extrabold min-[1440px]:text-heading-h1! text-[#061a3f]">
            {BEST_SELLERS_SECTION.title}
          </h2>

          <button
            type="button"
            onClick={onToggleShowAll}
            className="inline-flex items-center gap-[8px] text-ui-nav text-[#5c0ac0] hover:opacity-80 cursor-pointer whitespace-nowrap transition-opacity"
          >
            <span>
              {showAllProducts ? 'Show featured 8' : BEST_SELLERS_SECTION.viewAllLabel}
            </span>
            <img
              src={BEST_SELLERS_SECTION.viewAllIcon}
              alt=""
              aria-hidden="true"
              className="w-[16px] h-[16px] shrink-0"
            />
          </button>
        </div>

        <div className="w-full max-w-[1200px] flex flex-wrap items-center gap-[8px]">
          {BEST_SELLER_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                type="button"
                key={tab}
                onClick={() => onTabChange(tab)}
                aria-pressed={isActive}
                className={`px-[18px] py-[10px] rounded-[10px] text-[14px] font-semibold leading-[1.2] whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#5c0ac0] text-white border border-[#5c0ac0]'
                    : 'bg-white border border-[#ece0fa] text-[#0b1b3a] hover:border-[#cdb6ea]'
                }`}
              >
                {tab}
              </button>
            );
          })}

          {hasFilterChip && (
            <div className="inline-flex items-center gap-[8px] px-[14px] py-[9px] rounded-[10px] bg-[#fbfaff] border border-[#ece0fa] text-[13px] font-normal leading-[1.2] text-[#51607a]">
              <span>
                {activeTab === 'Lab supplies' && trimmedQuery
                  ? `Lab supplies · "${trimmedQuery}"`
                  : activeTab === 'Lab supplies'
                    ? 'Category: Lab supplies'
                    : `Search: "${trimmedQuery}"`}
              </span>
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-semibold text-[#5c0ac0] hover:underline cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {activeBundleTier && (
          <div className="w-full max-w-[1200px] rounded-[14px] border border-[#c293fc] bg-[#fbfaff] px-4 py-3 sm:px-[20px] sm:py-[14px] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-[2px]">
              <p className="text-[14px] font-bold text-[#061a3f]">
                Building {activeBundleTier.vialsLabel} bundle ·{' '}
                {activeBundleTier.discountLabel}
              </p>
              <p className="text-[13px] font-normal text-[#51607a]">
                {bundleRemaining === 0
                  ? `Bundle discount unlocked! (${cartCount} vials in cart)`
                  : `Add ${bundleRemaining} more ${bundleRemaining === 1 ? 'vial' : 'vials'} to unlock ${activeBundleTier.discountLabel}`}
              </p>
            </div>

            <div className="flex items-center gap-[10px]">
              <Button variant="dark" size="sm" onClick={onOpenCart}>
                Open cart
              </Button>
              <button
                type="button"
                onClick={onDismissBundle}
                className="px-[10px] py-[6px] text-[13px] font-semibold text-[#51607a] hover:text-[#061a3f] cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {products.length > 0 ? (
          <div className="w-full max-w-[1200px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 min-[1440px]:grid-cols-4! gap-x-[20px] gap-y-8 sm:gap-y-[40px]">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                isRecentlyAdded={recentAddedId === product.id}
              />
            ))}
          </div>
        ) : (
          <div className="w-full max-w-[1200px] rounded-[16px] border border-[#ece0fa] bg-[#fbfaff] px-[32px] py-[48px] flex flex-col items-center justify-center gap-[16px] text-center">
            <p className="text-[18px] font-bold leading-[1.25] tracking-[-0.09px] text-[#061a3f]">
              No matching compounds found
            </p>
            <p className="text-body-s text-[#51607a]">
              {trimmedQuery
                ? `No compounds matched "${trimmedQuery}". Try clearing your search or switching categories.`
                : 'No compounds are currently shown under this filter.'}
            </p>
            <Button variant="dark" size="sm" onClick={handleResetFilters}>
              Reset filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
