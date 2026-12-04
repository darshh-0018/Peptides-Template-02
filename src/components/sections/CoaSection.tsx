import { COA_DOCUMENT, COA_SECTION } from '../../data/catalog';
import { Button } from '../Button';

export interface CoaSectionProps {
  onOpenCoa?: () => void;
}

export function CoaSection({ onOpenCoa }: CoaSectionProps) {
  return (
    <section id="coa-library" className="w-full bg-white">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px]! py-16 md:py-20 min-[1440px]:py-[112px]!">
        <div className="w-full max-w-[1200px] mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-12 min-[1440px]:gap-0!">
          <div className="w-full lg:w-[420px] min-[1440px]:w-[460px]! flex flex-col items-start gap-[20px]">
            <p className="text-label-caps text-[#5c0ac0]">{COA_SECTION.kicker}</p>
            <h2 className="text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.6px] font-extrabold min-[1440px]:text-heading-h1! text-[#061a3f]">
              {COA_SECTION.title}
            </h2>
            <p className="text-body-l text-[#51607a] w-full min-[1440px]:w-[440px]">
              {COA_SECTION.description}
            </p>
            <Button
              variant="dark"
              shape="pill"
              iconSrc={COA_SECTION.ctaIcon}
              onClick={onOpenCoa}
            >
              {COA_SECTION.ctaLabel}
            </Button>
          </div>

          <div
            className="w-full lg:flex-1 min-[1440px]:flex-none! min-[1440px]:w-[660px] bg-white border border-[#ece0fa] rounded-[20px] overflow-hidden min-[1440px]:shrink-0"
            style={{ boxShadow: 'var(--shadow-coa)' }}
          >
            <div className="bg-[#fbfaff] px-4 sm:px-[28px] py-5 sm:py-[24px] flex flex-wrap sm:flex-nowrap items-start sm:items-center justify-between gap-3">
              <div className="min-w-0 flex flex-col gap-[4px]">
                <h3 className="text-heading-h4 text-[#061a3f]">
                  {COA_DOCUMENT.title}
                </h3>
                <p className="text-body-s text-[#51607a] whitespace-normal min-[1440px]:whitespace-pre">
                  {COA_DOCUMENT.lotLabel}
                </p>
              </div>

              <div className="bg-[#f1f1f3] px-[12px] py-[6px] rounded-[999px] inline-flex items-center gap-[6px] shrink-0">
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

            <div className="bg-white px-4 sm:px-[28px] py-3.5 sm:py-[14px] grid grid-cols-[1.1fr_1fr_auto] gap-3 items-center min-[1440px]:flex min-[1440px]:items-start min-[1440px]:gap-0 text-label-caps text-[#51607a]">
              <span className="min-w-0 min-[1440px]:w-[220px] min-[1440px]:shrink-0">Test</span>
              <span className="min-w-0 min-[1440px]:w-[220px] min-[1440px]:shrink-0">Method</span>
              <span className="text-right min-[1440px]:text-left min-[1440px]:w-[164px] min-[1440px]:shrink-0">Result</span>
            </div>

            {COA_DOCUMENT.rows.map((row) => (
              <div
                key={row.test}
                className="border-t border-[#ece0fa] px-4 sm:px-[28px] py-4 sm:py-[18px] grid grid-cols-[1.1fr_1fr_auto] gap-3 items-center min-[1440px]:flex min-[1440px]:items-start min-[1440px]:gap-0 text-body-m"
              >
                <span className="min-w-0 min-[1440px]:w-[220px] min-[1440px]:shrink-0 font-semibold text-[#0b1b3a]">
                  {row.test}
                </span>
                <span className="min-w-0 min-[1440px]:w-[220px] min-[1440px]:shrink-0 font-normal text-[#51607a]">
                  {row.method}
                </span>
                <span className="text-right min-[1440px]:text-left min-[1440px]:w-[164px] min-[1440px]:shrink-0 font-bold text-[#5c0ac0]">
                  {row.result}
                </span>
              </div>
            ))}

            <div className="bg-[#fbfaff] px-4 sm:px-[28px] py-[16px] flex items-center gap-[10px]">
              <img
                src={COA_DOCUMENT.footerIcon}
                alt=""
                aria-hidden="true"
                className="w-[16px] h-[16px] shrink-0"
              />
              <p className="text-body-s text-[#51607a]">{COA_DOCUMENT.verifiedText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
