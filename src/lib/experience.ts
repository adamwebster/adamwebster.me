export interface Role {
  title: string;
  company: string;
  /** Years, as shown. */
  period: string;
  points: string[];
  tools?: string[];
}

/** Newest first. Shown on the About page. */
export const roles: Role[] = [
  {
    title: 'Senior UX/UI Engineer',
    company: 'Lone Wolf Technologies',
    period: '2021 – present',
    points: [],
  },
  {
    title: 'UX Designer / UI Developer',
    company: 'Innosphere SDG',
    period: '2017 – 2021',
    points: [
      'Built accessible React components and styled them with Styled Components and CSS Modules.',
      'Kept the UX toolkit and design documentation up to date.',
      'Took web applications from wireframes and prototypes to HTML, CSS and React code for developers.',
      'Worked with business analysts to define and refine user stories.',
    ],
    tools: [
      'React',
      'Styled Components',
      'CSS Modules',
      'Sketch',
      'Balsamiq',
      'Hugo',
    ],
  },
  {
    title: 'Web Designer',
    company: 'endiem Systems',
    period: '2012 – 2016',
    points: [
      'Worked on several web applications at once.',
      'Met with clients directly to gather feedback and develop design ideas.',
    ],
  },
  {
    title: 'Web and Graphic Designer',
    company: 'Gabriel Corporation',
    period: '2009 – 2010',
    points: [
      'Designed websites for corporations and non-profit organizations.',
    ],
    tools: ['HTML', 'CSS', 'jQuery', 'Photoshop'],
  },
];

export const education = [
  {
    award: 'Diploma, Multimedia Design and Production',
    school: 'Fanshawe College',
    period: '2006 – 2007',
  },
  {
    award: 'Advanced Diploma, Graphic Design',
    school: 'Fanshawe College',
    period: '2003 – 2006',
  },
];
