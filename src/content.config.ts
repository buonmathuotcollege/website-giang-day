import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lessons' }),
  schema: z.object({
    courseSlug: z.string(),
    lessonSlug: z.string(),
    order: z.number().int().positive(),
    title: z.string(),
    summary: z.string(),
    estimatedMinutes: z.number().int().positive().default(30),
    objectives: z.array(z.string()).default([]),
    proTip: z.string().optional(),
    pitfalls: z.array(z.string()).default([]),
    status: z.enum(['published', 'draft']).default('published'),
  }),
});

export const collections = {
  lessons,
};
