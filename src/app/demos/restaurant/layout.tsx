import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/demos/restaurant/Header';
import { restaurant } from '@/demos/restaurant/info';
import './restaurant.css';

export const metadata: Metadata = {
  title: {
    default: `${restaurant.name} (demo restaurant site)`,
    template: `%s | ${restaurant.name} demo`,
  },
  description:
    'A concept restaurant website with a menu, opening hours and a table booking form.',
  // An invented business should not turn up in search results as a real one.
  robots: { index: false },
};

export default function RestaurantLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="restaurant flex flex-1 flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <p className="border-b border-border px-4 py-2 text-center text-sm text-muted">
        Concept site for an invented restaurant.{' '}
        <Link
          href="/work/restaurant-website/"
          className="text-accent underline"
        >
          About this demo
        </Link>
      </p>
      <Header />
      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-6 pb-16">
        {children}
      </main>
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap justify-between gap-4 px-6 py-8 text-sm">
          <address className="not-italic">
            <span className="display block text-lg">{restaurant.name}</span>
            {restaurant.street}, {restaurant.town}
          </address>
          <p className="flex flex-col">
            <a href={restaurant.phoneHref} className="hover:text-accent">
              {restaurant.phone}
            </a>
            <span>{restaurant.email}</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
