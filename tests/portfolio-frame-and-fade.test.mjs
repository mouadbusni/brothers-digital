import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { projects, projectAsset } from '../site-source/projects.mjs';
import { homePage } from '../site-source/home-page.mjs';
import { mainPages, pageRoutes } from '../site-source/page-templates.mjs';

const project = projects.find(item => item.id === 'frame-and-fade');
const source = readFileSync(new URL('../site-source/index.html',import.meta.url),'utf8');

test('Frame & Fade is listed exactly once and its live browser library is linked',()=>{
  assert.ok(project);
  assert.equal(projects.filter(p=>p.id==='frame-and-fade').length,1);
  assert.equal(project.liveUrl,'https://frame-and-fade-preview.pages.dev/');
  assert.equal(project.repository,'https://github.com/mouadbusni/Movie');
  assert.equal(project.sourceBranch,'design/frame-and-fade-cinema-2026');
  assert.equal(projects.length, 10);
});

test('project card uses a genuine screenshot saved as JPEG, not an invented concept cover',()=>{
  assert.equal(projectAsset(project),'/assets/frame-and-fade-cover.jpg');
  for(const folder of ['public','site-source']){
    const path=new URL('../'+folder+'/assets/frame-and-fade-cover.jpg',import.meta.url);
    assert.ok(existsSync(path),folder+' screenshot exists');
    const bytes=readFileSync(path);
    assert.ok(bytes.length>10000);
    assert.equal(bytes[0],0xff);
    assert.equal(bytes[1],0xd8);
  }
});

for (const lang of ['fr','en']){
  test(lang+': latest home feature is OFFRUE and gallery still includes Frame & Fade',()=>{
    const home=homePage(lang,pageRoutes[lang]);
    const pages=mainPages(source,lang);
    const slug=lang==='fr'?'/fr/projets/frame-and-fade/':'/en/work/frame-and-fade/';
    assert.match(home,/OFFRUE/); // The newest case is featured; Frame & Fade remains in the work gallery.
    assert.ok(home.includes('offrue/'));
    assert.ok(home.includes('/assets/offrue-cover.jpg'));
    assert.ok(pages.work.main.includes('data-project="frame-and-fade"'));
    assert.ok(pages.work.main.includes('https://frame-and-fade-preview.pages.dev/'));
    assert.ok(pages.work.main.includes('https://github.com/mouadbusni/Movie'));
    assert.ok(pages.work.main.includes('__CASE_frame-and-fade__'));
    // Prior portfolio projects remain present.
    assert.ok(pages.work.main.includes('data-project="sahara-velocity"'));
    assert.ok(pages.work.main.includes('data-project="aura"'));
    assert.ok(pages.work.main.includes('data-project="autopro"'));
  });
}

test('case description accurately discloses browser-local data and lack of cloud sync',()=>{
  assert.match(project.note[1],/browser-local/);
  assert.match(project.note[1],/no cloud synchronization/);
  assert.match(project.note[0],/navigateur/);
  assert.ok(project.sourceFiles.some(f=>f.path==='src/local/LocalApp.tsx'));
  assert.ok(project.sourceFiles.some(f=>f.path==='src/local/library.ts'));
});
