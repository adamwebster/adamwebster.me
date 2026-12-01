import Link from 'next/link';
import { Nav, ThemeToggle } from '@/design-system';
import { site } from '@/lib/site';
import { Logo } from './Logo';

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex min-h-16 max-w-5xl flex-wrap items-center gap-x-6 px-6 py-3 sm:flex-nowrap sm:py-0">
        <Link
          href="/"
          className="mr-auto flex items-center gap-3 font-semibold"
        >
          <Logo className="h-7 w-7 text-accent" />
          {/* On a phone the links need the room, so only the mark shows. */}
          <span className="sr-only sm:not-sr-only">{site.name}</span>
        </Link>
        <Nav
          label="Main"
          linkAs={Link}
          className="order-last mt-3 w-full text-sm [--nav-gap:0_1.25rem] sm:order-none sm:mt-0 sm:w-auto sm:text-base sm:[--nav-gap:0_1.5rem]"
          items={[
            { href: '/about/', label: 'About' },
            { href: '/work/', label: 'Work' },
            { href: '/playground/', label: 'Playground' },
            { href: '/design-system/', label: 'Components' },
          ]}
        />
        <ThemeToggle />
      </div>
    </header>
  );
}
