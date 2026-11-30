import type { Metadata } from 'next';
import {
  C,
  DocPage,
  Example,
  Notes,
  Props,
  Section,
  type Prop,
} from '../_docs/Docs';
import DisclosureBasic from '../_examples/disclosure-basic';

export const metadata: Metadata = { title: 'Disclosure' };

const PROPS: Prop[] = [
  ['summary', 'ReactNode', 'required', 'The button text.'],
  ['children', 'ReactNode', 'required', 'The content.'],
  ['defaultOpen', 'boolean', 'false', 'Starts open.'],
  ['className', 'string', '—', 'Extra classes, for spacing or width.'],
];

export default function Page() {
  return (
    <DocPage
      title="Disclosure"
      summary="Shows and hides extra content."
      imports="Disclosure"
    >
      <Section title="Examples">
        <Example file="disclosure-basic">
          <DisclosureBasic />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              It is a button with <C>aria-expanded</C>, so Enter and Space work.
            </>,
            <>Hidden content stays in the page but is not shown or read.</>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>Disclosure takes only these props.</p>
        <Props of="Disclosure" rows={PROPS} />
      </Section>
    </DocPage>
  );
}
