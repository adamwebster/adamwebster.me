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
import EmptyStateBasic from '../_examples/empty-state-basic';

export const metadata: Metadata = { title: 'EmptyState' };

const PROPS_0: Prop[] = [
  ['title', 'string', 'required', 'A level-two heading.'],
  ['children', 'ReactNode', '—', 'What happened and what to do.'],
  ['action', 'ReactNode', '—', 'Usually one button.'],
  [
    'className',
    'string',
    '—',
    'Extra classes, for spacing or width. Utility classes override the component’s own styles.',
  ],
];

const TOKENS: Token[] = [
  ['--state-title-size', '1rem', 'Title text size'],
  ['--state-radius', '--radius-control', 'Corner radius'],
  ['--state-padding', '3.5rem 1.5rem', 'Padding'],
];

export default function Page() {
  return (
    <DocPage
      title="EmptyState"
      summary="Stands in for content there is none of yet."
      imports="EmptyState"
    >
      <Section title="Examples">
        <Example file="empty-state-basic">
          <EmptyStateBasic />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              It has a dashed border. Say what will appear here, or how to bring
              results back.
            </>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>EmptyState takes only these props.</p>
        <Props of="EmptyState" rows={PROPS_0} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}
