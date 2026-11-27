export interface Project {
  title: string;
  category: string;
  summary: string;
  tools: string[];
  image: { src: string; width: number; height: number; alt: string };
}

export const projects: Project[] = [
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
