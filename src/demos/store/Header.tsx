'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Nav, ThemeToggle } from '@/design-system';
import { count, useCart } from './cart';
import { BASE, shop } from './products';

export function Header() {
  const pathname = usePathname();
  const lines = useCart();
  const items = lines ? count(lines) : 0;

  return (
    <header className="z-20 border-b border-border bg-background/85 backdrop-blur md:sticky md:top-0">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-4">
        <Link href={BASE} className="display text-2xl">
          {shop.name}
        </Link>
        <div className="flex items-center gap-x-6">
          <Nav
            label="Shop"
            variant="underline"
            linkAs={Link}
            current={pathname}
            items={[
              { href: BASE, label: 'Shop' },
              {
                href: `${BASE}cart/`,
                label: items ? `Cart (${items})` : 'Cart',
                // A new one each time the number changes, so that it pops.
                icon: items > 0 && (
                  <span key={items} aria-hidden="true" className="cart-dot" />
                ),
              },
            ]}
          />
          <ThemeToggle className="[--toggle-radius:999px]" />
        </div>
      </div>
    </header>
  );
}
