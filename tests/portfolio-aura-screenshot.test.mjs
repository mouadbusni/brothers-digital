import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { projects, projectAsset } from '../site-source/projects.mjs';
import { mainPages } from '../site-source/page-templates.mjs';

const aura = projects.find(project => project.id === 'aura');
const source = readFileSync(new URL('../site-source/index.html', import.meta.url), 'utf8');

test('AURA retains its own portfolio case with the verified public Netlify destination', () => {
  assert.ok(aura, 'AURA case study still exists');
  assert.equal(projects.filter(p => p.id === 'aura').length, 1);
  assert.equal(projects.length, 10, 'AURA changes should not add a duplicate case study');
  assert.equal(aura.liveUrl, 'https://aurapremiumstreetwear.netlify.app/');
  assert.equal(aura.repository, 'https://github.com/mouadbusni/AURA-V9-main');
  assert.ok(projects.some(p => p.id === 'offrue'), 'OFFRUE remains a separate case');
  assert.equal(projectAsset(aura), '/assets/aura-cover.jpg');
});

test('AURA portfolio image uses the real screenshot instead of the old editorial SVG', () => {
  for (const folder of ['site-source', 'public']) {
    const path = new URL('../' + folder + '/assets/aura-cover.jpg', import.meta.url);
    assert.ok(existsSync(path), folder + ': AURA screenshot should exist');
    const screenshot = readFileSync(path);
    assert.ok(screenshot.length > 15000, 'Cover must not be a placeholder image');
    assert.equal(screenshot[0], 0xff);
    assert.equal(screenshot[1], 0xd8);
  }
  assert.match(aura.note[1], /actual screenshot/i);
});

for (const lang of ['fr', 'en']) {
  test(lang + ': AURA work card links to the live Netlify site and its case page', () => {
    const pages = mainPages(source, lang);
    const html = pages.work.main;
    assert.ok(html.includes('data-project="aura"'));
    assert.ok(html.includes('/assets/aura-cover.jpg'));
    assert.ok(html.includes(aura.liveUrl));
    assert.ok(html.includes('__CASE_aura__'));
    assert.ok(html.includes('data-project="offrue"'));
  });
}
