import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pick = z.object({
  label: z.string(),
  name: z.string(),
  summary: z.string(),
  specs: z.array(z.string()).default([]),
  pros: z.array(z.string()).default([]),
  cons: z.array(z.string()).default([]),
  // Real product link. Leave out until a verified product and tracking link exist.
  url: z.string().url().optional(),
  // Key of a line drawing in PickArt.astro (product type, not the exact model).
  art: z.string().optional(),
  // File name (no extension) of a photo in src/assets/picks/. Shown instead of the drawing.
  photo: z.string().optional(),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      seoTitle: z.string().optional(),
      description: z.string().min(60).max(165),
      category: z.enum([
        'monitors',
        'chairs-and-desks',
        'keyboards-and-mice',
        'accessories',
        'setup-guides',
      ]),
      kind: z.enum(['Buying guide', 'Comparison', 'Setup guide', 'Practical guide']),
      published: z.coerce.date(),
      updated: z.coerce.date(),
      cover: image(),
      coverAlt: z.string(),
      featured: z.boolean().default(false),
      // Direct two- to three-sentence answer to the question in the title. Shown first.
      answer: z.string().max(420).optional(),
      // YouTube video for this guide. Adds an embed and VideoObject schema.
      video: z.object({ id: z.string(), title: z.string(), description: z.string(), date: z.coerce.date(), duration: z.string() }).optional(),
      takeaways: z.array(z.string()).default([]),
      picksTitle: z.string().default('At a glance'),
      picksNote: z.string().optional(),
      picks: z.array(pick).default([]),
      faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      related: z.array(z.string()).default([]),
    }),
});

export const collections = { guides };
