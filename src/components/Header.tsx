import Link from 'next/link';
import { Nav } from '@/design-system';
import { site } from '@/lib/site';
import { Logo } from './Logo';

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3 font-semibold">
          <Logo className="h-7 w-7 text-accent" />
          {/* On a phone the links need the room, so only the mark shows. */}
          <span className="sr-only sm:not-sr-only">{site.name}</span>
        </Link>
        <Nav
          label="Main"
          linkAs={Link}
          className="justify-end text-sm [--nav-gap:0_0.75rem] sm:text-base sm:[--nav-gap:0_1.5rem]"
          items={[
            { href: '/about/', label: 'About' },
            { href: '/work/', label: 'Work' },
            { href: '/playground/', label: 'Playground' },
            { href: '/design-system/', label: 'Components' },
          ]}
        />
      </div>
    </header>
  );
}
