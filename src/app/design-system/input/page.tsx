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
import InputTypes from '../_examples/input-types';

export const metadata: Metadata = { title: 'Input' };

const PROPS_0: Prop[] = [
  [
    'className',
    'string',
    '—',
    'Extra classes, for spacing or width. Utility classes override the component’s own styles.',
  ],
];

const TOKENS: Token[] = [
  ['--field-radius', '--radius-control', 'Corner radius'],
  ['--field-background', '--surface', 'Fill'],
  [
    '--field-border',
    '--border',
    'Border colour. An invalid control uses --critical.',
  ],
  ['--field-padding-x', '0.75rem', 'Side padding'],
  ['--field-padding-y', '0.5rem', 'Top and bottom padding'],
  ['--field-font-size', '0.875rem', 'Text size of the field and its control'],
];

export default function Page() {
  return (
    <DocPage
      title="Input"
      summary="A single line of text: plain, email, password, search and the like."
      imports="Input"
    >
      <Section title="Examples">
        <h3 className="pt-2 font-semibold">Types</h3>
        <Example file="input-types">
          <InputTypes />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              Inside a <C>Field</C> it picks up the field’s <C>id</C>,{' '}
              <C>aria-invalid</C> and <C>aria-describedby</C>. A prop you set
              yourself wins.
            </>,
            <>
              It also works on its own. Then give it a name for screen readers,
              such as <C>aria-label</C>.
            </>,
            <>
              The text box itself is the native input with the system’s styles,
              so typing, autofill and phone keyboards work as usual.
            </>,
            <>
              For other kinds use <C>Select</C>, <C>DatePicker</C>,{' '}
              <C>NumberInput</C> or <C>Checkbox</C>.
            </>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>
          Every <C>input</C> attribute, including <C>ref</C>, is passed through.
        </p>
        <Props of="Input" rows={PROPS_0} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}
