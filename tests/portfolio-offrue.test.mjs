import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { projects, projectAsset } from '../site-source/projects.mjs';
import { homePage } from '../site-source/home-page.mjs';
import { mainPages, pageRoutes } from '../site-source/page-templates.mjs';

const project = projects.find(item => item.id === 'offrue');
const source = readFileSync(new URL('../site-source/index.html', import.meta.url), 'utf8');

test('OFFRUE is a distinct live streetwear concept and never replaces AURA', () => {
  assert.ok(project);
  assert.equal(projects.filter(p => p.id === 'offrue').length, 1);
  assert.ok(projects.some(p => p.id === 'aura'));
  assert.equal(projects.length, 10);
  assert.equal(project.liveUrl, 'https://offrue.pages.dev/');
  assert.equal(project.repository, 'https://github.com/mouadbusni/AURA-V9-main');
  assert.equal(project.sourceBranch, 'brand/offrue-streetwear');
  assert.ok(project.sourceFiles.some(x => x.path === 'src/offrue/SavedPage.tsx'));
  assert.ok(project.sourceFiles.some(x => x.path === 'src/offrue/store.ts'));
});

test('OFFRUE uses a real deployment screenshot distributed in both asset folders', () => {
  assert.equal(projectAsset(project), '/assets/offrue-cover.jpg');
  for (const folder of ['public', 'site-source']) {
    const file = new URL('../' + folder + '/assets/offrue-cover.jpg', import.meta.url);
    assert.ok(existsSync(file), folder + ' screenshot is present');
    const image = readFileSync(file);
    assert.ok(image.length > 10000, 'cover is not a placeholder');
    assert.equal(image[0], 0xff);
    assert.equal(image[1], 0xd8);
  }
});

for (const language of ['fr', 'en']) {
  test(language + ': OFFRUE is featured, listed, and has its own live case study', () => {
    const home = homePage(language, pageRoutes[language]);
    const pages = mainPages(source, language);
    const caseUrl = language === 'fr' ? '/fr/projets/offrue/' : '/en/work/offrue/';
    assert.ok(home.includes(caseUrl));
    assert.ok(home.includes('/assets/offrue-cover.jpg'));
    assert.ok(pages.work.main.includes('data-project="offrue"'));
    assert.ok(pages.work.main.includes('https://offrue.pages.dev/'));
    assert.ok(pages.work.main.includes('__CASE_offrue__'));
    assert.ok(pages.work.main.includes('data-project="aura"'));
    assert.ok(pages.work.main.includes('data-project="frame-and-fade"'));
  });
}

test('OFFRUE case describes concept limitations without inventing a live checkout', () => {
  assert.match(project.note[1], /orders and payments are not available/i);
  assert.match(project.note[0], /AURA/);
  assert.match(project.approach[1], /dedicated Saved page/);
  assert.match(project.summary[1], /eight pieces/);
});
