import { STATS_ITEMS } from '../../data/catalog';

export function StatsSection() {
  return (
    <section className="w-full bg-white">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px]! py-14 md:py-16 min-[1440px]:py-[80px]!">
        <div className="w-full max-w-[1200px] mx-auto grid grid-cols-2 min-[1440px]:flex min-[1440px]:items-start text-center gap-y-8 min-[1440px]:gap-y-0">
          {STATS_ITEMS.map((stat, index) => (
            <div
              key={stat.id}
              className={`min-w-0 px-3 sm:px-6 min-[1440px]:px-[32px]! py-2 min-[1440px]:py-[8px] min-[1440px]:flex-1 flex flex-col items-center gap-[8px] ${
                index > 0 ? 'min-[1440px]:border-l min-[1440px]:border-[#ece0fa]' : ''
              }`}
            >
              <p className="text-[34px] sm:text-[44px] leading-none tracking-[-0.8px] font-extrabold min-[1440px]:text-stat-number! text-[#061a3f] whitespace-nowrap">
                {stat.value}
              </p>
              <p className="text-body-s sm:text-body-m text-[#51607a] w-full max-w-[230px] min-[1440px]:w-[230px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
