'use client';

import { useEffect, useRef, useState } from 'react';
import { setSignedIn } from './session';
import { fieldClass, Mark, primaryButtonClass } from './ui';

export function SignIn() {
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <main id="main" className="flex flex-1 items-center justify-center p-4">
      <div className="card rise grid w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-surface md:grid-cols-2">
        <div className="hero-panel hidden flex-col justify-between gap-8 p-8 md:flex">
          <p className="flex items-center gap-2 text-lg font-bold">
            <Mark />
            Acme Metrics
          </p>
          <p className="text-3xl font-semibold leading-tight">
            See where your revenue is heading.
          </p>
          <svg viewBox="0 0 240 90" className="w-full" aria-hidden="true">
            <path
              className="draw"
              pathLength={1}
              d="M4 76C30 72 40 56 66 60S104 70 128 46s44-6 64-22 28-14 44-18"
              fill="none"
              stroke="#8fc0f5"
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
            <h1 className="text-xl font-bold">Sign in to Acme Metrics</h1>
            <p className="mt-1 text-sm text-muted">
              The sample account is filled in for you. Nothing is sent anywhere.
            </p>
          </div>
          {/* Read-only on purpose, so nobody types real credentials here. */}
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Email</span>
            <input
              className={fieldClass}
              type="email"
              value="demo@example.com"
              autoComplete="off"
              readOnly
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium">Password</span>
            <input
              className={fieldClass}
              type="password"
              value="sample-only"
              autoComplete="off"
              readOnly
            />
          </label>
          <button
            type="submit"
            className={`w-full ${primaryButtonClass}`}
            disabled={busy}
          >
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </main>
  );
}
