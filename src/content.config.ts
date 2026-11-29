// Astro content collections.
//
// Only postmortems live here. Every other content file in src/content/ is
// plain YAML loaded via `?raw` in src/lib/content.ts — that's deliberate,
// don't migrate them just because this file exists.
//
// Postmortems are MDX in src/content/postmortems/. Files starting with `_`
// (e.g. _template.mdx) are excluded so the authoring template never ships.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const postmortems = defineCollection({
  loader: glob({
    pattern: ['**/*.mdx', '!**/_*.mdx'],
    base: './src/content/postmortems',
  }),
  schema: z
    .object({
      title: z.string(),
      // draft: listed on /writing as "in flight", no page in prod builds.
      // published: gets a page at /postmortems/<filename>, linkable from tiles.
      status: z.enum(['draft', 'published']).default('draft'),
      // Date of the incident (not of writing). Required once published.
      date: z.coerce.date().optional(),
      // One-paragraph TL;DR shown on /writing and as the meta description.
      summary: z.string().optional(),
      // Who/what was affected, in plain words.
      impact: z.string().optional(),
      // Wall-clock from detection to resolution, free text ("~3h", "2 days").
      duration: z.string().optional(),
      // Short system names, e.g. ["rke2", "etcd", "rancher"].
      systems: z.array(z.string()).default([]),
    })
    .superRefine((pm, ctx) => {
      // Drafts can be a title and nothing else. Published posts can't.
      if (pm.status !== 'published') return;
      for (const field of ['date', 'summary', 'impact'] as const) {
        if (!pm[field]) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [field],
            message: `"${field}" is required when status is "published"`,
          });
        }
      }
    }),
});

export const collections = { postmortems };
