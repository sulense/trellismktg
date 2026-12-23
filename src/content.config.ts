import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.string(),
    category: z.string(),
    categories: z.array(z.string()).default([]),
    author: z.string().default('Brooks Manley'),
    readTime: z.number().default(5),
    featuredImage: z.string().default(''),
    featuredImageWidth: z.number().default(0),
    featuredImageHeight: z.number().default(0),
    featuredImageAlt: z.string().default(''),
  }),
});

export const collections = { blog };
