import { Fragment, useEffect, useState } from 'react';
import { QUALITY_SECTION, QUALITY_STEPS } from '../../data/catalog';

const COLUMN_CENTERS = [120, 360, 600, 840, 1080] as const;

export function QualitySection() {
  const [activeStep, setActiveStep] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 2;
    }
    return -1;
  });
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev >= QUALITY_STEPS.length - 1 ? -1 : prev + 1));
    }, 1500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const progressRatio =
    activeStep <= 0 ? 0 : activeStep / (QUALITY_STEPS.length - 1);

  return (
    <section id="quality" className="w-full bg-[#fbfaff]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px]! py-16 md:py-20 min-[1440px]:py-[112px]! flex flex-col items-center gap-10 min-[1440px]:gap-[56px]">
        <div className="flex flex-col items-center gap-[12px] text-center">
          <h2 className="text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.6px] font-extrabold min-[1440px]:text-heading-h1! text-[#061a3f]">
            {QUALITY_SECTION.title}
          </h2>
          <p className="text-body-l text-[#51607a]">{QUALITY_SECTION.subtitle}</p>
        </div>

        <div
          className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-2 gap-6 min-[1440px]:hidden"
          onMouseLeave={() => setIsPaused(false)}
        >
          {QUALITY_STEPS.map((step, index) => {
            const isFilled = index <= activeStep;
            const isCurrent = index === activeStep;

            return (
              <div
                key={step.step}
                onMouseEnter={() => {
                  setIsPaused(true);
                  setActiveStep(index);
                }}
                onFocus={() => {
                  setIsPaused(true);
                  setActiveStep(index);
                }}
                onClick={() => setActiveStep(index)}
                className={`min-w-0 rounded-[18px] bg-white border p-6 flex items-start gap-4 transition-all duration-500 cursor-pointer ${
                  isCurrent
                    ? 'border-[#c293fc] shadow-[0_12px_28px_-10px_rgba(92,10,192,0.2)] -translate-y-0.5'
                    : isFilled
                      ? 'border-[#cdb6ea]'
                      : 'border-[#ece0fa]'
                } ${
                  index === QUALITY_STEPS.length - 1
                    ? 'md:col-span-2 md:max-w-[580px] md:mx-auto md:w-full'
                    : ''
                }`}
              >
                <div className="relative shrink-0 size-[52px] sm:size-[56px]">
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="animate-lot-pulse absolute inset-0 rounded-[999px] border-2 border-[#5c0ac0]"
                    />
                  )}
                  <div
                    className={`relative size-full rounded-[999px] flex items-center justify-center transition-all duration-500 ${
                      isCurrent ? 'scale-105' : ''
                    } ${
                      isFilled
                        ? 'bg-[#5c0ac0] border border-[#5c0ac0]'
                        : 'bg-white border border-[#ece0fa]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-[24px] h-[24px] inline-block transition-colors duration-500 ${
                        isFilled ? 'bg-white' : 'bg-[#5c0ac0]'
                      }`}
                      style={{
                        maskImage: `url(${step.icon})`,
                        WebkitMaskImage: `url(${step.icon})`,
                        maskRepeat: 'no-repeat',
                        WebkitMaskRepeat: 'no-repeat',
                        maskPosition: 'center',
                        WebkitMaskPosition: 'center',
                        maskSize: 'contain',
                        WebkitMaskSize: 'contain',
                      }}
                    />
                  </div>
                </div>

                <div className="min-w-0 flex flex-col gap-[6px]">
                  <p className="text-label-caps text-[#5c0ac0]">{step.step}</p>
                  <h3
                    className={`text-[18px] font-bold leading-[1.25] tracking-[-0.09px] transition-colors duration-300 ${
                      isCurrent ? 'text-[#5c0ac0]' : 'text-[#061a3f]'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="text-body-s text-[#51607a]">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div
          className="hidden min-[1440px]:block relative w-[1200px] h-[300px]"
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            aria-hidden="true"
            className="absolute left-[120px] top-[31px] w-[960px] h-[2px] bg-[#ece0fa] z-0 overflow-hidden"
          >
            <div
              className="h-full bg-gradient-to-r from-[#5c0ac0] to-[#7b2ae8] transition-[width] duration-700 ease-out"
              style={{ width: `${progressRatio * 100}%` }}
            />
          </div>

          {QUALITY_STEPS.map((step, index) => {
            const center = COLUMN_CENTERS[index];
            const isFilled = index <= activeStep;
            const isCurrent = index === activeStep;

            return (
              <Fragment key={step.step}>
                <button
                  type="button"
                  onMouseEnter={() => {
                    setIsPaused(true);
                    setActiveStep(index);
                  }}
                  onFocus={() => {
                    setIsPaused(true);
                    setActiveStep(index);
                  }}
                  onClick={() => setActiveStep(index)}
                  aria-label={`${step.step}: ${step.title}`}
                  className="absolute top-0 z-10 size-[64px] rounded-[999px] cursor-pointer outline-none"
                  style={{ left: `${center - 32}px` }}
                >
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="animate-lot-pulse absolute inset-0 rounded-[999px] border-2 border-[#5c0ac0]"
                    />
                  )}
                  <span
                    className={`relative size-[64px] rounded-[999px] flex items-center justify-center transition-all duration-500 ${
                      isCurrent
                        ? 'scale-[1.08] shadow-[0_10px_24px_-6px_rgba(92,10,192,0.38)]'
                        : 'hover:scale-[1.04]'
                    } ${
                      isFilled
                        ? 'bg-[#5c0ac0] border border-[#5c0ac0]'
                        : 'bg-white border border-[#ece0fa]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-[26px] h-[26px] inline-block transition-all duration-500 ${
                        isCurrent ? 'scale-110' : ''
                      } ${isFilled ? 'bg-white' : 'bg-[#5c0ac0]'}`}
                      style={{
                        maskImage: `url(${step.icon})`,
                        WebkitMaskImage: `url(${step.icon})`,
                        maskRepeat: 'no-repeat',
                        WebkitMaskRepeat: 'no-repeat',
                        maskPosition: 'center',
                        WebkitMaskPosition: 'center',
                        maskSize: 'contain',
                        WebkitMaskSize: 'contain',
                      }}
                    />
                  </span>
                </button>

                <p
                  className={`absolute top-[92px] w-[220px] -translate-x-1/2 text-center text-label-caps transition-colors duration-300 ${
                    isCurrent ? 'text-[#5c0ac0]' : 'text-[#5c0ac0]/85'
                  }`}
                  style={{ left: `${center}px` }}
                >
                  {step.step}
                </p>

                <h3
                  className={`absolute top-[116px] w-[220px] -translate-x-1/2 text-center text-[18px] font-bold leading-[1.25] tracking-[-0.09px] transition-colors duration-300 ${
                    isCurrent ? 'text-[#5c0ac0]' : 'text-[#061a3f]'
                  }`}
                  style={{ left: `${center}px` }}
                >
                  {step.title}
                </h3>

                <p
                  className="absolute top-[190px] w-[210px] -translate-x-1/2 text-center text-body-s text-[#51607a]"
                  style={{ left: `${center}px` }}
                >
                  {step.description}
                </p>
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
