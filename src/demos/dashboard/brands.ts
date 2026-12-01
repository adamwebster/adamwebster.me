/**
 * White labelling: the same product under other companies' names. A brand is a
 * name, a logo and a line of text here, and a set of tokens in dashboard.css
 * under `.brand-<id>`. No component knows which brand it is showing.
 */
export const BRANDS = [
  {
    id: 'acme',
    name: 'Acme Metrics',
    tagline: 'See where your revenue is heading.',
    style: 'Violet, rounded corners',
    mark: 'M7 22l6-8 5 5 7-10',
  },
  {
    id: 'harbor',
    name: 'Harborline',
    tagline: 'Every account, at a glance.',
    style: 'Ocean blue, square corners',
    mark: 'M6 13q5-6 10 0t10 0M6 21q5-6 10 0t10 0',
  },
  {
    id: 'fernway',
    name: 'Fernway',
    tagline: 'Watch your business grow.',
    style: 'Forest green, pill buttons, serif headings',
    mark: 'M16 26V9M16 20c-6 0-9-3-9-9 6 0 9 3 9 9ZM16 15c0-5 3-8 9-8 0 5-3 8-9 8Z',
  },
  {
    id: 'ember',
    name: 'Emberly',
    tagline: 'Know what keeps customers close.',
    style: 'Warm rose, soft corners',
    mark: 'M16 6c1 5 8 7 8 13a8 8 0 0 1-16 0c0-4 2-6 4-8 0 3 1 4 2 4 2-2 3-5 2-9Z',
  },
] as const;

export type Brand = (typeof BRANDS)[number];
export type BrandId = Brand['id'];
