'use client';

import { Button, Field, Nav, Select, ThemeToggle } from '@/design-system';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandId, BRANDS } from './brands';
import { setSignedIn, useSignedIn } from './session';
import { SignIn } from './SignIn';
import { Scenario, StoreProvider, useStore } from './store';
import { Avatar, Mark } from './ui';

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
  {
    href: '/demos/dashboard/billing/',
    label: 'Billing',
    icon: 'M3 6h18v12H3zM3 10h18M7 15h3',
  },
  {
    href: '/demos/dashboard/reports/',
    label: 'Reports',
    icon: 'M3 3v18h18M7 15l4-5 3 3 5-7',
  },
  {
    href: '/demos/dashboard/settings/',
    label: 'Settings',
    icon: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',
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
    <Field label="Preview a state" quiet>
      <Select
        options={SCENARIOS}
        value={scenario}
        onChange={value => setScenario(value as Scenario)}
      />
    </Field>
  );
}

function BrandPicker() {
  const { brand, setBrand } = useStore();
  return (
    <Field label="Preview a brand" quiet>
      <Select
        options={BRANDS.map(b => ({ value: b.id, label: b.name }))}
        value={brand.id}
        onChange={value => setBrand(value as BrandId)}
      />
    </Field>
  );
}

function DemoNotice({ className = '' }: { className?: string }) {
  return (
    <p
      className={`border-b border-border px-4 py-2 text-center text-sm text-muted ${className}`}
    >
      Demo project with invented data.{' '}
      <Link href="/work/saas-dashboard/" className="text-accent underline">
        About this demo
      </Link>
    </p>
  );
}

function NavIcon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

function App({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { team, settings, brand, productName } = useStore();
  // The demo signs in as the workspace's owner.
  const user = team.find(member => member.role === 'Owner');
  return (
    <div className="flex flex-1 flex-col md:flex-row">
      {/* Above everything on a phone; beside the sidebar on wider screens. */}
      <DemoNotice className="md:hidden" />
      <aside className="sidebar flex flex-wrap items-center gap-4 p-4 md:sticky md:top-0 md:h-screen md:w-60 md:flex-col md:flex-nowrap md:items-stretch md:gap-6 md:overflow-y-auto">
        <div className="flex w-full items-center justify-between gap-2 md:pl-1">
          <p className="flex min-w-0 items-center gap-2 text-lg font-bold">
            <Mark path={brand.mark} />
            <span className="truncate">{productName}</span>
          </p>
          <ThemeToggle />
        </div>
        <Nav
          label="Dashboard"
          variant="pill"
          vertical
          linkAs={Link}
          current={pathname}
          items={NAV.map(item => ({
            href: item.href,
            label: item.label,
            icon: <NavIcon path={item.icon} />,
          }))}
        />
        <div className="flex w-full flex-wrap items-end justify-between gap-3 md:mt-auto md:flex-col md:items-stretch md:border-t md:border-border md:pt-4">
          {user && (
            <div className="hidden items-center gap-3 md:mb-1 md:flex">
              <Avatar name={user.name} />
              <div className="min-w-0 text-sm">
                <p className="truncate font-medium">{user.name}</p>
                <p className="truncate text-muted">{settings.workspace}</p>
              </div>
            </div>
          )}
          <BrandPicker />
          <ScenarioPicker />
          <Button variant="secondary" onClick={() => setSignedIn(false)}>
            Sign out
          </Button>
        </div>
      </aside>
      <div className="app-main flex min-w-0 flex-1 flex-col">
        <DemoNotice className="hidden md:block" />
        <main id="main" className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

/** Wears the chosen brand: one class changes every token. */
function Branded({ children }: { children: React.ReactNode }) {
  const signedIn = useSignedIn();
  const { brand } = useStore();

  return (
    <div
      className={`dashboard brand-${brand.id} flex flex-1 flex-col bg-background text-foreground`}
    >
      {signedIn ? (
        <App>{children}</App>
      ) : (
        <>
          <DemoNotice />
          <ThemeToggle className="mr-4 mt-4 self-end" />
          {signedIn === null ? (
            <p className="p-8 text-center text-muted">Loading…</p>
          ) : (
            <SignIn />
          )}
        </>
      )}
    </div>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <Branded>{children}</Branded>
    </StoreProvider>
  );
}
