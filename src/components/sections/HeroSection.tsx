import { useState, type MouseEvent } from 'react';
import { HERO_DATA, type Product } from '../../data/catalog';
import { Button } from '../Button';
import { VialImage } from '../VialImage';

export interface HeroSectionProps {
  onAddToCart: (product: Product) => void;
  onBrowseCatalogue?: () => void;
  isFeaturedAdded?: boolean;
}

export function HeroSection({
  onAddToCart,
  onBrowseCatalogue,
  isFeaturedAdded = false,
}: HeroSectionProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleStageMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  const handleStageMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section className="w-full bg-white overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto pt-8 pb-12 sm:pt-12 sm:pb-16 min-[1440px]:pt-[72px]! min-[1440px]:pb-[96px]! px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px]!">
        <div className="w-full max-w-[1200px] mx-auto flex flex-col xl:flex-row items-center justify-between gap-10 xl:gap-8 min-[1440px]:gap-0!">
          <div className="w-full xl:w-[520px] min-[1440px]:w-[580px]! flex flex-col items-start gap-5 sm:gap-6 min-[1440px]:gap-[28px]! min-[1440px]:shrink-0">
            <div className="bg-[#fbfaff] border border-[#c293fc] rounded-[999px] px-[14px] py-[8px] inline-flex items-center gap-[8px]">
              <img
                src={HERO_DATA.badgeIcon}
                alt=""
                aria-hidden="true"
                className="w-[8px] h-[8px] shrink-0"
              />
              <span className="text-[13px] sm:text-[14px] font-semibold leading-[1.5] text-[#0b1b3a]">
                {HERO_DATA.badgeText}
              </span>
            </div>

            <h1 className="text-[38px] sm:text-[52px] md:text-[60px] leading-[1.04] tracking-[-1px] font-extrabold min-[1440px]:text-display-l! text-[#061a3f] w-full min-[1440px]:w-[580px]">
              <span className="text-[#5c0ac0]">{HERO_DATA.headlineHighlight}</span>
              {HERO_DATA.headlineRemainder}
            </h1>

            <p className="w-full min-[1440px]:w-[520px] text-body-m sm:text-body-l text-[#51607a]">
              {HERO_DATA.subcopy}
            </p>

            <div className="flex flex-wrap items-center gap-[12px]">
              <Button
                variant="dark"
                shape="pill"
                href={HERO_DATA.primaryCtaHref}
                iconSrc={HERO_DATA.primaryCtaIcon}
                onClick={onBrowseCatalogue}
              >
                {HERO_DATA.primaryCtaLabel}
              </Button>
              <Button variant="secondary" shape="pill" href={HERO_DATA.secondaryCtaHref}>
                {HERO_DATA.secondaryCtaLabel}
              </Button>
            </div>

            <div className="flex items-center gap-[10px]">
              <div className="flex items-start gap-[2px] shrink-0" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((index) => (
                  <img
                    key={index}
                    src={HERO_DATA.starIcon}
                    alt=""
                    aria-hidden="true"
                    className="w-[16px] h-[16px] shrink-0"
                  />
                ))}
              </div>
              <p className="text-body-s text-[#51607a] whitespace-normal sm:whitespace-nowrap">
                {HERO_DATA.ratingSubtext}
              </p>
            </div>
          </div>

          <div
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
            className="relative w-full max-w-[560px] min-[1440px]:w-[560px] min-h-[420px] sm:min-h-0 sm:h-[600px] p-4 sm:p-0 rounded-[24px] sm:rounded-[32px] bg-[#f4f3ff] overflow-hidden flex flex-col items-center justify-between gap-3 sm:block shrink-0"
            style={{
              backgroundImage:
                'radial-gradient(235.2px 252px at 280px 270px, rgba(224,221,252,1) 0%, rgba(238,236,255,1) 70%, rgba(252,252,255,1) 100%)',
            }}
          >
            <div
              className="absolute left-1/2 top-[110px] -translate-x-1/2 w-[250px] h-[250px] sm:translate-x-0 sm:left-[70px] sm:top-[70px] sm:w-[420px] sm:h-[420px] pointer-events-none transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${parallax.x * -8}px, ${parallax.y * -8}px, 0)`,
              }}
            >
              <img
                src={HERO_DATA.ellipseGraphic}
                alt=""
                aria-hidden="true"
                className="animate-hero-halo size-full"
              />
            </div>

            <div
              className="relative z-10 w-[260px] h-[260px] sm:z-auto sm:absolute sm:left-[20px] sm:top-[30px] sm:w-[520px] sm:h-[520px] transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${parallax.x * 12}px, ${parallax.y * 10}px, 0)`,
              }}
            >
              <div className="animate-hero-vial size-full">
                <VialImage size="hero" alt={HERO_DATA.featuredProduct.name} />
              </div>
            </div>

            <div className="w-full grid grid-cols-2 gap-2 relative z-10 sm:contents">
              <div
                className="sm:absolute sm:left-[24px] sm:top-[120px] transition-transform duration-300 ease-out"
                style={{
                  transform: `translate3d(${parallax.x * 18}px, ${parallax.y * 14}px, 0)`,
                }}
              >
                <div
                  className="animate-hero-float-a bg-white p-3 rounded-[14px] flex items-center gap-2 min-w-0 sm:px-[16px] sm:py-[14px] sm:rounded-[16px] sm:gap-[10px]"
                  style={{ boxShadow: 'var(--shadow-float)' }}
                >
                  <div className="w-[28px] h-[28px] sm:w-[32px] sm:h-[32px] rounded-[999px] bg-[#e7f8ef] flex items-center justify-center shrink-0">
                    <img
                      src={HERO_DATA.purityCard.icon}
                      alt=""
                      aria-hidden="true"
                      className="w-[14px] h-[14px] sm:w-[16px] sm:h-[16px]"
                    />
                  </div>
                  <div className="flex flex-col gap-[2px] min-w-0">
                    <p className="text-[14px] sm:text-[17px] font-bold leading-[1.25] tracking-[-0.085px] text-[#061a3f] whitespace-normal sm:whitespace-nowrap">
                      {HERO_DATA.purityCard.title}
                    </p>
                    <p className="text-[11px] sm:text-[12px] font-normal leading-[1.4] sm:leading-[1.5] text-[#51607a] whitespace-normal sm:whitespace-nowrap">
                      {HERO_DATA.purityCard.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="sm:absolute sm:left-[350px] sm:top-[330px] transition-transform duration-300 ease-out"
                style={{
                  transform: `translate3d(${parallax.x * 22}px, ${parallax.y * 16}px, 0)`,
                }}
              >
                <div
                  className="animate-hero-float-b bg-white p-3 rounded-[14px] flex items-center gap-2 min-w-0 sm:px-[16px] sm:py-[14px] sm:rounded-[16px] sm:gap-[10px]"
                  style={{ boxShadow: 'var(--shadow-float)' }}
                >
                  <img
                    src={HERO_DATA.dispatchCard.icon}
                    alt=""
                    aria-hidden="true"
                    className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px] shrink-0"
                  />
                  <div className="flex flex-col gap-[2px] min-w-0">
                    <p className="text-[14px] sm:text-[17px] font-bold leading-[1.25] tracking-[-0.085px] text-[#061a3f] whitespace-normal sm:whitespace-nowrap">
                      {HERO_DATA.dispatchCard.title}
                    </p>
                    <p className="text-[11px] sm:text-[12px] font-normal leading-[1.4] sm:leading-[1.5] text-[#51607a] whitespace-normal sm:whitespace-nowrap">
                      {HERO_DATA.dispatchCard.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="relative z-10 w-full h-auto min-h-[72px] py-2.5 sm:py-0 sm:h-[76px] sm:absolute sm:left-[24px] sm:top-[500px] sm:w-[512px] pl-4 sm:pl-[20px] pr-[10px] bg-white rounded-[18px] flex items-center gap-3 sm:gap-[14px] transition-transform duration-300 hover:-translate-y-0.5"
              style={{ boxShadow: 'var(--shadow-float)' }}
            >
              <div className="flex-1 min-w-0 flex flex-col gap-[2px]">
                <p className="text-[15px] sm:text-[17px] font-bold leading-[1.25] tracking-[-0.085px] text-[#061a3f] truncate">
                  {HERO_DATA.featuredChipTitle}
                </p>
                <p className="text-[12px] font-normal leading-[1.5] text-[#51607a] truncate">
                  {HERO_DATA.featuredChipSubtext}
                </p>
              </div>

              {isFeaturedAdded && (
                <span className="px-[8px] py-[2px] rounded-full bg-[#e7f8ef] text-[#12b76a] text-[11px] font-bold leading-[1.2] whitespace-nowrap">
                  Added
                </span>
              )}

              <span className="text-[18px] sm:text-ui-price text-[#061a3f] whitespace-nowrap">
                ${HERO_DATA.featuredProduct.price.toFixed(2)}
              </span>

              <button
                type="button"
                onClick={() => onAddToCart(HERO_DATA.featuredProduct)}
                aria-label={
                  isFeaturedAdded
                    ? `${HERO_DATA.featuredProduct.name} added to cart`
                    : `Add ${HERO_DATA.featuredProduct.name} to cart`
                }
                className={`w-[46px] h-[46px] sm:w-[52px] sm:h-[52px] rounded-[14px] transition-all active:scale-95 flex items-center justify-center shrink-0 cursor-pointer ${
                  isFeaturedAdded
                    ? 'bg-[#12b76a] hover:bg-[#12b76a]'
                    : 'bg-[#061a3f] hover:bg-[#0b275c]'
                }`}
              >
                {isFeaturedAdded ? (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 10.5L8.25 14.25L15.5 6.5"
                      stroke="#FFFFFF"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <img
                    src={HERO_DATA.featuredPlusIcon}
                    alt=""
                    aria-hidden="true"
                    className="w-[20px] h-[20px]"
                  />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
