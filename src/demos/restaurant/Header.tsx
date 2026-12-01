'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Nav, ThemeToggle } from '@/design-system';
import { BASE, restaurant } from './info';

const NAV = [
  { href: BASE, label: 'Home' },
  { href: `${BASE}menu/`, label: 'Menu' },
  { href: `${BASE}visit/`, label: 'Visit & book' },
];

export function Header() {
  const pathname = usePathname();
  return (
    <header className="z-20 border-b border-border bg-background/85 backdrop-blur md:sticky md:top-0">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-5">
        <Link href={BASE} className="display text-2xl">
          {restaurant.name}
        </Link>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Nav
            label="Restaurant"
            variant="underline"
            linkAs={Link}
            items={NAV}
            current={pathname}
          />
          <ThemeToggle className="[--toggle-radius:999px]" />
        </div>
      </div>
    </header>
  );
}
