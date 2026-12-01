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
      src: '/work/design-system.jpg',
      width: 1280,
      height: 960,
      alt: 'The component library, showing buttons and form fields',
    },
    href: '/work/design-system/',
  },
  {
    title: 'Subscription dashboard',
    category: 'Front-end demo (concept project)',
    summary:
      'A white-label subscription dashboard with charts, customers, billing, reports and team settings, in light and dark, with designed loading, empty and error states.',
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: {
      src: '/work/saas-dashboard.jpg',
      width: 1280,
      height: 960,
      alt: 'The dashboard overview, with revenue figures and charts',
    },
    href: '/work/saas-dashboard/',
  },
  {
    title: 'Online store',
    category: 'Front-end demo (concept project)',
    summary:
      'A shop for invented home goods, with filters and search, product pages, a cart that is remembered and a checkout.',
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: {
      src: '/work/online-store.jpg',
      width: 1280,
      height: 960,
      alt: 'The shop home page, with category filters over a grid of products',
    },
    href: '/work/online-store/',
  },
  {
    title: 'Restaurant website',
    category: 'Front-end demo (concept project)',
    summary:
      'A website for an invented neighbourhood restaurant, with a filterable menu, opening hours and a table booking form.',
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: {
      src: '/work/restaurant-website.jpg',
      width: 1280,
      height: 960,
      alt: 'The restaurant home page, with a headline over a dining room photo',
    },
    href: '/work/restaurant-website/',
  },
];
