// Your draft copy from the design. The site shows it until the matching document is
// published in the CMS, and the CMS opens About me and Contact with it filled in.
import type { About, Contact, Homepage, SiteSettings } from './types';

export const fallbackSettings: SiteSettings = {
  name: 'Khanh Nguyen',
  role: 'Brand & Experiential Strategist',
  title: 'Khanh Nguyen · Brand & Experiential Strategist',
  description:
    'Khanh Nguyen is a brand strategist in Saigon, working on positioning, naming and brand architecture.',
};

// The matrix labels until the Homepage is published. Case studies have no placeholders:
// the homepage shows only what is published in the CMS.
export const fallbackHomepage: Homepage = {
  labels: { top: 'Commercial', bottom: 'Niche', left: 'Branding', right: 'Experiential' },
  projects: [],
};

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
  ],
  experiences: [],
};

export const fallbackContact: Contact = {
  headline: 'Let’s talk',
  email: 'kn061201@gmail.com',
  links: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/' }],
  city: 'Saigon, Vietnam',
  timeZone: 'Asia/Ho_Chi_Minh',
};
