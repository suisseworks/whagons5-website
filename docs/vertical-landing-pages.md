# Vertical landing pages

Two standalone pages for cold-outreach traffic. Each is one Astro page with inline CSS and vanilla JS, built to a single self-contained HTML file. They don't use the site layout, have no trackers and make no external requests.

| Page | Source | Built file | Live address | Outreach domain (301) |
| --- | --- | --- | --- | --- |
| Whagons Cleaning | `src/pages/cleaning/index.astro` | `dist/cleaning/index.html` (~118 KB) | https://cleaning.whagons.com | whagonscleaning.com |
| Whagons Food Safety | `src/pages/food/index.astro` | `dist/food/index.html` (~126 KB) | https://food.whagons.com | whagonsfood.com |

Shared: `src/components/verticals/Wordmark.astro` (the official wordmark SVG).

## Editing prices and routing

Each page has a `const CONFIG = { ... }` block in an inline `<script>`. Search the page for `CONFIG`. Prices, plan limits, contact email, optional `bookingUrl` and optional `webhookUrl` live there. The pricing cards, fit checker and email drafts all read from it.

- `bookingUrl`: when set, the fit checker shows a "Book a call / walkthrough" button.
- `webhookUrl`: when set, the fit checker shows a "Send inquiry" button that POSTs JSON (plan, numbers, optional name and company, and the email text).

## Language

The English copy is in the markup. Spanish copy is in the `ES` object in the page script, and the demo and fit-checker strings are in `T.en` / `T.es`. The EN/ES toggle switches everything on the client. The choice is remembered in `localStorage` and in `?lang=es`.

## Design and product screens

The pages follow the whagons.com look: dark hero, Instrument Sans headlines, JetBrains Mono labels, cream sections, and product screens built in HTML with Inter (the same approach the main site uses). Cleaning uses teal (#0F766E) and food uses cobalt (#1D4ED8) as the accent; the `:root` line at the top of each page's style block sets them.

- Fonts are self-hosted in `public/verticals/fonts/` (same files as whagons.com). No CDN.
- The hero board and the 4-step demo are HTML, so they stay sharp at any size and switch language with the rest of the page. Demo strings live in the `Object.assign(T.en, ...)` and `Object.assign(T.es, ...)` blocks; the demo itself is `renderDemo()`.
- The cleaning page also shows one real screenshot of the shipped California module: `public/verticals/cleaning-ab1978-crop.webp`.
- Everything in the demos is labeled as an illustrative example with fictional people and sites.

The Worker that serves cleaning.whagons.com and food.whagons.com today (`whagons-vertical-landings`) needs to serve `public/verticals/` (fonts and the screenshot) next to the pages when it is redeployed from this branch.

## Serving on the subdomains (not done yet)

The Worker in the Astro migration redirects every path without a language prefix to `/en/...` or `/es/...`, so `/cleaning` would end up at a 404. The subdomains need a host rule in `worker/routing.ts`, placed before the hospitality check in `redirectFor`. Suggested rule:

```ts
// cleaning.whagons.com and food.whagons.com each serve one standalone page at their root.
const vertical = (request.headers.get('host') || url.host).match(/^(cleaning|food)\./i)?.[1]?.toLowerCase();
if (vertical) {
  if (pathname === '/' || pathname === '/index.html') return { serve: `/${vertical}/index.html` };
  return { response: new Response(null, { status: 307, headers: { Location: `https://${vertical}.whagons.com/${url.search}` } }) };
}
// On whagons.com itself, send the bare paths to the subdomains.
if (pathname === '/cleaning' || pathname === '/food') {
  return { response: new Response(null, { status: 308, headers: { Location: `https://${pathname.slice(1)}.whagons.com/${url.search}` } }) };
}
```

Also still needed, and outside this repo: DNS and Worker routes for the two subdomains, and the 301 forwards from the outreach domains.

## QA performed

These checks ran in headless Chromium against the built files (`astro build`, Astro 7.5.2):

- No horizontal overflow at 375, 390, 768, 1280 and 1440 px, in English and Spanish
- No console errors, and no requests outside the page
- Demo: every step, focus moving to the next action, `aria-live` updates, the dialog opening on the last step, Escape closing it with focus returned to the demo, restart from the panel and from the dialog, and print styles that show only the dialog
- Fit checker: validation errors, the qualifying plan, the California or framework variant, the custom-quote branch, the pre-filled `mailto:` link, and copy to clipboard
- Language: switches all copy, the demo, the fit result and the email draft, and is remembered on reload. `?lang=en` overrides the saved choice.
