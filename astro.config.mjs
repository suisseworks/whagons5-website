// whagons.com: Astro builds every page to static HTML in dist/, and the
// Worker in worker/index.js serves it on Cloudflare (redirects, forms, headers,
// image resizing). React components render to HTML at build time; only the
// ones marked client:* in a page ship JavaScript.
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import { newsLangs } from './src/lib/news-langs.mjs';

// In `astro dev` there is no Worker: /_img serves the original file, and
// /api goes to a local `wrangler dev` on port 8787 when one is running.
const devImages = {
  name: 'whagons-dev-images',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (!req.url?.startsWith('/_img?')) return next();
      const src = new URL(req.url, 'http://localhost').searchParams.get('url') || '/';
      res.statusCode = 302;
      res.setHeader('Location', src.startsWith('/') && !src.startsWith('//') ? src : '/');
      res.end();
    });
  },
};

export default defineConfig({
  site: 'https://whagons.com',
  trailingSlash: 'never',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  // MDX as the old next-mdx-remote + remark-gfm pipeline rendered it: straight
  // quotes, and code blocks left to the blog's own Pre component.
  integrations: [react(), mdx({ smartypants: false, syntaxHighlight: false })],
  devToolbar: { enabled: false },
  vite: {
    // Separate caches let several dev servers run side by side.
    cacheDir: process.env.VITE_CACHE_DIR || 'node_modules/.vite',
    plugins: [devImages],
    server: { proxy: { '/api': 'http://127.0.0.1:8787' } },
    define: {
      // Languages with a visible "What's new" release; read by hasNews().
      'process.env.NEXT_PUBLIC_NEWS_LANGS': JSON.stringify(newsLangs().join(',')),
    },
  },
});
