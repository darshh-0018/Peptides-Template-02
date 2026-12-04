import { useEffect, useState, type FormEvent } from 'react';
import { BRAND_CONFIG } from '../data/brand';
import { BUNDLE_TIERS } from '../data/catalog';
import { Button } from './Button';

export interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenContact?: () => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface LookupResult {
  orderId: string;
  email: string;
}

export function AccountModal({
  isOpen,
  onClose,
  cartCount,
  onOpenCart,
  onOpenContact,
}: AccountModalProps) {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<LookupResult | null>(null);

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedOrderId = orderId.trim();
    const trimmedEmail = email.trim();

    if (!trimmedOrderId) {
      setErrorMessage(
        `Enter an Order ID (for example ${BRAND_CONFIG.lotPrefix}-1042).`,
      );
      setLookupResult(null);
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMessage('Enter the valid email address used for your order.');
      setLookupResult(null);
      return;
    }

    setErrorMessage(null);
    setLookupResult({
      orderId: trimmedOrderId.toUpperCase(),
      email: trimmedEmail,
    });
  };

  const handleViewCart = () => {
    onClose();
    onOpenCart();
  };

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
        aria-label={`${BRAND_CONFIG.brandName} Researcher Account`}
        className="w-full max-w-[480px] max-h-[90vh] overflow-y-auto rounded-[20px] bg-white border border-[#ece0fa] flex flex-col"
        style={{ boxShadow: 'var(--shadow-coa)' }}
      >
        <div className="px-6 py-5 border-b border-[#ece0fa] bg-[#fbfaff] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[10px] bg-white border border-[#ece0fa] flex items-center justify-center shrink-0">
              <img
                src="/assets/icons/user.svg"
                alt=""
                aria-hidden="true"
                className="w-5 h-5"
              />
            </div>
            <div>
              <h2 className="text-[18px] font-extrabold leading-[1.2] text-[#061a3f]">
                {BRAND_CONFIG.brandName} Researcher Account
              </h2>
              <p className="text-[12px] text-[#51607a]">{BRAND_CONFIG.domain}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close researcher account modal"
            className="w-9 h-9 rounded-[10px] border border-[#ece0fa] bg-white text-[#0b1b3a] hover:border-[#c293fc] hover:text-[#5c0ac0] flex items-center justify-center text-[18px] font-bold leading-none shrink-0 cursor-pointer transition-colors"
          >
            ×
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div className="rounded-[14px] border border-[#ece0fa] bg-[#fbfaff] p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[1.1px] text-[#5c0ac0]">
                Active session cart
              </p>
              <p className="text-[16px] font-bold text-[#061a3f] mt-0.5">
                {cartCount} {cartCount === 1 ? 'vial' : 'vials'} in cart
              </p>
            </div>
            <Button variant="dark" size="sm" onClick={handleViewCart}>
              View cart
            </Button>
          </div>

          <div className="rounded-[14px] border border-[#ece0fa] bg-white p-4 flex flex-col gap-2.5">
            <p className="text-[12px] font-bold uppercase tracking-[1.1px] text-[#5c0ac0]">
              Automatic bundle discount tiers
            </p>
            <div className="grid grid-cols-3 gap-2">
              {BUNDLE_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`rounded-[10px] px-3 py-2.5 border text-center ${
                    tier.bestValue
                      ? 'bg-[#fbfaff] border-[#c293fc]'
                      : 'bg-[#fbfaff] border-[#ece0fa]'
                  }`}
                >
                  <p className="text-[13px] font-bold text-[#061a3f]">
                    {tier.vialsLabel}
                  </p>
                  <p className="text-[12px] font-semibold text-[#5c0ac0]">
                    {tier.discountLabel}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[14px] border border-[#ece0fa] bg-white p-4 flex flex-col gap-3"
          >
            <div>
              <h3 className="text-[15px] font-bold text-[#061a3f]">
                Order Status Lookup
              </h3>
              <p className="text-[12px] text-[#51607a]">
                Check Ontario Xpresspost dispatch status with your order ID and email.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold text-[#0b1b3a]">
                  Order ID
                </span>
                <input
                  type="text"
                  value={orderId}
                  onChange={(event) => setOrderId(event.target.value)}
                  placeholder={`e.g. ${BRAND_CONFIG.lotPrefix}-1042`}
                  className="h-[42px] px-3 rounded-[10px] border border-[#d6e4f5] focus:border-[#5c0ac0] bg-[#fbfaff] text-[14px] text-[#0b1b3a] outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold text-[#0b1b3a]">
                  Researcher Email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="researcher@institution.ca"
                  className="h-[42px] px-3 rounded-[10px] border border-[#d6e4f5] focus:border-[#5c0ac0] bg-[#fbfaff] text-[14px] text-[#0b1b3a] outline-none"
                />
              </label>
            </div>

            {errorMessage && (
              <p role="alert" className="text-[13px] font-semibold text-[#b42318]">
                {errorMessage}
              </p>
            )}

            {lookupResult && (
              <div className="rounded-[10px] border border-[#12b76a]/40 bg-[#e7f8ef]/60 p-3 flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <img
                    src="/assets/icons/check-coa.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-4 h-4 shrink-0"
                  />
                  <span className="text-[13px] font-bold text-[#061a3f]">
                    Order {lookupResult.orderId} · Ready for dispatch
                  </span>
                </div>
                <p className="text-[12px] text-[#51607a]">
                  Canada Post Xpresspost · Tracked Ontario dispatch · Updates sent to{' '}
                  {lookupResult.email}
                </p>
              </div>
            )}

            <Button type="submit" variant="dark" shape="pill" fullWidth>
              Check dispatch status
            </Button>
          </form>

          <div className="pt-2 border-t border-[#ece0fa] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#51607a]">
            <span>
              Support:{' '}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenContact?.();
                }}
                className="font-semibold text-[#5c0ac0] hover:underline cursor-pointer"
              >
                Contact form ({BRAND_CONFIG.supportEmail})
              </button>
            </span>
            <span>Verified domain: {BRAND_CONFIG.domain}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
