import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      area: z.enum(['security', 'software']),
      order: z.number(),
      tools: z.array(z.string()),
      context: z.string(),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      documents: z.array(z.object({ label: z.string(), file: z.string() })).default([]),
      images: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

export const collections = { projects };
