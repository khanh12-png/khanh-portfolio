import { defineField } from 'sanity';

export const RATIOS = [
  { title: '16:9', value: '16:9' },
  { title: '3:2', value: '3:2' },
  { title: '4:5', value: '4:5' },
  { title: '1:1', value: '1:1' },
];

export const ratioField = (name = 'ratio', title = 'Picture shape', initialValue = '16:9') =>
  defineField({
    name,
    title,
    type: 'string',
    options: { list: RATIOS, layout: 'radio', direction: 'horizontal' },
    initialValue,
    validation: (r) => r.required(),
  });

export const mediaField = (name = 'media', title = 'Image or video', required = true) =>
  defineField({
    name,
    title,
    type: 'media',
    description: 'Videos play muted on a loop, like a moving image.',
    validation: required ? (r) => r.required() : undefined,
  });
