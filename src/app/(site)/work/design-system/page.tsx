import type { Metadata } from 'next';
import { CaseStudy } from '@/components/CaseStudy';

export const metadata: Metadata = {
  title: 'Design system',
  description:
    'A personal project: custom React components themed with CSS tokens, with documentation for each one.',
};

const sections = [
  {
    title: 'The problem',
    body: 'A portfolio, a dashboard, a shop and a restaurant website should each look like themselves, without four separate copies of every button, field and table to keep in step.',
  },
  {
    title: 'Design decisions',
    items: [
      'Each site’s theme is a CSS class that sets tokens, so the components do not change between sites.',
      'There is no third-party component library underneath.',
      'The select and date picker have their own popups, which move to stay inside the window and work inside dialogs.',
      'Checkboxes are drawn over real inputs, so keyboards and forms still work.',
      'Every component has a documentation page with live examples. The example code shown is read from the file that runs.',
    ],
  },
  {
    title: 'Try it',
    items: [
      'Switch the theme in the documentation and watch every component follow.',
      'Open a select near the bottom of the window.',
      'Move around the calendar with the arrow keys.',
      'Change the accent, shape and typeface on the Playground page.',
    ],
  },
  {
    title: 'Still to do',
    body: 'The custom controls have not yet been tested with a screen reader, in Safari or Firefox, or on a real phone. The date picker does not accept typed dates and shows US English only.',
  },
  {
    title: 'How it is built',
    body: 'React and TypeScript, with plain CSS for the components and tokens for theming. It runs inside this Next.js site, and popups use the browser’s popover support.',
  },
];

export default function DesignSystemCaseStudy() {
  return (
    <CaseStudy
      href="/work/design-system/"
      note="Personal project"
      action={{ href: '/design-system/', label: 'Read the documentation' }}
      sections={sections}
    />
  );
}
