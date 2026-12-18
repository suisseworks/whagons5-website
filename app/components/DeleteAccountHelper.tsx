'use client';

import { useState } from 'react';
import type { Language } from '../lib/i18n';

type DeletionScope = 'full' | 'tenant';

type TenantCategory = 'membership' | 'profile' | 'notifications' | 'operational';

const COPY = {
  en: {
    eyebrow: 'No sign-in required · Works for any organization',
    title: 'Prepare your Whagons 5 deletion request',
    lead: 'Choose whether to delete your entire Whagons 5 account or remove your data from a specific organization, then open a pre-filled email to hello@whagons.com or copy the request text.',
    scopeLabel: 'What would you like to delete?',
    scopes: [
      {
        id: 'full' as DeletionScope,
        letter: 'A',
        label: 'Delete my entire Whagons 5 account',
        detail: 'Deletes your global sign-in account, credentials, profile, push tokens, and preferences across all organizations.',
      },
      {
        id: 'tenant' as DeletionScope,
        letter: 'B',
        label: 'Delete my data for a specific organization (tenant)',
        detail: 'Removes your workspace membership or specific personal data from one organization while keeping your Whagons 5 account active.',
      },
    ],
    categoriesLabel: 'Data to remove for that organization',
    categories: [
      { id: 'membership' as TenantCategory, label: 'Workspace membership and access' },
      { id: 'profile' as TenantCategory, label: 'Member profile details (name, phone, photo) in this organization' },
      { id: 'notifications' as TenantCategory, label: 'Push notification tokens and device registrations' },
      { id: 'operational' as TenantCategory, label: 'Organization-owned operational records (forwarded to your organization’s administrator)' },
    ],
    emailLabel: 'Account email address',
    emailPlaceholder: 'you@company.com',
    orgLabelFull: 'Organization name (optional)',
    orgLabelTenant: 'Organization / workspace name',
    orgPlaceholder: 'e.g. Hotel Parador or subdomain',
    notesLabel: 'Additional details (optional)',
    notesPlaceholder: 'Any specific workspaces, records, or instructions',
    openEmail: 'Open pre-filled email to hello@whagons.com',
    copyText: 'Copy request text',
    copied: 'Copied to clipboard',
    fallbackNote: 'No mail app configured? Send the copied details directly to hello@whagons.com from your account email address.',
    subjectFull: 'Whagons 5 account deletion request',
    subjectTenant: 'Whagons 5 organization data deletion request',
    bodyIntroFull: 'Please delete my entire Whagons 5 account (com.whagons.v5).',
    bodyIntroTenant: 'Please delete my Whagons 5 data for a specific organization (keep my global account active).',
    fieldApp: 'App',
    fieldScope: 'Request type',
    scopeValueFull: 'Full Whagons 5 account deletion',
    scopeValueTenant: 'Organization-specific data / membership deletion',
    fieldEmail: 'Account email',
    fieldOrg: 'Organization / tenant',
    fieldCategories: 'Requested items',
    fieldNotes: 'Additional details',
    unspecified: '(not specified)',
  },
  es: {
    eyebrow: 'Sin iniciar sesión · Funciona para cualquier organización',
    title: 'Prepara tu solicitud de eliminación de Whagons 5',
    lead: 'Elige si deseas eliminar toda tu cuenta de Whagons 5 o retirar tus datos de una organización específica, y luego abre un correo preparado para hello@whagons.com o copia el texto de la solicitud.',
    scopeLabel: '¿Qué deseas eliminar?',
    scopes: [
      {
        id: 'full' as DeletionScope,
        letter: 'A',
        label: 'Eliminar toda mi cuenta de Whagons 5',
        detail: 'Elimina tu cuenta global de inicio de sesión, credenciales, perfil, tokens de notificaciones y preferencias en todas las organizaciones.',
      },
      {
        id: 'tenant' as DeletionScope,
        letter: 'B',
        label: 'Eliminar mis datos de una organización específica',
        detail: 'Retira tu membresía o datos personales de una organización concreta manteniendo activa tu cuenta global de Whagons 5.',
      },
    ],
    categoriesLabel: 'Datos a eliminar en esa organización',
    categories: [
      { id: 'membership' as TenantCategory, label: 'Membresía y acceso a la organización' },
      { id: 'profile' as TenantCategory, label: 'Datos de perfil en esta organización (nombre, teléfono, foto)' },
      { id: 'notifications' as TenantCategory, label: 'Tokens de notificaciones push y registros de dispositivo' },
      { id: 'operational' as TenantCategory, label: 'Registros operativos de la organización (se traslada al administrador de tu organización)' },
    ],
    emailLabel: 'Correo de la cuenta',
    emailPlaceholder: 'tu@empresa.com',
    orgLabelFull: 'Nombre de la organización (opcional)',
    orgLabelTenant: 'Nombre de la organización o espacio de trabajo',
    orgPlaceholder: 'p. ej. Hotel Parador o subdominio',
    notesLabel: 'Detalles adicionales (opcional)',
    notesPlaceholder: 'Espacios de trabajo, registros o instrucciones específicas',
    openEmail: 'Abrir correo preparado para hello@whagons.com',
    copyText: 'Copiar texto de la solicitud',
    copied: 'Copiado al portapapeles',
    fallbackNote: '¿No tienes una app de correo configurada? Envía el texto copiado directamente a hello@whagons.com desde el correo de tu cuenta.',
    subjectFull: 'Solicitud de eliminación de cuenta de Whagons 5',
    subjectTenant: 'Solicitud de eliminación de datos de organización en Whagons 5',
    bodyIntroFull: 'Por favor eliminen toda mi cuenta de Whagons 5 (com.whagons.v5).',
    bodyIntroTenant: 'Por favor eliminen mis datos de Whagons 5 en una organización específica (manteniendo activa mi cuenta global).',
    fieldApp: 'Aplicación',
    fieldScope: 'Tipo de solicitud',
    scopeValueFull: 'Eliminación completa de cuenta de Whagons 5',
    scopeValueTenant: 'Eliminación de datos o membresía en una organización',
    fieldEmail: 'Correo de la cuenta',
    fieldOrg: 'Organización',
    fieldCategories: 'Elementos solicitados',
    fieldNotes: 'Detalles adicionales',
    unspecified: '(sin especificar)',
  },
} as const;

export default function DeleteAccountHelper({ lang }: { lang: Language }) {
  const t = COPY[lang];
  const [scope, setScope] = useState<DeletionScope>('full');
  const [selectedCategories, setSelectedCategories] = useState<TenantCategory[]>(['membership', 'profile']);
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleCategory = (category: TenantCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((item) => item !== category) : [...prev, category]
    );
  };

  const subject = scope === 'full' ? t.subjectFull : t.subjectTenant;
  const selectedLabels = t.categories
    .filter((item) => selectedCategories.includes(item.id))
    .map((item) => item.label);

  const bodyLines = [
    scope === 'full' ? t.bodyIntroFull : t.bodyIntroTenant,
    '',
    `${t.fieldApp}: Whagons 5 (com.whagons.v5)`,
    `${t.fieldScope}: ${scope === 'full' ? t.scopeValueFull : t.scopeValueTenant}`,
    `${t.fieldEmail}: ${email.trim() || t.unspecified}`,
    `${t.fieldOrg}: ${organization.trim() || t.unspecified}`,
    ...(scope === 'tenant'
      ? [`${t.fieldCategories}: ${selectedLabels.length > 0 ? selectedLabels.join('; ') : t.unspecified}`]
      : []),
    ...(notes.trim() ? [`${t.fieldNotes}: ${notes.trim()}`] : []),
  ];

  const body = bodyLines.join('\n');
  const mailtoHref = `mailto:hello@whagons.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const handleCopy = async () => {
    const plain = `To: hello@whagons.com\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="pg-panel" aria-labelledby="delete-request-helper-title" style={{ marginBottom: 44 }}>
      <span className="pg-tag">{t.eyebrow}</span>
      <h2 id="delete-request-helper-title" style={{ marginTop: 14 }}>{t.title}</h2>
      <p style={{ marginTop: 10 }}>{t.lead}</p>

      <div className="pg-form" style={{ marginTop: 22 }}>
        <fieldset style={{ border: 0, margin: 0, padding: 0, display: 'grid', gap: 10 }}>
          <legend style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink)', marginBottom: 8 }}>
            {t.scopeLabel}
          </legend>
          {t.scopes.map((option) => {
            const selected = scope === option.id;
            return (
              <label key={option.id} className="pg-option" data-selected={selected ? 'true' : 'false'}>
                <input
                  type="radio"
                  name="deletion-scope"
                  value={option.id}
                  checked={selected}
                  onChange={() => setScope(option.id)}
                />
                <span className="pg-option-letter" aria-hidden="true">{option.letter}</span>
                <span style={{ display: 'grid', gap: 3 }}>
                  <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>{option.label}</strong>
                  <span style={{ color: 'var(--muted)', fontSize: '0.86rem', lineHeight: 1.45 }}>{option.detail}</span>
                </span>
                <span className="pg-option-radio" aria-hidden="true" />
              </label>
            );
          })}
        </fieldset>

        {scope === 'tenant' ? (
          <fieldset style={{ border: 0, margin: 0, padding: 0, display: 'grid', gap: 8 }}>
            <legend style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--ink)', marginBottom: 6 }}>
              {t.categoriesLabel}
            </legend>
            {t.categories.map((category) => (
              <label key={category.id} className="pg-check">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category.id)}
                  onChange={() => toggleCategory(category.id)}
                />
                <span>{category.label}</span>
              </label>
            ))}
          </fieldset>
        ) : null}

        <div className="pg-form-grid">
          <div className="pg-field">
            <label htmlFor="delete-account-email">{t.emailLabel}</label>
            <input
              id="delete-account-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t.emailPlaceholder}
            />
          </div>
          <div className="pg-field">
            <label htmlFor="delete-account-org">
              {scope === 'full' ? t.orgLabelFull : t.orgLabelTenant}
            </label>
            <input
              id="delete-account-org"
              type="text"
              autoComplete="organization"
              value={organization}
              onChange={(event) => setOrganization(event.target.value)}
              placeholder={t.orgPlaceholder}
            />
          </div>
          <div className="pg-field pg-field-span">
            <label htmlFor="delete-account-notes">{t.notesLabel}</label>
            <textarea
              id="delete-account-notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder={t.notesPlaceholder}
              style={{ minHeight: 84 }}
            />
          </div>
        </div>

        <div className="pg-form-actions">
          <a href={mailtoHref} className="pg-btn">
            {t.openEmail} {'↗'}
          </a>
          <button type="button" onClick={handleCopy} className="pg-btn-secondary">
            {copied ? t.copied : t.copyText}
          </button>
        </div>

        <p className="pg-note" style={{ marginTop: 0 }}>{t.fallbackNote}</p>
      </div>
    </section>
  );
}
