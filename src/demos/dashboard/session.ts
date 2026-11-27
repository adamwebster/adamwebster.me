'use client';

import { useSyncExternalStore } from 'react';

/** A pretend session: it only remembers that "Sign in" was pressed. */
const KEY = 'acme-demo-signed-in';
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function setSignedIn(signedIn: boolean) {
  if (signedIn) sessionStorage.setItem(KEY, 'yes');
  else sessionStorage.removeItem(KEY);
  listeners.forEach(listener => listener());
}

/** `null` while rendering on the server, before the browser can be asked. */
export function useSignedIn() {
  return useSyncExternalStore<boolean | null>(
    subscribe,
    () => sessionStorage.getItem(KEY) === 'yes',
    () => null,
  );
}
