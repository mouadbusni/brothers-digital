import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { projects, projectAsset } from '../site-source/projects.mjs';
import { homePage } from '../site-source/home-page.mjs';
import { mainPages, pageRoutes } from '../site-source/page-templates.mjs';

const project = projects.find(item => item.id === 'sahara-velocity');
const source = readFileSync(new URL('../site-source/index.html', import.meta.url), 'utf8');

test('Sahara Velocity is a unique, verified live portfolio entry', () => {
  assert.ok(project, 'Project data must exist');
  assert.equal(projects.filter(item => item.id === 'sahara-velocity').length, 1);
  assert.equal(project.liveUrl, 'https://sahara-velocity.pages.dev');
  assert.equal(project.repository, 'https://github.com/mouadbusni/sahara-velocity');
  assert.ok(project.sourceFiles.some(file => file.path === 'JourneyStudio.tsx'));
  assert.ok(project.sourceFiles.some(file => file.path === 'journeyStudio.ts'));
});

test('portfolio screenshot is present and is a real JPEG', () => {
  assert.equal(projectAsset(project), '/assets/sahara-velocity-cover.jpg');
  const asset = new URL('../public/assets/sahara-velocity-cover.jpg', import.meta.url);
  assert.ok(existsSync(asset));
  const bytes = readFileSync(asset);
  assert.ok(bytes.length > 10000);
  assert.equal(bytes[0], 0xff);
  assert.equal(bytes[1], 0xd8);
});

for (const language of ['fr', 'en']) {
  test(`${language}: home and work pages link to a complete Sahara Velocity case`, () => {
    const home = homePage(language, pageRoutes[language]);
    const pages = mainPages(source, language);
    const caseUrl = language === 'fr' ? '/fr/projets/sahara-velocity/' : '/en/work/sahara-velocity/';
    assert.ok(!home.includes('__CASE_sahara-velocity__'));
    assert.ok(pages.work.main.includes(caseUrl) || pages.work.main.includes('__CASE_sahara-velocity__'));
    assert.ok(pages.work.main.includes('data-project="sahara-velocity"'));
    assert.ok(pages.work.main.includes('https://sahara-velocity.pages.dev'));
    assert.ok(pages.work.main.includes('https://github.com/mouadbusni/sahara-velocity'));
    assert.ok(pages.work.main.includes('__CASE_sahara-velocity__'));
  });
}

test('the case describes enquiries without unsupported booking promises', () => {
  assert.match(project.note[1], /illustrative/);
  assert.match(project.note[1], /confirmation/);
  assert.ok(!project.summary[1].includes('real-time availability'));
});
