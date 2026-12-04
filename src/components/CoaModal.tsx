import { useEffect, useMemo, useRef, useState } from 'react';
import { BRAND_CONFIG } from '../data/brand';
import { COA_DOCUMENT, PRODUCTS, type Product } from '../data/catalog';
import { Button } from './Button';

export interface CoaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart?: (product: Product) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getProductLotCode(product: Product): string {
  if (product.id === 'retatrutide-50mg') {
    return 'RE50';
  }
  const normalized = product.slug.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  return normalized.slice(0, 4).padEnd(4, 'X');
}

export function getProductLotLabel(product: Product): string {
  if (product.id === 'retatrutide-10mg') {
    return `Lot ${BRAND_CONFIG.lotPrefix}-RETA-02 · Sep 26, 2026`;
  }
  return `Lot ${BRAND_CONFIG.lotPrefix}-${getProductLotCode(product)}-02 · Sep 2026`;
}

export function CoaModal({ isOpen, onClose, onAddToCart }: CoaModalProps) {
  const [selectedProductId, setSelectedProductId] =
    useState<string>('retatrutide-10mg');
  const [filterQuery, setFilterQuery] = useState('');
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const addedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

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

  const filteredProducts = useMemo(() => {
    const query = filterQuery.trim().toLowerCase();
    if (!query) {
      return PRODUCTS;
    }

    return PRODUCTS.filter((product) => {
      const lotLabel = getProductLotLabel(product);
      return [
        product.name,
        product.category,
        product.dosage,
        product.slug,
        lotLabel,
      ].some((field) => field.toLowerCase().includes(query));
    });
  }, [filterQuery]);

  if (!isOpen) {
    return null;
  }

  const selectedProduct =
    PRODUCTS.find((item) => item.id === selectedProductId) ?? PRODUCTS[0];
  const selectedLotLabel = getProductLotLabel(selectedProduct);
  const isSelectedAdded = addedProductId === selectedProduct.id;

  const coaRows = [
    { test: 'Purity', method: 'HPLC-UV', result: selectedProduct.purity },
    { test: 'Identity', method: 'Mass spec', result: 'Confirmed' },
    { test: 'Endotoxin', method: 'USP <85>', result: 'Pass' },
    { test: 'Heavy metals', method: 'USP <233>', result: 'Pass' },
  ];

  const handleAdd = () => {
    if (!onAddToCart) return;
    onAddToCart(selectedProduct);
    setAddedProductId(selectedProduct.id);
    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = window.setTimeout(() => {
      setAddedProductId((current) =>
        current === selectedProduct.id ? null : current,
      );
    }, 1800);
  };

  const supportHref = EMAIL_PATTERN.test(BRAND_CONFIG.supportEmail)
    ? `mailto:${BRAND_CONFIG.supportEmail}?subject=${encodeURIComponent(`COA Inquiry: ${selectedProduct.name} (${selectedLotLabel})`)}`
    : '#footer';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#061a3f]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Certificate of analysis library"
        className="w-full max-w-[780px] max-h-[90vh] overflow-y-auto rounded-[20px] bg-white border border-[#ece0fa] flex flex-col"
        style={{ boxShadow: 'var(--shadow-coa)' }}
      >
        <div className="px-5 sm:px-7 py-5 border-b border-[#ece0fa] bg-[#fbfaff] flex items-center justify-between gap-4">
          <div>
            <p className="text-label-caps text-[#5c0ac0]">
              {BRAND_CONFIG.brandName} · COA Library
            </p>
            <h2 className="text-[20px] sm:text-[22px] font-extrabold leading-[1.2] text-[#061a3f] mt-1">
              Batch certificates & analytical reports
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close COA library"
            className="w-9 h-9 rounded-[10px] border border-[#ece0fa] bg-white text-[#0b1b3a] hover:border-[#c293fc] hover:text-[#5c0ac0] flex items-center justify-center text-[18px] font-bold leading-none shrink-0 cursor-pointer transition-colors"
          >
            ×
          </button>
        </div>

        <div className="p-5 sm:p-7 flex flex-col md:flex-row gap-5">
          <div className="w-full md:w-[250px] shrink-0 flex flex-col gap-3">
            <div className="h-[42px] px-3 rounded-[10px] bg-[#fbfaff] border border-[#c293fc] flex items-center gap-2">
              <img
                src="/assets/icons/search-header.svg"
                alt=""
                aria-hidden="true"
                className="w-4 h-4 shrink-0"
              />
              <input
                type="search"
                value={filterQuery}
                onChange={(event) => setFilterQuery(event.target.value)}
                placeholder="Filter compound or lot..."
                aria-label="Filter COA library compounds"
                className="w-full bg-transparent text-[14px] text-[#0b1b3a] placeholder:text-[#51607a] outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {filterQuery.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() => setFilterQuery('')}
                  aria-label="Clear COA filter"
                  className="text-[13px] font-bold text-[#5c0ac0] cursor-pointer px-1"
                >
                  ×
                </button>
              )}
            </div>

            <div
              role="listbox"
              aria-label="Select compound COA"
              className="flex md:flex-col gap-1.5 overflow-x-auto md:overflow-x-visible md:max-h-[340px] md:overflow-y-auto pb-1 md:pb-0 md:pr-1"
            >
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => {
                  const isSelected = product.id === selectedProduct.id;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => setSelectedProductId(product.id)}
                      className={`shrink-0 md:w-full text-left px-3 py-2.5 rounded-[10px] border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#5c0ac0] text-white border-[#5c0ac0]'
                          : 'bg-[#fbfaff] text-[#0b1b3a] border-[#ece0fa] hover:border-[#cdb6ea]'
                      }`}
                    >
                      <p className="text-[13px] font-bold leading-[1.25] whitespace-nowrap md:whitespace-normal">
                        {product.name}
                      </p>
                      <p
                        className={`text-[11px] mt-0.5 whitespace-nowrap ${
                          isSelected ? 'text-white/80' : 'text-[#51607a]'
                        }`}
                      >
                        {product.dosage} · {product.purity}
                      </p>
                    </button>
                  );
                })
              ) : (
                <div className="w-full rounded-[10px] border border-[#ece0fa] bg-[#fbfaff] p-3 text-center">
                  <p className="text-[13px] text-[#51607a]">
                    No lots matched &ldquo;{filterQuery.trim()}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFilterQuery('')}
                    className="mt-1 text-[12px] font-semibold text-[#5c0ac0] hover:underline cursor-pointer"
                  >
                    Clear filter
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-4">
            <div className="w-full bg-white border border-[#ece0fa] rounded-[16px] overflow-hidden">
              <div className="bg-[#fbfaff] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[1.1px] text-[#5c0ac0]">
                    {selectedProduct.categoryLabel} · {selectedProduct.dosage}
                  </p>
                  <h3 className="text-[18px] font-bold text-[#061a3f] mt-0.5">
                    {COA_DOCUMENT.title} — {selectedProduct.name}
                  </h3>
                  <p className="text-[13px] text-[#51607a] mt-0.5">
                    {selectedLotLabel}
                  </p>
                </div>

                <div className="bg-[#f1f1f3] px-3 py-1.5 rounded-[999px] inline-flex items-center gap-1.5 shrink-0">
                  <img
                    src={COA_DOCUMENT.statusIcon}
                    alt=""
                    aria-hidden="true"
                    className="w-[14px] h-[14px] shrink-0"
                  />
                  <span className="text-[13px] font-bold leading-[1.2] text-[#12b76a]">
                    {COA_DOCUMENT.status}
                  </span>
                </div>
              </div>

              <div className="bg-white px-5 py-3 grid grid-cols-3 gap-2 text-label-caps text-[#51607a]">
                <span>Test</span>
                <span>Method</span>
                <span className="text-right sm:text-left">Result</span>
              </div>

              {coaRows.map((row) => (
                <div
                  key={row.test}
                  className="border-t border-[#ece0fa] px-5 py-3.5 grid grid-cols-3 gap-2 text-[14px] sm:text-[15px]"
                >
                  <span className="font-semibold text-[#0b1b3a]">{row.test}</span>
                  <span className="font-normal text-[#51607a]">{row.method}</span>
                  <span className="font-bold text-[#5c0ac0] text-right sm:text-left">
                    {row.result}
                  </span>
                </div>
              ))}

              <div className="bg-[#fbfaff] px-5 py-3.5 border-t border-[#ece0fa] flex items-center gap-2.5">
                <img
                  src={COA_DOCUMENT.footerIcon}
                  alt=""
                  aria-hidden="true"
                  className="w-4 h-4 shrink-0"
                />
                <p className="text-[13px] text-[#51607a]">
                  {COA_DOCUMENT.verifiedText}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {onAddToCart && (
                  <Button
                    variant="dark"
                    size="sm"
                    iconSrc="/assets/icons/bag-card.svg"
                    iconPosition="left"
                    onClick={handleAdd}
                  >
                    {isSelectedAdded
                      ? 'Added'
                      : `Add to cart · $${selectedProduct.price.toFixed(2)}`}
                  </Button>
                )}

                <a
                  href={supportHref}
                  className="text-[14px] font-semibold text-[#5c0ac0] hover:underline"
                >
                  Contact lab team
                </a>
              </div>

              <span className="text-[12px] text-[#51607a]">
                {BRAND_CONFIG.supportEmail}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
