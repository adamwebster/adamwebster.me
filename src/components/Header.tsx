import Link from 'next/link';
import { site } from '@/lib/site';
import { Logo } from './Logo';

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3 font-semibold">
          <Logo className="h-7 w-7 text-accent" />
          {site.name}
        </Link>
        <nav aria-label="Main">
          <Link href="/work/" className="text-muted hover:text-foreground">
            Work
          </Link>
        </nav>
      </div>
    </header>
  );
}
