import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { noteSchema } from '@mttypes/note';
import { gallerySchema } from '@mttypes/gallery';

const noteCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/notes" }),
  schema: noteSchema,
 });

const galleryCollection = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: "./src/content/gallery" }),
  schema: gallerySchema,
});

export const collections = {
  'notes': noteCollection,
  'galleries': galleryCollection,
};
