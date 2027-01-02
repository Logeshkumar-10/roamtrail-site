import type { CollectionEntry } from 'astro:content';

/** The index's own sections become the groups of the side list and of the documentation home. */
export function guideGroups(docs: CollectionEntry<'docs'>[]) {
  const [, ...parts] = docs.find((d) => d.id === 'index')!.body!.split(/^## /m);
  return parts.map((part) => ({
    name: part.split('\n')[0].trim().replace(', in app order', ''),
    items: [...part.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)/gm)].map(([, label, href]) => {
      const id = href.match(/^\/docs\/([a-z-]+)\/$/)?.[1];
      const d = docs.find((x) => x.id === id);
      return { id, href, title: d?.data.title ?? label, about: d?.data.description ?? (href === '/delete-data/' ? 'How to delete your data from your phone and from your own drive.' : undefined) };
    }),
  }));
}
