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
import DialogDrawer from '../_examples/dialog-drawer';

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
    'placement',
    "'center' | 'drawer'",
    "'center'",
    'A drawer runs down the right-hand edge.',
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
  ['--drawer-width', '25rem', 'Widest a drawer gets'],
];

export default function Page() {
  return (
    <DocPage
      title="Dialog"
      summary="A modal window or side drawer, for a short task or a confirmation."
      imports="Dialog"
    >
      <Section title="Examples">
        <p>Render it to open it, and stop rendering it to close it.</p>
        <Example file="dialog-basic">
          <DialogBasic />
        </Example>
        <p>
          A drawer suits something to look over beside the page, such as a cart.
        </p>
        <Example file="dialog-drawer">
          <DialogDrawer />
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
            <>
              A drawer slides in from the edge and out again. Its content is a
              column, so a list can scroll above buttons that stay put.
            </>,
            <>
              Clicking outside a drawer closes it. Clicking outside a centred
              dialog does not, so a half-filled form is not lost.
            </>,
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
