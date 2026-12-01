'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Button, Field, Nav, Select, ThemeToggle } from '@/design-system';
import { SECTIONS } from './pages';
import { ThemeContext, THEMES } from './themes';

/** The sidebar and theme switch around every documentation page. */
export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [theme, setTheme] = useState('');
  // On small screens the page list is folded away until asked for.
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`flex flex-1 flex-col bg-background text-foreground md:flex-row ${theme}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <aside className="border-b border-border p-4 md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0 md:overflow-y-auto md:border-b-0 md:border-r">
        <div className="flex items-center justify-between gap-3 pl-3">
          <p className="text-lg font-bold">Design system</p>
          <ThemeToggle />
        </div>
        <Field label="Theme" quiet className="mt-4 px-3">
          <Select
            value={theme}
            onChange={setTheme}
            options={THEMES.map(option => ({
              value: option.className,
              label: option.name,
            }))}
          />
        </Field>
        <Button
          variant="secondary"
          block
          className="mt-4 md:hidden"
          aria-expanded={open}
          aria-controls="docs-pages"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Hide pages' : 'Show pages'}
        </Button>
        <div
          id="docs-pages"
          className={open ? '' : 'hidden md:block'}
          onClick={event => {
            if ((event.target as Element).closest('a')) setOpen(false);
          }}
        >
          {SECTIONS.map(section => (
            <div key={section.title} className="mt-5">
              <p
                aria-hidden="true"
                className="mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-muted"
              >
                {section.title}
              </p>
              <Nav
                label={section.title}
                variant="pill"
                vertical
                linkAs={Link}
                current={pathname}
                items={section.items}
              />
            </div>
          ))}
        </div>
      </aside>
      <main id="main" className="min-w-0 flex-1 px-6 py-10">
        <div className="mx-auto max-w-3xl">
          <ThemeContext value={theme}>{children}</ThemeContext>
        </div>
      </main>
    </div>
  );
}
