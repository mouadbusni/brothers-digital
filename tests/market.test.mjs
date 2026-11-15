import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pages = JSON.parse(readFileSync(new URL('../generated/pages.json', import.meta.url), 'utf8'));
const editions = ['launchpad', 'origin', 'gridline', 'form', 'motion', 'studio'];

for (const [route, language] of [['/en/market/', 'en'], ['/fr/marche/', 'fr']]) {
  test(route + ' is an independent, localized BDA Market experience', () => {
    const html = pages[route];
    assert.ok(html, 'Missing generated page: ' + route);
    assert.match(html, new RegExp('<html lang="' + language + '"'));
    assert.match(html, /<title>BDA Market/);
    assert.match(html, /<meta name="description" content="[^"]+">/);
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert.ok(html.includes('href="/market.css?v='));
    assert.ok(html.includes('src="/market.js?v='));
    assert.match(html, /id="market-editions-grid"/);
    assert.match(html, /id="market-search"/);
    assert.match(html, /id="market-dialog"/);
    assert.match(html, /id="market-mobile-nav"/);
    assert.match(html, /data-logo/);
    assert.match(html, /100% BDA originals|100 % créations BDA/);
    assert.match(html, /CONCEPT PREVIEW — NOT YET FOR SALE|APERÇU DES CONCEPTS — PAS ENCORE EN VENTE/);
    for (const edition of editions) assert.match(html, new RegExp('data-edition="' + edition + '"'));
    assert.doesNotMatch(html, /Buy now|Add to cart|Checkout|Acheter maintenant|Ajouter au panier/i);
  });
}

test('the agency navigation links to BDA Market in both languages', () => {
  assert.ok(pages['/en/'].includes('href="/en/market/"'));
  assert.ok(pages['/fr/'].includes('href="/fr/marche/"'));
});
