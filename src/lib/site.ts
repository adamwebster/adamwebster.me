export const site = {
  name: 'Adam Webster',
  url: 'https://adamwebster.me',
  role: 'Front-end Developer',
  tagline: 'I build components, and the systems that hold them together.',
  description:
    'Front-end developer building accessible React components and token-based design systems.',
  github: 'https://github.com/adamwebster',
  /**
   * Where the contact form sends messages, such as a Formspree address. It is
   * public. While it is empty, the form only shows in development.
   */
  contactEndpoint: 'https://formspree.io/f/mgepdlqn',
};

export const showContact =
  Boolean(site.contactEndpoint) || process.env.NODE_ENV === 'development';

export interface Service {
  title: string;
  summary: string;
  includes: string[];
  /** Work that shows the service. */
  proof: { href: string; label: string };
}

/** The first service is the main one and is shown largest. */
export const services: Service[] = [
  {
    title: 'Component libraries and design systems',
    summary:
      'A shared set of React components that your team can theme, reuse and trust, so every screen stops being built from scratch.',
    includes: [
      'Custom components, shaped around your product',
      'Theming with CSS tokens',
      'A documentation page for each component',
      'Keyboard support and screen reader labels built in',
    ],
    proof: { href: '/design-system/', label: 'Explore my design system' },
  },
  {
    title: 'Front-end development',
    summary:
      'Responsive interfaces in React, Next.js and TypeScript, with HTML, CSS and WordPress where they fit.',
    includes: ['Dashboards and web apps', 'Marketing and business sites'],
    proof: { href: '/work/saas-dashboard/', label: 'See a dashboard' },
  },
  {
    title: 'Accessibility and polish',
    summary:
      'Improving an interface you already have: how it works from the keyboard, how it reads, and how it holds up on small screens.',
    includes: ['Keyboard and focus fixes', 'Loading, empty and error states'],
    proof: { href: '/work/restaurant-website/', label: 'See a website' },
  },
];

export const principles = [
  {
    title: 'Accessible from the start',
    body: 'Keyboard, focus and reduced motion are part of the build, not a later pass.',
  },
  {
    title: 'Built to be reused',
    body: 'Components take their look from tokens, so one set can serve many designs.',
  },
  {
    title: 'Written down',
    body: 'How a component works and what it accepts is documented for whoever comes next.',
  },
];
