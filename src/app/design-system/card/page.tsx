import type { Metadata } from 'next';
import {
  C,
  DocPage,
  Example,
  Notes,
  Props,
  Section,
  Tokens,
  type Prop,
  type Token,
} from '../_docs/Docs';
import CardBasic from '../_examples/card-basic';
import CardFlush from '../_examples/card-flush';

export const metadata: Metadata = { title: 'Card' };

const PROPS_0: Prop[] = [
  ['as', "'div' | 'section' | 'li'", "'div'", 'The element to render.'],
  ['title', 'string', '—', 'A level-two heading at the top.'],
  [
    'tone',
    "'raised' | 'inset'",
    "'raised'",
    'Inset uses the page background and no shadow, for a card inside a card.',
  ],
  ['flush', 'boolean', 'false', 'Removes the padding.'],
  [
    'className',
    'string',
    '—',
    'Extra classes, for spacing or width. Utility classes override the component’s own styles.',
  ],
  ['children', 'ReactNode', '—', 'The content.'],
];

const TOKENS: Token[] = [
  ['--card-title-size', '1rem', 'Title text size'],
  ['--card-radius', '0.75rem', 'Corner radius'],
  ['--card-padding', '1.25rem', 'Padding'],
  ['--card-background', '--surface', 'Fill'],
  ['--card-border', '--border', 'Border colour'],
  ['--card-shadow', 'none', 'Shadow'],
];

export default function Page() {
  return (
    <DocPage
      title="Card"
      summary="A surface that groups related content."
      imports="Card"
    >
      <Section title="Examples">
        <h3 className="pt-2 font-semibold">Title and inset</h3>
        <Example file="card-basic">
          <CardBasic />
        </Example>
        <h3 className="pt-2 font-semibold">Flush</h3>
        <p>
          Add <C>overflow-hidden</C> so pictures follow the rounded corners.
        </p>
        <Example file="card-flush">
          <CardFlush />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              The heading is always an <C>h2</C>. If the page needs another
              level, leave out <C>title</C> and write your own.
            </>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>
          Other HTML attributes are passed to the element. The native{' '}
          <C>title</C> tooltip is replaced by the heading.
        </p>
        <Props of="Card" rows={PROPS_0} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}
