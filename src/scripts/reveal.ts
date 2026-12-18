// Adds `is-in` to every [data-reveal] element once it scrolls into view;
// [data-reveal-kids] does the same for a section whose children rise in.
// The boot script in layouts/Base.astro shows everything if this never runs.
declare global {
  interface Window { __whReveal?: boolean }
}

window.__whReveal = true;
const root = document.documentElement;

if (!('IntersectionObserver' in window)) {
  root.classList.add('no-reveal');
} else {
  const seen = new WeakSet<Element>();
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  const scan = () => {
    document.querySelectorAll('[data-reveal]:not(.is-in), [data-reveal-kids]:not(.is-in)').forEach((el) => {
      // Inside an island React has not hydrated yet: wait, so the class is not
      // added to server HTML React is about to compare against.
      if (seen.has(el) || el.closest('astro-island[ssr]')) return;
      seen.add(el);
      io.observe(el);
    });
  };
  scan();
  // Islands (client:visible) can mount new content later.
  // Astro removes the island's ssr attribute once it has hydrated.
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['ssr'] });
}

export {};
