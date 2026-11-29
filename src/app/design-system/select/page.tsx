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
import SelectBasic from '../_examples/select-basic';
import SelectLong from '../_examples/select-long';

export const metadata: Metadata = { title: 'Select' };

const PROPS: Prop[] = [
  [
    'options',
    'SelectOption[]',
    'required',
    'Each has a value, a label and optionally disabled. Values must differ.',
  ],
  ['value', 'string', '—', 'The chosen value, when you keep the state.'],
  [
    'defaultValue',
    'string',
    'first option',
    'The starting value. Use an empty string to start on the placeholder.',
  ],
  [
    'onChange',
    '(value: string) => void',
    '—',
    'Called with the new value, not an event.',
  ],
  ['name', 'string', '—', 'Sends the value with a form.'],
  [
    'placeholder',
    'string',
    "'Select…'",
    'Shown while no option matches the value.',
  ],
  ['disabled', 'boolean', 'false', 'Stops it being used.'],
  ['required', 'boolean', 'false', 'Marks it as required.'],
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
  ['--option-active-background', 'a faint accent', 'The highlighted option'],
  ['--listbox-max-height', '20rem', 'Tallest the list gets before scrolling'],
];

export default function Page() {
  return (
    <DocPage
      title="Select"
      summary="A drop-down list with its own popup, built from scratch."
      imports="Select"
    >
      <Section title="Examples">
        <h3 className="pt-2 font-semibold">Basics</h3>
        <Example file="select-basic">
          <SelectBasic />
        </Example>
        <h3 className="pt-2 font-semibold">Long lists and positioning</h3>
        <p>
          Scroll until this is near the bottom of the window and open it: the
          list moves above.
        </p>
        <Example file="select-long">
          <SelectLong />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              Keyboard: arrows, Enter or Space open the list. Arrows, Home, End
              and Page keys move. Enter, Space or Tab choose. Escape closes
              without choosing.
            </>,
            <>
              Typing letters jumps to a matching option. Pressing one letter
              again moves to the next match.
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
              With a <C>name</C>, a hidden input sends the value with a form.{' '}
              <C>required</C> is announced, but the browser does not enforce it,
              so check the value yourself. Resetting a form does not reset it.
            </>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>Select takes only these props.</p>
        <Props of="Select" rows={PROPS} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}
