import type { Metadata } from 'next';
import { CaseStudy } from '@/components/CaseStudy';

export const metadata: Metadata = {
  title: 'Restaurant website demo',
  description:
    'A concept project: a small restaurant website with a menu, opening hours and a booking form, built with Next.js, TypeScript and Tailwind CSS.',
};

const sections = [
  {
    title: 'The problem',
    body: 'Someone choosing where to eat wants to know three things quickly, often on a phone: what is on the menu, whether the place is open, and how to get a table.',
  },
  {
    title: 'Design decisions',
    items: [
      'Today’s opening hours and the booking button are at the top of the home page.',
      'The menu is a web page, not a PDF, so it is readable on a phone and can be filtered by diet.',
      'The booking form offers times only on days when the restaurant is open.',
      'Mistakes are explained next to the field, in plain words.',
      'Opening hours are stored in one place for the home page, the visit page and the booking form, so they cannot disagree.',
    ],
  },
  {
    title: 'Try it',
    items: [
      'Filter the menu for vegetarian or gluten-free dishes.',
      'Choose a Monday in the booking form, when the restaurant is closed.',
      'Fill the form with sample details and request a table.',
      'Open it on a phone.',
    ],
  },
  {
    title: 'How it is built',
    body: 'Next.js, React, TypeScript and Tailwind CSS, exported as static pages. The restaurant, its menu and its address are invented. The photographs are free stock images and the map is drawn for the demo. The booking form is not connected to anything: a real site would send requests to a booking service or by email.',
  },
  {
    title: 'Photographs',
    body: 'From Unsplash.',
    items: [
      'Dining room by takahiro taguchi',
      'Figs by Oli Bekh',
      'Roast chicken by Nathan Dumlao',
      'Filled pasta by Janesca',
    ],
  },
];

export default function RestaurantCaseStudy() {
  return (
    <CaseStudy
      title="Restaurant website"
      demoHref="/demos/restaurant/"
      sections={sections}
    />
  );
}
