import Link from 'next/link';
import { showContact, site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl justify-between px-6 py-6 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <div className="flex gap-6">
          {showContact && (
            <Link href="/#contact" className="hover:text-foreground">
              Contact
            </Link>
          )}
          <a href={site.github} className="hover:text-foreground">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
