// Reusable objects: a picture or video, the Read more panel, and the case study sections.
import { defineArrayMember, defineField, defineType } from 'sanity';
import { mediaField, ratioField } from './fields';

export const media = defineType({
  name: 'media',
  title: 'Image or video',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      description: 'Mark the focal point after upload. For a video, this becomes the still shown while it loads.',
    }),
    defineField({
      name: 'video',
      title: 'Video',
      type: 'file',
      options: { accept: 'video/mp4,video/webm,video/quicktime' },
      description: 'Optional. MP4 works everywhere. Plays muted on a loop, with no controls.',
    }),
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Describe what the picture shows, for people who can’t see it.',
      validation: (r) =>
        r.custom((alt, ctx) => {
          const p = ctx.parent as { image?: { asset?: unknown }; video?: { asset?: unknown } } | undefined;
          const hasMedia = !!(p?.image?.asset || p?.video?.asset);
          return hasMedia && !alt ? 'Add alt text' : true;
        }),
    }),
  ],
  validation: (r) =>
    r.custom((v) => {
      const p = v as { image?: { asset?: unknown }; video?: { asset?: unknown } } | undefined;
      if (!p) return true;
      return p.image?.asset || p.video?.asset ? true : 'Upload an image or a video';
    }),
  preview: {
    select: { media: 'image', alt: 'alt', video: 'video.asset.originalFilename' },
    prepare: ({ media, alt, video }) => ({
      title: alt || 'Image or video',
      subtitle: video ? `Video · ${video}` : undefined,
      media,
    }),
  },
});

const paragraphsField = (title: string, description: string) =>
  defineField({
    name: 'paragraphs',
    title,
    type: 'text',
    rows: 8,
    description,
  });

export const readMore = defineType({
  name: 'readMore',
  title: 'Read more',
  type: 'object',
  description: 'Leave the text empty and the + button disappears.',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: 'media',
      title: 'Picture',
      type: 'media',
      description: 'Optional.',
    }),
    ratioField('ratio', 'Picture shape', '16:9'),
    paragraphsField('Text', 'Leave a blank line between paragraphs.'),
  ],
});

const preview = (type: string, extra?: string) => ({
  select: { headline: 'headline', label: 'label', caption: 'caption', media: 'media.image', ratio: 'ratio' },
  prepare: (v: Record<string, unknown>) => ({
    title: (v.headline as string) || (v.caption as string) || type,
    subtitle: [type, v.ratio, extra].filter(Boolean).join(' · '),
    media: v.media as never,
  }),
});

export const statement = defineType({
  name: 'statement',
  title: 'Statement',
  type: 'object',
  fields: [
    defineField({ name: 'label', title: 'Label', type: 'string' }),
    defineField({ name: 'headline', title: 'Headline', type: 'text', rows: 2, validation: (r) => r.required() }),
    defineField({ name: 'readMore', title: 'Read more', type: 'readMore' }),
  ],
  preview: preview('Statement'),
});

export const split = defineType({
  name: 'split',
  title: 'Card with picture',
  type: 'object',
  fields: [
    defineField({ name: 'label', title: 'Label', type: 'string' }),
    defineField({ name: 'headline', title: 'Headline', type: 'text', rows: 2, validation: (r) => r.required() }),
    mediaField('media', 'Picture'),
    ratioField('ratio', 'Picture shape', '4:5'),
    defineField({
      name: 'side',
      title: 'Picture side',
      type: 'string',
      options: {
        list: [
          { title: 'Left', value: 'left' },
          { title: 'Right', value: 'right' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'left',
    }),
    defineField({
      name: 'topMedia',
      title: 'Extra picture above the card',
      type: 'media',
      description: 'Optional. The card stretches to fill the rest of the height.',
    }),
    defineField({
      name: 'topRatio',
      title: 'Extra picture shape',
      type: 'string',
      options: { list: ['16:9', '3:2', '4:5', '1:1'], layout: 'radio', direction: 'horizontal' },
      initialValue: '3:2',
      hidden: ({ parent }) => !parent?.topMedia,
    }),
    defineField({ name: 'readMore', title: 'Read more', type: 'readMore' }),
  ],
  preview: preview('Card with picture'),
});

export const full = defineType({
  name: 'full',
  title: 'Full width',
  type: 'object',
  fields: [
    mediaField(),
    ratioField('ratio', 'Shape', '16:9'),
    defineField({ name: 'caption', title: 'Caption', type: 'string', description: 'Optional.' }),
  ],
  preview: preview('Full width'),
});

export const pair = defineType({
  name: 'pair',
  title: 'Pair',
  type: 'object',
  fields: [
    mediaField('mediaLeft', 'Left'),
    mediaField('mediaRight', 'Right'),
    ratioField('ratio', 'Shape', '4:5'),
    defineField({ name: 'caption', title: 'Caption', type: 'string', description: 'Optional.' }),
  ],
  preview: {
    select: { caption: 'caption', media: 'mediaLeft.image', ratio: 'ratio' },
    prepare: (v) => ({ title: v.caption || 'Pair', subtitle: ['Pair', v.ratio].join(' · '), media: v.media }),
  },
});

export const half = defineType({
  name: 'half',
  title: 'Half',
  type: 'object',
  fields: [
    mediaField(),
    ratioField('ratio', 'Shape', '4:5'),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
      description: 'Sits on the left, level with the bottom of the picture.',
    }),
  ],
  preview: preview('Half'),
});

export const carousel = defineType({
  name: 'carousel',
  title: 'Carousel',
  type: 'object',
  fields: [
    defineField({
      name: 'slides',
      title: 'Slides',
      type: 'array',
      of: [defineArrayMember({ type: 'media' })],
      validation: (r) => r.min(2).error('Add at least two slides'),
    }),
    ratioField('ratio', 'Shape', '16:9'),
  ],
  preview: {
    select: { slides: 'slides', media: 'slides.0.image', ratio: 'ratio' },
    prepare: (v) => ({
      title: `Carousel · ${(v.slides ?? []).length} slides`,
      subtitle: v.ratio,
      media: v.media,
    }),
  },
});

export const overview = defineType({
  name: 'overview',
  title: 'Overview',
  type: 'object',
  fields: [paragraphsField('Overview text', 'Leave a blank line between paragraphs.')],
  preview: {
    select: { t: 'paragraphs' },
    prepare: ({ t }) => ({ title: 'Overview', subtitle: (t || '').slice(0, 80) }),
  },
});

export const credits = defineType({
  name: 'credits',
  title: 'Credits',
  type: 'object',
  fields: [
    defineField({
      name: 'items',
      title: 'Credits',
      type: 'array',
      description: 'Separate several names with commas. Rows with the same role are grouped into one list on the page.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'credit',
          fields: [
            defineField({ name: 'role', title: 'Role', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'names', title: 'Names', type: 'string' }),
          ],
          preview: { select: { title: 'role', subtitle: 'names' } },
        }),
      ],
    }),
  ],
  preview: {
    select: { items: 'items' },
    prepare: ({ items }) => ({ title: 'Credits', subtitle: `${(items ?? []).length} roles` }),
  },
});

export const objectTypes = [media, readMore, statement, split, full, pair, half, carousel, overview, credits];
