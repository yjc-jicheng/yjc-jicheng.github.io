import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';
import { parse } from 'yaml';

const yamlArray = (text: string) => parse(text) ?? [];

const bilingual = z.object({ en: z.string().default(''), zh: z.string().default('') });

const publications = defineCollection({
  loader: file('src/content/publications.yaml', { parser: yamlArray }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    me: z.string(),
    role: bilingual.default({ en: '', zh: '' }),
    year: z.number(),
    venue: z.string(),
    venue_short: z.string().default(''),
    status: z.enum(['preprint', 'in-press', 'published']).default('published'),
    volume: z.string().default(''),
    pages: z.string().default(''),
    doi: z.string().default(''),
    selected: z.boolean().default(false),
    topics: z.array(z.string()).default([]),
    map: z.object({
      group: z.enum(['liver', 'heart', 'lung', 'skin', 'other']),
      label: bilingual,
    }).optional(),
    links: z
      .object({ pdf: z.string().default(''), code: z.string().default(''), data: z.string().default('') })
      .default({ pdf: '', code: '', data: '' }),
    abstract: bilingual.default({ en: '', zh: '' }),
    tldr: bilingual.default({ en: '', zh: '' }),
  }),
});

export const collections = { publications };
