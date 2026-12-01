import type { Metadata } from 'next';
import { CaseStudy } from '@/components/CaseStudy';

export const metadata: Metadata = {
  title: 'Online store demo',
  description:
    'A concept project: a small online store with filters, product pages, a cart and a checkout, built with Next.js, TypeScript and Tailwind CSS.',
};

const sections = [
  {
    title: 'The problem',
    body: 'A small shop has to let people find something, see what it costs and buy it without surprises, usually on a phone and often over more than one visit.',
  },
  {
    title: 'Design decisions',
    items: [
      'Search, categories, stock and sorting work together, and the number of results is announced.',
      'Stock is shown before it matters: low and sold out products are marked, and nobody can add more than there is.',
      'The cart is remembered after the page is closed. It stores only what was chosen, so prices always come from the shop.',
      'Delivery costs and the total are visible before the order is placed.',
      'Collecting from the shop removes the address fields.',
      'A size or length that costs more changes the price before it is added.',
    ],
  },
  {
    title: 'Try it',
    items: [
      'Choose a category, then search for something it does not have.',
      'Choose a larger size and watch the price.',
      'Add something, and the cart slides in beside the page.',
      'Add a few things, reload the page and look at the cart.',
      'Check out with sample details.',
      'Switch between light and dark.',
    ],
  },
  {
    title: 'How it is built',
    body: 'Next.js, React, TypeScript and Tailwind CSS, with controls from my own design system, exported as static pages. The shop and everything it sells are invented, and the photographs are free stock images. Nothing is sent or charged, and there are no card fields: a real shop would take payment through a payment provider and check prices and stock on a server.',
  },
  {
    title: 'Photographs',
    body: 'From Unsplash.',
    items: [
      'Mug and green vase by Annie Spratt',
      'Serving bowl by Viviane Okubo',
      'Apron by Golden Horn Bridge',
      'Napkins by Ekaterina Grosheva',
      'Candle by Julia Taubitz',
      'Candle holder by KaLisa Veer',
      'Serving board by Mockup Graphics',
    ],
  },
];

export default function StoreCaseStudy() {
  return (
    <CaseStudy
      href="/work/online-store/"
      note="Concept project, not client work"
      action={{ href: '/demos/store/', label: 'Open the live demo' }}
      sections={sections}
    />
  );
}
