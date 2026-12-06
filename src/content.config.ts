import { defineCollection } from 'astro:content';
import { z } from 'zod';
import { glob } from 'astro/loaders';

const link = z.object({
  label: z.string(),
  url: z.url(),
});

const metric = z.object({
  label: z.string(),
  value: z.string(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      summary: z.string().max(140),
      status: z.enum(['live', 'prototype', 'personal', 'archived']),
      type: z
        .enum(['personal', 'product', 'client', 'freelance', 'open-source'])
        .default('personal'),
      featured: z.boolean().default(false),
      order: z.number().int().optional(),
      year: z.number().int().min(1990).max(2100).optional(),
      duration: z.string().optional(),
      role: z.string().optional(),
      team: z.string().optional(),
      stack: z.array(z.string()).optional(),
      overview: z.string().optional(),
      problem: z.string().optional(),
      context: z.string().optional(),
      users: z.string().optional(),
      approach: z.string().optional(),
      decisions: z.array(z.string()).optional(),
      challenges: z.array(z.string()).optional(),
      features: z.array(z.string()).optional(),
      // Intended or historical requirements; rendered separately from features.
      intended: z.array(z.string()).optional(),
      outcome: z.string().optional(),
      metrics: z.array(metric).optional(),
      lessons: z.array(z.string()).optional(),
      differently: z.string().optional(),
      links: z.array(link).default([]),
      cover: image().optional(),
      gallery: z.array(z.string()).default([]),
      screenshots: z
        .array(
          z.object({
            src: z.string().startsWith('/images/'),
            alt: z.string().min(1),
            caption: z.string().optional(),
            width: z.number().int().positive(),
            height: z.number().int().positive(),
            layout: z.enum(['wide', 'mobile']).default('wide'),
          })
        )
        .default([]),
      publicationNotes: z.string().optional(),
    }),
});

export const collections = { projects };