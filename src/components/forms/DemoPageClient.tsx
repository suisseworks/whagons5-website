'use client';

import { demoOffer } from '../../lib/demo-offer';
import type { Language } from '../../lib/locales';
import DemoSection from '../DemoSection';
import ContactSection from '../ContactSection';
import type { FormStrings } from './strings';

/** The demo page's form and contact band; `strings` comes from formStrings(lang). */
export default function DemoPageClient({ lang, strings }: { lang: Language; strings: FormStrings }) {
  const offer = demoOffer[lang];
  const t = { ...strings, demoSubmit: offer.cta, demoSub: offer.deliverable };

  return (
    <main className="pg">
      <DemoSection t={t} language={lang} />
      <ContactSection t={t} language={lang} />
    </main>
  );
}
