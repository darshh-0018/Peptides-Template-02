import type { Product } from '../data/catalog';
import { Button } from './Button';
import { VialImage } from './VialImage';

export interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  isRecentlyAdded?: boolean;
}

export function ProductCard({
  product,
  onAddToCart,
  isRecentlyAdded = false,
}: ProductCardProps) {
  return (
    <article className="flex flex-col gap-[12px] items-start w-full min-w-0">
      <div className="bg-[#fbfaff] h-[240px] sm:h-[270px] min-[1440px]:h-[300px]! overflow-hidden relative rounded-[16px] w-full min-w-0 flex items-center justify-center">
        <VialImage size="card" alt={product.name} />
      </div>

      <p className="text-label-caps text-[#5c0ac0] max-w-full truncate">
        {product.categoryLabel}
      </p>

      <h3 className="text-[18px] font-bold leading-[1.25] tracking-[-0.09px] text-[#061a3f] w-full truncate">
        {product.name}
      </h3>

      <div className="flex items-center justify-between gap-2 w-full min-w-0">
        <span className="text-body-s text-[#51607a] truncate min-w-0">{product.subtitle}</span>
        <span className="text-[18px] font-bold leading-[1.25] tracking-[-0.09px] text-[#061a3f] shrink-0 whitespace-nowrap">
          ${product.price.toFixed(2)}
        </span>
      </div>

      <Button
        variant="dark"
        shape="card"
        fullWidth
        iconSrc="/assets/icons/bag-card.svg"
        iconPosition="left"
        onClick={() => onAddToCart(product)}
      >
        {isRecentlyAdded ? 'Added' : 'Add to cart'}
      </Button>
    </article>
  );
}
