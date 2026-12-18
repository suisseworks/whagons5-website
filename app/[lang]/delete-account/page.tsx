import type { Metadata } from 'next';
import DeleteAccountHelper from '../../components/DeleteAccountHelper';
import LegalPage from '../../components/LegalPage';
import { Language } from '../../lib/i18n';
import { deleteAccountContent } from '../../lib/legal';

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
      title: 'Eliminar tu cuenta de Whagons 5',
      description:
        'Cómo solicitar la eliminación de tu cuenta de Whagons 5 (com.whagons.v5, Whagons Systems LLC), qué datos se eliminan, qué registros pueden conservarse y el plazo de respuesta.',
      alternates: {
        canonical: 'https://whagons.com/es/delete-account',
        languages: { en: 'https://whagons.com/en/delete-account', es: 'https://whagons.com/es/delete-account' },
      },
    },
    en: {
      title: 'Delete Your Whagons 5 Account',
      description:
        'How to request deletion of your Whagons 5 account (com.whagons.v5, Whagons Systems LLC), what data is deleted, what organization records may be retained, and processing timeframes.',
      alternates: {
        canonical: 'https://whagons.com/en/delete-account',
        languages: { en: 'https://whagons.com/en/delete-account', es: 'https://whagons.com/es/delete-account' },
      },
    },
  };

  const selected = meta[lang];
  const title = selected.title as string;
  const description = selected.description as string;
  const url = `https://whagons.com/${lang}/delete-account`;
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

export default async function DeleteAccountPage(props: PageProps) {
  const params = await props.params;
  const lang = (SUPPORTED_LANGS.includes(params.lang as any) ? params.lang : 'es') as Language;

  return (
    <LegalPage
      lang={lang}
      content={deleteAccountContent[lang]}
      beforeProse={<DeleteAccountHelper lang={lang} />}
    />
  );
}
