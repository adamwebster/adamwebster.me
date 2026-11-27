'use client';

import { useEffect, useRef, useState } from 'react';
import { setSignedIn } from './session';
import { fieldClass, primaryButtonClass } from './ui';

export function SignIn() {
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <main id="main" className="flex flex-1 items-center justify-center p-4">
      <form
        className="w-full max-w-sm space-y-4 rounded-lg border border-border bg-surface p-6"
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
    </main>
  );
}
