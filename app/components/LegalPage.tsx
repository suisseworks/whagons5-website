import type { ReactNode } from 'react';
import Link from 'next/link';
import { Language } from '../lib/i18n';
import { LegalPageContent } from '../lib/legal';
import { routeFor } from '../lib/locales';

interface LegalPageProps {
  lang: Language;
  content: LegalPageContent;
  beforeProse?: ReactNode;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function LegalPage({ lang, content, beforeProse }: LegalPageProps) {
  const sections = content.sections.map((section, index) => ({ ...section, id: `${index + 1}-${slugify(section.title)}` }));

  return (
    <main className="pg">
      <section className="pg-hero">
        <div className="pg-hero-inner">
          <div className="pg-hero-copy">
            <p className="pg-eyebrow">{content.eyebrow}</p>
            <h1>{content.title}</h1>
            <p className="pg-lead">{content.intro}</p>
            <div className="pg-meta">
              <span>{content.updatedLabel}</span>
              <span>{content.updatedDate}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section-tight pg-legal">
        <nav className="pg-toc" aria-label={lang === 'en' ? 'Contents' : 'Contenido'}>
          {sections.map((section) => (
            <a href={`#${section.id}`} key={section.id}>{section.title}</a>
          ))}
        </nav>
        <div className="pg-prose">
          {beforeProse}
          {sections.map((section) => (
            <article id={section.id} key={section.id}>
              <h2>{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.table ? (
                <div className="pg-table-wrap">
                  <table className={section.table.columns.length > 3 ? 'pg-table pg-table-wide' : 'pg-table'}>
                    <thead>
                      <tr>
                        {section.table.columns.map((column) => (
                          <th scope="col" key={column}>{column}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, cellIndex) =>
                            cellIndex === 0 ? (
                              <th scope="row" key={cellIndex}>{cell}</th>
                            ) : (
                              <td key={cellIndex}>{cell}</td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
              {section.after?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.action ? (
                <div className="pg-actions">
                  <a href={section.action.href} className="pg-btn">
                    {section.action.label} {'↗'}
                  </a>
                </div>
              ) : null}
              {section.links?.map((link) => (
                <p key={link.href}>
                  <Link href={link.href}>{link.label} &rarr;</Link>
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section className="pg-cta">
        <div>
          <h2>{content.ctaTitle}</h2>
          <p className="pg-text">{content.ctaDescription}</p>
          <div className="pg-actions">
            {content.primaryCtaHref ? (
              <a href={content.primaryCtaHref} className="pg-btn">
                {content.primaryCta} {'↗'}
              </a>
            ) : (
              <Link href={routeFor(lang, 'demo')} className="pg-btn">
                {content.primaryCta} &rarr;
              </Link>
            )}
            {content.secondaryCtaHref ? (
              <Link href={content.secondaryCtaHref} className="pg-btn-secondary">
                {content.secondaryCta} &rarr;
              </Link>
            ) : (
              <a href="mailto:hello@whagons.com" className="pg-btn-secondary">
                {content.secondaryCta} {'↗'}
              </a>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
