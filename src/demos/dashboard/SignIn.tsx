'use client';

import { Button, Card, Field, Input } from '@/design-system';
import { useEffect, useRef, useState } from 'react';
import { setSignedIn } from './session';
import { useStore } from './store';
import { Mark } from './ui';

export function SignIn() {
  const { brand, productName } = useStore();
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <main id="main" className="flex flex-1 items-center justify-center p-4">
      <Card
        flush
        className="rise grid w-full max-w-3xl overflow-hidden rounded-2xl md:grid-cols-2"
      >
        <div className="hero-panel hidden flex-col justify-between gap-8 p-8 md:flex">
          <p className="flex items-center gap-2 text-lg font-bold">
            <Mark path={brand.mark} />
            {productName}
          </p>
          <p className="text-3xl font-semibold leading-tight">
            {brand.tagline}
          </p>
          <svg viewBox="0 0 240 90" className="w-full" aria-hidden="true">
            <path
              className="draw"
              pathLength={1}
              d="M4 76C30 72 40 56 66 60S104 70 128 46s44-6 64-22 28-14 44-18"
              fill="none"
              stroke="var(--brand-line)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <form
          className="space-y-4 self-center p-6 sm:p-8"
          onSubmit={event => {
            event.preventDefault();
            setBusy(true);
            timer.current = setTimeout(() => setSignedIn(true), 700);
          }}
        >
          <div>
            <h1 className="text-xl font-bold">Sign in to {productName}</h1>
            <p className="mt-1 text-sm text-muted">
              The sample account is filled in for you. Nothing is sent anywhere.
            </p>
          </div>
          {/* Read-only on purpose, so nobody types real credentials here. */}
          <Field label="Email">
            <Input
              type="email"
              value="demo@example.com"
              autoComplete="off"
              readOnly
            />
          </Field>
          <Field label="Password">
            <Input
              type="password"
              value="sample-only"
              autoComplete="off"
              readOnly
            />
          </Field>
          <Button block type="submit" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>
      </Card>
    </main>
  );
}
