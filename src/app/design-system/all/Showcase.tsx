'use client';

import { useContext, useState } from 'react';
import {
  Button,
  buttonStyles,
  Card,
  Checkbox,
  DatePicker,
  Disclosure,
  Dialog,
  EmptyState,
  ErrorState,
  Field,
  Input,
  Nav,
  NumberInput,
  Pagination,
  Select,
  Skeleton,
  SortHeader,
  Table,
  Textarea,
} from '@/design-system';
import { ThemeContext } from '../_docs/themes';

const LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#customers', label: 'Customers' },
  { href: '#settings', label: 'Settings' },
];

const ROWS = [
  { name: 'Birch Energy', price: 299 },
  { name: 'Cobalt Labs', price: 99 },
  { name: 'Drift Freight', price: 29 },
];

function Navigation() {
  const [current, setCurrent] = useState(LINKS[0].href);
  return (
    <div
      className="space-y-6"
      onClick={event => {
        const href = (event.target as Element)
          .closest('a')
          ?.getAttribute('href');
        if (!href) return;
        event.preventDefault();
        setCurrent(href);
      }}
    >
      {(['plain', 'underline', 'pill'] as const).map(variant => (
        <div key={variant}>
          <p className="mb-2 text-sm text-muted">{variant}</p>
          <Nav
            label={`${variant} example`}
            variant={variant}
            items={LINKS}
            current={current}
          />
        </div>
      ))}
    </div>
  );
}

function Tables() {
  const [ascending, setAscending] = useState(true);
  const [page, setPage] = useState(0);
  const rows = [...ROWS].sort(
    (a, b) => a.name.localeCompare(b.name) * (ascending ? 1 : -1),
  );
  return (
    <>
      <Card flush className="overflow-hidden">
        <Table caption="Example customers">
          <thead>
            <tr>
              <SortHeader
                direction={ascending ? 'ascending' : 'descending'}
                onSort={() => setAscending(!ascending)}
              >
                Company
              </SortHeader>
              <th scope="col">Monthly</th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(page * 2, page * 2 + 2).map(row => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                <td className="tabular-nums">${row.price}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
      <Pagination
        className="mt-3"
        page={page}
        pageSize={2}
        total={rows.length}
        onChange={setPage}
      />
      <p className="mb-2 mt-6 text-sm text-muted">Compact</p>
      <Table caption="Example totals" compact>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Revenue</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>October</td>
            <td>$20,120</td>
          </tr>
          <tr>
            <td>November</td>
            <td>$20,834</td>
          </tr>
        </tbody>
      </Table>
    </>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 border-b border-border pb-2 text-xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Buttons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="link">Link button</Button>
      <Button disabled>Disabled primary</Button>
      <Button variant="secondary" disabled>
        Disabled secondary
      </Button>
      <a href="#top" className={buttonStyles({ variant: 'secondary' })}>
        A link as a button
      </a>
    </div>
  );
}

export function Showcase() {
  const theme = useContext(ThemeContext);
  const [dialog, setDialog] = useState(false);

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight">All components</h1>
      <p className="mt-3 text-lg text-muted">
        Everything on one page, for comparing themes. Light and dark follow your
        device setting.
      </p>

      <Section title="Buttons">
        <Buttons />
        <Button block className="mt-3">
          Block button
        </Button>
        {theme === 'restaurant' && (
          <div className="band mt-4 rounded-2xl p-6">
            <p className="mb-3 text-sm text-muted">On a dark band</p>
            <Buttons />
          </div>
        )}
      </Section>

      <Section title="Form fields">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Input">
            <Input placeholder="Placeholder" />
          </Field>
          <Field label="Select">
            <Select
              options={[
                { value: 'first', label: 'First option' },
                { value: 'second', label: 'Second option' },
              ]}
            />
          </Field>
          <Field label="With a hint" hint="A short line of help.">
            <Input />
          </Field>
          <Field label="With an error" error="Enter a value.">
            <Input />
          </Field>
          <Field label="Quiet label" quiet>
            <Input type="search" placeholder="Search" />
          </Field>
          <Field label="Date">
            <DatePicker />
          </Field>
          <Field label="Number">
            <NumberInput defaultValue={2} min={1} max={8} />
          </Field>
          <Field label="Textarea" className="sm:col-span-2">
            <Textarea rows={3} />
          </Field>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <Checkbox label="Plain checkbox" defaultChecked />
          <Checkbox appearance="chip" label="Chip" defaultChecked />
          <Checkbox appearance="chip" label="Another chip" />
        </div>
      </Section>

      <Section title="Cards">
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <Card title="Card with a title">
            <p className="text-muted">Groups related content.</p>
            <Card tone="inset" className="mt-4">
              An inset card
            </Card>
          </Card>
          <Card flush className="overflow-hidden">
            <div className="h-28 bg-accent/20" />
            <p className="p-4 text-muted">
              A flush card, for pictures and tables.
            </p>
          </Card>
        </div>
      </Section>

      <Section title="Navigation">
        <Navigation />
      </Section>

      <Section title="Tables">
        <Tables />
      </Section>

      <Section title="Disclosure">
        <Disclosure summary="Show the details">
          <p>Hidden until asked for.</p>
        </Disclosure>
      </Section>

      <Section title="Dialog">
        <Button onClick={() => setDialog(true)}>Open dialog</Button>
        {dialog && (
          <Dialog title="Example dialog" onClose={() => setDialog(false)}>
            <Field label="First field">
              <Input data-autofocus />
            </Field>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setDialog(false)}>
                Cancel
              </Button>
              <Button onClick={() => setDialog(false)}>Done</Button>
            </div>
          </Dialog>
        )}
      </Section>

      <Section title="States">
        <div className="space-y-4">
          <EmptyState
            title="Nothing here yet"
            action={<Button>Add the first one</Button>}
          >
            Say what will appear here.
          </EmptyState>
          <ErrorState
            title="Something went wrong"
            action={<Button variant="secondary">Try again</Button>}
          >
            Say what happened and what to do.
          </ErrorState>
          <div className="space-y-2">
            <p className="text-sm text-muted">Loading placeholders</p>
            <Skeleton className="h-11" />
            <Skeleton className="h-11" />
          </div>
        </div>
      </Section>
    </>
  );
}
