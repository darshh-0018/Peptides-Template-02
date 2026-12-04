import { useState, type FormEvent } from 'react';
import {
  COMPLIANCE_BAR,
  FOOTER_BRAND,
  FOOTER_COLUMNS,
  FOOTER_NEWSLETTER,
  PAYMENT_CHIPS,
  type BestSellerTab,
} from '../../data/catalog';
import { BrandLogo } from '../BrandLogo';
import { Button } from '../Button';

export interface FooterProps {
  onSubscribe?: (email: string) => void;
  onSelectCategory?: (tab: BestSellerTab | 'Lab supplies') => void;
  onContactClick?: () => void;
  onTrackOrderClick?: () => void;
}

export function Footer({
  onSubscribe,
  onSelectCategory,
  onContactClick,
  onTrackOrderClick,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    onSubscribe?.(trimmed);
    setStatus({
      type: 'success',
      message: `Subscribed ${trimmed} for COA & restock updates.`,
    });
    setEmail('');
  };

  return (
    <footer id="footer" className="w-full bg-white">
      <div className="w-full max-w-[1440px] mx-auto pt-14 md:pt-20 min-[1440px]:pt-[96px]! pb-8 min-[1440px]:pb-[40px] px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px]! flex flex-col items-start gap-10 min-[1440px]:gap-[56px]">
        <div className="w-full border-b border-[#e1c8fe] pb-10 min-[1440px]:pb-[56px] flex flex-col items-center gap-[20px]">
          <h2 className="text-[28px] sm:text-[34px] leading-[1.1] tracking-[-0.4px] font-extrabold min-[1440px]:text-heading-h2! text-[#0b1b3a] text-center">
            {FOOTER_NEWSLETTER.title}
          </h2>
          <p className="text-body-l text-[#51607a] text-center">
            {FOOTER_NEWSLETTER.subtitle}
          </p>

          <form
            noValidate
            onSubmit={handleSubmit}
            className="w-full max-w-[520px] min-[1440px]:w-[520px] bg-[#fbfaff] border border-[#e1c8fe] rounded-[999px] pl-4 sm:pl-[20px] pr-[6px] py-[6px] flex items-center gap-2 sm:gap-[12px]"
          >
            <img
              src={FOOTER_NEWSLETTER.icon}
              alt=""
              aria-hidden="true"
              className="w-[18px] h-[18px] shrink-0"
            />
            <input
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (status) {
                  setStatus(null);
                }
              }}
              placeholder={FOOTER_NEWSLETTER.placeholder}
              aria-label="Email address"
              className="flex-1 min-w-0 bg-transparent text-body-m text-[#0b1b3a] placeholder:text-[rgba(11,27,58,0.6)] outline-none"
            />
            <Button
              type="submit"
              variant="subscribe"
              shape="pill"
              className="max-sm:px-4! max-sm:py-3! shrink-0"
            >
              {FOOTER_NEWSLETTER.ctaLabel}
            </Button>
          </form>

          {status && (
            <p
              role="status"
              className={`text-body-s ${
                status.type === 'error' ? 'text-[#b42318]' : 'text-[#12b76a]'
              }`}
            >
              {status.message}
            </p>
          )}
        </div>

        <div className="w-full flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-8">
          <div className="w-full lg:w-[300px] min-[1440px]:w-[340px]! flex flex-col items-start gap-[20px] min-[1440px]:shrink-0">
            <BrandLogo variant="footer" />

            <div className="flex items-center gap-[10px] min-w-0 max-w-full">
              <img
                src={FOOTER_BRAND.emailIcon}
                alt=""
                aria-hidden="true"
                className="w-[18px] h-[18px] shrink-0"
              />
              <a
                href={`mailto:${FOOTER_BRAND.email}`}
                className="text-[16px] font-semibold leading-[1.6] text-[#0b1b3a] hover:text-[#5c0ac0] transition-colors min-[1440px]:whitespace-nowrap break-all sm:break-normal"
              >
                {FOOTER_BRAND.email}
              </a>
            </div>

            <div className="flex items-center gap-[10px] min-w-0 max-w-full">
              <img
                src={FOOTER_BRAND.hoursIcon}
                alt=""
                aria-hidden="true"
                className="w-[18px] h-[18px] shrink-0"
              />
              <span className="text-body-s text-[#51607a] min-[1440px]:whitespace-nowrap">
                {FOOTER_BRAND.hoursText}
              </span>
            </div>
          </div>

          <div className="w-full lg:w-auto grid grid-cols-2 sm:grid-cols-3 min-[1440px]:flex min-[1440px]:items-start gap-8 min-[1440px]:gap-[64px] min-[1440px]:whitespace-nowrap">
            {FOOTER_COLUMNS.map((col) => (
              <div
                key={col.title}
                className="w-full min-w-0 min-[1440px]:w-[160px] flex flex-col items-start gap-[14px]"
              >
                <p className="text-label-caps text-[#0b1b3a]">{col.title}</p>
                {col.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(event) => {
                      if (link.label === 'Contact') {
                        event.preventDefault();
                        onContactClick?.();
                        return;
                      }
                      if (link.label === 'Track order') {
                        event.preventDefault();
                        onTrackOrderClick?.();
                        return;
                      }
                      if (link.tabFilter) {
                        onSelectCategory?.(link.tabFilter);
                      }
                    }}
                    className="text-body-m text-[#51607a] hover:text-[#5c0ac0] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div
          id="compliance"
          className="w-full bg-[#e9e5fd] rounded-[14px] px-4 sm:px-[24px] py-4 sm:py-[18px] flex flex-col md:flex-row md:items-center gap-3 md:gap-[12px]"
        >
          <div className="flex items-start md:items-center gap-[12px] flex-1 min-w-0">
            <img
              src={COMPLIANCE_BAR.icon}
              alt=""
              aria-hidden="true"
              className="w-[18px] h-[18px] shrink-0 mt-0.5 md:mt-0"
            />
            <p className="flex-1 min-w-0 text-[14px] font-semibold leading-[1.5] text-[#0b1b3a]">
              {COMPLIANCE_BAR.text}
            </p>
          </div>
          <div className="flex flex-wrap items-start gap-[8px]">
            {PAYMENT_CHIPS.map((chip) => (
              <span
                key={chip}
                className="bg-white border border-[#e1c8fe] rounded-[6px] px-[12px] py-[6px] text-[10px] font-bold leading-[1.2] tracking-[1.2px] uppercase text-[#51607a] whitespace-nowrap"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <p className="text-body-s text-[#51607a]">{COMPLIANCE_BAR.copyright}</p>
      </div>
    </footer>
  );
}
