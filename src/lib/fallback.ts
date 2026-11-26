// Placeholder content copied from the design canvas. The site shows it until the
// matching document is published in the CMS. Anything in [brackets] is still to be written.
import type { About, CaseStudy, Contact, Homepage, Section, SiteSettings, Tile } from './types';

export const fallbackSettings: SiteSettings = {
  name: 'Khanh Nguyen',
  role: 'Brand & Experiential Strategist',
  title: 'Khanh Nguyen · Brand & Experiential Strategist',
  description:
    'Khanh Nguyen is a brand strategist in Saigon, working on positioning, naming and brand architecture.',
};

const c = '[Client name]';
const k = '[Project caption]';
const tile = (
  n: number,
  status: Tile['status'],
  x: number,
  y: number,
  size: number,
  orientation: Tile['orientation'],
  bg: string,
  fg: string,
): Tile => ({
  _id: `placeholder-${n}`,
  client: c,
  slug: `project-${String(n).padStart(2, '0')}`,
  caption: k,
  status,
  orientation,
  x,
  y,
  size,
  bg,
  fg,
});

export const fallbackHomepage: Homepage = {
  labels: { top: 'Commercial', bottom: 'Niche', left: 'Branding', right: 'Experiential' },
  projects: [
    tile(1, 'live', -75, 50, 13.6, 'vertical', '#161616', '#A3A3A3'),
    tile(2, 'live', -33, 8, 17.7, 'horizontal', '#6F7D4F', '#EEF1E4'),
    tile(3, 'live', 0, 71, 19.4, 'horizontal', '#F1F0EC', '#666666'),
    tile(4, 'wip', 74, 75, 10.9, 'vertical', '#1E1E1E', '#A3A3A3'),
    tile(5, 'live', 39, 18, 12.3, 'vertical', '#FFFFFF', '#666666'),
    tile(6, 'live', 82, -26, 17.1, 'horizontal', '#B8AA9B', '#2B2620'),
    tile(7, 'wip', -56, -57, 12.7, 'vertical', '#CFE36F', '#3D4415'),
    tile(8, 'live', 0, -45, 11.8, 'vertical', '#FAFAF8', '#666666'),
    tile(9, 'live', 49, -73, 13.9, 'horizontal', '#D23B2E', '#FFFFFF'),
  ],
};

export const fallbackRoleOrder = [
  'Brand Strategy',
  'Experiential Strategy',
  'Naming',
  'Copywriting',
  'Verbal Identity',
  'Campaign Strategy',
  'Experience Production',
];

const fallbackSections: Section[] = [
  {
    _key: 'b1',
    _type: 'statement',
    label: '[Section label]',
    headline: '[A statement that names this part of the work.]',
    readMore: {
      ratio: '4:5',
      media: {},
      paragraphs: [
        '[The full story of this part of the work: what you looked at, what you found.]',
        '[A second paragraph if you need it.]',
      ],
    },
  },
  { _key: 'b2', _type: 'full', ratio: '16:9', caption: '' },
  {
    _key: 'b3',
    _type: 'split',
    side: 'left',
    ratio: '4:5',
    topMedia: {},
    topRatio: '3:2',
    label: '[Section label]',
    headline: '[A short statement about what you found or made.]',
    readMore: {
      ratio: '16:9',
      media: {},
      paragraphs: ['[The detail behind this card.]', '[A second paragraph if you need it.]'],
    },
  },
  { _key: 'b4', _type: 'pair', ratio: '4:5', caption: '' },
  {
    _key: 'b5',
    _type: 'statement',
    label: '[Section label]',
    headline: '[Another statement, for the next part of the work.]',
    readMore: { paragraphs: ['[The full story of this part of the work.]'] },
  },
  { _key: 'b6', _type: 'carousel', ratio: '16:9', slides: [{}, {}, {}, {}, {}] },
  {
    _key: 'b7',
    _type: 'split',
    side: 'right',
    ratio: '4:5',
    label: '[Section label]',
    headline: '[A card can sit on either side of its picture.]',
    readMore: { paragraphs: ['[The detail behind this card.]'] },
  },
  {
    _key: 'b8',
    _type: 'overview',
    paragraphs: [
      '[The full story of the project in a few paragraphs: the situation, what you found, what you made.]',
      '[A second paragraph if you need it.]',
    ],
  },
  {
    _key: 'b9',
    _type: 'credits',
    items: [
      { role: 'Strategy', names: ['Khanh Nguyen'] },
      { role: '[Role A]', names: ['[Name]', '[Name]', '[Name]'] },
      { role: '[Role B]', names: ['[Name]', '[Name]'] },
      { role: '[Role C]', names: ['[Name]'] },
    ],
  },
];

export const fallbackCaseStudy = (t: Tile): CaseStudy => ({
  _id: t._id,
  client: t.client,
  slug: t.slug,
  status: t.status,
  caption: t.caption,
  year: '[Year]',
  oneLiner: '[One line that says what the project was]',
  roles: ['Brand Strategy', 'Naming', 'Copywriting'],
  awards: ['[Award name, category, year]'],
  challenge: '[The problem the client brought, in one or two sentences.]',
  solution: '[What you did about it, in one or two sentences.]',
  sections: fallbackSections,
});

export const fallbackAbout: About = {
  blurb:
    "I'm a brand strategist in Saigon. I learned how audiences behave in film and live events, and now I use it upstream, on positioning, naming and brand architecture.",
  practices: [
    { name: 'Core', services: ['Brand strategy', 'Naming', 'Verbal identity'] },
    {
      name: 'Extension',
      services: ['Product architecture', 'Experiential marketing strategy', 'Partnership strategy'],
    },
  ],
  offerNote: 'For rough ideas, I offer sessions to articulate the ask and produce a brief.',
  moments: [
    { name: 'Start-up', description: 'Founders building their brands from the ground up.' },
    { name: 'Scale-up', description: 'Growing businesses ready to move beyond gut instinct.' },
    {
      name: 'Market entry',
      description: 'Vietnamese brands going global. International brands coming to Vietnam.',
    },
    { name: 'Repositioning', description: 'Established brands adapting to new audiences and ambitions.' },
  ],
  clients: [
    'AirAsia',
    'Apple',
    'Disney',
    'Fenty Beauty',
    'Highlands Coffee',
    'Marou',
    '[Client name]',
    '[Client name]',
    '[Client name]',
    '[Client name]',
    '[Client name]',
    '[Client name]',
  ],
  experiences: Array.from({ length: 5 }, () => ({
    years: '[Year]–[Year]',
    company: '[Company]',
    role: '[Role]',
    points: ['[What you did]', '[What you did]', '[What you did]'],
  })),
};

export const fallbackContact: Contact = {
  headline: 'Let’s talk',
  email: 'kn061201@gmail.com',
  links: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/' }],
  city: 'Saigon, Vietnam',
  timeZone: 'Asia/Ho_Chi_Minh',
};
