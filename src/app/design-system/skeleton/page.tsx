import type { Metadata } from 'next';
import {
  DocPage,
  Example,
  Notes,
  Props,
  Section,
  Tokens,
  type Prop,
  type Token,
} from '../_docs/Docs';
import SkeletonBasic from '../_examples/skeleton-basic';

export const metadata: Metadata = { title: 'Skeleton' };

const PROPS_0: Prop[] = [
  [
    'className',
    'string',
    '—',
    'Sets the size. Without a height the block cannot be seen.',
  ],
];

const TOKENS: Token[] = [
  ['--skeleton-radius', '0.375rem', 'Corner radius'],
  ['--skeleton-background', '--border', 'Fill'],
];

export default function Page() {
  return (
    <DocPage
      title="Skeleton"
      summary="A placeholder block for content that is loading."
      imports="Skeleton"
    >
      <Section title="Examples">
        <p>Shape each block with classes.</p>
        <Example file="skeleton-basic">
          <SkeletonBasic />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              It is hidden from screen readers. Announce the loading in text
              nearby.
            </>,
            <>It pulses, except for people who ask for reduced motion.</>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>Skeleton takes only this prop.</p>
        <Props of="Skeleton" rows={PROPS_0} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}
