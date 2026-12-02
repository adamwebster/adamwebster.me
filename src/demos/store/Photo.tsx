import Image from 'next/image';
import { cx } from '@/design-system/shared/cx';
import { Product } from './products';

/** A product's photograph, filling a square. */
export function Photo({
  product,
  decorative,
  preload,
  className,
}: {
  product: Product;
  /** Set where the product is already named beside the picture. */
  decorative?: boolean;
  preload?: boolean;
  className?: string;
}) {
  return (
    <div className={cx('tile', className)}>
      <Image
        src={product.image.src}
        alt={decorative ? '' : product.image.alt}
        width={900}
        height={900}
        preload={preload}
        className="photo"
      />
    </div>
  );
}
