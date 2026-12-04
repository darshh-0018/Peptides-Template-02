import {
  RESEARCH_CATEGORIES,
  RESEARCH_CATEGORIES_SECTION,
  type BestSellerTab,
} from '../../data/catalog';
import { VialImage } from '../VialImage';

export interface CategoriesSectionProps {
  onSelectCategory: (tab: BestSellerTab) => void;
}

export function CategoriesSection({ onSelectCategory }: CategoriesSectionProps) {
  return (
    <section id="categories" className="w-full bg-white">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px]! py-16 md:py-20 min-[1440px]:py-[112px]! flex flex-col items-center gap-[40px]">
        <div className="flex flex-col items-center gap-[12px] text-center">
          <h2 className="text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.6px] font-extrabold min-[1440px]:text-heading-h1! text-[#061a3f]">
            {RESEARCH_CATEGORIES_SECTION.title}
          </h2>
          <p className="text-body-l text-[#51607a]">
            {RESEARCH_CATEGORIES_SECTION.subtitle}
          </p>
        </div>

        <div className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-2 min-[1440px]:flex min-[1440px]:flex-wrap gap-4 sm:gap-[20px] items-start">
          {RESEARCH_CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat.id}
              onClick={() => onSelectCategory(cat.tabFilter)}
              className="group bg-white border border-[#ece0fa] hover:border-[#cdb6ea] transition-colors flex items-center gap-[18px] w-full min-w-0 min-[1440px]:w-[386px] min-h-[124px] sm:h-[150px] pl-[14px] pr-4 sm:pr-[20px] py-[14px] rounded-[18px] text-left min-[1440px]:shrink-0 cursor-pointer"
            >
              <div className="bg-[#fbfaff] rounded-[14px] w-[96px] h-[96px] sm:w-[122px] sm:h-[122px] overflow-hidden shrink-0 flex items-center justify-center">
                <VialImage size="category" alt={cat.title} />
              </div>

              <div className="min-w-0 flex flex-col items-start gap-[6px] min-[1440px]:whitespace-nowrap">
                <p className="text-[18px] font-bold leading-[1.25] tracking-[-0.09px] text-[#061a3f]">
                  {cat.title}
                </p>
                <p className="text-body-s text-[#51607a]">{cat.countLabel}</p>
                <span className="inline-flex items-center gap-[6px] text-[14px] font-bold leading-[1.5] text-[#5c0ac0]">
                  {RESEARCH_CATEGORIES_SECTION.ctaLabel}
                  <img
                    src={cat.arrowIcon}
                    alt=""
                    aria-hidden="true"
                    className="w-[14px] h-[14px] shrink-0 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
