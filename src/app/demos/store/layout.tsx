import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/demos/store/Header';
import { shop } from '@/demos/store/products';
import './store.css';

export const metadata: Metadata = {
  title: {
    default: `${shop.name} (demo online store)`,
    template: `%s | ${shop.name} demo`,
  },
  description:
    'A concept online store with product filters, a cart and a checkout.',
  // An invented shop should not turn up in search results as a real one.
  robots: { index: false },
};

export default function StoreLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="store flex flex-1 flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <p className="border-b border-border px-4 py-2 text-center text-sm text-muted">
        Concept store for an invented shop. Nothing is for sale.{' '}
        <Link href="/work/online-store/" className="text-accent underline">
          About this demo
        </Link>
      </p>
      <Header />
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        {children}
      </main>
      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted">
        {shop.name} is invented for this demo.
      </footer>
    </div>
  );
}
