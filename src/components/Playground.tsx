'use client';

import { useState } from 'react';
import {
  Button,
  Card,
  Checkbox,
  DatePicker,
  Dialog,
  Field,
  Input,
  NumberInput,
  Select,
} from '@/design-system';

const COLORS = ['ember', 'ocean', 'moss', 'grape'] as const;

const SHAPES = {
  Sharp: {
    '--radius-control': '0px',
    '--card-radius': '0px',
    '--checkbox-radius': '0px',
    '--chip-radius': '0px',
  },
  Soft: {
    '--radius-control': '0.5rem',
    '--card-radius': '0.875rem',
    '--checkbox-radius': '0.3rem',
    '--chip-radius': '0.5rem',
  },
  Round: {
    '--radius-control': '0.875rem',
    '--button-radius': '999px',
    '--field-radius': '999px',
    '--card-radius': '1.75rem',
    '--checkbox-radius': '999px',
    '--chip-radius': '999px',
  },
};

const TYPES = {
  Sans: 'ui-sans-serif, system-ui, sans-serif',
  Serif: "'Iowan Old Style', Palatino, Georgia, serif",
  Mono: 'ui-monospace, Menlo, monospace',
};

type Color = (typeof COLORS)[number];
type Shape = keyof typeof SHAPES;
type Type = keyof typeof TYPES;

/** One row of mutually exclusive choices. */
function Choice<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-2 text-sm text-muted">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map(option => (
          <Button
            key={option}
            variant={option === value ? 'primary' : 'secondary'}
            aria-pressed={option === value}
            className="playground-choice"
            onClick={() => onChange(option)}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );
}

/** Real components, restyled live by changing only their tokens. */
export function Playground() {
  const [color, setColor] = useState<Color>('ember');
  const [shape, setShape] = useState<Shape>('Soft');
  const [type, setType] = useState<Type>('Sans');
  const [dialog, setDialog] = useState(false);

  const tokens: Record<string, string> = {
    ...SHAPES[shape],
    '--font-display': TYPES[type],
  };
  const css = Object.entries({ ...tokens, 'font-family': TYPES[type] })
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n');

  return (
    <div
      className={`playground play-${color} grid gap-6 lg:grid-cols-[1fr_1.35fr]`}
      style={{ ...tokens, fontFamily: TYPES[type] }}
    >
      <div className="flex min-w-0 flex-col gap-6">
        <div role="group" aria-label="Accent colour">
          <p className="mb-2 text-sm text-muted">Accent colour</p>
          <div className="flex gap-3">
            {COLORS.map(option => (
              <button
                key={option}
                type="button"
                aria-label={option}
                aria-pressed={option === color}
                onClick={() => setColor(option)}
                className={`play-${option} size-10 cursor-pointer rounded-full bg-accent ring-offset-2 ring-offset-background transition aria-pressed:ring-2 aria-pressed:ring-foreground`}
              />
            ))}
          </div>
        </div>
        <Choice
          label="Shape"
          options={Object.keys(SHAPES) as Shape[]}
          value={shape}
          onChange={setShape}
        />
        <Choice
          label="Typeface"
          options={Object.keys(TYPES) as Type[]}
          value={type}
          onChange={setType}
        />
        <figure className="mt-auto">
          <figcaption className="mb-2 text-sm text-muted">
            The only code that changes
          </figcaption>
          <pre
            tabIndex={0}
            className="overflow-x-auto rounded-xl border border-border bg-surface p-4 font-mono text-xs leading-6"
          >
            <code>
              {`.theme {\n  --accent: `}
              <span className="text-accent">var(--{color})</span>
              {`;\n${css}\n}`}
            </code>
          </pre>
        </figure>
      </div>

      <Card className="playground-stage min-w-0">
        <form
          className="grid gap-4 sm:grid-cols-2"
          onSubmit={event => {
            event.preventDefault();
            setDialog(true);
          }}
        >
          <p className="playground-title sm:col-span-2">Plan a release</p>
          <Field label="Component name" className="sm:col-span-2">
            <Input defaultValue="Combobox" />
          </Field>
          <Field label="Status">
            <Select
              defaultValue="review"
              options={[
                { value: 'draft', label: 'Draft' },
                { value: 'review', label: 'In review' },
                { value: 'ready', label: 'Ready to ship' },
              ]}
            />
          </Field>
          <Field label="Ship date">
            <DatePicker />
          </Field>
          <Field label="Reviewers">
            <NumberInput defaultValue={2} min={0} max={9} />
          </Field>
          <fieldset className="flex flex-col gap-3 self-end">
            <legend className="sr-only">Checks</legend>
            <Checkbox defaultChecked label="Keyboard tested" />
            <Checkbox label="Docs written" />
          </fieldset>
          <div className="flex flex-wrap gap-3 pt-2 sm:col-span-2">
            <Button type="submit">Ship it</Button>
          </div>
        </form>
        {dialog && (
          <Dialog title="Shipped!" onClose={() => setDialog(false)}>
            <p className="text-muted">
              Nothing was really released, but this dialog follows your theme
              too.
            </p>
            <div className="mt-6 flex justify-end">
              <Button data-autofocus onClick={() => setDialog(false)}>
                Nice
              </Button>
            </div>
          </Dialog>
        )}
      </Card>
    </div>
  );
}
