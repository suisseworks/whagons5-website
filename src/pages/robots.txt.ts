// /robots.txt: everything may be crawled; points at the sitemap.
import type { APIRoute } from 'astro';

export const GET: APIRoute = () =>
  new Response('User-Agent: *\nAllow: /\n\nSitemap: https://whagons.com/sitemap.xml\n', {
    headers: { 'Content-Type': 'text/plain' },
  });
