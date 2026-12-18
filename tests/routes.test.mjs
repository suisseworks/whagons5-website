import { test } from 'node:test';
import assert from 'node:assert/strict';

import { routeFor, routeKeyFromPath } from '../src/lib/locales.ts';
import { hospitalityDestination, isHospitalityHost } from '../src/lib/hospitality-host.ts';

import { redirectFor } from '../worker/routing.ts';

// The Worker's answer for a request: [status, Location path] or null (served as is).
function routed(path, headers = {}) {
  const result = redirectFor(new Request(`https://whagons.com${path}`, { headers }));
  if (!result) return null;
  if ('serve' in result) return ['serve', result.serve];
  const location = result.response.headers.get('Location');
  const url = new URL(location);
  return [result.response.status, url.host === 'whagons.com' ? `${url.pathname}${url.search}` : location];
}

test('the free evaluation page has a slug in each language', () => {
  assert.equal(routeFor('en', 'evaluation'), '/en/evaluation');
  assert.equal(routeFor('es', 'evaluation'), '/es/evaluacion');
  // The language switcher uses this to swap one slug for the other.
  for (const path of ['/en/evaluation', '/es/evaluacion', '/es/evaluacion/']) {
    assert.equal(routeKeyFromPath(path), 'evaluation');
  }
});

test('the free business evaluation page has a slug in each language', () => {
  assert.equal(routeFor('en', 'businessEvaluation'), '/en/business-evaluation');
  assert.equal(routeFor('es', 'businessEvaluation'), '/es/evaluacion-empresa');
  for (const path of ['/en/business-evaluation', '/es/evaluacion-empresa', '/es/evaluacion-empresa/']) {
    assert.equal(routeKeyFromPath(path), 'businessEvaluation');
  }
});

test('the retired pilot waitlist URLs permanently redirect to the demo in the same language', async () => {
  const expected = {
    '/en/pilot': '/en/demo',
    '/es/piloto': '/es/demo',
    '/en/piloto': '/en/demo',
    '/es/pilot': '/es/demo',
  };

  for (const [source, destination] of Object.entries(expected)) {
    assert.deepEqual(routed(source), [308, destination]);
    assert.equal(destination, routeFor(source.slice(1, 3), 'demo'));
  }
  assert.equal(routeKeyFromPath('/en/pilot'), null);
  assert.equal(routeKeyFromPath('/es/piloto'), null);
});

test('account deletion aliases permanently redirect to /delete-account in the same language', async () => {
  const expected = {
    '/en/account-deletion': '/en/delete-account',
    '/es/account-deletion': '/es/delete-account',
    '/en/eliminar-cuenta': '/en/delete-account',
    '/es/eliminar-cuenta': '/es/delete-account',
  };

  for (const [source, destination] of Object.entries(expected)) {
    assert.deepEqual(routed(source), [308, destination]);
  }
});

test('hospitality.whagons.com serves only the hotel page', () => {
  assert.equal(isHospitalityHost('hospitality.whagons.com'), true);
  assert.equal(isHospitalityHost('Hospitality.whagons.com:443'), true);
  for (const host of ['whagons.com', 'www.whagons.com', 'pageup.whagons.com', '', null]) {
    assert.equal(isHospitalityHost(host), false);
  }

  // The root opens the hotel page in the visitor's language.
  assert.equal(hospitalityDestination('/', 'es'), '/es/operaciones-hoteleras');
  assert.equal(hospitalityDestination('/', 'en'), '/en/hotel-operations');
  assert.equal(hospitalityDestination('/en', 'es'), '/en/hotel-operations');
  assert.equal(hospitalityDestination('/es/', 'en'), '/es/operaciones-hoteleras');
  // The hotel page itself is served on the subdomain.
  assert.equal(hospitalityDestination('/es/operaciones-hoteleras', 'es'), null);
  assert.equal(hospitalityDestination('/en/hotel-operations/', 'es'), null);
  // Its buttons and the site menu lead to pages that live on the main site.
  assert.equal(hospitalityDestination('/es/demo', 'es'), 'https://whagons.com/es/demo');
  assert.equal(hospitalityDestination('/es/evaluacion', 'es'), 'https://whagons.com/es/evaluacion');
  assert.equal(hospitalityDestination('/es/planes', 'es'), 'https://whagons.com/es/planes');
});

test('the other language\'s slug goes to the same page in this language', () => {
  assert.deepEqual(routed('/en/planes'), [307, '/en/pricing']);
  assert.deepEqual(routed('/es/pricing'), [307, '/es/planes']);
  assert.deepEqual(routed('/es/precios'), [307, '/es/planes']);
  assert.deepEqual(routed('/en/precios'), [307, '/en/pricing']);
  assert.deepEqual(routed('/es/hotel-operations'), [307, '/es/operaciones-hoteleras']);
  assert.deepEqual(routed('/en/evaluacion-empresa'), [307, '/en/business-evaluation']);
  assert.deepEqual(routed('/es/hospitality'), [307, '/es']);
  assert.deepEqual(routed('/es/handoff-scan'), [307, '/es/demo']);
  assert.deepEqual(routed('/en/hospitality'), [308, '/en']);
  assert.deepEqual(routed('/en/plataforma'), [308, '/en/platform']);
  assert.equal(routed('/es/planes'), null);
  assert.equal(routed('/en/pricing'), null);
});

test('language-less URLs pick the saved, device or country language', () => {
  assert.deepEqual(routed('/', { cookie: 'whagons-lang=en' }), [307, '/en']);
  assert.deepEqual(routed('/', { 'accept-language': 'en-US,es;q=0.5' }), [307, '/en']);
  assert.deepEqual(routed('/demo', { 'accept-language': 'fr', 'cf-ipcountry': 'MX' }), [307, '/es/demo']);
  assert.deepEqual(routed('/eliminar-cuenta', { 'accept-language': 'en' }), [307, '/en/delete-account']);
  assert.deepEqual(routed('/', {}), [307, '/es']);
  assert.deepEqual(routed('/pt/industrias'), [308, '/en/industries']);
  assert.deepEqual(routed('/las-vegas?x=1')[0], 307);
});

test('files are never redirected; the brief PDF is served under a language prefix', () => {
  for (const path of ['/images/a.jpg', '/_astro/x.js', '/clients/cronus2', '/fonts/a.woff2', '/favicon.svg']) assert.equal(routed(path), null);
  assert.deepEqual(routed('/es/9af3877fd2b65a3c/whagons-brief-2026.pdf'), ['serve', '/9af3877fd2b65a3c/whagons-brief-2026.pdf']);
});

test('the hospitality host serves the hotel page and sends everything else to whagons.com', () => {
  const host = (path, headers = {}) => {
    const result = redirectFor(new Request(`https://hospitality.whagons.com${path}`, { headers: { host: 'hospitality.whagons.com', ...headers } }));
    return result && 'response' in result ? [result.response.status, result.response.headers.get('Location')] : result;
  };
  assert.equal(host('/es/operaciones-hoteleras'), null);
  assert.deepEqual(host('/', { 'accept-language': 'en' }), [307, 'https://hospitality.whagons.com/en/hotel-operations']);
  assert.deepEqual(host('/es/planes'), [307, 'https://whagons.com/es/planes']);
  assert.equal(host('/images/a.jpg'), null);
});
