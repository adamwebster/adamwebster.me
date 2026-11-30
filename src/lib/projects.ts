export interface Project {
  title: string;
  category: string;
  summary: string;
  tools: string[];
  image: { src: string; width: number; height: number; alt: string };
  /** Case study page, for projects that have one. */
  href?: string;
}

export const projects: Project[] = [
  {
    title: 'Design system',
    category: 'Component library',
    summary:
      'Custom React components themed with CSS tokens, including a select and date picker built from scratch, with documentation for each one.',
    tools: ['React', 'TypeScript', 'CSS tokens'],
    image: {
      src: '/work/design-system.svg',
      width: 600,
      height: 450,
      alt: 'Illustration of a form, colour tokens and a code symbol',
    },
    href: '/work/design-system/',
  },
  {
    title: 'Subscription dashboard',
    category: 'Front-end demo (concept project)',
    summary:
      'A subscription business dashboard with charts, a searchable customer table, and designed loading, empty and error states.',
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: {
      src: '/work/saas-dashboard.svg',
      width: 600,
      height: 600,
      alt: 'Illustration of a dashboard with a line chart and a column chart',
    },
    href: '/work/saas-dashboard/',
  },
  {
    title: 'Restaurant website',
    category: 'Front-end demo (concept project)',
    summary:
      'A website for an invented neighbourhood restaurant, with a filterable menu, opening hours and a table booking form.',
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: {
      src: '/demos/restaurant/dining-room.jpg',
      width: 2000,
      height: 1333,
      alt: 'A softly lit dining room with set tables',
    },
    href: '/work/restaurant-website/',
  },
];
