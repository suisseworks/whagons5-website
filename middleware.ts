import { NextRequest, NextResponse } from 'next/server';
import { hospitalityDestination, isHospitalityHost } from './app/lib/hospitality-host';

const BRIEF_PDF_PATH = '/9af3877fd2b65a3c/whagons-brief-2026.pdf';

function redirect(request: NextRequest, pathname: string, status = 308) {
  const destination = request.nextUrl.clone();
  destination.pathname = pathname;
  return NextResponse.redirect(destination, status);
}

// The Cronus client site's pages (from next.config.js). Unknown page paths under
// it get its branded 404 page instead of the Whagons one.
const CRONUS2 = '/clients/cronus2';
const CRONUS2_PAGES = process.env.CRONUS2_PAGES ? new Set(process.env.CRONUS2_PAGES.split('|')) : null;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (CRONUS2_PAGES && (pathname === CRONUS2 || pathname.startsWith(`${CRONUS2}/`))) {
    const page = pathname.slice(CRONUS2.length).replace(/\/$/, '');
    if (!/\.[^/]+$/.test(page) && !CRONUS2_PAGES.has(page)) {
      return NextResponse.rewrite(new URL('/api/client-not-found/cronus2', request.url));
    }
    return NextResponse.next();
  }
  if (/^\/(?:es|en|pt|de|it)\//.test(pathname) && pathname.endsWith(BRIEF_PDF_PATH)) {
    return NextResponse.rewrite(new URL(BRIEF_PDF_PATH, request.url));
  }
  if (pathname === BRIEF_PDF_PATH || /\.[^/]+$/.test(pathname) ||
      /^\/(?:_next|api|images|media|clients)(?:\/|$)/.test(pathname)) return NextResponse.next();

  // hospitality.whagons.com shows the hotel page and nothing else: its root
  // opens the page in the visitor's language, and any other page goes to the
  // same path on whagons.com. Temporary redirects, so the rule can change.
  if (isHospitalityHost(request.headers.get('x-forwarded-host') || request.headers.get('host'))) {
    const destination = hospitalityDestination(pathname, detectLanguage(request));
    if (destination === null) return NextResponse.next();
    if (destination.startsWith('/')) {
      const response = redirect(request, destination, 307);
      if (pathname === '/') response.headers.set('Vary', 'Accept-Language, Cookie');
      return response;
    }
    return NextResponse.redirect(new URL(`${destination}${request.nextUrl.search}`), 307);
  }

  // Retired locales move directly to equivalent English pages, retaining queries.
  const retired = pathname.match(/^\/(pt|de|it)(\/.*)?$/);
  if (retired) {
    const suffix = (retired[2] || '').replace(/\/$/, '');
    const equivalents: Record<string, string> = {
      '': '', '/hospitality': '', '/plataforma': '/platform',
      '/funcionalidades': '/features', '/operaciones-hoteleras': '/hotel-operations',
      '/industrias': '/industries', '/hospitality/handoff-scan': '/handoff-scan',
      '/account-deletion': '/delete-account', '/eliminar-cuenta': '/delete-account',
    };
    return redirect(request, `/en${equivalents[suffix] ?? suffix}`);
  }

  const legacy: Record<string, string> = {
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
  if (legacy[pathname]) return redirect(request, legacy[pathname]);
  if (/^\/(es|en)(\/|$)/.test(pathname)) return NextResponse.next();

  // Explicit /es and /en URLs never redirect. Only language-less URLs pick a
  // language: saved preference, then device language, then visitor country.
  const lang = detectLanguage(request);
  const normalizedPath = pathname.replace(/\/$/, '') || '/';
  const aliased = normalizedPath === '/account-deletion' || normalizedPath === '/eliminar-cuenta'
    ? '/delete-account'
    : pathname;
  const response = redirect(request, aliased === '/' ? `/${lang}` : `/${lang}${aliased}`, 307);
  // The redirect depends on these request headers; keep CDN caches per-visitor.
  response.headers.set('Vary', 'Accept-Language, Cookie');
  return response;
}

// Countries where Spanish is the primary language. Used only when the device
// language is neither Spanish nor English.
const SPANISH_COUNTRIES = new Set([
  'AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'ES', 'GQ', 'GT', 'HN',
  'MX', 'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE',
]);

function detectLanguage(request: NextRequest): 'es' | 'en' {
  // 1. A language the visitor chose in the nav (cookie set by NavBar, 1 year).
  const saved = request.cookies.get('whagons-lang')?.value;
  if (saved === 'es' || saved === 'en') return saved;

  // 2. Device / browser language, in the order the browser prefers it.
  const accept = request.headers.get('accept-language') || '';
  for (const part of accept.split(',')) {
    const tag = part.split(';')[0].trim().toLowerCase();
    if (!tag) continue;
    if (tag.startsWith('es')) return 'es';
    if (tag.startsWith('en')) return 'en';
  }

  // 3. Visitor country from the CDN (Cloudflare) or reverse proxy.
  const country = (
    request.headers.get('cf-ipcountry') ||
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('x-country-code') ||
    ''
  ).toUpperCase();
  if (country && country !== 'XX' && country !== 'T1') {
    return SPANISH_COUNTRIES.has(country) ? 'es' : 'en';
  }

  // 4. Stable fallback for crawlers and unknown clients.
  return 'es';
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|favicon.svg|whagons.svg|images/|media/).*)'],
};
