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
import ErrorStateBasic from '../_examples/error-state-basic';

export const metadata: Metadata = { title: 'ErrorState' };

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
      title="ErrorState"
      summary="Stands in for content that failed to load."
      imports="ErrorState"
    >
      <Section title="Examples">
        <Example file="error-state-basic">
          <ErrorStateBasic />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              It is wrapped in <C>role=&quot;alert&quot;</C>, so screen readers
              announce it when it appears.
            </>,
            <>
              A mark before the title means the error does not rely on colour.
              It uses <C>--critical</C>.
            </>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>ErrorState takes only these props.</p>
        <Props of="ErrorState" rows={PROPS_0} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}
