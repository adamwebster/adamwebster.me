import type { Metadata } from 'next';
import { CaseStudy } from '@/components/CaseStudy';

export const metadata: Metadata = {
  title: 'Subscription dashboard demo',
  description:
    'A concept project: a subscription dashboard built with Next.js, TypeScript and Tailwind CSS.',
};

const sections = [
  {
    title: 'The problem',
    body: 'A small subscription business needs to see whether revenue is growing and find any customer quickly, without exporting data to a spreadsheet.',
  },
  {
    title: 'Design decisions',
    items: [
      'Recurring revenue leads, with three supporting figures, each compared with an earlier point so the number has context.',
      'White-label ready: another company’s name, logo, colours, corners and headings come from a few tokens, with no change to the components.',
      'Light and dark colours follow the device, or the visitor’s own choice.',
      'One date range controls every figure and chart, so they always agree.',
      'Charts use colours checked for colour-blind readers, and each has a table view and keyboard controls.',
      'Loading, empty and error screens are designed, not left to chance.',
      'Cancelling a subscription asks for confirmation first.',
      'A failed payment is called out at the top of Billing, one step from retrying it.',
      'Plans too small for the team cannot be chosen, and the workspace always keeps an owner.',
    ],
  },
  {
    title: 'Try it',
    items: [
      'Change the date range and watch the figures update.',
      'Pick another brand under “Preview a brand”, or in Settings, and give it your own product name.',
      'Switch between light and dark.',
      'Search, filter and sort the customer table.',
      'Add a customer, then see it counted on the overview.',
      'Retry a failed payment on Billing, or export the invoices as CSV.',
      'Compare revenue by plan and retention on Reports.',
      'Invite someone or change plans in Settings.',
      'Use “Preview a state” to see the empty and error screens.',
    ],
  },
  {
    title: 'How it is built',
    body: 'Next.js, React, TypeScript and Tailwind CSS, with controls from my own design system. The charts are hand-built SVG. All data is invented and held in the browser: there is no server, real sign-in or saved information, and reloading the page resets it.',
  },
];

export default function DashboardCaseStudy() {
  return (
    <CaseStudy
      href="/work/saas-dashboard/"
      note="Concept project, not client work"
      action={{ href: '/demos/dashboard/', label: 'Open the live demo' }}
      sections={sections}
    />
  );
}
