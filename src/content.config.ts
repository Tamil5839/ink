import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    description: z.string(),
    sharingDescription: z.string().optional(),
    author: z.string().default('Kalaiyarasan B.'),
    pubDate: z.coerce.date(),
    readingTime: z.number().default(8),
    wordCount: z.number().default(1800),
    slugOverride: z.string().optional(),
    canonicalUrl: z.string().optional(),
    coverImage: z.string().optional(),
    verifiedClaims: z.number().default(0),
    totalClaims: z.number().default(0),
    aiDisclosure: z.string(),
    whatResearchChanged: z.string().optional(),
    interactiveDemo: z.string().optional(),
    categories: z.array(z.string()).default(['Investigation']),
    tags: z.array(z.string()).default([]),
    visualsJson: z.string().optional()
  })
});

export const collections = { articles };
