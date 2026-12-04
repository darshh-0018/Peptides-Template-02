import { BRAND_CONFIG } from '../data/brand';

export interface BrandLogoProps {
  variant?: 'header' | 'footer';
  className?: string;
}

/**
 * White-label wordmark placeholder sized to the Header (132×62.5)
 * and Footer (200×94.7) brand slots without external logo assets.
 */
export function BrandLogo({ variant = 'header', className = '' }: BrandLogoProps) {
  const isFooter = variant === 'footer';

  const slotSize = isFooter
    ? 'w-[200px] h-[94.7px]'
    : 'w-[132px] h-[62.5px]';

  const textSize = isFooter
    ? 'text-[22px] tracking-[-0.03em]'
    : 'text-[15px] tracking-[-0.025em]';

  const badgePadding = isFooter
    ? 'px-4 py-2.5 rounded-[14px]'
    : 'px-3 py-1.5 rounded-[10px]';

  const dotSize = isFooter ? 'w-2.5 h-2.5' : 'w-2 h-2';

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 select-none ${slotSize} ${className}`}
      aria-label={BRAND_CONFIG.brandName}
    >
      <span
        className={`inline-flex items-center gap-2 border border-[#ece0fa] bg-[#fbfaff] ${badgePadding}`}
      >
        <span
          className={`inline-block rounded-full bg-[#5c0ac0] shrink-0 ${dotSize}`}
          aria-hidden="true"
        />
        <span
          className={`font-sans font-extrabold uppercase leading-none text-[#061a3f] whitespace-nowrap ${textSize}`}
        >
          {BRAND_CONFIG.logoText}
        </span>
      </span>
    </span>
  );
}
