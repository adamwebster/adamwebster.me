import { readFileSync } from 'node:fs';
import path from 'node:path';
import { Card, Table } from '@/design-system';

export function DocPage({
  title,
  summary,
  imports,
  children,
}: {
  title: string;
  summary: string;
  /** The names to import from the design system. */
  imports?: string;
  children: React.ReactNode;
}) {
  return (
    <article>
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      <p className="mt-3 text-lg text-muted">{summary}</p>
      {imports && (
        <Code>{`import { ${imports} } from '@/design-system';`}</Code>
      )}
      {children}
    </article>
  );
}

export function Section({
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
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function Code({ children }: { children: string }) {
  return (
    <pre
      tabIndex={0}
      className="mt-4 overflow-x-auto rounded-lg border border-border bg-surface p-4 text-sm leading-relaxed"
    >
      <code>{children}</code>
    </pre>
  );
}

/** Inline code. */
export function C({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-accent/10 px-1 py-0.5 text-[0.9em]">
      {children}
    </code>
  );
}

/**
 * A live example above its source. The source is read from the example's own
 * file when the site is built, so the two cannot drift apart.
 */
export function Example({
  file,
  children,
}: {
  /** A file name in _examples, without the extension. */
  file: string;
  children: React.ReactNode;
}) {
  const source = readFileSync(
    path.join(process.cwd(), 'src/app/design-system/_examples', `${file}.tsx`),
    'utf8',
  );
  return (
    <div>
      <Card>{children}</Card>
      <Code>{source.trim()}</Code>
    </div>
  );
}

/** Name, type, default and meaning of each prop. */
export type Prop = [
  name: string,
  type: string,
  fallback: string,
  description: string,
];

export function Props({ of, rows }: { of: string; rows: Prop[] }) {
  return (
    <Card flush className="overflow-hidden">
      <Table caption={`${of} props`}>
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, type, fallback, description]) => (
            <tr key={name}>
              <th scope="row">
                <C>{name}</C>
              </th>
              <td>
                <code className="text-xs">{type}</code>
              </td>
              <td>{fallback}</td>
              <td className="min-w-52">{description}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );
}

/** Name, default and meaning of each CSS token. */
export type Token = [name: string, fallback: string, description: string];

export function Tokens({ rows }: { rows: Token[] }) {
  return (
    <Card flush className="overflow-hidden">
      <Table caption="Tokens">
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Default</th>
            <th scope="col">Sets</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, fallback, description]) => (
            <tr key={name}>
              <th scope="row">
                <C>{name}</C>
              </th>
              <td>{fallback}</td>
              <td>{description}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );
}

export function Notes({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
