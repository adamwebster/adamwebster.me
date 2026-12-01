'use client';

import { FormEvent, useState } from 'react';
import {
  Button,
  Disclosure,
  Field,
  NumberInput,
  Select,
} from '@/design-system';
import { add, available, useCart } from './cart';
import { CartDrawer } from './CartDrawer';
import { Photo } from './Photo';
import { StockNote } from './ProductCard';
import { FREE_DELIVERY, money, productFor, unitPrice } from './products';

export function ProductView({ slug }: { slug: string }) {
  const product = productFor(slug)!;
  const lines = useCart();
  const { option } = product;
  const [choice, setChoice] = useState(option?.choices[0].name ?? '');
  const [wanted, setWanted] = useState(1);
  /** What was just added, while the cart is shown beside the page. */
  const [added, setAdded] = useState('');

  const left = lines ? available(product, lines) : product.stock;
  const quantity = Math.max(Math.min(wanted, left), 1);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (left < 1) return;
    add({ slug, choice, quantity });
    const name = [product.name, choice].filter(Boolean).join(', ');
    setAdded(`Added ${quantity} × ${name}, to your cart.`);
    setWanted(1);
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Photo
        product={product}
        preload
        className="rise self-start rounded-3xl"
      />
      <div className="rise" style={{ '--order': 2 } as React.CSSProperties}>
        <p className="eyebrow">{product.category}</p>
        <h1 className="display mt-2 text-4xl">{product.name}</h1>
        <p className="mt-3 flex items-center gap-3 text-2xl font-semibold">
          {money(unitPrice(product, choice))}
          <StockNote stock={product.stock} />
        </p>
        <p className="mt-4 text-muted">{product.summary}</p>

        <form
          onSubmit={submit}
          className="mt-6 mb-6 flex flex-wrap items-end gap-4"
        >
          {option && (
            <Field label={option.label} className="w-48">
              <Select
                value={choice}
                onChange={setChoice}
                options={option.choices.map(({ name, extra }) => ({
                  value: name,
                  label: extra ? `${name} (+${money(extra)})` : name,
                }))}
              />
            </Field>
          )}
          <Field label="Quantity" className="w-36">
            <NumberInput
              min={1}
              max={Math.max(left, 1)}
              value={quantity}
              disabled={left < 1}
              onChange={setWanted}
            />
          </Field>
          {/* aria-disabled keeps focus here when the last one is added. */}
          <Button
            type="submit"
            disabled={!lines}
            aria-disabled={left < 1 || undefined}
          >
            {product.stock === 0
              ? 'Sold out'
              : left < 1
                ? 'All in your cart'
                : 'Add to cart'}
          </Button>
        </form>
        <div className="mt-4 divide-y divide-border border-y border-border">
          <Disclosure summary="Details" defaultOpen className="py-3">
            <ul className="list-disc pl-5 text-sm text-muted">
              {product.details.map(detail => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </Disclosure>
          <Disclosure summary="Delivery and returns" className="py-3">
            <p className="text-sm text-muted">
              Standard delivery is free on orders over {money(FREE_DELIVERY)}.
              Anything unused can come back within 30 days.
            </p>
          </Disclosure>
        </div>
      </div>
      {added && <CartDrawer added={added} onClose={() => setAdded('')} />}
    </div>
  );
}
