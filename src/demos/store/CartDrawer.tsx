'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { Button, buttonStyles, Dialog } from '@/design-system';
import { lineName, lineTotal, remove, subtotal, useCart } from './cart';
import { FreeDelivery } from './FreeDelivery';
import { Photo } from './Photo';
import { BASE, money } from './products';

/** The cart beside the page, shown when something has just been added. */
export function CartDrawer({
  added,
  onClose,
}: {
  /** What was added, in words. */
  added: string;
  onClose: () => void;
}) {
  const lines = useCart() ?? [];
  const [notice, setNotice] = useState(added);
  const keep = useRef<HTMLButtonElement>(null);
  const total = subtotal(lines);

  return (
    <Dialog title="Your cart" placement="drawer" onClose={onClose}>
      <p role="status" className="mb-3 text-sm text-muted">
        {notice}
      </p>
      {lines.length ? (
        <ul
          aria-label="Items in your cart"
          className="-mx-1 min-h-24 flex-1 divide-y divide-border overflow-y-auto px-1"
        >
          {lines.map((line, index) => (
            <li
              key={`${line.slug}-${line.choice}`}
              className="rise flex items-center gap-3 py-3"
              style={{ '--order': index + 2 } as React.CSSProperties}
            >
              <Photo
                product={line.product}
                decorative
                className="size-16 shrink-0 rounded-xl"
              />
              <div className="min-w-0 flex-1">
                <p className="display">{line.product.name}</p>
                <p className="text-sm text-muted">
                  {line.choice && `${line.choice}, `}quantity {line.quantity}
                </p>
                <Button
                  variant="link"
                  className="text-sm"
                  aria-label={`Remove ${lineName(line)}`}
                  onClick={() => {
                    remove(line);
                    setNotice(`${lineName(line)} was removed.`);
                    // The button has gone with its row.
                    keep.current?.focus();
                  }}
                >
                  Remove
                </Button>
              </div>
              <p className="font-semibold tabular-nums">
                {money(lineTotal(line))}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="flex-1 py-6 text-center">Your cart is empty.</p>
      )}
      <div className="border-t border-border pt-4">
        {lines.length > 0 && (
          <>
            <p className="flex justify-between text-lg font-semibold">
              <span>Subtotal</span>
              <span className="tabular-nums">{money(total)}</span>
            </p>
            <FreeDelivery total={total} />
            <Link
              href={`${BASE}checkout/`}
              data-autofocus
              className={buttonStyles({ block: true, className: 'mt-4' })}
            >
              Check out
            </Link>
            <Link
              href={`${BASE}cart/`}
              className={buttonStyles({
                variant: 'secondary',
                block: true,
                className: 'mt-2',
              })}
            >
              View cart
            </Link>
          </>
        )}
        <button
          ref={keep}
          type="button"
          onClick={onClose}
          className={buttonStyles({
            variant: 'link',
            block: true,
            className: 'mt-3',
          })}
        >
          Keep shopping
        </button>
      </div>
    </Dialog>
  );
}
