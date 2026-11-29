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
import DatePickerBasic from '../_examples/date-picker-basic';

export const metadata: Metadata = { title: 'DatePicker' };

const PROPS: Prop[] = [
  ['value', 'string', '—', 'The chosen date, when you keep the state.'],
  ['defaultValue', 'string', "''", 'The starting date.'],
  ['onChange', '(value: string) => void', '—', 'Called with the chosen date.'],
  ['min', 'string', '—', 'The first date that can be chosen.'],
  ['max', 'string', '—', 'The last date that can be chosen.'],
  ['name', 'string', '—', 'Sends the value with a form.'],
  [
    'placeholder',
    'string',
    "'Choose a date'",
    'Shown while no date is chosen.',
  ],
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
  ['--popup-radius', '--radius-control', 'Corner radius of the popup'],
  ['--popup-background', '--surface', 'Popup fill'],
  ['--popup-border', '--border', 'Popup border'],
  ['--popup-shadow', 'a soft shadow', 'Popup shadow'],
  ['--day-radius', '--radius-control', 'Corner radius of a day'],
];

export default function Page() {
  return (
    <DocPage
      title="DatePicker"
      summary="A date field with its own calendar, built from scratch."
      imports="DatePicker"
    >
      <Section title="Examples">
        <Example file="date-picker-basic">
          <DatePickerBasic />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              Values are <C>YYYY-MM-DD</C> strings. Dates are shown in US
              English, with weeks starting on Sunday. A date cannot be typed.
            </>,
            <>
              In the calendar, arrows move by a day or a week, Home and End to
              the ends of the week, and Page Up and Page Down by a month (with
              Shift, a year). Enter chooses and Escape closes.
            </>,
            <>
              The popup opens below when it fits, otherwise on the side with
              more room. It stays inside the window, scrolls when too tall, and
              follows the control while the page scrolls or resizes.
            </>,
            <>
              It is drawn above everything, including inside a <C>Dialog</C>,
              and keeps the theme around it. It uses the browser’s popover
              support.
            </>,
            <>
              With a <C>name</C>, a hidden input sends the value with a form. It
              has no <C>required</C> prop, so check the value yourself.
            </>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>DatePicker takes only these props.</p>
        <Props of="DatePicker" rows={PROPS} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}
