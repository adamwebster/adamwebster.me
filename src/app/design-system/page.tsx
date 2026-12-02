import type { Metadata } from 'next';
import Link from 'next/link';
import { C, Code, DocPage, Notes, Section } from './_docs/Docs';
import { SECTIONS } from './_docs/pages';

export const metadata: Metadata = { title: { absolute: 'Design system' } };

export default function Introduction() {
  return (
    <DocPage
      title="Introduction"
      summary="Custom React components that each site restyles by setting CSS tokens."
    >
      <Section title="Using a component">
        <p>
          Everything is imported from one place. There is no third-party
          component library underneath.
        </p>
        <Code>{`import { Button, Field, Input } from '@/design-system';

<Field label="Email" error={error}>
  <Input type="email" name="email" />
</Field>
<Button type="submit">Send</Button>`}</Code>
      </Section>
      <Section title="How it is put together">
        <Notes
          items={[
            <>
              Each component has a folder in{' '}
              <C>src/design-system/components/</C>, with its code and styles.
              What several components share is in <C>shared/</C>.
            </>,
            <>
              <C>components.css</C> gathers those styles, and{' '}
              <C>src/app/globals.css</C> imports it. They use Tailwind’s{' '}
              <C>components</C> layer, so a utility class you add wins.
            </>,
            <>
              A theme is a CSS class that sets tokens. The components do not
              change between sites.
            </>,
            <>
              Layout inside examples uses Tailwind classes, which come with the
              app, not with the design system.
            </>,
          ]}
        />
      </Section>
      <Section title="Components">
        <ul className="grid gap-2 sm:grid-cols-3">
          {SECTIONS.slice(1).flatMap(section =>
            section.items.map(item => (
              <li key={item.href}>
                <Link href={item.href} className="text-accent underline">
                  {item.label}
                </Link>
              </li>
            )),
          )}
        </ul>
      </Section>
    </DocPage>
  );
}
