import { defineCollection, z } from 'astro:content';

const photosCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    src: z.string(),
    alt: z.string(),
    description: z.string().optional(),
    dateTaken: z.date().optional(),
    category: z.enum(['portrait', 'landscape', 'street', 'abstract', 'editorial', 'fine-art']),
    featured: z.boolean().optional().default(false),
    order: z.number().optional().default(0),
  }),
});

const pagesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    seo_description: z.string().optional(),
  }),
});

export const collections = {
  photos: photosCollection,
  pages: pagesCollection,
};
