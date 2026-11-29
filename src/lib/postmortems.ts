// Postmortem collection helpers + the internal-link guard.
//
// Why the guard exists: practice tiles (and anything else) can point
// `recent_link` at /postmortems/<slug> before the post is written. Before
// this, that shipped a live 404. Now an unpublished target just renders
// as plain text and lights up automatically the day the post publishes.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Postmortem = CollectionEntry<'postmortems'>;

export const POSTMORTEM_BASE = '/postmortems';

// Drafts get pages in `astro dev` so you can preview them; never in prod.
const showDrafts = import.meta.env.DEV;

const byDateDesc = (a: Postmortem, b: Postmortem) =>
  (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0);

export const postmortemHref = (pm: Postmortem) => `${POSTMORTEM_BASE}/${pm.id}`;

/** Posts that get a built page (published, plus drafts in dev). */
export async function loadRoutablePostmortems(): Promise<Postmortem[]> {
  const all = await getCollection('postmortems');
  return all
    .filter((pm) => pm.data.status === 'published' || showDrafts)
    .sort(byDateDesc);
}

export async function loadPostmortemsByStatus() {
  const all = (await getCollection('postmortems')).sort(byDateDesc);
  return {
    published: all.filter((pm) => pm.data.status === 'published'),
    drafts: all.filter((pm) => pm.data.status !== 'published'),
  };
}

/**
 * Returns `href` if it will resolve in this build, otherwise undefined.
 * Only /postmortems/* links are checked; anything else passes through
 * untouched (we don't own a route table for the rest of the site).
 */
export async function resolveInternalLink(href?: string): Promise<string | undefined> {
  if (!href) return undefined;
  const prefix = `${POSTMORTEM_BASE}/`;
  if (!href.startsWith(prefix)) return href;
  const slug = href.slice(prefix.length).replace(/\/$/, '');
  const routable = await loadRoutablePostmortems();
  return routable.some((pm) => pm.id === slug) ? href : undefined;
}
