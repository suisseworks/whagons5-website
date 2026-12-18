// Redirects for whagons.com, ported from the Next.js middleware, next.config.js
// and the alias pages. `redirectFor` returns a redirect Response, a path to
// serve in place of the requested one, or null to serve the request as it is.
import { hospitalityDestination, isHospitalityHost } from '../src/lib/hospitality-host.ts';

export const BRIEF_PDF_PATH = '/9af3877fd2b65a3c/whagons-brief-2026.pdf';

type Lang = 'es' | 'en';

function redirect(url: URL, pathname: string, status = 308, vary = false): Response {
  const destination = new URL(url);
  destination.pathname = pathname;
  const response = new Response(null, { status, headers: { Location: destination.toString() } });
  // The redirect depends on these request headers; keep CDN caches per visitor.
  if (vary) response.headers.set('Vary', 'Accept-Language, Cookie');
  return response;
}

// From next.config.js redirects(). The query string is kept.
const CONFIG_REDIRECTS: Record<string, { to: string; permanent: boolean }> = {
  '/las-vegas': { to: 'https://pageup.whagons.com/01a15986-6781-7777-a282-5fa5a463dd75', permanent: false },
  // The pilot waitlist was retired; its URLs go to the demo in the same language.
  '/en/pilot': { to: '/en/demo', permanent: true },
  '/es/piloto': { to: '/es/demo', permanent: true },
  '/en/piloto': { to: '/en/demo', permanent: true },
  '/es/pilot': { to: '/es/demo', permanent: true },
  // Account deletion aliases.
  '/en/account-deletion': { to: '/en/delete-account', permanent: true },
  '/es/account-deletion': { to: '/es/delete-account', permanent: true },
  '/en/eliminar-cuenta': { to: '/en/delete-account', permanent: true },
  '/es/eliminar-cuenta': { to: '/es/delete-account', permanent: true },
};

// The middleware's legacy table (permanent).
const LEGACY: Record<string, string> = {
  '/en/hospitality': '/en',
  '/en/hospitality/handoff-scan': '/en/handoff-scan',
  '/en/plataforma': '/en/platform',
  '/en/industrias': '/en/industries',
  '/demow5': '/es/demo',
  '/what-is-whagons': '/es',
  // The Hotel Operations Score assessment was retired.
  '/es/hotel-operations-score': '/es',
  '/en/hotel-operations-score': '/en',
};

// Pages that exist in one language under that language's slug. Opening the
// other language's slug goes to the right one (temporary, as the alias pages did).
const SLUGS: [es: string, en: string][] = [
  ['/planes', '/pricing'],
  ['/plataforma', '/platform'],
  ['/industrias', '/industries'],
  ['/operaciones-hoteleras', '/hotel-operations'],
  ['/funcionalidades', '/features'],
  ['/evaluacion', '/evaluation'],
  ['/evaluacion-empresa', '/business-evaluation'],
  ['/novedades', '/whats-new'],
  ['/propuestas/hotel-parador', '/proposals/hotel-parador'],
];
const ALIASES: Record<string, string> = {
  '/es/hospitality': '/es',
  '/es/hospitality/handoff-scan': '/es',
  '/es/handoff-scan': '/es/demo',
};
for (const [es, en] of SLUGS) {
  ALIASES[`/en${es}`] = `/en${en}`;
  ALIASES[`/es${en}`] = `/es${es}`;
}
ALIASES['/es/precios'] = '/es/planes';
ALIASES['/en/precios'] = '/en/pricing';

// Retired locales move directly to equivalent English pages, retaining queries.
const RETIRED_EQUIVALENTS: Record<string, string> = {
  '': '', '/hospitality': '', '/plataforma': '/platform',
  '/funcionalidades': '/features', '/operaciones-hoteleras': '/hotel-operations',
  '/industrias': '/industries', '/hospitality/handoff-scan': '/handoff-scan',
  '/account-deletion': '/delete-account', '/eliminar-cuenta': '/delete-account',
};

// Countries where Spanish is the primary language. Used only when the device
// language is neither Spanish nor English.
const SPANISH_COUNTRIES = new Set([
  'AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'ES', 'GQ', 'GT', 'HN',
  'MX', 'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE',
]);

function cookie(request: Request, name: string): string | undefined {
  for (const part of (request.headers.get('cookie') || '').split(';')) {
    const [key, ...value] = part.trim().split('=');
    if (key === name) return decodeURIComponent(value.join('='));
  }
  return undefined;
}

export function detectLanguage(request: Request): Lang {
  // 1. A language the visitor chose in the nav (cookie set by the header, 1 year).
  const saved = cookie(request, 'whagons-lang');
  if (saved === 'es' || saved === 'en') return saved;

  // 2. Device / browser language, in the order the browser prefers it.
  for (const part of (request.headers.get('accept-language') || '').split(',')) {
    const tag = part.split(';')[0].trim().toLowerCase();
    if (!tag) continue;
    if (tag.startsWith('es')) return 'es';
    if (tag.startsWith('en')) return 'en';
  }

  // 3. Visitor country from Cloudflare.
  const country = (request.headers.get('cf-ipcountry') || '').toUpperCase();
  if (country && country !== 'XX' && country !== 'T1') return SPANISH_COUNTRIES.has(country) ? 'es' : 'en';

  // 4. Stable fallback for crawlers and unknown clients.
  return 'es';
}

/** Files and endpoints: never redirected by language. */
export function isFilePath(pathname: string): boolean {
  return pathname === BRIEF_PDF_PATH || /\.[^/]+$/.test(pathname) ||
    /^\/(?:_astro|_img|api|images|media|clients|fonts)(?:\/|$)/.test(pathname);
}

export type Routing = { response: Response } | { serve: string } | null;

export function redirectFor(request: Request): Routing {
  const url = new URL(request.url);
  const { pathname } = url;

  const configured = CONFIG_REDIRECTS[pathname];
  if (configured) {
    const status = configured.permanent ? 308 : 307;
    const target = new URL(configured.to, url);
    target.search = url.search;
    return { response: new Response(null, { status, headers: { Location: target.toString() } }) };
  }

  // The brief PDF is also linked under a language prefix.
  if (/^\/(?:es|en|pt|de|it)\//.test(pathname) && pathname.endsWith(BRIEF_PDF_PATH)) return { serve: BRIEF_PDF_PATH };
  if (isFilePath(pathname)) return null;

  // hospitality.whagons.com shows the hotel page and nothing else: its root
  // opens the page in the visitor's language, and any other page goes to the
  // same path on whagons.com. Temporary redirects, so the rule can change.
  if (isHospitalityHost(request.headers.get('host') || url.host)) {
    const destination = hospitalityDestination(pathname, detectLanguage(request));
    if (destination === null) return null;
    if (destination.startsWith('/')) return { response: redirect(url, destination, 307, pathname === '/') };
    return { response: new Response(null, { status: 307, headers: { Location: `${destination}${url.search}` } }) };
  }

  const retired = pathname.match(/^\/(pt|de|it)(\/.*)?$/);
  if (retired) {
    const suffix = (retired[2] || '').replace(/\/$/, '');
    return { response: redirect(url, `/en${RETIRED_EQUIVALENTS[suffix] ?? suffix}`) };
  }

  if (LEGACY[pathname]) return { response: redirect(url, LEGACY[pathname]) };

  const trimmed = pathname.replace(/\/+$/, '') || '/';
  if (ALIASES[trimmed]) return { response: redirect(url, ALIASES[trimmed], 307) };
  if (/^\/(es|en)(\/|$)/.test(pathname)) return null;

  // Explicit /es and /en URLs never redirect. Only language-less URLs pick a
  // language: saved preference, then device language, then visitor country.
  const lang = detectLanguage(request);
  const aliased = trimmed === '/account-deletion' || trimmed === '/eliminar-cuenta' ? '/delete-account' : pathname;
  return { response: redirect(url, aliased === '/' ? `/${lang}` : `/${lang}${aliased}`, 307, true) };
}
