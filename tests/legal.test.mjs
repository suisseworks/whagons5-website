import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

import {
  dataRetentionContent,
  deleteAccountContent,
  privacyContent,
  securityContent,
  subprocessorsContent,
  termsContent,
} from '../src/lib/legal.ts';

const pages = {
  privacy: privacyContent,
  terms: termsContent,
  security: securityContent,
  'data-retention': dataRetentionContent,
  subprocessors: subprocessorsContent,
  'delete-account': deleteAccountContent,
};

function allText(content) {
  return JSON.stringify(content);
}

test('the legal pages say nothing about Plaid or Life, and Microlink is not listed', () => {
  for (const [page, content] of Object.entries(pages)) {
    for (const lang of ['en', 'es']) {
      const text = allText(content[lang]);
      assert.doesNotMatch(text, /plaid/i, `${lang}/${page} mentions Plaid`);
      assert.doesNotMatch(text, /\bLife\b/, `${lang}/${page} mentions Life`);
      assert.doesNotMatch(text, /microlink/i, `${lang}/${page} mentions Microlink`);
      assert.doesNotMatch(text, /\.pdf/, `${lang}/${page} links a PDF`);
    }
  }
});

test('English and Spanish pages have the same structure', () => {
  for (const [page, content] of Object.entries(pages)) {
    const en = content.en.sections;
    const es = content.es.sections;
    assert.equal(en.length, es.length, `${page} section count`);
    en.forEach((section, index) => {
      const other = es[index];
      assert.equal(section.table?.rows.length, other.table?.rows.length, `${page} section ${index + 1} table rows`);
      assert.equal(section.bullets?.length, other.bullets?.length, `${page} section ${index + 1} bullets`);
      assert.equal(Boolean(section.action), Boolean(other.action), `${page} section ${index + 1} action`);
      assert.equal(section.links?.length, other.links?.length, `${page} section ${index + 1} links`);
    });
  }
});

test('every retention row is automatic, on request or planned', () => {
  const allowed = { en: ['Automatic', 'On request', 'Planned'], es: ['Automático', 'A solicitud', 'Previsto'] };
  for (const lang of ['en', 'es']) {
    const tables = dataRetentionContent[lang].sections.filter((section) => section.table);
    assert.equal(tables.length, 1);
    const { columns, rows } = tables[0].table;
    assert.equal(columns.length, 3);
    for (const row of rows) {
      assert.equal(row.length, 3);
      assert.ok(allowed[lang].includes(row[2]), `${lang}: "${row[0]}" has enforcement "${row[2]}"`);
    }
  }
});

test('subprocessor rows give a name, purpose, data and location', () => {
  for (const lang of ['en', 'es']) {
    for (const section of subprocessorsContent[lang].sections.filter((s) => s.table)) {
      assert.equal(section.table.columns.length, 4);
      for (const row of section.table.rows) {
        assert.equal(row.length, 4);
        assert.ok(row.every((cell) => cell.trim().length > 0), `${lang}: ${row[0]} has an empty cell`);
      }
    }
  }
});

test('legal links point to pages that exist in the same language', () => {
  for (const [page, content] of Object.entries(pages)) {
    for (const lang of ['en', 'es']) {
      for (const section of content[lang].sections) {
        for (const link of section.links ?? []) {
          const match = link.href.match(/^\/(en|es)\/([a-z-]+)$/);
          assert.ok(match, `${lang}/${page}: ${link.href}`);
          assert.equal(match[1], lang, `${lang}/${page} links ${link.href}`);
          assert.ok(match[2] in pages, `${lang}/${page} links ${link.href}`);
          assert.ok(existsSync(new URL(`../src/pages/[lang]/${match[2]}.astro`, import.meta.url)), link.href);
        }
      }
    }
  }
  assert.ok(privacyContent.en.sections.some((s) => s.links?.some((l) => l.href === '/en/subprocessors')));
  assert.ok(privacyContent.es.sections.some((s) => s.links?.some((l) => l.href === '/es/subprocessors')));
  assert.ok(privacyContent.en.sections.some((s) => s.links?.some((l) => l.href === '/en/delete-account')));
  assert.ok(privacyContent.es.sections.some((s) => s.links?.some((l) => l.href === '/es/delete-account')));
});

test('delete account page identifies app and developer, gives email action, and links policies', () => {
  for (const lang of ['en', 'es']) {
    const content = deleteAccountContent[lang];
    const text = allText(content);
    assert.match(text, /Whagons 5/, `${lang}/delete-account names Whagons 5`);
    assert.match(text, /com\.whagons\.v5/, `${lang}/delete-account names com.whagons.v5`);
    assert.match(text, /Whagons Systems LLC/, `${lang}/delete-account names Whagons Systems LLC`);
    assert.match(text, /hello@whagons\.com/, `${lang}/delete-account names hello@whagons.com`);
    assert.ok(
      content.sections.some((s) => s.action?.href.startsWith('mailto:hello@whagons.com?')),
      `${lang}/delete-account includes a pre-filled mailto action`
    );
    assert.ok(
      content.primaryCtaHref?.startsWith('mailto:hello@whagons.com?'),
      `${lang}/delete-account CTA opens pre-filled mailto`
    );
    assert.ok(
      content.sections.some((s) => s.links?.some((l) => l.href === `/${lang}/data-retention`)),
      `${lang}/delete-account links data retention`
    );
    assert.ok(
      content.sections.some((s) => s.links?.some((l) => l.href === `/${lang}/privacy`)),
      `${lang}/delete-account links privacy policy`
    );
  }
});
