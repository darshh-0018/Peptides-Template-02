import {
  BUNDLE_SECTION,
  BUNDLE_TIERS,
  type BundleTier,
} from '../../data/catalog';
import { Button } from '../Button';
import { VialImage } from '../VialImage';

export interface BundleSectionProps {
  onStartBundle: (tier: BundleTier) => void;
}

export function BundleSection({ onStartBundle }: BundleSectionProps) {
  return (
    <section id="bundles" className="w-full bg-[#fbfaff]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px]! py-16 md:py-20 min-[1440px]:py-[112px]! flex flex-col items-center gap-8 min-[1440px]:gap-[40px]">
        <div className="flex flex-col items-center gap-[12px] text-center">
          <h2 className="text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.6px] font-extrabold min-[1440px]:text-heading-h1! text-[#2e075e]">
            {BUNDLE_SECTION.title}
          </h2>
          <p className="text-body-l text-[#51607a]">{BUNDLE_SECTION.subtitle}</p>
        </div>

        <div className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 min-[1440px]:flex min-[1440px]:items-end gap-5 min-[1440px]:gap-[20px]">
          {BUNDLE_TIERS.map((tier) => {
            const isBest = Boolean(tier.bestValue);

            return (
              <div
                key={tier.id}
                className={`w-full min-w-0 min-[1440px]:w-[386px] p-6 sm:p-[28px] min-[1440px]:p-[32px]! rounded-[20px] flex flex-col items-start gap-[16px] min-[1440px]:shrink-0 ${
                  isBest
                    ? 'bg-[#2e075e] md:col-span-2 lg:col-span-1'
                    : 'bg-white border border-[#ece0fa]'
                }`}
                style={
                  isBest ? { boxShadow: 'var(--shadow-bundle-best)' } : undefined
                }
              >
                {isBest && tier.badgeText && (
                  <span className="bg-[#5c0ac0] px-[12px] py-[6px] rounded-[999px] text-label-caps text-white">
                    {tier.badgeText}
                  </span>
                )}

                <p
                  className={`text-heading-h4 ${
                    isBest ? 'text-white' : 'text-[#2e075e]'
                  }`}
                >
                  {tier.vialsLabel}
                </p>

                <p
                  className={`text-[44px] sm:text-[52px] lg:text-[46px] leading-none tracking-[-1.2px] font-extrabold min-[1440px]:text-display-l! whitespace-nowrap ${
                    isBest ? 'text-white' : 'text-[#5c0ac0]'
                  }`}
                >
                  {tier.discountLabel}
                </p>

                <p
                  className={`text-body-m w-full min-[1440px]:w-[322px] ${
                    isBest ? 'text-[#fbfaff]' : 'text-[#51607a]'
                  }`}
                >
                  {tier.description}
                </p>

                <div className="flex items-start h-[110px] max-w-full overflow-hidden">
                  {Array.from({ length: tier.vialCount }).map((_, idx) => (
                    <div
                      key={idx}
                      className="relative w-[44px] h-[110px] overflow-hidden shrink-0"
                    >
                      <div className="absolute left-[-33px] top-0 w-[110px] h-[110px]">
                        <VialImage
                          size="bundle"
                          alt={`${tier.vialsLabel} research vial`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  variant={isBest ? 'white' : 'outline-lilac'}
                  shape="pill"
                  fullWidth
                  iconSrc={tier.ctaIcon}
                  onClick={() => onStartBundle(tier)}
                >
                  {tier.ctaLabel}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
