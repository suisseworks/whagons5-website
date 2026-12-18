// /sitemap.xml: the main pages in both languages, every published blog post and
// "What's new" release, with their translations as hreflang alternates. Same
// output as the Next.js sitemap it replaces.
import type { APIRoute } from 'astro';
import { getPosts, getTranslations, postPath } from '../lib/blog';
import { getReleaseTranslations, getReleases, newsIndexPath, releasePath } from '../lib/news';

interface Entry {
  url: string;
  lastModified?: string;
  alternates?: { languages: Record<string, string> };
}

const base = 'https://whagons.com';
const pairs = [
  ['/es', '/en'],
  ['/es/plataforma', '/en/platform'],
  ['/es/funcionalidades', '/en/features'],
  ['/es/operaciones-hoteleras', '/en/hotel-operations'],
  ['/es/industrias', '/en/industries'],
  ['/es/demo', '/en/demo'],
  ['/es/evaluacion', '/en/evaluation'],
  ['/es/evaluacion-empresa', '/en/business-evaluation'],
  ['/es/blog', '/en/blog'],
  ['/es/privacy', '/en/privacy'],
  ['/es/terms', '/en/terms'],
  ['/es/security', '/en/security'],
  ['/es/data-retention', '/en/data-retention'],
  ['/es/subprocessors', '/en/subprocessors'],
  ['/es/delete-account', '/en/delete-account'],
];

function blogEntries(): Entry[] {
  return (['es', 'en'] as const).flatMap((lang) => getPosts(lang).map((post) => {
    const languages: Record<string, string> = { [lang]: `${base}${postPath(post)}` };
    for (const [language, translation] of Object.entries(getTranslations(post))) {
      if (translation) languages[language] = `${base}${postPath(translation)}`;
    }
    return {
      url: `${base}${postPath(post)}`,
      lastModified: post.updated ?? post.date,
      alternates: { languages },
    };
  }));
}

// "What's new" / "Novedades": the index of each language with a published
// release, plus every published release. Drafts never appear, even in a
// NEWS_DRAFTS=1 preview build.
function newsEntries(): Entry[] {
  const langs = (['es', 'en'] as const).filter((lang) => getReleases(lang).some((release) => !release.draft));
  const indexLanguages = Object.fromEntries(langs.map((lang) => [lang, `${base}${newsIndexPath(lang)}`]));
  const indexes = langs.map((lang) => ({
    url: `${base}${newsIndexPath(lang)}`,
    lastModified: getReleases(lang).find((release) => !release.draft)!.date,
    alternates: { languages: indexLanguages },
  }));
  const releases = langs.flatMap((lang) => getReleases(lang).filter((release) => !release.draft).map((release) => {
    const languages: Record<string, string> = { [lang]: `${base}${releasePath(release)}` };
    for (const [language, translation] of Object.entries(getReleaseTranslations(release))) {
      if (translation && !translation.draft) languages[language] = `${base}${releasePath(translation)}`;
    }
    return {
      url: `${base}${releasePath(release)}`,
      lastModified: release.updated ?? release.date,
      alternates: { languages },
    };
  }));
  return [...indexes, ...releases];
}

// The XML Next.js wrote for app/sitemap.ts (resolveSitemap), for the fields used here.
function toXml(entries: Entry[]): string {
  const hasAlternates = entries.some((entry) => Object.keys(entry.alternates ?? {}).length > 0);
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${hasAlternates ? ' xmlns:xhtml="http://www.w3.org/1999/xhtml"' : ''}>\n`;
  for (const entry of entries) {
    xml += `<url>\n<loc>${entry.url}</loc>\n`;
    for (const [language, href] of Object.entries(entry.alternates?.languages ?? {})) {
      xml += `<xhtml:link rel="alternate" hreflang="${language}" href="${href}" />\n`;
    }
    if (entry.lastModified) xml += `<lastmod>${entry.lastModified}</lastmod>\n`;
    xml += '</url>\n';
  }
  return `${xml}</urlset>\n`;
}

export const GET: APIRoute = () => {
  const entries: Entry[] = [
    ...pairs.flatMap(([es, en]) => [es, en].map((path) => ({
      url: `${base}${path}`,
      alternates: { languages: { es: `${base}${es}`, en: `${base}${en}` } },
    }))),
    ...blogEntries(),
    ...newsEntries(),
    { url: `${base}/en/handoff-scan` },
  ];
  return new Response(toXml(entries), { headers: { 'Content-Type': 'application/xml' } });
};
