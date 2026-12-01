import type { Metadata } from 'next';
import Link from 'next/link';
import { ProductCard } from '@/demos/store/ProductCard';
import { BASE, productFor, PRODUCTS } from '@/demos/store/products';
import { ProductView } from '@/demos/store/ProductView';

type Props = { params: Promise<{ slug: string }> };

/** The site is exported as files, so every product page is listed here. */
export function generateStaticParams() {
  return PRODUCTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = productFor((await params).slug)!;
  return { title: product.name, description: product.summary };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const { category } = productFor(slug)!;
  // Things of the same kind first.
  const others = PRODUCTS.filter(p => p.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.category === category) - Number(a.category === category),
    )
    .slice(0, 4);

  return (
    <>
      <p className="mb-5 text-sm">
        <Link href={BASE} className="text-accent underline">
          Back to the shop
        </Link>
      </p>
      {/* A new product starts with its own choice and quantity. */}
      <ProductView key={slug} slug={slug} />
      <section className="mt-14">
        <h2 className="display text-2xl">You might also like</h2>
        <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {others.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              heading="h3"
              order={index}
            />
          ))}
        </ul>
      </section>
    </>
  );
}
