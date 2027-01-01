import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The Markdown body of each file is a one-sentence takeaway.
const publications = defineCollection({
  loader: glob({ base: './src/content/publications', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    note: z.string().optional(),
    authors: z.array(z.string()).default([]),
    // How many of the leading authors contributed equally (marked with *).
    equalContribution: z.number().default(0),
    venue: z.string(),
    order: z.number(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    bibtex: z.string().optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    readTime: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { publications, writing };
