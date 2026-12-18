// Page metadata in the shape the pages already used under Next.js, turned into
// <head> tags by components/site/Head.astro. A page's keys replace the site
// defaults below one for one (openGraph replaces openGraph, and so on), and a
// plain-string title gets the "| Whagons" suffix.
import { ALTERNATE_LANGUAGES, OPEN_GRAPH_LOCALE, type Language } from './locales.ts';

export const SITE_URL = 'https://whagons.com';

type Image = string | { url: string; width?: number; height?: number; alt?: string };

export interface Metadata {
  title?: string | { default?: string; template?: string; absolute?: string };
  description?: string;
  keywords?: string | string[];
  robots?: string | { index?: boolean; follow?: boolean };
  alternates?: { canonical?: string; languages?: Record<string, string> };
  openGraph?: {
    title?: string;
    description?: string;
    url?: string;
    siteName?: string;
    type?: string;
    locale?: string;
    alternateLocale?: string | string[];
    images?: Image | Image[];
    publishedTime?: string;
    modifiedTime?: string;
    authors?: string | string[];
  };
  twitter?: { card?: string; title?: string; description?: string; images?: Image | Image[] };
  icons?: string;
}

export const SITE_DEFAULTS: Record<Language, Metadata> = {
  es: {
    title: { default: 'Whagons — Software de Operaciones Hoteleras', template: '%s | Whagons' },
    description: 'Conecta solicitudes de huéspedes, habitaciones, mantenimiento, inspecciones y turnos en una plataforma de operaciones hoteleras con responsables, plazos y evidencia.',
    icons: '/favicon.svg',
    openGraph: {
      title: 'Whagons — Cada entrega operativa del hotel bajo control',
      description: 'Coordina solicitudes, habitaciones, mantenimiento e inspecciones entre equipos, turnos y propiedades.',
      url: 'https://whagons.com/es',
      siteName: 'Whagons',
      type: 'website',
      locale: OPEN_GRAPH_LOCALE.es,
      images: ['/images/industries/hoteleria.jpg'],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Whagons — Operaciones hoteleras bajo control',
      description: 'Haz visible cada responsable, plazo, escalamiento y cierre en la operación del hotel.',
      images: ['/images/industries/hoteleria.jpg'],
    },
    keywords: [
      'software de operaciones hoteleras',
      'software para hoteles',
      'gestión de solicitudes de huéspedes',
      'mantenimiento hotelero',
      'alistamiento de habitaciones',
      'gestión de turnos hoteleros',
      'inspecciones hoteleras',
      'automatización de procesos hoteleros',
    ],
    alternates: { canonical: 'https://whagons.com/es', languages: ALTERNATE_LANGUAGES },
  },
  en: {
    title: { default: 'Whagons — Hotel Operations Software', template: '%s | Whagons' },
    description: 'Connect guest requests, room readiness, maintenance, inspections, and shifts in one hotel operations platform with owners, due times, escalation, and evidence.',
    icons: '/favicon.svg',
    openGraph: {
      title: 'Whagons — Every Hotel Handoff Under Control',
      description: 'Coordinate guest requests, rooms, maintenance, and inspections across teams, shifts, and properties.',
      url: 'https://whagons.com/en',
      siteName: 'Whagons',
      type: 'website',
      locale: OPEN_GRAPH_LOCALE.en,
      images: ['/images/industries/hoteleria.jpg'],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Whagons — Hotel Operations Under Control',
      description: 'Make every owner, due time, escalation, and verified completion visible.',
      images: ['/images/industries/hoteleria.jpg'],
    },
    keywords: [
      'hotel operations software',
      'hotel workflow software',
      'hotel handoff management',
      'hotel maintenance workflow',
      'hotel shift handoff',
      'hotel task escalation',
      'room readiness workflow',
      'hotel inspections software',
    ],
    alternates: { canonical: 'https://whagons.com/en', languages: ALTERNATE_LANGUAGES },
  },
};

export type Tag =
  | { tag: 'title'; text: string }
  | { tag: 'meta'; attrs: Record<string, string> }
  | { tag: 'link'; attrs: Record<string, string> };

const absolute = (url: string) => (/^https?:\/\//.test(url) ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`);
const list = <T,>(value: T | T[] | undefined): T[] => (value === undefined ? [] : Array.isArray(value) ? value : [value]);

function resolveTitle(page: Metadata['title'], site: Metadata['title']): string {
  const siteTitle = typeof site === 'object' ? site : { default: site };
  if (page === undefined) return siteTitle.default ?? 'Whagons';
  if (typeof page === 'string') return (siteTitle.template ?? '%s').replace('%s', page);
  if (page.absolute) return page.absolute;
  return page.default ?? siteTitle.default ?? 'Whagons';
}

/** The <head> tags for a page: site defaults for its language, overridden key by key. */
export function resolveMetadata(lang: Language, page: Metadata = {}): Tag[] {
  const site = SITE_DEFAULTS[lang];
  const m: Metadata = { ...site, ...page };
  const tags: Tag[] = [{ tag: 'title', text: resolveTitle(page.title, site.title) }];
  const meta = (attrs: Record<string, string | undefined>) => {
    if (Object.values(attrs).every((value) => value !== undefined && value !== '')) tags.push({ tag: 'meta', attrs: attrs as Record<string, string> });
  };

  meta({ name: 'description', content: m.description });
  if (m.keywords) meta({ name: 'keywords', content: list(m.keywords).join(',') });
  if (m.robots) {
    const robots = typeof m.robots === 'string'
      ? m.robots
      : [m.robots.index === false ? 'noindex' : 'index', m.robots.follow === false ? 'nofollow' : 'follow'].join(', ');
    meta({ name: 'robots', content: robots });
  }
  if (m.alternates?.canonical) tags.push({ tag: 'link', attrs: { rel: 'canonical', href: absolute(m.alternates.canonical) } });
  for (const [hreflang, href] of Object.entries(m.alternates?.languages ?? {})) {
    tags.push({ tag: 'link', attrs: { rel: 'alternate', hreflang, href: absolute(href) } });
  }

  const og = m.openGraph;
  if (og) {
    meta({ property: 'og:title', content: og.title });
    meta({ property: 'og:description', content: og.description });
    if (og.url) meta({ property: 'og:url', content: absolute(og.url) });
    meta({ property: 'og:site_name', content: og.siteName });
    meta({ property: 'og:locale', content: og.locale });
    for (const alt of list(og.alternateLocale)) meta({ property: 'og:locale:alternate', content: alt });
    for (const image of list(og.images)) {
      const img = typeof image === 'string' ? { url: image } : image;
      meta({ property: 'og:image', content: absolute(img.url) });
      if (img.width) meta({ property: 'og:image:width', content: String(img.width) });
      if (img.height) meta({ property: 'og:image:height', content: String(img.height) });
      if (img.alt) meta({ property: 'og:image:alt', content: img.alt });
    }
    meta({ property: 'og:type', content: og.type });
    meta({ property: 'article:published_time', content: og.publishedTime });
    meta({ property: 'article:modified_time', content: og.modifiedTime });
    for (const author of list(og.authors)) meta({ property: 'article:author', content: author });
  }

  const tw = m.twitter;
  if (tw) {
    meta({ name: 'twitter:card', content: tw.card });
    meta({ name: 'twitter:title', content: tw.title });
    meta({ name: 'twitter:description', content: tw.description });
    for (const image of list(tw.images)) {
      const img = typeof image === 'string' ? { url: image } : image;
      meta({ name: 'twitter:image', content: absolute(img.url) });
      if (img.alt) meta({ name: 'twitter:image:alt', content: img.alt });
    }
  }
  if (m.icons) tags.push({ tag: 'link', attrs: { rel: 'icon', href: m.icons } });
  return tags;
}
