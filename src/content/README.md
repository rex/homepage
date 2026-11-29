# src/content

Typed YAML content for every section of the site. This is the single source of truth for all page copy.

## Status

🟢 Production · Owner: Pierce Moore

## Why this exists

Keeps all copy out of `.astro` components so non-code edits don't require touching component markup.

## Public API

Loaded via `src/lib/content.ts` using raw Vite imports. Consumers call typed accessor functions — do not import YAML directly in components.

## Files

- `hero.yaml` — name, title, subtitle, availability badge
- `practice-areas.yaml` — nine practice tiles with status, years, tools, sparkline, recent work
- `career-log.yaml` — chronological work history
- `faq.yaml` — Q&A section
- `contact.yaml` — contact links and copy
- `error-pages.yaml` — 404 / 5xx content served by CloudFront edge function
- `writing.yaml` — page copy for /writing and /postmortems/[slug]
- `postmortems/*.mdx` — **Astro content collection** (schema in `src/content.config.ts`). The filename is the URL slug. Set `status: published` to ship a post. Copy `_template.mdx` to start one.

## Invariants

- All YAML must parse without error (`npm run build` enforces via `astro check`)
- Never hardcode copy in `.astro` files — it goes here

## Gotchas

- YAML is loaded via `?raw` Vite import, not Astro content collections — schema validation is manual in `src/lib/content.ts`. The exception is `postmortems/`, which is a real collection.
