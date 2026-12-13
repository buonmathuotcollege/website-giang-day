import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const schedules = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/schedules' }),
  schema: z.object({
    title: z.string(),
    targetClass: z.string(),
    labRoom: z.string(),
    weekNumber: z.number(),
    dateRange: z.string(),
    status: z.enum(['active', 'upcoming', 'completed']).default('active'),
    focusSkills: z.array(z.string()),
    safetyNotice: z.string().optional(),
  }),
});

const announcements = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/announcements' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    priority: z.enum(['high', 'medium', 'low']).default('medium'),
    targetAudience: z.string(),
    badge: z.string().optional(),
    link: z.string().optional(),
  }),
});

const ecosystem = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ecosystem' }),
  schema: z.object({
    title: z.string(),
    url: z.string(),
    subdomain: z.string().optional(),
    isExternal: z.boolean().default(false),
    icon: z.string(),
    tag: z.string(),
    tagColor: z.string().default('blue'),
    description: z.string(),
    highlight: z.string().optional(),
    order: z.number().default(1),
  }),
});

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
  schedules,
  announcements,
  ecosystem,
  lessons,
};
