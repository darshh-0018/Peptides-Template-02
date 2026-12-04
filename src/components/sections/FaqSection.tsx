import { FAQ_ITEMS, FAQ_SECTION } from '../../data/catalog';
import { Button } from '../Button';

export interface FaqSectionProps {
  openFaqIds: string[];
  onToggleFaq: (id: string) => void;
  onViewAllFaqs?: () => void;
  onContactClick?: () => void;
}

export function FaqSection({
  openFaqIds,
  onToggleFaq,
  onViewAllFaqs,
  onContactClick,
}: FaqSectionProps) {
  const allExpanded = openFaqIds.length === FAQ_ITEMS.length;
  return (
    <section id="faq" className="w-full bg-white">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-24 min-[1440px]:px-[320px]! py-16 md:py-20 min-[1440px]:py-[112px]! flex flex-col items-center gap-10 min-[1440px]:gap-[48px]">
        <div className="flex flex-col items-center gap-[16px] text-center">
          <p className="text-label-caps text-[#5c0ac0]">{FAQ_SECTION.kicker}</p>
          <h2 className="text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.6px] font-extrabold min-[1440px]:text-heading-h1! text-[#0b1b3a] whitespace-normal min-[1440px]:whitespace-nowrap">
            {FAQ_SECTION.title}
          </h2>
          <p className="text-body-m sm:text-body-l text-[#51607a] w-full max-w-[640px] min-[1440px]:w-[640px]">
            {FAQ_SECTION.subtitle}
          </p>
        </div>

        <div className="w-full flex flex-col items-start">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqIds.includes(item.id);

            return (
              <div
                key={item.id}
                className="w-full border-b border-[#ece0fa] py-[24px] flex flex-col items-start gap-[10px]"
              >
                <button
                  type="button"
                  onClick={() => onToggleFaq(item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-[16px] text-left cursor-pointer"
                >
                  <span className="flex-1 text-[16px] sm:text-[18px] font-semibold leading-[1.6] text-[#0b1b3a]">
                    {item.question}
                  </span>
                  <img
                    src={isOpen ? FAQ_SECTION.minusIcon : FAQ_SECTION.plusIcon}
                    alt=""
                    aria-hidden="true"
                    className="w-[20px] h-[20px] shrink-0"
                  />
                </button>

                {isOpen && (
                  <p className="text-body-m text-[#51607a] w-full">{item.answer}</p>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-[12px]">
          <button
            type="button"
            onClick={onContactClick}
            className="text-body-m text-[#51607a] hover:text-[#5c0ac0] transition-colors whitespace-normal sm:whitespace-nowrap text-center cursor-pointer"
          >
            {FAQ_SECTION.footerPrompt}
          </button>
          <Button
            variant="outline-lilac"
            shape="pill"
            iconSrc={FAQ_SECTION.ctaIcon}
            onClick={onViewAllFaqs}
          >
            {allExpanded ? 'Collapse all FAQs' : FAQ_SECTION.ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
