import type { Metadata } from 'next';
import LegalPage from '../../components/LegalPage';
import { Language } from '../../lib/i18n';
import { subprocessorsContent } from '../../lib/legal';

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
      title: 'Subencargados del tratamiento',
      description:
        'Los servicios externos que reciben datos de Whagons: qué hace cada uno, qué datos recibe y dónde está.',
      alternates: {
        canonical: 'https://whagons.com/es/subprocessors',
        languages: { en: 'https://whagons.com/en/subprocessors', es: 'https://whagons.com/es/subprocessors' },
      },
    },
    en: {
      title: 'Subprocessors',
      description:
        'The outside services that receive Whagons data: what each one does, what data it receives and where it is.',
      alternates: {
        canonical: 'https://whagons.com/en/subprocessors',
        languages: { en: 'https://whagons.com/en/subprocessors', es: 'https://whagons.com/es/subprocessors' },
      },
    },
  };

  const selected = meta[lang];
  const title = selected.title as string;
  const description = selected.description as string;
  const url = `https://whagons.com/${lang}/subprocessors`;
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

export default async function SubprocessorsPage(props: PageProps) {
  const params = await props.params;
  const lang = (SUPPORTED_LANGS.includes(params.lang as any) ? params.lang : 'es') as Language;

  return <LegalPage lang={lang} content={subprocessorsContent[lang]} />;
}
