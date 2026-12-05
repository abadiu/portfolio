import { defineCollection } from 'astro:content';
import { z } from 'zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      summary: z.string().max(140),
      year: z.number().int().min(1990).max(2100),
      role: z.string(),
      stack: z.array(z.string()).min(1),
      problem: z.string(),
      approach: z.string(),
      outcome: z.string(),
      status: z.enum(['live', 'prototype', 'personal', 'archived']),
      featured: z.boolean().default(false),
      cover: image().optional(),
      gallery: z.array(z.string()).default([]),
      links: z
        .array(
          z.object({
            label: z.string(),
            url: z.url(),
          })
        )
        .default([]),
    }),
});

export const collections = { projects };