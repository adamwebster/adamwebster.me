import type { Metadata } from 'next';
import Link from 'next/link';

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
      'Four headline figures come first, each compared with an earlier point so the number has context.',
      'One date range controls every figure and chart, so they always agree.',
      'Charts use colours checked for colour-blind readers, and each has a table view and keyboard controls.',
      'Loading, empty and error screens are designed, not left to chance.',
      'Cancelling a subscription asks for confirmation first.',
    ],
  },
  {
    title: 'Try it',
    items: [
      'Change the date range and watch the figures update.',
      'Search, filter and sort the customer table.',
      'Add a customer, then see it counted on the overview.',
      'Use “Preview a state” to see the empty and error screens.',
    ],
  },
  {
    title: 'How it is built',
    body: 'Next.js, React, TypeScript and Tailwind CSS. The charts are hand-built SVG. All data is invented and held in the browser: there is no server, real sign-in or saved information, and reloading the page resets it.',
  },
];

export default function DashboardCaseStudy() {
  return (
    <article className="max-w-2xl py-16">
      <p className="text-sm text-accent">Concept project, not client work</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">
        Subscription dashboard
      </h1>
      <Link
        href="/demos/dashboard/"
        className="mt-6 inline-block rounded-md bg-foreground px-5 py-3 font-medium text-background hover:opacity-85"
      >
        Open the live demo
      </Link>
      {sections.map(section => (
        <section key={section.title} className="mt-10">
          <h2 className="text-xl font-semibold">{section.title}</h2>
          {section.body && <p className="mt-2 text-muted">{section.body}</p>}
          {section.items && (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
              {section.items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  );
}
