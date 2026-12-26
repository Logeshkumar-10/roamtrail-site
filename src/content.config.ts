import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (base: string) => glob({ pattern: '*.md', base });
const docs = defineCollection({
  loader: md('./content/docs'),
  schema: z.object({ title: z.string(), description: z.string(), updated: z.string(), author: z.string() }),
});
const blog = defineCollection({
  loader: md('./content/blog'),
  schema: z.object({
    title: z.string(),
    searchTitle: z.string().optional(), // for search results, when the heading is too short to say enough
    description: z.string(),
    date: z.string(),
    updated: z.string().optional(),
    order: z.number(),
    tags: z.array(z.string()),
    cover: z.string(),
    coverAlt: z.string(),
    docs: z.string().optional(),
  }),
});
const videos = defineCollection({
  loader: md('./content/videos'),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string(),
    category: z.enum(['Overview', 'Getting started', 'Features', 'Walkthrough']),
    short: z.boolean().default(false),
    seconds: z.number(),
    order: z.number(),
    file: z.string(),
    thumbnail: z.string(),
    captions: z.string(),
    transcript: z.string(),
    chapters: z.array(z.object({ at: z.number(), title: z.string() })),
    takeaways: z.array(z.string()),
    docs: z.string().optional(),
    blog: z.string().optional(),
    credits: z.array(z.string()),
  }),
});
export const collections = { docs, blog, videos };
