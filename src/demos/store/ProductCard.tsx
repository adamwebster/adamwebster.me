import Link from 'next/link';
import { Card } from '@/design-system';
import { Photo } from './Photo';
import { BASE, money, Product } from './products';

/** Says so when there is none, or nearly none, left. */
export function StockNote({ stock }: { stock: number }) {
  if (stock > 5) return null;
  return (
    <span className={stock ? 'tag' : 'tag tag-out'}>
      {stock ? `Only ${stock} left` : 'Sold out'}
    </span>
  );
}

/** The whole card opens the product, through the link on its name. */
export function ProductCard({
  product,
  heading: Heading = 'h2',
  order = 0,
}: {
  product: Product;
  heading?: 'h2' | 'h3';
  /** Its place in the list, so that cards arrive one after another. */
  order?: number;
}) {
  return (
    <Card
      as="li"
      flush
      className="product-card rise relative flex flex-col"
      style={{ '--order': order } as React.CSSProperties}
    >
      <Photo product={product} decorative />
      <div className="flex flex-1 flex-col gap-1 p-4">
        <Heading className="display text-lg">
          <Link
            href={`${BASE}products/${product.slug}/`}
            className="after:absolute after:inset-0"
          >
            {product.name}
          </Link>
        </Heading>
        <p className="text-sm text-muted">{product.category}</p>
        <p className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="font-semibold">{money(product.price)}</span>
          <StockNote stock={product.stock} />
        </p>
      </div>
    </Card>
  );
}
