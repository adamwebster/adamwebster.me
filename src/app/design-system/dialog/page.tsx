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
import DialogBasic from '../_examples/dialog-basic';

export const metadata: Metadata = { title: 'Dialog' };

const PROPS_0: Prop[] = [
  ['title', 'string', 'required', 'The heading, which also names the dialog.'],
  [
    'onClose',
    '() => void',
    'required',
    'Called by the close button and the Escape key. Stop rendering the dialog here.',
  ],
  [
    'children',
    'ReactNode',
    'required',
    'The content, including any action buttons.',
  ],
];

const TOKENS: Token[] = [
  ['--dialog-title-size', '1.125rem', 'Title text size'],
  ['--dialog-radius', '--radius-control', 'Corner radius'],
  ['--dialog-width', '28rem', 'Widest it gets'],
  ['--dialog-padding', '1.5rem', 'Padding'],
  ['--dialog-background', '--surface', 'Fill'],
  ['--dialog-backdrop', 'half-transparent black', 'Shade behind it'],
];

export default function Page() {
  return (
    <DocPage
      title="Dialog"
      summary="A modal window for a short task or a confirmation."
      imports="Dialog"
    >
      <Section title="Examples">
        <p>Render it to open it, and stop rendering it to close it.</p>
        <Example file="dialog-basic">
          <DialogBasic />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              It uses the native <C>dialog</C> element as a modal, so the rest
              of the page cannot be used while it is open.
            </>,
            <>
              Focus goes to the element marked <C>data-autofocus</C>. Without
              one, the browser chooses, usually the close button.
            </>,
            <>
              When it closes, focus returns to the element that had it before.
            </>,
            <>
              It grows out of that element and shrinks back into it. If the
              element has gone, such as a button in a deleted row, it shrinks
              where it is. Nothing moves for people who ask for reduced motion.
            </>,
            <>Clicking outside the dialog does not close it.</>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>Dialog takes only these props.</p>
        <Props of="Dialog" rows={PROPS_0} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}
