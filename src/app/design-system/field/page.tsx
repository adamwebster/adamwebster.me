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
import FieldBasic from '../_examples/field-basic';
import FieldValidation from '../_examples/field-validation';

export const metadata: Metadata = { title: 'Field' };

const PROPS_0: Prop[] = [
  ['label', 'ReactNode', 'required', 'The visible label.'],
  ['children', 'ReactNode', 'required', 'One Input, Select or Textarea.'],
  [
    'error',
    'string',
    '—',
    'Replaces the hint and marks the control as invalid. An empty string means no error.',
  ],
  ['hint', 'string', '—', 'Help shown under the control.'],
  ['quiet', 'boolean', 'false', 'Mutes the label.'],
  [
    'className',
    'string',
    '—',
    'Extra classes, for spacing or width. Utility classes override the component’s own styles.',
  ],
];

const TOKENS: Token[] = [
  [
    '--label-color',
    '--foreground',
    'Label colour (a quiet label uses --muted)',
  ],
  ['--label-weight', '500', 'Label weight (a quiet label uses 400)'],
  ['--field-font-size', '0.875rem', 'Text size of the field and its control'],
];

export default function Page() {
  return (
    <DocPage
      title="Field"
      summary="A label, hint and error message around one control, connected for screen readers."
      imports="Field, Input"
    >
      <Section title="Examples">
        <h3 className="pt-2 font-semibold">Labels and hints</h3>
        <p>
          <C>quiet</C> suits filters and toolbars.
        </p>
        <Example file="field-basic">
          <FieldBasic />
        </Example>
        <h3 className="pt-2 font-semibold">Validation</h3>
        <p>
          Field shows the message you give it. Deciding when a value is wrong is
          up to your form.
        </p>
        <Example file="field-validation">
          <FieldValidation />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              Field makes a unique <C>id</C> and shares it with the control
              inside, so clicking the label focuses the control.
            </>,
            <>
              The hint or error is linked with <C>aria-describedby</C>. An error
              also sets <C>aria-invalid</C>, which turns the border to{' '}
              <C>--critical</C>.
            </>,
            <>
              Put only one control in each field. Two would share the same{' '}
              <C>id</C>. Use <C>Checkbox</C> on its own, since it has its own
              label.
            </>,
            <>
              The error is not announced as it appears. On submit, move focus to
              the first invalid control.
            </>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>Field takes only these props.</p>
        <Props of="Field" rows={PROPS_0} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}
