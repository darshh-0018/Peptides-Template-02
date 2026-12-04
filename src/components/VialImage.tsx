import { BRAND_CONFIG } from '../data/brand';

export type VialImageSize = 'hero' | 'card' | 'category' | 'bundle';

export interface VialImageProps {
  size?: VialImageSize;
  alt?: string;
  className?: string;
}

interface VialSizeSpec {
  outerClass: string;
  innerHeight: string;
}

/**
 * Measurements derived from public/assets/images/vial-unlabeled.png (1500x1000):
 * - Vial bounds: x=563..903 (22.7% width, center 48.87%), y=123..901 (77.9% height, center 51.2%)
 * - Matte white label bounds: left=37.8%, width=22.2% (center 48.9%), top=41.9%, height=44.6%
 */
const VIAL_SIZE_SPECS: Record<VialImageSize, VialSizeSpec> = {
  hero: {
    outerClass: 'w-full max-w-[520px] aspect-square',
    innerHeight: '114%',
  },
  card: {
    outerClass: 'w-full max-w-[285px] h-full min-[1440px]:w-[285px] min-[1440px]:h-[300px]',
    innerHeight: '110%',
  },
  category: {
    outerClass: 'w-[96px] h-[96px] sm:w-[122px] sm:h-[122px]',
    innerHeight: '112%',
  },
  bundle: {
    outerClass: 'w-[110px] h-[110px]',
    innerHeight: '114%',
  },
};

export function VialImage({
  size = 'card',
  alt = `${BRAND_CONFIG.brandName} research vial`,
  className = '',
}: VialImageProps) {
  const spec = VIAL_SIZE_SPECS[size];

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden select-none ${spec.outerClass} ${className}`}
    >
      <div
        className="relative shrink-0 pointer-events-none"
        style={{
          aspectRatio: '1500 / 1000',
          height: spec.innerHeight,
          width: 'auto',
          maxWidth: 'none',
          containerType: 'inline-size',
          transform: 'translate(1.13%, -1.2%)',
        }}
      >
        <img
          src={BRAND_CONFIG.vialImage}
          alt={alt}
          className="block w-full h-full object-fill select-none"
          draggable={false}
        />
        <div
          aria-hidden="true"
          className="absolute flex flex-col items-center justify-center pointer-events-none"
          style={{
            left: '37.8%',
            top: '41.9%',
            width: '22.2%',
            height: '44.6%',
            padding: '0 1.2cqw',
          }}
        >
          <span
            className="block rounded-full bg-[#5c0ac0]/75"
            style={{
              width: '60%',
              height: '0.24cqw',
              minHeight: '1px',
              marginBottom: '0.7cqw',
            }}
          />
          <span
            className="font-sans font-extrabold uppercase text-[#061a3f]/90 text-center leading-none whitespace-nowrap"
            style={{
              fontSize: '2.35cqw',
              letterSpacing: '0.04em',
            }}
          >
            {BRAND_CONFIG.logoText}
          </span>
          <span
            className="block rounded-full bg-[#061a3f]/20"
            style={{
              width: '36%',
              height: '0.16cqw',
              minHeight: '1px',
              marginTop: '0.7cqw',
            }}
          />
        </div>
      </div>
    </div>
  );
}
