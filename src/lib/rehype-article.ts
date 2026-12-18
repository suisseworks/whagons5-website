// Article structure for blog posts:
//  - every h2/h3 gets a stable id and an entry in the table of contents;
//  - each h2 and the content after it is wrapped in <section class="art-section">,
//    the unit the article layout reveals and spaces.
// Astro renders the MDX with its own Markdown processor (Sätteri), which runs no
// rehype plugins, so this works on what it gives back: the headings from the
// module's getHeadings() and the rendered HTML (see components/blog/ArticleBody.astro).

import { slugify } from './blog';

export interface TocItem {
  id: string;
  text: string;
  depth: 2 | 3;
}

/** A heading as an MDX module's getHeadings() lists it, in document order. */
export interface MdxHeading {
  depth: number;
  slug: string;
  text: string;
}

/**
 * The table of contents, and the id each h2/h3 gets in place of the slug the
 * MDX pipeline gave it (ids come from slugify(), numbered when they repeat).
 */
export function articleToc(headings: MdxHeading[]): { toc: TocItem[]; ids: Record<string, string> } {
  const used = new Map<string, number>();
  const toc: TocItem[] = [];
  const ids: Record<string, string> = {};
  for (const heading of headings) {
    if (heading.depth !== 2 && heading.depth !== 3) continue;
    const text = heading.text.trim();
    const base = slugify(text);
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;
    ids[heading.slug] = id;
    toc.push({ id, text, depth: heading.depth });
  }
  return { toc, ids };
}

/**
 * Gives the rendered article body its heading ids and sections. Headings come
 * from Markdown `##`, so every h2 sits at the top level of the body.
 */
export function articleSections(html: string, ids: Record<string, string>, prefix = 'part'): string {
  const withIds = html.replace(/<(h[23]) id="([^"]*)"/g, (match, tag: string, slug: string) =>
    ids[slug] ? `<${tag} id="${ids[slug]}"` : match);
  const sections: string[] = [];
  for (const part of withIds.split(/(?=<h2[\s>])/)) {
    if (!part.trim()) continue;
    const index = sections.length;
    // The first section is on screen at load; later ones reveal on scroll.
    const motion = index === 0 ? 'data-rise=""' : 'data-reveal=""';
    sections.push(`<section class="art-section" id="${prefix}-s${index}" ${motion}>${part}</section>`);
  }
  return sections.join('');
}
