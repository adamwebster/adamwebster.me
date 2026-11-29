import { Footer } from './Footer';
import { Header } from './Header';

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="portfolio flex flex-1 flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-6">
        {children}
      </main>
      <Footer />
    </div>
  );
}
