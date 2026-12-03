import type { Metadata } from 'next';
import LegalPage from '../../components/LegalPage';
import { Language } from '../../lib/i18n';
import { dataRetentionContent } from '../../lib/legal';

const SUPPORTED_LANGS = ['es', 'en'] as const;

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const lang = (SUPPORTED_LANGS.includes(params.lang as any) ? params.lang : 'es') as Language;

  const meta: Record<Language, Metadata> = {
    es: {
      title: 'Política de Retención de Datos',
      description:
        'Cuánto tiempo guarda Whagons cada tipo de dato de la plataforma y si lo elimina un proceso automático, una solicitud o un control previsto.',
      alternates: {
        canonical: 'https://whagons.com/es/data-retention',
        languages: { en: 'https://whagons.com/en/data-retention', es: 'https://whagons.com/es/data-retention' },
      },
    },
    en: {
      title: 'Data Retention Policy',
      description:
        'How long Whagons keeps each kind of platform data, and whether a scheduled job, a request or a planned control removes it.',
      alternates: {
        canonical: 'https://whagons.com/en/data-retention',
        languages: { en: 'https://whagons.com/en/data-retention', es: 'https://whagons.com/es/data-retention' },
      },
    },
  };

  const selected = meta[lang];
  const title = selected.title as string;
  const description = selected.description as string;
  const url = `https://whagons.com/${lang}/data-retention`;
  const imageAlt = lang === 'es' ? 'Áreas de huéspedes de un hotel al atardecer' : 'Hotel guest areas at sunset';

  return {
    ...selected,
    openGraph: {
      title,
      description,
      url,
      locale: lang === 'es' ? 'es_419' : 'en_US',
      type: 'website',
      images: [{ url: '/images/industries/hoteleria.jpg', width: 800, height: 533, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: '/images/industries/hoteleria.jpg', alt: imageAlt }],
    },
  };
}

export default async function DataRetentionPage(props: PageProps) {
  const params = await props.params;
  const lang = (SUPPORTED_LANGS.includes(params.lang as any) ? params.lang : 'es') as Language;

  return <LegalPage lang={lang} content={dataRetentionContent[lang]} />;
}
