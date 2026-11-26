// Reads content from Sanity at build time. Every page is built ahead of time, so a
// Publish in the CMS reaches the live site through the Vercel deploy hook (see README).
import { createClient, type SanityClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import {
  fallbackAbout,
  fallbackContact,
  fallbackHomepage,
  fallbackSettings,
} from './fallback';
import type { About, CaseStudy, Contact, Homepage, Media, SiteSettings } from './types';

export const projectId: string | undefined = import.meta.env.PUBLIC_SANITY_PROJECT_ID || undefined;
export const dataset: string = import.meta.env.PUBLIC_SANITY_DATASET || 'production';

const client: SanityClient | null = projectId
  ? createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: false, perspective: 'published' })
  : null;

const builder = projectId ? createImageUrlBuilder({ projectId, dataset }) : null;

// With no project ID the site runs on placeholders. With one, a failed request stops the
// build, so a broken connection never replaces the live site with placeholders.
async function fetchOr<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  if (!client) return null;
  return client.fetch<T>(query, params);
}

const MEDIA = `{ "image": image, "videoUrl": video.asset->url, alt }`;

const TILE = `{
  _id, client, "slug": slug.current, caption,
  "status": coalesce(status, "wip"),
  "orientation": coalesce(orientation, "horizontal"),
  "tileImage": select(defined(tileImage.asset) => { "image": tileImage, "alt": tileImage.alt }, null),
  "x": coalesce(x, 0), "y": coalesce(y, 0), "size": coalesce(size, 12)
}`;

const CASE = `{
  _id, client, "slug": slug.current, caption,
  "status": coalesce(status, "wip"),
  year, oneLiner, awards, challenge, solution,
  "roles": *[_type == "roleOption" && _id in ^.roles[]._ref] | order(orderRank asc).name,
  "keyVisual": keyVisual${MEDIA},
  sections[]{
    ...,
    "media": media${MEDIA},
    "topMedia": topMedia${MEDIA},
    "mediaLeft": mediaLeft${MEDIA},
    "mediaRight": mediaRight${MEDIA},
    "slides": slides[]${MEDIA},
    "readMore": readMore{ ratio, paragraphs, "media": media${MEDIA} }
  }
}`;

let settingsCache: Promise<SiteSettings> | null = null;
export function getSettings(): Promise<SiteSettings> {
  settingsCache ??= (async () => {
    const s = await fetchOr<Partial<SiteSettings>>(
      `*[_id == "siteSettings"][0]{ name, role, title, description, shareImage, favicon }`,
    );
    return {
      ...fallbackSettings,
      ...Object.fromEntries(Object.entries(s ?? {}).filter(([, v]) => v != null && v !== '')),
    } as SiteSettings;
  })();
  return settingsCache;
}

export async function getHomepage(): Promise<Homepage> {
  // Every published case study is on the homepage unless it is switched off in its entry.
  // The Homepage list only sets the order (which tile sits on top, and the phone index).
  // Case studies not in that list follow after the ones that are.
  const h = await fetchOr<{
    labels?: Partial<Homepage['labels']>;
    order?: string[];
    projects?: Homepage['projects'];
  }>(
    `{
      "labels": *[_id == "homepage"][0].labels,
      "order": *[_id == "homepage"][0].projects[]._ref,
      "projects": *[_type == "project" && defined(slug.current) && showOnHomepage != false] | order(_createdAt asc) ${TILE}
    }`,
  );
  const d = fallbackHomepage.labels;
  const order = h?.order ?? [];
  const rank = (id: string) => {
    const i = order.indexOf(id);
    return i === -1 ? order.length : i;
  };
  const projects = [...(h?.projects ?? [])]
    .map((p, i) => ({ p, i }))
    .sort((a, b) => rank(a.p._id) - rank(b.p._id) || a.i - b.i)
    .map(({ p }) => p);
  return {
    labels: {
      top: h?.labels?.top || d.top,
      bottom: h?.labels?.bottom || d.bottom,
      left: h?.labels?.left || d.left,
      right: h?.labels?.right || d.right,
    },
    projects,
  };
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  return (await fetchOr<CaseStudy[]>(`*[_type == "project" && defined(slug.current)]${CASE}`)) ?? [];
}

export async function getAbout(): Promise<About> {
  const a = await fetchOr<Partial<About>>(
    `*[_id == "about"][0]{ blurb, practices, offerNote, moments, clients, experiences }`,
  );
  if (!a) return fallbackAbout;
  return {
    blurb: a.blurb ?? '',
    practices: a.practices ?? [],
    offerNote: a.offerNote ?? '',
    moments: a.moments ?? [],
    clients: a.clients ?? [],
    experiences: a.experiences ?? [],
  };
}

export async function getContact(): Promise<Contact> {
  const c = await fetchOr<Partial<Contact>>(`*[_id == "contact"][0]{ headline, email, links, city, timeZone }`);
  if (!c) return fallbackContact;
  return {
    headline: c.headline || fallbackContact.headline,
    email: c.email || '',
    links: c.links ?? [],
    city: c.city || '',
    timeZone: c.timeZone || fallbackContact.timeZone,
  };
}

// ——— Images ———

export const RATIO: Record<string, number> = {
  '16:9': 16 / 9,
  '3:2': 3 / 2,
  '4:5': 4 / 5,
  '1:1': 1,
  '3:4': 3 / 4,
};

const WIDTHS = [400, 640, 960, 1280, 1600, 2000, 2560];

/** src and srcset for an image cropped to a ratio, using the editor's hotspot. */
export function imageSet(image: Media['image'], ratio: string | null | undefined, maxWidth = 2560) {
  if (!builder || !image?.asset) return null;
  const r = ratio ? RATIO[ratio] : undefined;
  const widths = WIDTHS.filter((w) => w <= maxWidth);
  const url = (w: number) => {
    let b = builder.image(image).width(w).auto('format').quality(82);
    if (r) b = b.height(Math.round(w / r)).fit('crop');
    return b.url();
  };
  return {
    src: url(widths[Math.min(2, widths.length - 1)]),
    srcset: widths.map((w) => `${url(w)} ${w}w`).join(', '),
  };
}

/** A plain image URL, for share images and the favicon. */
export function imageUrl(image: Media['image'], w: number, h?: number) {
  if (!builder || !image?.asset) return undefined;
  let b = builder.image(image).width(w).auto('format');
  if (h) b = b.height(h).fit('crop');
  return b.url();
}
