import { useEffect, useRef, useState } from 'react';
import { BrandLogo } from '../BrandLogo';
import {
  CATEGORY_NAV_LINKS,
  HEADER_ICONS,
  PRODUCTS,
  UTILITY_LINKS,
  UTILITY_MESSAGES,
  type BestSellerTab,
  type Product,
} from '../../data/catalog';

export interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  onCartClick?: () => void;
  onAccountClick?: () => void;
  onContactClick?: () => void;
  activeCategory?: string;
  onSelectCategory?: (tab: BestSellerTab | 'Lab supplies') => void;
  onAddToCart?: (product: Product) => void;
  onSelectSearchResult?: (product: Product) => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  cartCount,
  onCartClick,
  onAccountClick,
  onContactClick,
  activeCategory,
  onSelectCategory,
  onAddToCart,
  onSelectSearchResult,
}: HeaderProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [dropdownAddedId, setDropdownAddedId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);
  const dropdownTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (dropdownTimerRef.current !== null) {
        window.clearTimeout(dropdownTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isSearchFocused) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSearchFocused(false);
      }
    };

    const handleMouseDown = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsSearchFocused(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [isSearchFocused]);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const showDropdown = isSearchFocused && trimmedQuery.length > 0;
  const searchMatches =
    trimmedQuery.length > 0
      ? PRODUCTS.filter((product) =>
          [
            product.name,
            product.category,
            product.subtitle,
            product.slug,
            product.dosage,
          ].some((field) => field.toLowerCase().includes(trimmedQuery)),
        ).slice(0, 6)
      : [];

  const handleQuickAdd = (product: Product) => {
    onAddToCart?.(product);
    setDropdownAddedId(product.id);
    if (dropdownTimerRef.current !== null) {
      window.clearTimeout(dropdownTimerRef.current);
    }
    dropdownTimerRef.current = window.setTimeout(() => {
      setDropdownAddedId((current) =>
        current === product.id ? null : current,
      );
    }, 1400);
  };

  return (
    <header id="top" className="w-full bg-white">
      <div className="w-full bg-[#fbfaff] border-b border-[#d6e4f5]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 min-[1440px]:px-[72px]! py-1.5 min-[1440px]:py-0 min-h-[38px] min-[1440px]:h-[38px] flex flex-wrap min-[1440px]:flex-nowrap items-center justify-center sm:justify-between gap-x-4 gap-y-1">
          <div className="flex flex-wrap min-[1440px]:flex-nowrap items-center justify-center gap-x-4 gap-y-1 min-[1440px]:gap-[20px]">
            {UTILITY_MESSAGES.map((msg) => (
              <div key={msg.id} className="flex items-center gap-[6px]">
                <img
                  src={msg.icon}
                  alt=""
                  aria-hidden="true"
                  className="w-[14px] h-[14px] shrink-0"
                />
                <span className="text-[12px] sm:text-[13px] font-normal leading-[1.5] text-[#51607a] whitespace-normal sm:whitespace-nowrap">
                  {msg.text}
                </span>
              </div>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-[24px]">
            {UTILITY_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => {
                  if (link.label === 'Contact') {
                    event.preventDefault();
                    onContactClick?.();
                  } else if (link.label === 'Track order') {
                    event.preventDefault();
                    onAccountClick?.();
                  }
                }}
                className="text-[13px] font-normal leading-[1.5] text-[#51607a] hover:text-[#5c0ac0] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full bg-white">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 min-[1440px]:px-[72px]! py-3 lg:py-0 lg:h-[96px] flex flex-wrap lg:flex-nowrap items-center justify-between gap-3 lg:gap-4 min-[1440px]:gap-0!">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden order-1 inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-[#ece0fa] bg-[#fbfaff] text-[#061a3f] cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2.5 4.5H15.5M2.5 9H15.5M2.5 13.5H15.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

          <div
            ref={searchContainerRef}
            className="relative order-4 lg:order-1 w-full lg:w-[260px] xl:w-[320px] min-[1440px]:w-[360px]! shrink-0"
          >
            <div className="w-full h-[48px] px-[14px] sm:px-[18px] gap-[10px] rounded-[12px] bg-[#fbfaff] border border-[#c293fc] flex items-center">
              <img
                src={HEADER_ICONS.search}
                alt=""
                aria-hidden="true"
                className="w-[18px] h-[18px] shrink-0"
              />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onChange={(e) => {
                  setIsSearchFocused(true);
                  onSearchChange(e.target.value);
                }}
                placeholder="Search compounds, e.g. BPC-157"
                aria-label="Search compounds"
                className="w-full min-w-0 bg-transparent text-[16px] font-normal leading-[1.6] text-[#0b1b3a] placeholder:text-[rgba(81,96,122,0.8)] outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {trimmedQuery.length > 0 && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="w-[22px] h-[22px] rounded-full bg-[#ece0fa] text-[#5c0ac0] hover:bg-[#cdb6ea] flex items-center justify-center text-[14px] font-bold leading-none shrink-0 cursor-pointer transition-colors"
                >
                  ×
                </button>
              )}
            </div>

            {showDropdown && (
              <div
                role="listbox"
                aria-label="Matching compounds"
                className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 rounded-[16px] bg-white border border-[#ece0fa] p-2 max-h-[360px] overflow-y-auto"
                style={{ boxShadow: 'var(--shadow-float)' }}
              >
                {searchMatches.length > 0 ? (
                  <div className="flex flex-col gap-1">
                    {searchMatches.map((product) => {
                      const isAdded = dropdownAddedId === product.id;
                      return (
                        <div
                          key={product.id}
                          role="option"
                          aria-selected={false}
                          className="flex items-center justify-between gap-2 p-2 rounded-[12px] hover:bg-[#fbfaff] transition-colors"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setIsSearchFocused(false);
                              if (onSelectSearchResult) {
                                onSelectSearchResult(product);
                              } else {
                                onSearchChange(product.name);
                                document
                                  .getElementById('best-sellers')
                                  ?.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start',
                                  });
                              }
                            }}
                            className="flex-1 min-w-0 text-left cursor-pointer"
                          >
                            <p className="text-[14px] font-bold leading-[1.25] text-[#061a3f] truncate">
                              {product.name}
                            </p>
                            <p className="text-[12px] font-normal text-[#51607a] truncate">
                              {product.category} · {product.dosage} · $
                              {product.price.toFixed(2)}
                            </p>
                          </button>

                          {onAddToCart && (
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation();
                                handleQuickAdd(product);
                              }}
                              className={`px-2.5 py-1.5 rounded-[8px] text-white text-[12px] font-bold leading-none shrink-0 cursor-pointer transition-colors ${
                                isAdded
                                  ? 'bg-[#12b76a]'
                                  : 'bg-[#061a3f] hover:bg-[#0b275c]'
                              }`}
                            >
                              {isAdded ? 'Added' : '+ Add'}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="px-3 py-4 text-center flex flex-col items-center gap-2">
                    <p className="text-[13px] text-[#51607a]">
                      No compounds matched &ldquo;{searchQuery.trim()}&rdquo;
                    </p>
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      className="text-[12px] font-semibold text-[#5c0ac0] hover:underline cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <a href="#top" className="order-2 shrink-0" aria-label="Back to top">
            <BrandLogo variant="header" />
          </a>

          <div className="order-3 w-auto lg:w-[260px] xl:w-[320px] min-[1440px]:w-[360px]! flex items-center justify-end gap-3 sm:gap-[22px] shrink-0">
            <button
              type="button"
              onClick={onAccountClick}
              aria-label="Account"
              className="inline-flex items-center gap-[8px] text-ui-nav text-[#0b1b3a] hover:text-[#5c0ac0] transition-colors cursor-pointer whitespace-nowrap"
            >
              <img
                src={HEADER_ICONS.user}
                alt=""
                aria-hidden="true"
                className="w-[20px] h-[20px] shrink-0"
              />
              <span className="hidden sm:inline">Account</span>
            </button>

            <button
              type="button"
              onClick={onCartClick}
              className="inline-flex items-center gap-[8px] text-ui-nav text-[#0b1b3a] hover:text-[#5c0ac0] transition-colors cursor-pointer whitespace-nowrap"
            >
              <img
                src={HEADER_ICONS.bag}
                alt=""
                aria-hidden="true"
                className="w-[20px] h-[20px] shrink-0"
              />
              <span>Cart ({cartCount})</span>
            </button>
          </div>
        </div>
      </div>

      <div className="hidden lg:block w-full bg-white border-y border-[#cdb6ea]">
        <div className="w-full max-w-[1440px] mx-auto min-h-[56px] min-[1440px]:h-[56px] py-2 min-[1440px]:py-0 flex items-center justify-center px-6 xl:px-10 min-[1440px]:px-[72px]!">
          <nav
            aria-label="Category navigation"
            className="flex flex-wrap min-[1440px]:flex-nowrap items-center justify-center gap-5 xl:gap-7 min-[1440px]:gap-[40px]!"
          >
            {CATEGORY_NAV_LINKS.map((link) => {
              const isActive =
                Boolean(link.highlight) ||
                (Boolean(link.tabFilter) && activeCategory === link.tabFilter);

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    if (link.tabFilter) {
                      onSelectCategory?.(link.tabFilter);
                    }
                  }}
                  className={`text-ui-nav whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-[#5c0ac0]'
                      : 'text-[#0b1b3a] hover:text-[#5c0ac0]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden w-full bg-[#fbfaff] border-y border-[#cdb6ea] px-4 sm:px-6 py-4 flex flex-col gap-3">
          <nav
            aria-label="Mobile category navigation"
            className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1"
          >
            {CATEGORY_NAV_LINKS.map((link) => {
              const isActive =
                Boolean(link.highlight) ||
                (Boolean(link.tabFilter) && activeCategory === link.tabFilter);

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (link.tabFilter) {
                      onSelectCategory?.(link.tabFilter);
                    }
                  }}
                  className={`py-2 text-ui-nav transition-colors ${
                    isActive
                      ? 'text-[#5c0ac0]'
                      : 'text-[#0b1b3a] hover:text-[#5c0ac0]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="border-t border-[#ece0fa] pt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            {UTILITY_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => {
                  setMobileMenuOpen(false);
                  if (link.label === 'Contact') {
                    event.preventDefault();
                    onContactClick?.();
                  } else if (link.label === 'Track order') {
                    event.preventDefault();
                    onAccountClick?.();
                  }
                }}
                className="text-[13px] font-normal leading-[1.5] text-[#51607a] hover:text-[#5c0ac0] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
