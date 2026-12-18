'use client';

import type { Language } from '../../lib/locales';
import { BUSINESS_EVALUATION_SOURCE, FREE_EVALUATION_SOURCE, businessEvaluation, freeEvaluation } from '../../lib/free-evaluation';
import DemoSection from '../DemoSection';
import ContactSection from '../ContactSection';
import type { FormStrings } from './strings';

// The demo form, worded for a free evaluation (hotel or any business) and
// tagged so the team's notification email says which one was requested.
// `strings` comes from formStrings(lang).
export default function EvaluationPageClient({ lang, strings, variant = 'hotel' }: { lang: Language; strings: FormStrings; variant?: 'hotel' | 'business' }) {
  const copy = variant === 'business' ? businessEvaluation[lang] : freeEvaluation[lang];
  const t = {
    ...strings,
    demoPerks: copy.perks,
    demoSub: copy.formIntro,
    demoSubmit: copy.cta,
    demoNote: copy.note,
    demoSuccessEyebrow: copy.successEyebrow,
    demoSuccess: copy.success,
  };

  return (
    <main className="pg">
      <DemoSection
        t={t}
        language={lang}
        source={variant === 'business' ? BUSINESS_EVALUATION_SOURCE : FREE_EVALUATION_SOURCE}
        intro={{ eyebrow: copy.eyebrow, title: copy.title, description: copy.lead }}
      />
      <ContactSection t={t} language={lang} />
    </main>
  );
}
