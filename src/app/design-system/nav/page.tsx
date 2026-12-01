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
import NavVariants from '../_examples/nav-variants';
import NavRouter from '../_examples/nav-router';

export const metadata: Metadata = { title: 'Nav' };

const PROPS_0: Prop[] = [
  ['label', 'string', 'required', 'Names the navigation for screen readers.'],
  ['items', 'NavItem[]', 'required', 'The links, in order.'],
  [
    'current',
    'string',
    '—',
    'The current path. The matching link is marked; a trailing slash is ignored.',
  ],
  [
    'variant',
    "'plain' | 'underline' | 'pill'",
    "'plain'",
    'The look of the links.',
  ],
  [
    'vertical',
    'boolean',
    'false',
    'Stacks the links from 48rem wide. Below that they stay in a row.',
  ],
  [
    'linkAs',
    'ElementType',
    "'a'",
    'A link component that accepts href, className, aria-current and children.',
  ],
  [
    'className',
    'string',
    '—',
    'Extra classes, for spacing or width. Utility classes override the component’s own styles.',
  ],
];

const PROPS_1: Prop[] = [
  [
    'href',
    'string',
    'required',
    'Where the link goes. Each must be different.',
  ],
  ['label', 'string', 'required', 'The link text.'],
  [
    'icon',
    'ReactNode',
    '—',
    'Shown before the label. Hide decorative icons from screen readers.',
  ],
];

const TOKENS: Token[] = [
  ['--nav-gap', '1.5rem, or 0.25rem for pills', 'Space between links'],
  ['--nav-radius', '--radius-control', 'Pill corner radius'],
  ['--nav-font-size', 'inherited, or 0.875rem for pills', 'Text size'],
  ['--nav-current-background', '--accent', 'Fill of the current pill'],
  ['--nav-current-text', '--on-accent', 'Text of the current pill'],
  ['--nav-current-shadow', 'a faint shadow', 'Shadow of the current pill'],
];

export default function Page() {
  return (
    <DocPage
      title="Nav"
      summary="A set of links that marks the current page."
      imports="Nav, type NavItem"
    >
      <Section title="Examples">
        <h3 className="pt-2 font-semibold">Variants</h3>
        <Example file="nav-variants">
          <NavVariants />
        </Example>
        <h3 className="pt-2 font-semibold">With a router</h3>
        <p>
          Pass the router’s link and the current path. This one is a vertical
          sidebar with icons.
        </p>
        <Example file="nav-router">
          <NavRouter />
        </Example>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              The current link gets <C>aria-current=&quot;page&quot;</C>, and
              the styles follow that attribute.
            </>,
            <>
              The match is exact, so a parent link is not marked on its child
              pages.
            </>,
            <>
              Nav has no tie to Next.js. A server component cannot pass{' '}
              <C>linkAs</C> to a client component, but Nav itself runs in
              either.
            </>,
          ]}
        />
      </Section>
      <Section title="Props">
        <h3 className="pt-2 font-semibold">Nav</h3>
        <p>Nav takes only these props.</p>
        <Props of="Nav" rows={PROPS_0} />
        <h3 className="pt-2 font-semibold">NavItem</h3>
        <Props of="NavItem" rows={PROPS_1} />
      </Section>
      <Section title="Tokens">
        <Tokens rows={TOKENS} />
      </Section>
    </DocPage>
  );
}
