import { translations } from '../../lib/i18n';
import type { Language } from '../../lib/locales';

// The i18n strings the demo form (DemoSection) and the contact band
// (ContactSection) read. Pages pick them at build time and hand them to the
// form's island, so the browser does not download every translation.
const KEYS = [
  'demoPerks', 'demoSub', 'demoSubmit', 'demoNote', 'demoSuccessEyebrow', 'demoSuccess', 'demoError',
  'demoNameLabel', 'demoNamePlaceholder', 'demoCompanyLabel', 'demoCompanyPlaceholder',
  'demoEmailLabel', 'demoEmailPlaceholder', 'demoPhoneLabel', 'demoPhonePlaceholder',
  'demoIndustryLabel', 'briefIndustryPlaceholder', 'industryOptions', 'demoTeamSizeLabel', 'teamSizeOptions',
  'contactTitle1', 'contactTitle2', 'contactEmail',
] as const;

type Strings = (typeof translations)['es' | 'en'];
export type FormStrings = { [K in (typeof KEYS)[number]]: Strings[K] };

export function formStrings(lang: Language): FormStrings {
  const t = translations[lang];
  return Object.fromEntries(KEYS.map((key) => [key, t[key]])) as FormStrings;
}
