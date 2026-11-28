'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BASE, restaurant } from './info';

const NAV = [
  { href: BASE, label: 'Home' },
  { href: `${BASE}menu/`, label: 'Menu' },
  { href: `${BASE}visit/`, label: 'Visit & book' },
];

export function Header() {
  const pathname = usePathname();
  const trimmed = (path: string) => path.replace(/\/$/, '');

  return (
    <header className="z-20 border-b border-border bg-background/85 backdrop-blur md:sticky md:top-0">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-5">
        <Link href={BASE} className="display text-2xl">
          {restaurant.name}
        </Link>
        <nav aria-label="Restaurant" className="flex flex-wrap gap-x-6">
          {NAV.map(item => {
            const active = trimmed(pathname) === trimmed(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`border-b-2 py-1 font-medium ${
                  active
                    ? 'border-accent text-accent'
                    : 'border-transparent hover:text-accent'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
