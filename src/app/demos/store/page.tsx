import { shop } from '@/demos/store/products';
import { Shop } from '@/demos/store/Shop';

export default function Page() {
  return (
    <>
      <section className="rise pb-8 pt-4">
        <p className="eyebrow">{shop.tagline}</p>
        <h1 className="display mt-3 max-w-2xl text-4xl sm:text-5xl">
          Made slowly, used every day
        </h1>
        <p className="mt-4 max-w-xl text-muted">
          Pottery, linen, candles and kitchen things from a small invented
          workshop.
        </p>
      </section>
      <Shop />
    </>
  );
}
