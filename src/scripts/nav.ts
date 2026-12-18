// Header behaviour for components/site/Nav.astro: the slide-in menu below
// 1231px (focus kept inside, Escape closes), the clear-over-photo bar that
// turns solid on scroll, and the language picker.
const nav = document.querySelector<HTMLElement>('[data-site-nav]');

if (nav) {
  const toggle = nav.querySelector<HTMLButtonElement>('[data-nav-toggle]')!;
  const scrim = nav.querySelector<HTMLButtonElement>('[data-nav-scrim]')!;
  const panel = nav.querySelector<HTMLElement>('[data-nav-panel]')!;
  const language = nav.querySelector<HTMLSelectElement>('[data-nav-language]');
  const darkHero = nav.hasAttribute('data-dark-hero');
  let open = false;
  let atTop = true;
  let previousOverflow = '';

  const paint = () => nav.classList.toggle('nav-on-photo', darkHero && atTop && !open);

  const focusables = () => Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), select:not([disabled])'));

  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      return;
    }
    const items = focusables();
    if (event.key !== 'Tab' || items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  function setOpen(next: boolean) {
    if (next === open) return;
    open = next;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelectorAll('.hamburger-line').forEach((line) => line.classList.toggle('open', open));
    scrim.classList.toggle('is-open', open);
    scrim.tabIndex = open ? 0 : -1;
    panel.classList.toggle('nav-open', open);
    paint();
    if (open) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => focusables()[0]?.focus());
      window.addEventListener('keydown', onKey);
    } else {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
      requestAnimationFrame(() => toggle.focus());
    }
  }

  toggle.addEventListener('click', () => setOpen(!open));
  scrim.addEventListener('click', () => setOpen(false));
  panel.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) setOpen(false);
  });
  window.matchMedia('(min-width: 1231px)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });

  if (darkHero) {
    const onScroll = () => {
      const next = window.scrollY < 24;
      if (next !== atTop) {
        atTop = next;
        paint();
      }
    };
    onScroll();
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  language?.addEventListener('change', () => {
    const option = language.selectedOptions[0];
    const next = option.value;
    document.cookie = `whagons-lang=${next}; path=/; max-age=31536000; samesite=lax`;
    let href = option.dataset.href || `/${next}`;
    if (language.hasAttribute('data-use-alternate')) {
      const alternate = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${next}"]`);
      if (alternate?.href) {
        try { href = new URL(alternate.href).pathname; } catch { /* keep the route default */ }
      }
    }
    window.location.assign(href);
  });
}
