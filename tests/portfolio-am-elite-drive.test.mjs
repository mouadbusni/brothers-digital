import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {projects,projectAsset} from '../site-source/projects.mjs';
import {mainPages,pageRoutes} from '../site-source/page-templates.mjs';

const entry=projects.filter(p=>p.id==='am-elite-drive');
const source=readFileSync(new URL('../site-source/index.html',import.meta.url),'utf8');

test('PW NOW: exactly one real AM ELITE DRIVE case, with source and production URL',()=>{
  assert.equal(entry.length,1);
  assert.equal(projects.length,10);
  const p=entry[0];
  assert.equal(p.title,'AM ELITE DRIVE');
  assert.equal(p.liveUrl,'https://am-elite-drive.pages.dev/');
  assert.equal(p.repository,'https://github.com/mouadbusni/casablanca-luxe-drive');
  assert.equal(p.sourceBranch,'hosting/am-elite-drive-pages-v1');
  assert.deepEqual(p.sourceFiles.map(x=>x.path),[
    'src/components/site/Hero.tsx','src/components/site/Collection.tsx','src/components/site/Reserve.tsx'
  ]);
  assert.ok(p.sourceFiles.every(x=>x.label.length===2 && x.detail.length===2));
  assert.ok(projects.some(p=>p.id==='offrue'));
  assert.ok(projects.some(p=>p.id==='sahara-velocity'));
});

test('BDA uses an actual optimized live AM ELITE DRIVE screenshot in both asset locations',()=>{
  const p=entry[0];
  assert.equal(projectAsset(p),'/assets/am-elite-drive-live.webp');
  for(const base of ['public','site-source']){
    const path=new URL('../'+base+'/assets/am-elite-drive-live.webp',import.meta.url);
    assert.ok(existsSync(path),'Missing real capture in '+base);
    const data=readFileSync(path);
    assert.ok(data.length>15000 && data.length<400000,'WebP asset should be real and optimized');
    assert.equal(data.toString('ascii',0,4),'RIFF');
    assert.equal(data.toString('ascii',8,12),'WEBP');
  }
});

for(const lang of ['fr','en']){
  test(lang+': AM ELITE DRIVE is included in Work with a live link and bilingual case route',()=>{
    const work=mainPages(source,lang).work.main;
    const route=lang==='fr'?'/fr/projets/am-elite-drive/':'/en/work/am-elite-drive/';
    assert.ok(work.includes('data-project="am-elite-drive"'));
    assert.ok(work.includes('__CASE_am-elite-drive__'));
    assert.ok(work.includes('https://am-elite-drive.pages.dev/'));
    assert.ok(work.includes('/assets/am-elite-drive-live.webp'));
    assert.ok(projects.find(x=>x.id==='am-elite-drive').type[lang==='fr'?0:1]);
    assert.ok(route.startsWith(pageRoutes[lang].work));
  });
}

test('case tells the truth about enquiry limits and keeps BDA branding independent',()=>{
  const p=entry[0];
  assert.match(p.note[1],/nothing is automatically sent or booked/i);
  assert.match(p.note[1],/company confirmation/i);
  assert.match(p.note[0],/Cloudflare Pages/i);
  const style=readFileSync(new URL('../site-source/elevated.css',import.meta.url),'utf8');
  assert.ok(style.includes('.case-theme-am-elite-drive{--case-bg:#0b1019;--case-fg:#f4f7fc;--case-accent:#649bdf}'));
  assert.ok(style.includes('.case-theme-sahara-velocity{'));
  assert.ok(style.includes('.case-theme-fieldnotes{'));
  assert.ok(style.includes('.project-offrue '));
});
