'use client';

import { useSyncExternalStore } from 'react';
import { Product, productFor, unitPrice } from './products';

/**
 * The cart is kept in the browser, so it lasts across pages and reloads. It
 * holds only what was chosen; names and prices always come from the shop.
 */
const KEY = 'store-cart';

interface Saved {
  slug: string;
  /** The chosen option's name, or nothing for a product without one. */
  choice: string;
  quantity: number;
}

export interface Line extends Saved {
  product: Product;
}

const EMPTY: Line[] = [];

/** Ignores anything the shop no longer sells, and keeps within its stock. */
function read(text: string): Line[] {
  let saved: unknown;
  try {
    saved = JSON.parse(text);
  } catch {
    return EMPTY;
  }
  if (!Array.isArray(saved)) return EMPTY;
  const left = new Map<string, number>();
  return saved.flatMap((item: Saved) => {
    const product = productFor(item?.slug);
    if (!product) return [];
    const offered = product.option?.choices.map(c => c.name) ?? [''];
    if (!offered.includes(item.choice)) return [];
    const stock = left.get(product.slug) ?? product.stock;
    const quantity = Math.min(Math.floor(item.quantity), stock);
    if (!(quantity > 0)) return [];
    left.set(product.slug, stock - quantity);
    return [{ slug: product.slug, choice: item.choice, quantity, product }];
  });
}

const listeners = new Set<() => void>();
// Used when the browser will not store anything.
let memory = '[]';
let last = { text: '', lines: EMPTY };

function text() {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

/** The same array until what is stored changes, as React requires. */
function snapshot() {
  const now = text();
  if (now !== last.text) last = { text: now, lines: read(now) };
  return last.lines;
}

function write(lines: Saved[]) {
  memory = JSON.stringify(
    lines.map(({ slug, choice, quantity }) => ({ slug, choice, quantity })),
  );
  try {
    localStorage.setItem(KEY, memory);
  } catch {
    // The cart then lasts until the page is reloaded.
  }
  listeners.forEach(listener => listener());
}

function subscribe(changed: () => void) {
  listeners.add(changed);
  // Changes made in another tab.
  window.addEventListener('storage', changed);
  return () => {
    listeners.delete(changed);
    window.removeEventListener('storage', changed);
  };
}

const same = (a: Saved, b: Saved) => a.slug === b.slug && a.choice === b.choice;

export function add(item: Saved) {
  const lines = snapshot();
  write(
    lines.some(line => same(line, item))
      ? lines.map(line =>
          same(line, item)
            ? { ...line, quantity: line.quantity + item.quantity }
            : line,
        )
      : [...lines, item],
  );
}

export const setQuantity = (item: Saved, quantity: number) =>
  write(
    snapshot().map(line => (same(line, item) ? { ...line, quantity } : line)),
  );

export const remove = (item: Saved) =>
  write(snapshot().filter(line => !same(line, item)));

export const clear = () => write([]);

export const count = (lines: Line[]) =>
  lines.reduce((total, line) => total + line.quantity, 0);

export const lineTotal = (line: Line) =>
  line.quantity * unitPrice(line.product, line.choice);

export const subtotal = (lines: Line[]) =>
  lines.reduce((total, line) => total + lineTotal(line), 0);

/** The product's name, with what was chosen. */
export const lineName = (line: Line) =>
  [line.product.name, line.choice].filter(Boolean).join(', ');

/** How many more of a product can go in the cart, however they are made. */
export const available = (product: Product, lines: Line[]) =>
  product.stock - count(lines.filter(line => line.slug === product.slug));

/** The cart's lines, or null while the page is built, when it is unknown. */
export const useCart = () =>
  useSyncExternalStore(subscribe, snapshot, () => null);
