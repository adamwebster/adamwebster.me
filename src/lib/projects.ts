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
    category: 'Website demo (concept project)',
    summary:
      'A website for an invented neighbourhood restaurant, with a filterable menu, opening hours and a table booking form.',
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: {
      src: '/work/restaurant-website.svg',
      width: 600,
      height: 600,
      alt: 'Illustration of a restaurant home page with a plate of figs',
    },
    href: '/work/restaurant-website/',
  },
  {
    title: 'Northern Caravan logo',
    category: 'Logo design',
    summary:
      'A logo for a landscape and wildlife photographer in Ontario, Canada. The circle and arrow form a compass pointing north, and the tree stands for the main subjects of the photography.',
    tools: ['Affinity Designer'],
    image: {
      src: '/work/northern-caravan.jpg',
      width: 640,
      height: 638,
      alt: 'Northern Caravan logo: a compass arrow and a tree inside a circle',
    },
  },
  {
    title: 'Magic Mouse illustration',
    category: 'Illustration (personal project)',
    summary:
      'A vector rendering of Apple’s Magic Mouse, made to learn the gradient mesh tool.',
    tools: ['Adobe Illustrator'],
    image: {
      src: '/work/magic-mouse.jpg',
      width: 466,
      height: 466,
      alt: 'Vector illustration of an Apple Magic Mouse',
    },
  },
];
