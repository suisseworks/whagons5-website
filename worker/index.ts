// whagons.com on Cloudflare Workers. The pages are static files Astro builds
// into dist/ (served through the ASSETS binding); this Worker sits in front of
// them for redirects, the form endpoints, image resizing and response headers.
import { redirectFor } from './routing.ts';
import { withHeaders } from './headers.ts';
import { handleImage } from './images.ts';
import * as flodesk from './api/flodesk.ts';
import * as hospitalityScan from './api/hospitality-scan.ts';
import * as geo from './api/geo.ts';
import * as cronusContact from './api/cronus-contact.ts';
import * as cronusCareers from './api/cronus-careers.ts';
import * as cronusChecklist from './api/cronus-checklist.ts';

export interface Env {
  ASSETS: Fetcher;
  IMAGES: ImagesBinding;
}

type Handler = (request: Request) => Response | Promise<Response>;
type Route = { GET?: Handler; POST?: Handler };

const API: Record<string, Route> = {
  '/api/flodesk': flodesk,
  '/api/hospitality-scan': hospitalityScan,
  '/api/geo': geo,
  '/api/cronus-contact': cronusContact,
  '/api/cronus-careers': cronusCareers,
  '/api/cronus-checklist': cronusChecklist,
};

async function api(request: Request, pathname: string): Promise<Response> {
  const route = API[pathname.replace(/\/$/, '')];
  if (!route) return Response.json({ error: 'NOT_FOUND' }, { status: 404 });
  const method = request.method === 'HEAD' ? 'GET' : request.method;
  const handler = route[method as keyof Route];
  if (!handler) {
    const allow = Object.keys(route).join(', ');
    return new Response(null, { status: 405, headers: { Allow: allow } });
  }
  return handler(request);
}

// A missing page under /es or /en gets that language's 404 page; anything
// else gets the nearest 404.html (client sites have their own).
async function notFound(request: Request, env: Env, response: Response, pathname: string): Promise<Response> {
  const lang = pathname.match(/^\/(es|en)(?:\/|$)/)?.[1];
  if (!lang) return response;
  const page = await env.ASSETS.fetch(new Request(new URL(`/${lang}/404`, request.url)));
  if (!page.ok) return response;
  return new Response(page.body, { status: 404, headers: page.headers });
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname.startsWith('/api/')) return withHeaders(await api(request, pathname), pathname);
    if (pathname === '/_img') return withHeaders(await handleImage(request, env, ctx), pathname);

    const routing = redirectFor(request);
    if (routing && 'response' in routing) return withHeaders(routing.response, pathname);

    const assetRequest = routing && 'serve' in routing
      ? new Request(new URL(routing.serve, url), request)
      : request;
    let response = await env.ASSETS.fetch(assetRequest);
    if (response.status === 404) response = await notFound(request, env, response, pathname);
    return withHeaders(response, pathname);
  },
} satisfies ExportedHandler<Env>;
