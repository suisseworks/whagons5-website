export const SUPPORTED_LANGS = ['es', 'en'] as const;

export type Language = (typeof SUPPORTED_LANGS)[number];

export const DEFAULT_LANG: Language = 'es';

export const HTML_LANG: Record<Language, string> = {
  es: 'es-419',
  en: 'en-US',
};

export const OPEN_GRAPH_LOCALE: Record<Language, string> = {
  es: 'es_419',
  en: 'en_US',
};

export const LANGUAGE_LABELS: Record<Language, string> = {
  es: 'Español',
  en: 'English',
};

export const ALTERNATE_LANGUAGES = {
  es: 'https://whagons.com/es',
  en: 'https://whagons.com/en',
  'x-default': 'https://whagons.com/en',
};

export function isLanguage(value: string): value is Language {
  return SUPPORTED_LANGS.some((lang) => lang === value);
}

export function localizedAlternates(path = '') {
  return Object.fromEntries(
    Object.entries(ALTERNATE_LANGUAGES).map(([locale, url]) => [
      locale,
      locale === 'x-default' ? `${url}${path}` : `${url}${path}`,
    ])
  );
}

export type CoreRoute =
  | 'home'
  | 'platform'
  | 'features'
  | 'hotels'
  | 'markets'
  | 'blog'
  | 'news'
  | 'pricing'
  | 'paradorOffer'
  | 'demo'
  | 'evaluation'
  | 'businessEvaluation';

const FULL_PAGE_ROUTES: Record<'es' | 'en', Record<CoreRoute, string>> = {
  es: {
    paradorOffer: '/es/propuestas/hotel-parador',
    pricing: '/es/planes',
    home: '/es',
    platform: '/es/plataforma',
    features: '/es/funcionalidades',
    hotels: '/es/operaciones-hoteleras',
    markets: '/es/industrias',
    blog: '/es/blog',
    news: '/es/novedades',
    demo: '/es/demo',
    evaluation: '/es/evaluacion',
    businessEvaluation: '/es/evaluacion-empresa',
  },
  en: {
    paradorOffer: '/en/proposals/hotel-parador',
    pricing: '/en/pricing',
    home: '/en',
    platform: '/en/platform',
    features: '/en/features',
    hotels: '/en/hotel-operations',
    markets: '/en/industries',
    blog: '/en/blog',
    news: '/en/whats-new',
    demo: '/en/demo',
    evaluation: '/en/evaluation',
    businessEvaluation: '/en/business-evaluation',
  },
};

export function routeFor(lang: Language, route: CoreRoute): string {
  return FULL_PAGE_ROUTES[lang][route];
}

export type LegalPageSlug =
  | 'privacy'
  | 'terms'
  | 'security'
  | 'data-retention'
  | 'subprocessors'
  | 'delete-account';

export function legalRouteFor(lang: Language, page: LegalPageSlug): string {
  return `/${lang === 'es' ? 'es' : 'en'}/${page}`;
}

export function routeKeyFromPath(pathname: string): CoreRoute | null {
  const normalized = pathname.replace(/\/$/, '') || '/';
  const pathWithoutLanguage = normalized.replace(/^\/(?:es|en)/, '') || '/';

  if (pathWithoutLanguage === '/') return 'home';
  if (pathWithoutLanguage === '/propuestas/hotel-parador' || pathWithoutLanguage === '/proposals/hotel-parador') return 'paradorOffer';
  if (pathWithoutLanguage === '/pricing' || pathWithoutLanguage === '/precios' || pathWithoutLanguage === '/planes') return 'pricing';
  if (pathWithoutLanguage === '/demo' || pathWithoutLanguage === '/handoff-scan') return 'demo';
  if (pathWithoutLanguage === '/evaluation' || pathWithoutLanguage === '/evaluacion') return 'evaluation';
  if (pathWithoutLanguage === '/business-evaluation' || pathWithoutLanguage === '/evaluacion-empresa') return 'businessEvaluation';
  if (pathWithoutLanguage === '/platform' || pathWithoutLanguage === '/plataforma') return 'platform';
  if (pathWithoutLanguage === '/features' || pathWithoutLanguage === '/funcionalidades') return 'features';
  if (pathWithoutLanguage === '/hotel-operations' || pathWithoutLanguage === '/operaciones-hoteleras') return 'hotels';
  if (pathWithoutLanguage === '/industries' || pathWithoutLanguage === '/industrias') return 'markets';
  if (pathWithoutLanguage === '/blog' || pathWithoutLanguage.startsWith('/blog/')) return 'blog';
  if (/^\/(?:whats-new|novedades)(?:\/|$)/.test(pathWithoutLanguage)) return 'news';
  return null;
}

/**
 * Whether the "What's new" section has a visible release in this language.
 * Worked out at build time (newsLangs.js); safe in client components.
 */
export function hasNews(lang: Language): boolean {
  return (process.env.NEXT_PUBLIC_NEWS_LANGS || '').split(',').includes(lang);
}

/** getStaticPaths for a page that exists in every language: /es/... and /en/... */
export function langPaths() {
  return SUPPORTED_LANGS.map((lang) => ({ params: { lang } }));
}
