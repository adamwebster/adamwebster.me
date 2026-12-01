import type { Metadata } from 'next';
import {
  C,
  Code,
  DocPage,
  Example,
  Notes,
  Props,
  Section,
  Tokens,
  type Prop,
} from '../_docs/Docs';
import ThemeToggleBasic from '../_examples/theme-toggle-basic';

export const metadata: Metadata = { title: 'ThemeToggle' };

const PROPS: Prop[] = [
  ['className', 'string', '—', 'Extra classes, for spacing.'],
];

export default function Page() {
  return (
    <DocPage
      title="ThemeToggle"
      summary="Switches between light and dark colours. Every site has one."
      imports="ThemeToggle"
    >
      <Section title="Examples">
        <Example file="theme-toggle-basic">
          <ThemeToggleBasic />
        </Example>
      </Section>
      <Section title="Setting up">
        <p>
          Declare both colour schemes in the site’s CSS, and give each colour a
          light and a dark value:
        </p>
        <Code>{`:root {
  color-scheme: light dark;
  --background: light-dark(#fafafa, #121214);
}

:root[data-theme='light'] {
  color-scheme: light;
}

:root[data-theme='dark'] {
  color-scheme: dark;
}`}</Code>
        <p>
          Then run <C>themeScript</C> in the head, so a saved choice is applied
          before the page is drawn:
        </p>
        <Code>{`<html lang="en" suppressHydrationWarning>
  <head>
    <script dangerouslySetInnerHTML={{ __html: themeScript }} />
  </head>
  …`}</Code>
      </Section>
      <Section title="How it works">
        <Notes
          items={[
            <>
              Until the visitor chooses, the colours follow the device and
              change with it.
            </>,
            <>
              A choice sets <C>data-theme</C> on the page and is saved in the
              browser, including for other open tabs. Choosing what the device
              already uses goes back to following the device.
            </>,
            <>
              It is a button named “Dark mode” with <C>aria-pressed</C>.
            </>,
            <>
              For a control of your own, <C>useColorScheme()</C> gives the
              scheme shown and a function that changes it.
            </>,
          ]}
        />
      </Section>
      <Section title="Props">
        <p>ThemeToggle takes only this prop.</p>
        <Props of="ThemeToggle" rows={PROPS} />
      </Section>
      <Section title="Tokens">
        <Tokens
          rows={[
            ['--toggle-size', '2.25rem', 'Width and height'],
            ['--toggle-radius', '--radius-control', 'Corner radius'],
            ['--toggle-background', 'transparent', 'Fill'],
            ['--toggle-border', '--border', 'Border colour'],
            ['--toggle-text', '--foreground', 'Picture colour'],
          ]}
        />
      </Section>
    </DocPage>
  );
}
