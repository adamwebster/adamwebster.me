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
import NumberInputBasic from '../_examples/number-input-basic';

export const metadata: Metadata = { title: 'NumberInput' };

const PROPS: Prop[] = [
  ['value', 'number', '—', 'The value, when you keep the state.'],
  ['defaultValue', 'number', '0', 'The starting value.'],
  [
    'onChange',
    '(value: number) => void',
    '—',
    'Called with each committed value.',
  ],
  ['min', 'number', 'none', 'The lowest value.'],
  ['max', 'number', 'none', 'The highest value.'],
  ['step', 'number', '1', 'How much each step changes it.'],
  ['name', 'string', '—', 'Sends the value with a form.'],
  ['disabled', 'boolean', 'false', 'Stops it being used.'],
  ['id', 'string', 'from Field', 'The id of the control.'],
  ['aria-label', 'string', '—', 'A name, when it is used without a Field.'],
  ['className', 'string', '—', 'Extra classes, for spacing or width.'],
];

const TOKENS: Token[] = [
  ['--field-radius', '--radius-control', 'Corner radius of the closed control'],
  ['--field-background', '--surface', 'Fill'],
  ['--field-border', '--border', 'Border colour'],
  ['--field-font-size', '0.875rem', 'Text size'],
];

export default function Page() {
  return (
    <DocPage
      title="NumberInput"
      summary="A number with its own step buttons."
      imports="NumberInput"
    >
      <Section title="Examples">
        <Example file="number-input-basic">
          <NumberInputBasic />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              Arrow Up and Down step the value. Home and End go to <C>min</C>{' '}
              and <C>max</C> when they are set.
            </>,
            <>
              Typing is free until the input loses focus or Enter is pressed.
              The value is then kept within the limits; text that is not a
              number is dropped.
            </>,
            <>It always holds a number, so it cannot be left empty.</>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>NumberInput takes only these props.</p>
        <Props of="NumberInput" rows={PROPS} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}
