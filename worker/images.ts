// /_img?url=/images/x.jpg&w=640&q=75: a site image resized with Cloudflare
// Images (the IMAGES binding), in AVIF or WebP when the browser takes them.
// components/Img.tsx writes these URLs. Results are cached at the edge; if
// resizing fails, the original file is served.
import type { Env } from './index.ts';

const WIDTHS = new Set([16, 32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840]);
const SOURCE = /^\/(?!\/)[\w\-./%]+\.(?:jpe?g|png|webp|avif)$/i;

type OutputFormat = 'image/avif' | 'image/webp' | 'image/jpeg' | 'image/png';

function outputFormat(accept: string, src: string): OutputFormat {
  if (accept.includes('image/avif')) return 'image/avif';
  if (accept.includes('image/webp')) return 'image/webp';
  return /\.png$/i.test(src) ? 'image/png' : 'image/jpeg';
}

export async function handleImage(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const url = new URL(request.url);
  const src = url.searchParams.get('url') || '';
  const width = Number(url.searchParams.get('w'));
  const quality = Number(url.searchParams.get('q') || 75);
  if (!SOURCE.test(src) || src.includes('..') || !WIDTHS.has(width) || !(quality >= 1 && quality <= 100)) {
    return new Response('Invalid image request', { status: 400 });
  }

  const format = outputFormat(request.headers.get('accept') || '', src);
  const cacheKey = new Request(`${url.origin}/_img?url=${encodeURIComponent(src)}&w=${width}&q=${quality}&f=${format}`);
  const cache = (caches as unknown as { default: Cache }).default;
  const hit = await cache.match(cacheKey);
  if (hit) return hit;

  const original = () => env.ASSETS.fetch(new Request(new URL(src, url.origin)));
  const source = await original();
  if (!source.ok || !source.body) return source;

  let response: Response;
  try {
    const result = await env.IMAGES.input(source.body)
      .transform({ width, fit: 'scale-down' })
      .output({ format, quality });
    response = new Response(result.response().body, { headers: { 'Content-Type': result.contentType() } });
  } catch (error) {
    console.warn('image resize failed', src, width, String(error));
    const fallback = await original();
    return new Response(fallback.body, { status: fallback.status, headers: { 'Content-Type': fallback.headers.get('Content-Type') || 'application/octet-stream', 'Cache-Control': 'public, max-age=300' } });
  }

  response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  response.headers.set('Vary', 'Accept');
  ctx.waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}
