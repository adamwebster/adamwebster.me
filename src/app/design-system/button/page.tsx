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
import ButtonVariants from '../_examples/button-variants';
import ButtonBlock from '../_examples/button-block';
import ButtonLink from '../_examples/button-link';

export const metadata: Metadata = { title: 'Button' };

const PROPS_0: Prop[] = [
  [
    'variant',
    "'primary' | 'secondary' | 'link'",
    "'primary'",
    'How strong the button looks. A link button reads as a link in running text.',
  ],
  ['block', 'boolean', 'false', 'Fills the width of its container.'],
  [
    'type',
    "'button' | 'submit' | 'reset'",
    "'button'",
    'Set to submit for the button that sends a form.',
  ],
  [
    'className',
    'string',
    '—',
    'Extra classes, for spacing or width. Utility classes override the component’s own styles.',
  ],
];

const PROPS_1: Prop[] = [
  ['variant', "'primary' | 'secondary' | 'link'", "'primary'", 'As above.'],
  ['block', 'boolean', 'false', 'As above.'],
  [
    'className',
    'string',
    '—',
    'Extra classes, for spacing or width. Utility classes override the component’s own styles.',
  ],
];

const TOKENS: Token[] = [
  ['--button-radius', '--radius-control', 'Corner radius'],
  ['--button-padding-x', '1rem', 'Side padding'],
  ['--button-padding-y', '0.5rem', 'Top and bottom padding'],
  ['--button-font-size', '0.875rem', 'Text size'],
  ['--button-line-height', '1.25rem', 'Line height'],
  ['--button-font-weight', '500', 'Text weight'],
  ['--button-primary-background', '--accent', 'Primary fill'],
  ['--button-primary-border', 'transparent', 'Primary border'],
  ['--button-primary-text', '--on-accent', 'Primary text'],
  ['--button-primary-shadow', 'a small shadow', 'Primary shadow'],
  ['--button-secondary-background', '--surface', 'Secondary fill'],
  ['--button-secondary-border', '--border', 'Secondary border'],
  ['--button-secondary-text', '--foreground', 'Secondary text'],
  [
    '--button-secondary-hover-background',
    'unchanged',
    'Secondary fill on hover',
  ],
  ['--button-secondary-hover-border', '--accent', 'Secondary border on hover'],
];

export default function Page() {
  return (
    <DocPage
      title="Button"
      summary="Starts an action. Use a link, not a button, to go to another page."
      imports="Button, buttonStyles"
    >
      <Section title="Examples">
        <h3 className="pt-2 font-semibold">Variants</h3>
        <p>Use one primary button for the main action in a group.</p>
        <Example file="button-variants">
          <ButtonVariants />
        </Example>
        <h3 className="pt-2 font-semibold">Full width</h3>
        <Example file="button-block">
          <ButtonBlock />
        </Example>
        <h3 className="pt-2 font-semibold">Links styled as buttons</h3>
        <p>
          <C>buttonStyles()</C> returns the classes, so a link keeps being a
          link.
        </p>
        <Example file="button-link">
          <ButtonLink />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              The default <C>type</C> is <C>button</C>, so a button inside a
              form does not submit it by accident.
            </>,
            <>A disabled button is faded and shows a not-allowed cursor.</>,
          ]}
        />
      </Section>
      <Section title="Props">
        <h3 className="pt-2 font-semibold">Button</h3>
        <p>
          Every other <C>button</C> attribute is passed through.
        </p>
        <Props of="Button" rows={PROPS_0} />
        <h3 className="pt-2 font-semibold">buttonStyles</h3>
        <p>Takes one optional object and returns a class string.</p>
        <Props of="buttonStyles" rows={PROPS_1} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}
