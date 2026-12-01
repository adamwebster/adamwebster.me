'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import {
  Button,
  buttonStyles,
  Card,
  EmptyState,
  NumberInput,
  Skeleton,
} from '@/design-system';
import {
  available,
  count,
  lineName,
  lineTotal,
  remove,
  setQuantity,
  subtotal,
  useCart,
} from './cart';
import { FreeDelivery } from './FreeDelivery';
import { Photo } from './Photo';
import { BASE, money, unitPrice } from './products';

export function CartView() {
  const lines = useCart();
  const [notice, setNotice] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);

  if (!lines) return <Skeleton className="h-64" />;
  const total = subtotal(lines);

  return (
    <>
      <h1 ref={heading} tabIndex={-1} className="display text-4xl">
        Your cart
      </h1>
      <p role="status" className="mt-2 min-h-6 text-sm text-muted">
        {notice}
      </p>
      {lines.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          action={
            <Link href={BASE} className={buttonStyles()}>
              Browse the shop
            </Link>
          }
        >
          Things you add will wait here, even if you reload the page.
        </EmptyState>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
          <ul aria-label="Items in your cart" className="space-y-3">
            {lines.map((line, index) => {
              const name = lineName(line);
              return (
                <Card
                  as="li"
                  key={`${line.slug}-${line.choice}`}
                  className="rise flex flex-wrap items-center gap-4"
                  style={{ '--order': index } as React.CSSProperties}
                >
                  <Photo
                    product={line.product}
                    decorative
                    className="size-20 shrink-0 rounded-2xl"
                  />
                  <div className="min-w-40 flex-1">
                    <h2 className="display text-lg">
                      <Link href={`${BASE}products/${line.slug}/`}>
                        {line.product.name}
                      </Link>
                    </h2>
                    <p className="text-sm text-muted">
                      {line.choice && `${line.choice}, `}
                      {money(unitPrice(line.product, line.choice))} each
                    </p>
                    <Button
                      variant="link"
                      className="mt-1 text-sm"
                      aria-label={`Remove ${name}`}
                      onClick={() => {
                        remove(line);
                        setNotice(`${name} was removed.`);
                        // The button has gone with its row.
                        heading.current?.focus();
                      }}
                    >
                      Remove
                    </Button>
                  </div>
                  <NumberInput
                    aria-label={`Quantity of ${name}`}
                    className="w-32"
                    min={1}
                    max={line.quantity + available(line.product, lines)}
                    value={line.quantity}
                    onChange={quantity => setQuantity(line, quantity)}
                  />
                  <p className="w-20 text-right font-semibold tabular-nums">
                    {money(lineTotal(line))}
                  </p>
                </Card>
              );
            })}
          </ul>
          <Card as="section" title="Summary" className="self-start">
            <p className="flex justify-between gap-3">
              <span>
                Subtotal, {count(lines)} {count(lines) === 1 ? 'item' : 'items'}
              </span>
              <span className="font-semibold tabular-nums">{money(total)}</span>
            </p>
            <FreeDelivery total={total} />
            <Link
              href={`${BASE}checkout/`}
              className={buttonStyles({ block: true, className: 'mt-5' })}
            >
              Check out
            </Link>
          </Card>
        </div>
      )}
    </>
  );
}
