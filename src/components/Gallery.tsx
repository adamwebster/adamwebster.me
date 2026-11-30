import Link from 'next/link';
import {
  Card,
  Checkbox,
  DatePicker,
  Disclosure,
  NumberInput,
  Select,
  Skeleton,
} from '@/design-system';

const TILES = [
  {
    name: 'Select',
    page: 'select',
    note: 'Keyboard support, type to jump, and a list that flips to fit.',
    demo: (
      <Select
        aria-label="Framework"
        defaultValue="react"
        options={[
          { value: 'react', label: 'React' },
          { value: 'next', label: 'Next.js' },
          { value: 'ts', label: 'TypeScript' },
        ]}
      />
    ),
  },
  {
    name: 'DatePicker',
    page: 'date-picker',
    note: 'A calendar you can drive entirely from the keyboard.',
    demo: <DatePicker aria-label="Date" />,
  },
  {
    name: 'NumberInput',
    page: 'number-input',
    note: 'Step with buttons or arrow keys, kept within limits.',
    demo: (
      <NumberInput aria-label="Quantity" defaultValue={4} min={0} max={12} />
    ),
  },
  {
    name: 'Checkbox',
    page: 'checkbox',
    note: 'Custom drawn over a real input, so forms still work.',
    demo: (
      <div className="flex flex-wrap gap-2">
        <Checkbox appearance="chip" label="Tokens" defaultChecked />
        <Checkbox appearance="chip" label="Docs" />
      </div>
    ),
  },
  {
    name: 'Disclosure',
    page: 'disclosure',
    note: 'Shows more when asked.',
    demo: (
      <Disclosure summary="Why build it myself?">
        <p className="text-sm text-muted">
          To control the behaviour, the styling and the accessibility.
        </p>
      </Disclosure>
    ),
  },
  {
    name: 'Skeleton',
    page: 'skeleton',
    note: 'Holds the shape of content while it loads.',
    demo: (
      <div className="space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    ),
  },
];

/** Working examples of a few components, each linked to its documentation. */
export function Gallery() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {TILES.map(tile => (
        <Card as="li" key={tile.name} className="lift flex flex-col">
          <div className="flex min-h-24 flex-col justify-center">
            {tile.demo}
          </div>
          <h3 className="mt-5 border-t border-border pt-4 font-semibold">
            <Link
              href={`/design-system/${tile.page}/`}
              className="hover:text-accent"
            >
              {tile.name} <span aria-hidden="true">→</span>
            </Link>
          </h3>
          <p className="mt-1 text-sm text-muted">{tile.note}</p>
        </Card>
      ))}
    </ul>
  );
}
