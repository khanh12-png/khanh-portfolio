// Shapes of the content the pages read. The GROQ queries in sanity.ts return these,
// and fallback.ts holds the same shapes filled with the placeholder copy from the design.

export type Ratio = '16:9' | '3:2' | '4:5' | '1:1' | '3:4';

export interface Media {
  // A Sanity image (with hotspot and crop) or a video file. A video wins when both are set;
  // the image then becomes its poster.
  image?: { asset?: { _ref: string }; hotspot?: unknown; crop?: unknown } | null;
  videoUrl?: string | null;
  alt?: string | null;
}

// Paragraphs are one text field in the CMS, with a blank line between paragraphs.
// Lists are accepted too.
export type Paragraphs = string | string[] | null | undefined;

export interface ReadMore {
  media?: Media | null;
  ratio?: Ratio | null;
  paragraphs?: Paragraphs;
}

interface SectionBase {
  _key: string;
}
export interface StatementSection extends SectionBase {
  _type: 'statement';
  label?: string;
  headline?: string;
  readMore?: ReadMore | null;
}
export interface SplitSection extends SectionBase {
  _type: 'split';
  label?: string;
  headline?: string;
  media?: Media | null;
  ratio?: Ratio;
  side?: 'left' | 'right';
  topMedia?: Media | null;
  topRatio?: Ratio | null;
  readMore?: ReadMore | null;
}
export interface FullSection extends SectionBase {
  _type: 'full';
  media?: Media | null;
  ratio?: Ratio;
  caption?: string;
}
export interface PairSection extends SectionBase {
  _type: 'pair';
  mediaLeft?: Media | null;
  mediaRight?: Media | null;
  ratio?: Ratio;
  caption?: string;
}
export interface HalfSection extends SectionBase {
  _type: 'half';
  media?: Media | null;
  ratio?: Ratio;
  caption?: string;
}
export interface CarouselSection extends SectionBase {
  _type: 'carousel';
  slides?: (Media | null)[];
  ratio?: Ratio;
}
export interface OverviewSection extends SectionBase {
  _type: 'overview';
  paragraphs?: Paragraphs;
}
export interface CreditsSection extends SectionBase {
  _type: 'credits';
  // Names are comma-separated in the CMS.
  items?: { _key?: string; role?: string; names?: string | string[] }[];
}
export type Section =
  | StatementSection
  | SplitSection
  | FullSection
  | PairSection
  | HalfSection
  | CarouselSection
  | OverviewSection
  | CreditsSection;

export interface Tile {
  _id: string;
  client: string;
  slug: string;
  caption?: string;
  status: 'live' | 'wip';
  orientation: 'vertical' | 'horizontal';
  tileImage?: Media | null;
  x: number;
  y: number;
  size: number;
  // Placeholder colours, only used before a real image is added.
  bg?: string;
  fg?: string;
}

export interface Homepage {
  labels: { top: string; bottom: string; left: string; right: string };
  projects: Tile[];
}

export interface CaseStudy {
  _id: string;
  client: string;
  slug: string;
  status: 'live' | 'wip';
  caption?: string;
  year?: string;
  oneLiner?: string;
  roles?: string[];
  awards?: string[];
  keyVisual?: Media | null;
  challenge?: string;
  solution?: string;
  sections?: Section[];
}

export interface About {
  blurb: string;
  practices: { _key?: string; name: string; services: string[] }[];
  offerNote?: string;
  moments: { _key?: string; name: string; description: string }[];
  clients: string[];
  experiences: { _key?: string; years?: string; company?: string; role?: string; points?: string[] }[];
}

export interface Contact {
  headline: string;
  email: string;
  links: { _key?: string; label: string; url: string }[];
  city: string;
  timeZone: string;
}

export interface SiteSettings {
  name: string;
  role: string;
  title: string;
  description: string;
  shareImage?: Media['image'];
  favicon?: Media['image'];
}
