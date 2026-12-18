// Response headers from next.config.js headers(), plus cache rules for the
// files Astro writes with content hashes.

const CRONUS_CSP = "default-src 'self'; script-src 'self' 'sha256-SvAsvEhfxgF1Xxjt3OVr6KB8ut/IasvaUH4icQhMMMY=' https://www.googletagmanager.com https://challenges.cloudflare.com https://static.cloudflareinsights.com; style-src 'self'; img-src 'self' data: https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; font-src 'self'; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://cloudflareinsights.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests";

const IMMUTABLE = 'public, max-age=31536000, immutable';
// Blog and home animations. With max-age=0, Cloudflare revalidates every
// request and answers range requests with the whole file, and Safari on iOS
// will not play video without 206 responses.
const MEDIA = 'public, max-age=86400, stale-while-revalidate=604800';

export function withHeaders(response: Response, pathname: string): Response {
  const res = new Response(response.body, response);
  const h = res.headers;
  h.set('X-Content-Type-Options', 'nosniff');
  h.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  h.set('X-Frame-Options', 'DENY');
  h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

  if (pathname.endsWith('/rss.xml')) h.set('Content-Type', 'application/rss+xml; charset=utf-8');

  if (/^\/_astro\//.test(pathname)) h.set('Cache-Control', IMMUTABLE);
  else if (/^\/fonts\//.test(pathname)) h.set('Cache-Control', 'public, max-age=604800');
  else if (/^\/media\//.test(pathname) || /^\/clients\/[^/]+\/video\//.test(pathname)) h.set('Cache-Control', MEDIA);

  // Cronus client site: its own build's policy; a review copy, so not indexed.
  if (/^\/clients\/cronus2(?:\/|$)/.test(pathname)) {
    h.set('Content-Security-Policy', CRONUS_CSP);
    h.set('X-Robots-Tag', 'noindex');
    if (/^\/clients\/cronus2\/(?:css|js|fonts)\//.test(pathname)) h.set('Cache-Control', IMMUTABLE);
  }
  // Astro build output in client sites; file names are content-hashed.
  if (/^\/clients\/[^/]+\/_astro\//.test(pathname)) h.set('Cache-Control', IMMUTABLE);
  return res;
}
