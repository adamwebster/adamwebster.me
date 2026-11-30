'use client';

import { useSyncExternalStore } from 'react';
import { toDateString } from './info';

const subscribe = (listener: () => void) => {
  const timer = setInterval(listener, 30_000);
  return () => clearInterval(timer);
};

const snapshot = () => {
  const now = new Date();
  return `${toDateString(now)} ${now.getHours() * 60 + now.getMinutes()}`;
};

/**
 * The visitor's date and time, or `null` in the exported HTML, which is built
 * long before anyone reads it.
 */
export function useNow() {
  const value = useSyncExternalStore(subscribe, snapshot, () => '');
  if (!value) return null;
  const [today, minutes] = value.split(' ');
  return { today, minutes: Number(minutes) };
}
