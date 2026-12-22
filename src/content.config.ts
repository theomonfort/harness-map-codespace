import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './lib/playbook-categories';

const playbook = defineCollection({
  loader: glob({ base: './src/content/playbook/ja', pattern: '*.md' }),
  schema: z.object({
    category: z.enum(categories.map(({ id }) => id)),
    color: z.enum(['cyan', 'magenta', 'amber', 'green']),
    icon: z.string().min(1),
    order: z.number(),
    summary: z.string().min(1),
    title: z.string().min(1),
  }),
});

export const collections = { playbook };
