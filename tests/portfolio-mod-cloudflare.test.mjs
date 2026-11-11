import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {projects,projectAsset} from '../site-source/projects.mjs';

const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const entries=projects.filter(x=>x.id==='fieldnotes');
const mod=entries[0];

test('PW NOW upgrades existing MoD Field Notes case without duplicates or broken slug',()=>{
  assert.equal(entries.length,1);
  assert.equal(projects.filter(x=>/MoD Portfolio|MoD — Field Notes/.test(x.title)).length,1);
  assert.equal(mod.title,'MoD Portfolio');
  assert.equal(mod.theme,'fieldnotes');
  assert(mod.type[0].includes('Projet personnel'));
  assert(mod.type[1].includes('personal project'));
});

test('MoD case links the exact real Cloudflare deployment and its source',()=>{
  assert.equal(mod.liveUrl,'https://mod-portfolio.pages.dev/');
  assert.equal(mod.repository,'https://github.com/mouadbusni/MoD_Portfolio');
  assert.equal(mod.sourceBranch,'security/mod-keyless-portfolio-guide-v4');
  assert.deepEqual(mod.stack,['React','TypeScript','Vite','Cloudflare Pages']);
  assert.deepEqual(mod.sourceFiles.map(f=>f.path),[
    'components/HeroCanvas.tsx','pages/Work.tsx',
    'services/portfolioGuide.ts','scripts/optimize-images.mjs'
  ]);
  assert(mod.sourceFiles.every(f=>f.label.length===2&&f.detail.length===2));
});

test('case accurately credits the personal project and the no-Gemini experience',()=>{
  assert(mod.note[0].includes('non commande client de BDA'));
  assert(mod.note[1].includes('not a commissioned BDA client'));
  assert(mod.note[0].includes('sans IA générative'));
  assert(mod.note[1].includes('not generative AI'));
  assert(mod.note[1].includes('email rather than sending'));
  assert(mod.decisions[1].some(x=>x.includes('77.37 MiB')));
});

test('MoD case uses untouched user-uploaded JPEG in BOTH BDA asset destinations',()=>{
  assert.equal(mod.cover,'/assets/mod-portfolio-original.jpeg');
  assert.equal(projectAsset(mod),mod.cover);
  for(const dir of ['public','site-source']){
    const path=resolve(root,dir,'assets/mod-portfolio-original.jpeg');
    assert(existsSync(path),path);
    const bytes=readFileSync(path);
    assert.equal(bytes.length,234242,'Do not recompress the user-provided 234 KB screenshot');
    assert.equal(bytes[0],0xff);
    assert.equal(bytes[1],0xd8);
    assert.equal(bytes[2],0xff);
  }
});

test('MoD case keeps its violet style without modifying other BDA identities',()=>{
  for(const filename of ['public/elevated.css','site-source/elevated.css']){
    const css=readFileSync(resolve(root,filename),'utf8');
    assert(css.includes('.project-fieldnotes .project-art{background:#08070D;color:#f0ebff}'));
    assert(css.includes('.case-theme-fieldnotes{--case-bg:#08070D;--case-fg:#f0ebff;--case-accent:#8b5cff}'));
    assert(css.includes('.project-autopro .project-art{background:#202020;color:#f4f4f4}'));
  }
});

test('owner-supplied screenshot is used identically in both BDA assets',()=>{
  const expectedSha256='74a084869cb8bda39148f9df92f6b351fb36202f51799dc49a15b8134a829baf';
  for(const dir of ['public','site-source']){
    const filename=resolve(root,dir,'assets/mod-portfolio-original.jpeg');
    const content=readFileSync(filename);
    assert.equal(content.length,234242,'exact original screenshot size, no re-encoding');
    assert.equal(createHash('sha256').update(content).digest('hex'),expectedSha256);
  }
});
