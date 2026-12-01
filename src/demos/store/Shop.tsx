'use client';

import { useState } from 'react';
import {
  Button,
  Checkbox,
  EmptyState,
  Field,
  Input,
  Select,
} from '@/design-system';
import { ProductCard } from './ProductCard';
import { CATEGORIES, Category, Product, PRODUCTS } from './products';

const SORTS: Record<
  string,
  { label: string; by: (a: Product, b: Product) => number }
> = {
  newest: { label: 'Newest first', by: (a, b) => a.age - b.age },
  low: { label: 'Price, low to high', by: (a, b) => a.price - b.price },
  high: { label: 'Price, high to low', by: (a, b) => b.price - a.price },
};

export function Shop() {
  const [chosen, setChosen] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState('newest');

  const words = search.trim().toLowerCase();
  const results = PRODUCTS.filter(
    product =>
      (!chosen.length || chosen.includes(product.category)) &&
      (!inStock || product.stock > 0) &&
      `${product.name} ${product.category} ${product.summary}`
        .toLowerCase()
        .includes(words),
  ).sort(SORTS[sort].by);

  const reset = () => {
    setChosen([]);
    setSearch('');
    setInStock(false);
  };

  return (
    <>
      <fieldset>
        <legend className="sr-only">Categories</legend>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(category => (
            <Checkbox
              key={category}
              appearance="chip"
              label={category}
              checked={chosen.includes(category)}
              onChange={event =>
                setChosen(list =>
                  event.target.checked
                    ? [...list, category]
                    : list.filter(other => other !== category),
                )
              }
            />
          ))}
        </div>
      </fieldset>
      <div className="mt-4 flex flex-wrap items-end gap-4">
        <Field label="Search" quiet className="min-w-48 flex-1">
          <Input
            type="search"
            placeholder="Mug, linen, candle…"
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </Field>
        <Field label="Sort by" quiet className="w-52">
          <Select
            value={sort}
            onChange={setSort}
            options={Object.entries(SORTS).map(([value, { label }]) => ({
              value,
              label,
            }))}
          />
        </Field>
        <Checkbox
          label="In stock only"
          className="min-h-11"
          checked={inStock}
          onChange={event => setInStock(event.target.checked)}
        />
      </div>

      <p role="status" className="mt-6 text-sm text-muted">
        {results.length} {results.length === 1 ? 'product' : 'products'}
      </p>
      {results.length ? (
        <ul className="mt-3 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {results.map((product, index) => (
            <ProductCard key={product.slug} product={product} order={index} />
          ))}
        </ul>
      ) : (
        <EmptyState
          title="Nothing matches"
          className="mt-3"
          action={
            <Button variant="secondary" onClick={reset}>
              Clear filters
            </Button>
          }
        >
          Try another word, or fewer filters.
        </EmptyState>
      )}
    </>
  );
}
