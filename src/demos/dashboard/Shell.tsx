'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { setSignedIn, useSignedIn } from './session';
import { SignIn } from './SignIn';
import { Scenario, StoreProvider, useStore } from './store';
import { buttonClass, fieldClass, Mark } from './ui';

const NAV = [
  {
    href: '/demos/dashboard/',
    label: 'Overview',
    icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  },
  {
    href: '/demos/dashboard/customers/',
    label: 'Customers',
    icon: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 7M19 15a7 7 0 0 1 3 6',
  },
];

const SCENARIOS: { value: Scenario; label: string }[] = [
  { value: 'sample', label: 'Sample data' },
  { value: 'empty', label: 'Empty workspace' },
  { value: 'error', label: 'Loading error' },
];

function ScenarioPicker() {
  const { scenario, setScenario } = useStore();
  return (
    <label className="text-sm">
      <span className="mb-1 block text-muted">Preview a state</span>
      <select
        className={fieldClass}
        value={scenario}
        onChange={e => setScenario(e.target.value as Scenario)}
      >
        {SCENARIOS.map(s => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function App({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const trimmed = (path: string) => path.replace(/\/$/, '');

  return (
    <div className="flex flex-1 flex-col md:flex-row">
      <aside className="flex flex-wrap items-center gap-4 border-b border-border bg-surface p-4 md:sticky md:top-0 md:h-screen md:w-56 md:flex-col md:flex-nowrap md:items-stretch md:border-b-0 md:border-r">
        <p className="mr-auto flex items-center gap-2 text-lg font-bold md:mr-0 md:px-1">
          <Mark />
          Acme Metrics
        </p>
        <nav aria-label="Dashboard" className="flex gap-1 md:flex-col">
          {NAV.map(item => {
            const active = trimmed(pathname) === trimmed(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-accent text-on-accent shadow-sm'
                    : 'text-muted hover:bg-accent/10 hover:text-foreground'
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d={item.icon} />
                </svg>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex w-full items-end justify-between gap-3 md:mt-auto md:flex-col md:items-stretch">
          <ScenarioPicker />
          <button
            type="button"
            className={buttonClass}
            onClick={() => setSignedIn(false)}
          >
            Sign out
          </button>
        </div>
      </aside>
      <main id="main" className="min-w-0 flex-1 p-4 sm:p-8">
        {children}
      </main>
    </div>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const signedIn = useSignedIn();

  return (
    <div className="dashboard flex flex-1 flex-col bg-background text-foreground">
      <p className="border-b border-border px-4 py-2 text-center text-sm text-muted">
        Demo project with invented data.{' '}
        <Link href="/work/saas-dashboard/" className="text-accent underline">
          About this demo
        </Link>
      </p>
      <StoreProvider>
        {signedIn === null ? (
          <p className="p-8 text-center text-muted">Loading…</p>
        ) : signedIn ? (
          <App>{children}</App>
        ) : (
          <SignIn />
        )}
      </StoreProvider>
    </div>
  );
}
