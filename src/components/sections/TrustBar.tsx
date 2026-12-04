import { TRUST_PILLARS } from '../../data/catalog';

export function TrustBar() {
  return (
    <section id="trust" className="w-full bg-[#fbfaff] border-y border-[#c293fc]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px]! py-6 sm:py-8 min-[1440px]:py-[40px]!">
        <div className="w-full max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 min-[1440px]:flex min-[1440px]:items-start">
          {TRUST_PILLARS.map((pillar, index) => (
            <div
              key={pillar.id}
              className={`min-w-0 px-2 sm:px-4 min-[1440px]:px-[24px]! py-3 min-[1440px]:py-0! min-[1440px]:flex-1 flex items-center gap-[14px] border-t border-[#cdb6ea] first:border-t-0 sm:border-t-0 ${
                index > 0 ? 'min-[1440px]:border-l min-[1440px]:border-[#cdb6ea]' : ''
              }`}
            >
              <img
                src={pillar.icon}
                alt=""
                aria-hidden="true"
                className="w-[26px] h-[26px] shrink-0"
              />
              <div className="flex flex-col gap-[2px] min-w-0 min-[1440px]:whitespace-nowrap">
                <p className="text-[17px] font-bold leading-[1.25] tracking-[-0.085px] text-[#061a3f]">
                  {pillar.title}
                </p>
                <p className="text-body-s text-[#51607a]">{pillar.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
