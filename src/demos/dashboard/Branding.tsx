'use client';

import { Button, Card, Field, Input } from '@/design-system';
import { BRANDS } from './brands';
import { useStore } from './store';
import { Mark } from './ui';

/** Choosing between white-label brands, each shown in its own colours. */
export function Branding() {
  const { brand, setBrand, customName, setCustomName } = useStore();

  return (
    <Card as="section" title="Branding">
      <p className="mb-4 text-sm text-muted">
        White labelling: sell the same product under another company’s name. The
        name, logo, colours, corners and headings change across every screen,
        including sign-in, in light and dark.
      </p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {BRANDS.map(option => (
          <li key={option.id} className="flex flex-col gap-2">
            {/* The class gives this picture that brand's tokens. */}
            <div
              aria-hidden="true"
              className={`dashboard brand-preview brand-${option.id}`}
            >
              <div className="hero-panel flex items-center gap-2 p-3">
                <Mark path={option.mark} />
                <span className="font-semibold">{option.name}</span>
              </div>
              <div className="flex items-center gap-2 p-3">
                <span className="chip mr-auto h-6 w-20" />
                {[1, 2, 3].map(n => (
                  <span
                    key={n}
                    className="size-4 rounded-full"
                    style={{ background: `var(--series-${n})` }}
                  />
                ))}
              </div>
            </div>
            <Button
              variant={option.id === brand.id ? 'primary' : 'secondary'}
              aria-pressed={option.id === brand.id}
              onClick={() => setBrand(option.id)}
            >
              {option.name}
            </Button>
            <p className="text-sm text-muted">{option.style}</p>
          </li>
        ))}
      </ul>
      <Field
        label="Product name"
        hint="Leave empty to use the brand’s own name."
        className="mt-5 max-w-sm"
      >
        <Input
          value={customName}
          placeholder={brand.name}
          maxLength={24}
          autoComplete="off"
          onChange={event => setCustomName(event.target.value)}
        />
      </Field>
    </Card>
  );
}
