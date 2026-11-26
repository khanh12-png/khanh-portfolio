import { defineArrayMember, defineField, defineType } from 'sanity';
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';
import { slider, withCounter } from '../components/inputs';
import { MatrixPreview } from '../components/MatrixPreview';
import { fallbackAbout, fallbackContact, fallbackHomepage, fallbackSettings } from '../../src/lib/fallback';

// ——— Role options: one global list. Its order decides how roles show on every case study.
export const roleOption = defineType({
  name: 'roleOption',
  title: 'Role option',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    orderRankField({ type: 'roleOption' }),
  ],
  preview: { select: { title: 'name' } },
});

// ——— Project: the homepage tile and the case study in one entry.
export const project = defineType({
  name: 'project',
  title: 'Case study',
  type: 'document',
  groups: [
    { name: 'tile', title: 'Homepage tile', default: true },
    { name: 'top', title: 'Top of page' },
    { name: 'sections', title: 'Sections' },
  ],
  fields: [
    defineField({
      name: 'client',
      title: 'Client name',
      type: 'string',
      group: ['tile', 'top'],
      description: 'Change it here and the homepage updates too.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      group: 'tile',
      description: 'The end of the case study’s address: /work/…  Click Generate to make it from the client name.',
      options: { source: 'client', maxLength: 60 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
      group: 'tile',
      description: 'Shows under the client name on hover, and in the phone index.',
    }),
    defineField({
      name: 'status',
      title: 'Case study',
      type: 'string',
      group: 'tile',
      options: {
        list: [
          { title: 'Live', value: 'live' },
          { title: 'WIP', value: 'wip' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'wip',
      description: 'WIP tiles stay on the homepage but show “Coming soon” instead of opening.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'showOnHomepage',
      title: 'Show on the homepage',
      type: 'boolean',
      group: 'tile',
      initialValue: true,
      description: 'Every published case study appears on the homepage. Switch this off to take it off the matrix.',
    }),
    defineField({
      name: 'orientation',
      title: 'Key visual on the homepage',
      type: 'string',
      group: 'tile',
      options: {
        list: [
          { title: 'Vertical 3:4', value: 'vertical' },
          { title: 'Horizontal 3:2', value: 'horizontal' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'horizontal',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'tileImage',
      title: 'Tile image',
      type: 'image',
      group: 'tile',
      options: { hotspot: true },
      description: 'Mark the focal point after upload. It is cropped to the shape above.',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          validation: (r) =>
            r.custom((alt, ctx) => ((ctx.parent as { asset?: unknown })?.asset && !alt ? 'Add alt text' : true)),
        }),
      ],
    }),
    defineField({
      name: 'x',
      title: 'Horizontal',
      type: 'number',
      group: 'tile',
      initialValue: 0,
      components: { input: slider({ min: -100, max: 100, left: 'Branding', right: 'Experiential' }) },
      validation: (r) => r.min(-100).max(100),
    }),
    defineField({
      name: 'y',
      title: 'Vertical',
      type: 'number',
      group: 'tile',
      initialValue: 0,
      components: { input: slider({ min: -100, max: 100, left: 'Niche', right: 'Commercial' }) },
      validation: (r) => r.min(-100).max(100),
    }),
    defineField({
      name: 'size',
      title: 'Size',
      type: 'number',
      group: 'tile',
      initialValue: 12,
      description: 'Width as a percentage of the matrix.',
      components: { input: slider({ min: 6, max: 26, step: 0.1, unit: '%' }) },
      validation: (r) => r.min(6).max(26),
    }),

    defineField({ name: 'year', title: 'Year', type: 'string', group: 'top' }),
    defineField({
      name: 'oneLiner',
      title: 'One-liner',
      type: 'string',
      group: 'top',
      description: 'What the project was, in one line.',
      components: { input: withCounter(90) },
      validation: (r) => r.max(90),
    }),
    defineField({
      name: 'roles',
      title: 'Role',
      type: 'array',
      group: 'top',
      description:
        'Pick as many as apply. They always show in the order of the Roles list, which you can reorder under Roles.',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'roleOption' }] })],
      validation: (r) => r.unique(),
    }),
    defineField({
      name: 'awards',
      title: 'Award',
      type: 'array',
      group: 'top',
      description:
        'Optional. One row per award, e.g. name, category and year. Leave it empty and the Award column doesn’t appear.',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'keyVisual',
      title: 'Key visual',
      type: 'media',
      group: 'top',
      description: 'Horizontal, cropped to 16:9. Also the picture shown when the page is shared.',
    }),
    defineField({
      name: 'challenge',
      title: 'The challenge',
      type: 'text',
      rows: 3,
      group: 'top',
      description: 'One or two sentences.',
      components: { input: withCounter(160) as never },
      validation: (r) => r.max(160),
    }),
    defineField({
      name: 'solution',
      title: 'The solution',
      type: 'text',
      rows: 3,
      group: 'top',
      description: 'One or two sentences.',
      components: { input: withCounter(160) as never },
      validation: (r) => r.max(160),
    }),

    defineField({
      name: 'sections',
      title: 'Sections',
      type: 'array',
      group: 'sections',
      description: 'Everything below Challenge and Solution, in this order. Drag to reorder.',
      of: [
        defineArrayMember({ type: 'statement' }),
        defineArrayMember({ type: 'split' }),
        defineArrayMember({ type: 'full' }),
        defineArrayMember({ type: 'pair' }),
        defineArrayMember({ type: 'half' }),
        defineArrayMember({ type: 'carousel' }),
        defineArrayMember({ type: 'overview' }),
        defineArrayMember({ type: 'credits' }),
      ],
    }),
  ],
  preview: {
    select: { title: 'client', caption: 'caption', status: 'status', media: 'tileImage' },
    prepare: ({ title, caption, status, media }) => ({
      title,
      subtitle: [status === 'wip' ? 'WIP' : 'Live', caption].filter(Boolean).join(' · '),
      media,
    }),
  },
});

// ——— Homepage (one document)
export const homepage = defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  fields: [
    defineField({
      name: 'labels',
      title: 'Matrix labels',
      type: 'object',
      options: { columns: 2 },
      fields: [
        defineField({ name: 'top', title: 'Top', type: 'string' }),
        defineField({ name: 'bottom', title: 'Bottom', type: 'string' }),
        defineField({ name: 'left', title: 'Left', type: 'string' }),
        defineField({ name: 'right', title: 'Right', type: 'string' }),
      ],
      initialValue: fallbackHomepage.labels,
    }),
    defineField({
      name: 'projects',
      title: 'Order on the homepage',
      type: 'array',
      description:
        'Optional. Every published case study is on the homepage already. Add them here only to set the order: it decides which tile sits on top (last on top) and the order of the phone index. Ones not listed follow after. Move a tile with the sliders in its case study entry.',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })],
      components: { input: MatrixPreview },
      validation: (r) => r.unique(),
    }),
  ],
  preview: { prepare: () => ({ title: 'Homepage' }) },
});

// ——— About me (one document)
const counter = (max: number) => ({ input: withCounter(max) as never });

export const about = defineType({
  name: 'about',
  title: 'About me',
  type: 'document',
  initialValue: {
    blurb: fallbackAbout.blurb,
    offerNote: fallbackAbout.offerNote,
    practices: fallbackAbout.practices.map((p, i) => ({ _key: `p${i}`, _type: 'practice', ...p })),
    moments: fallbackAbout.moments.map((m, i) => ({ _key: `m${i}`, _type: 'moment', ...m })),
    clients: fallbackAbout.clients,
  },
  fields: [
    defineField({
      name: 'blurb',
      title: 'Blurb',
      type: 'text',
      rows: 3,
      description: 'Who you are and what you do. Two sentences at most. The only text at the top of the page, set large.',
      components: counter(200),
      validation: (r) => r.required().max(200),
    }),
    defineField({
      name: 'practices',
      title: 'Offerings',
      type: 'array',
      description: 'Each practice is a grey label, with a line branching to its services. They show in this order.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'practice',
          fields: [
            defineField({ name: 'name', title: 'Practice name', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'services', title: 'Services', type: 'array', of: [{ type: 'string' }] }),
          ],
          preview: {
            select: { title: 'name', s: 'services' },
            prepare: ({ title, s }) => ({ title, subtitle: (s ?? []).join(', ') }),
          },
        }),
      ],
    }),
    defineField({
      name: 'offerNote',
      title: 'Note under the tree',
      type: 'string',
      description: 'One sentence. Leave it empty to hide it.',
      components: counter(120),
      validation: (r) => r.max(120),
    }),
    defineField({
      name: 'moments',
      title: 'Moments to engage',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'moment',
          fields: [
            defineField({ name: 'name', title: 'Moment', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'description',
              title: 'Who it’s for',
              type: 'string',
              description: 'One or two short sentences.',
              components: counter(90),
              validation: (r) => r.max(90),
            }),
          ],
          preview: { select: { title: 'name', subtitle: 'description' } },
        }),
      ],
    }),
    defineField({
      name: 'clients',
      title: 'Selected clients',
      type: 'array',
      description: 'Names only, no logos. Shown in this order, reading down three columns (two on phones).',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'experiences',
      title: 'Experiences',
      type: 'array',
      description: 'Most recent first. Add new ones at the top.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'experience',
          fields: [
            defineField({ name: 'years', title: 'Years', type: 'string' }),
            defineField({ name: 'company', title: 'Company', type: 'string' }),
            defineField({ name: 'role', title: 'Role', type: 'string' }),
            defineField({
              name: 'points',
              title: 'What you did',
              type: 'array',
              description: 'One line per point. Three or four reads best on the card.',
              of: [{ type: 'string' }],
            }),
          ],
          preview: {
            select: { title: 'company', role: 'role', years: 'years' },
            prepare: ({ title, role, years }) => ({ title, subtitle: [years, role].filter(Boolean).join(' · ') }),
          },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'About me' }) },
});

// ——— Contact (one document)
const ZONES: string[] = (() => {
  try {
    return (Intl as unknown as { supportedValuesOf: (k: string) => string[] }).supportedValuesOf('timeZone');
  } catch {
    return ['Asia/Ho_Chi_Minh'];
  }
})();

export const contact = defineType({
  name: 'contact',
  title: 'Contact',
  type: 'document',
  initialValue: {
    headline: fallbackContact.headline,
    email: fallbackContact.email,
    links: fallbackContact.links.map((l, i) => ({ _key: `l${i}`, _type: 'link', ...l })),
    city: fallbackContact.city,
    timeZone: fallbackContact.timeZone,
  },
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      description: 'Two or three words reads best. It is sized to fill the width, so shorter sets bigger.',
      components: counter(20),
      validation: (r) => r.required().max(20),
    }),
    defineField({
      name: 'email',
      title: 'Email address',
      type: 'string',
      description: 'Shown in full. Clicking it opens a new message to you.',
      validation: (r) =>
        r
          .required()
          .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, { name: 'email' })
          .error('This doesn’t look like an email address yet.'),
    }),
    defineField({
      name: 'links',
      title: 'Links',
      type: 'array',
      description: 'They sit under the email in this order and open in a new tab.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'link',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (r) => r.required() }),
            defineField({
              name: 'url',
              title: 'Address',
              type: 'url',
              validation: (r) => r.required().uri({ scheme: ['http', 'https', 'mailto'] }),
            }),
          ],
          preview: { select: { title: 'label', subtitle: 'url' } },
        }),
      ],
    }),
    defineField({ name: 'city', title: 'City', type: 'string' }),
    defineField({
      name: 'timeZone',
      title: 'Time zone for the clock',
      type: 'string',
      description: 'The offset (GMT+7) updates on its own, including daylight saving where it applies.',
      options: { list: ZONES },
      validation: (r) => r.required(),
    }),
  ],
  preview: { prepare: () => ({ title: 'Contact' }) },
});

// ——— Site settings (one document)
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  initialValue: {
    name: fallbackSettings.name,
    role: fallbackSettings.role,
    title: fallbackSettings.title,
    description: fallbackSettings.description,
  },
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', description: 'In the header of every page.' }),
    defineField({ name: 'role', title: 'Role', type: 'string', description: 'Under the name in the header.' }),
    defineField({
      name: 'title',
      title: 'Search title',
      type: 'string',
      description: 'The title search engines show for the homepage.',
    }),
    defineField({
      name: 'description',
      title: 'Search description',
      type: 'text',
      rows: 2,
      description: 'One or two sentences search engines show under the title.',
      validation: (r) => r.max(160),
    }),
    defineField({
      name: 'shareImage',
      title: 'Share image',
      type: 'image',
      description: 'Shown when a link to the site is shared. 1200 × 630.',
    }),
    defineField({
      name: 'favicon',
      title: 'Favicon',
      type: 'image',
      description: 'The small icon in the browser tab. A square, at least 64 × 64.',
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
});

export const documentTypes = [roleOption, project, homepage, about, contact, siteSettings];
