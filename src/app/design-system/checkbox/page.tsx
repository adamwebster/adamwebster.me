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
import CheckboxPlain from '../_examples/checkbox-plain';
import CheckboxChip from '../_examples/checkbox-chip';

export const metadata: Metadata = { title: 'Checkbox' };

const PROPS_0: Prop[] = [
  ['label', 'ReactNode', 'required', 'Shown beside the box and clickable.'],
  [
    'appearance',
    "'plain' | 'chip'",
    "'plain'",
    'A chip outlines the whole control and colours it when checked.',
  ],
  ['className', 'string', '—', 'Added to the wrapping label, not the input.'],
];

const TOKENS: Token[] = [
  ['--checkbox-size', '1.125rem', 'Width and height of the box'],
  ['--checkbox-radius', '0.25rem', 'Corner radius of the box'],
  ['--checkbox-border', '--muted', 'Border while unchecked'],
  ['--chip-radius', '999px', 'Corner radius of a chip'],
  ['--field-font-size', '0.875rem', 'Label text size'],
];

export default function Page() {
  return (
    <DocPage
      title="Checkbox"
      summary="A custom-drawn checkbox with its label, plain or as a chip."
      imports="Checkbox"
    >
      <Section title="Examples">
        <h3 className="pt-2 font-semibold">Plain</h3>
        <Example file="checkbox-plain">
          <CheckboxPlain />
        </Example>
        <h3 className="pt-2 font-semibold">Chips</h3>
        <p>
          Chips suit filters. Group them in a <C>fieldset</C> with a{' '}
          <C>legend</C>.
        </p>
        <Example file="checkbox-chip">
          <CheckboxChip />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              The box and tick are drawn by the design system over a real
              checkbox, so keyboards, forms and screen readers work as usual. In
              forced-colour modes the system’s checkbox is shown.
            </>,
            <>
              Use <C>defaultChecked</C> to let the browser keep the state, or{' '}
              <C>checked</C> with <C>onChange</C> to keep it yourself.
            </>,
            <>
              It does not read from <C>Field</C> and has no built-in error
              message.
            </>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>
          Every other <C>input</C> attribute except <C>type</C> is passed to the
          checkbox.
        </p>
        <Props of="Checkbox" rows={PROPS_0} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}
