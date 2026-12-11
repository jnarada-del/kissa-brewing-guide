import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().min(5),
    description: z.string().min(20),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum([
      'hand-drip',
      'japanese-tea',
      'recipe-comparison',
      'equipment-guide',
    ]),
    drinkType: z.enum(['coffee', 'tea']),
    ratioBadge: z.string().min(1),
    image: z.string().min(1),
    imageAlt: z.string().min(1),
    beansOrLeaves: z.string().min(1),
    waterAmount: z.string().min(1),
    temperature: z.string().min(1),
    brewTime: z.string().min(1),
    steps: z
      .array(
        z.object({
          time: z.string(),
          water: z.number(),
          total: z.number().optional(),
          title: z.string(),
          note: z.string().optional(),
        })
      )
      .optional()
      .default([]),
    totalWater: z.number().optional(),
    totalTime: z.string().optional(),
    tools: z.array(z.string()).optional().default([]),
    faqs: z
      .array(
        z.object({
          question: z.string().min(1),
          answer: z.string().min(1),
        })
      )
      .optional()
      .default([]),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = { posts };
