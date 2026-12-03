import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import localFont from 'next/font/local';
import {
  ALTERNATE_LANGUAGES,
  HTML_LANG,
  Language,
  SUPPORTED_LANGS,
  isLanguage,
} from '../lib/locales';
import NavBar from '../components/NavBar';
import FooterBar from '../components/FooterBar';
import RevealObserver from '../components/RevealObserver';
import Rufo from '../components/rufo/Rufo';
import '../globals.css';
import '../styles/pages.css';

// Fonts are self-hosted (latin subset, variable weight) so builds never depend
// on reaching Google Fonts.
const instrumentSans = localFont({
  src: '../fonts/instrument-sans-latin.woff2',
  weight: '400 700',
  variable: '--font-sans',
  display: 'swap',
});

// Labels in the blog and small captions elsewhere.
const jetBrainsMono = localFont({
  src: '../fonts/jetbrains-mono-latin.woff2',
  weight: '400 500',
  variable: '--font-mono',
  display: 'swap',
});

// Runs before first paint so [data-reveal] content can start hidden without a
// flash. If the reveal observer has not started within three seconds (script
// blocked or failed), everything is shown instead.
const REVEAL_BOOT = `(function(d){d.classList.add('js');setTimeout(function(){if(!window.__whReveal)d.classList.add('no-reveal')},3000)})(document.documentElement);`;

// Notes where the mouse is from the first paint. When the page loads under a
// cursor that does not move, the browser says where it is only once, before
// the app's code runs; Rufo reads it from here (see components/rufo/Rufo.tsx).
const CURSOR_BOOT = `(function(w){function f(e){if(!e.pointerType||e.pointerType==='mouse')w.__whCursor={x:e.clientX,y:e.clientY}}w.addEventListener('pointerover',f,{passive:true,capture:true});w.addEventListener('pointermove',f,{passive:true,capture:true})})(window);`;

interface LangLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

const metadataByLang: Record<Language, Metadata> = {
  es: {
    title: {
      default: 'Whagons — Software de Operaciones Hoteleras',
      template: '%s | Whagons',
    },
    description: 'Conecta solicitudes de huéspedes, habitaciones, mantenimiento, inspecciones y turnos en una plataforma de operaciones hoteleras con responsables, plazos y evidencia.',
    icons: '/favicon.svg',
    openGraph: {
      title: 'Whagons — Cada entrega operativa del hotel bajo control',
      description: 'Coordina solicitudes, habitaciones, mantenimiento e inspecciones entre equipos, turnos y propiedades.',
      url: 'https://whagons.com/es',
      siteName: 'Whagons',
      type: 'website',
      locale: 'es_419',
      images: ['/images/industries/hoteleria.jpg'],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Whagons — Operaciones hoteleras bajo control',
      description: 'Haz visible cada responsable, plazo, escalamiento y cierre en la operación del hotel.',
      images: ['/images/industries/hoteleria.jpg'],
    },
    keywords: [
      'software de operaciones hoteleras',
      'software para hoteles',
      'gestión de solicitudes de huéspedes',
      'mantenimiento hotelero',
      'alistamiento de habitaciones',
      'gestión de turnos hoteleros',
      'inspecciones hoteleras',
      'automatización de procesos hoteleros',
    ],
    alternates: {
      canonical: 'https://whagons.com/es',
      languages: ALTERNATE_LANGUAGES,
    },
  },
  en: {
    title: {
      default: 'Whagons — Hotel Operations Software',
      template: '%s | Whagons',
    },
    description: 'Connect guest requests, room readiness, maintenance, inspections, and shifts in one hotel operations platform with owners, due times, escalation, and evidence.',
    icons: '/favicon.svg',
    openGraph: {
      title: 'Whagons — Every Hotel Handoff Under Control',
      description: 'Coordinate guest requests, rooms, maintenance, and inspections across teams, shifts, and properties.',
      url: 'https://whagons.com/en',
      siteName: 'Whagons',
      type: 'website',
      locale: 'en_US',
      images: ['/images/industries/hoteleria.jpg'],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Whagons — Hotel Operations Under Control',
      description: 'Make every owner, due time, escalation, and verified completion visible.',
      images: ['/images/industries/hoteleria.jpg'],
    },
    keywords: [
      'hotel operations software',
      'hotel workflow software',
      'hotel handoff management',
      'hotel maintenance workflow',
      'hotel shift handoff',
      'hotel task escalation',
      'room readiness workflow',
      'hotel inspections software',
    ],
    alternates: {
      canonical: 'https://whagons.com/en',
      languages: ALTERNATE_LANGUAGES,
    },
  },
};

export async function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata(props: LangLayoutProps): Promise<Metadata> {
  const params = await props.params;
  const lang = isLanguage(params.lang) ? params.lang : 'es';
  return {
    metadataBase: new URL('https://whagons.com'),
    ...(metadataByLang[lang] || metadataByLang.es),
  };
}

export default async function LangLayout(props: LangLayoutProps) {
  const params = await props.params;

  const {
    children
  } = props;

  if (!isLanguage(params.lang)) notFound();
  const lang = isLanguage(params.lang) ? params.lang : 'es';
  const documentLang = HTML_LANG[lang];
  const siteUrl = 'https://whagons.com';
  const descriptions: Record<Language, string> = {
    es: 'Software de operaciones hoteleras para coordinar responsables, plazos, escalamientos y evidencia entre equipos y turnos.',
    en: 'Hotel operations software for coordinating owners, due times, escalation, and completion evidence across teams and shifts.',
  };
  const description = descriptions[lang];
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Whagons',
        url: siteUrl,
        logo: `${siteUrl}/images/logo-whagons-horizontal-red.svg`,
        description,
        sameAs: ['https://www.linkedin.com/company/whagons/', 'https://www.facebook.com/whagons/', 'https://www.instagram.com/whagons/'],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Whagons',
        inLanguage: SUPPORTED_LANGS.map((language) => HTML_LANG[language]),
        publisher: { '@id': `${siteUrl}/#organization` },
      },
    ],
  };

  return (
    <html
      lang={documentLang}
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${jetBrainsMono.variable}`}
    >
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_BOOT }} />
        <script dangerouslySetInnerHTML={{ __html: CURSOR_BOOT }} />
        <a className="skip-link" href="#page-content">
          {lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <NavBar lang={lang} />
        <div id="page-content" tabIndex={-1}>{children}</div>
        <FooterBar lang={lang} />
        <RevealObserver />
        <Rufo lang={lang} />
      </body>
    </html>
  );
}
