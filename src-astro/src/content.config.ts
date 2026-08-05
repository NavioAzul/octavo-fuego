import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '[^_]*/*.md' }),
  schema: z.object({
    // NOTE: NO 'slug' field. Slug is derived from parent folder name.
    // Including 'slug' would cause Astro's generateIdDefault to use it as
    // the entry ID, creating duplicates across locale files (e.g., both
    // guia-completa-rape/es.md and guia-completa-rape/en.md would get ID
    // 'guia-completa-rape'). Omitting it lets Astro derive unique IDs like
    // 'guia-completa-rape/es' and 'guia-completa-rape/en' from the file path.
    title: z.string(),
    excerpt: z.string(),
    publishedAt: z.coerce.date(),
    author: z.string(),
    coverImage: z.string(),
    category: z.enum(['ancestral', 'cultura', 'salud']),
    locale: z.enum(['es', 'en', 'pt']),
    featured: z.boolean().optional().default(false),
    relatedPosts: z.array(z.string()).optional().default([]),
  }),
});

export const collections = { blog };
