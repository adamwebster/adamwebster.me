import type { Metadata } from 'next';
import {
  C,
  Code,
  DocPage,
  Notes,
  Section,
  Tokens,
  type Token,
} from '../_docs/Docs';

export const metadata: Metadata = { title: 'Theming' };

const COLORS: [string, string][] = [
  ['--background', 'The page'],
  ['--surface', 'Cards, dialogs and controls'],
  ['--foreground', 'Main text'],
  ['--muted', 'Secondary text'],
  ['--border', 'Lines and outlines'],
  ['--accent', 'Links and main actions'],
  ['--on-accent', 'Text on the accent'],
  ['--good', 'Positive results'],
  ['--critical', 'Errors'],
];

const SHARED: Token[] = [
  ['--font-display', 'inherited', 'Typeface of card, dialog and state titles'],
  ['--heading-tracking', 'normal', 'Letter spacing of those titles'],
  [
    '--radius-control',
    '0.5rem',
    'Corner radius of buttons, fields, dialogs, states and pill links',
  ],
];

export default function Theming() {
  return (
    <DocPage
      title="Theming"
      summary="Set tokens on a class that wraps a site. Pick a theme in the sidebar to compare."
    >
      <Section title="Colour tokens">
        <p>
          Every theme has these. The defaults are in <C>src/app/globals.css</C>,
          with light and dark values.
        </p>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {COLORS.map(([name, use]) => (
            <li key={name}>
              <div
                className="h-12 rounded-md border border-border"
                style={{ background: `var(${name})` }}
              />
              <p className="mt-1 text-sm">
                <C>{name}</C>
              </p>
              <p className="text-sm text-muted">{use}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Shared shape">
        <p>
          Other tokens are optional and listed on each component’s page. These
          are shared:
        </p>
        <Tokens rows={SHARED} />
      </Section>
      <Section title="Making a theme">
        <p>Set only what differs from the defaults:</p>
        <Code>{`.bakery {
  --accent: #8a4b12;
  --on-accent: #ffffff;
  --radius-control: 0.25rem;
  --card-shadow: 0 12px 28px -18px rgb(0 0 0 / 0.4);
}`}</Code>
        <Code>{`<div className="bakery bg-background text-foreground">…</div>`}</Code>
        <Notes
          items={[
            <>
              Give each colour both values with <C>light-dark(light, dark)</C>,
              so that <C>ThemeToggle</C> can switch them.
            </>,
            <>
              The existing themes are <C>.portfolio</C> in <C>globals.css</C>,{' '}
              <C>.dashboard</C> and <C>.restaurant</C>, each beside its pages.
            </>,
          ]}
        />
      </Section>
      <Section title="Areas with their own colours">
        <p>
          A token such as <C>--button-secondary-text: var(--accent)</C> takes
          the value <C>--accent</C> has where the token is set, not where the
          button is. If part of a theme changes the colours, like the
          restaurant’s dark <C>.band</C>, set such tokens on both selectors:
        </p>
        <Code>{`.restaurant,
.restaurant .band {
  --button-secondary-border: var(--accent);
  --button-secondary-text: var(--accent);
}`}</Code>
      </Section>
    </DocPage>
  );
}
