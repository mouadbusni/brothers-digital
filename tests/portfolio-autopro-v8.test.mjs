import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { projects } from '../site-source/projects.mjs';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const findAutoPro=()=>projects.filter(project=>project.id==='autopro');

test('PW NOW updates the existing AutoPro case instead of adding a duplicate',()=>{
  assert.equal(findAutoPro().length,1);
  assert.equal(projects.filter(p=>p.title==='AutoPro').length,1);
});

test('AutoPro portfolio shows the deployed V8 concept, not the legacy backend storefront',()=>{
  const p=findAutoPro()[0];
  assert.equal(p.liveUrl,'https://autopro-v8-carstore-preview.mouadbusni.workers.dev/');
  assert.equal(p.sourceBranch,'design/autopro-v8-header-organization');
  assert.deepEqual(p.stack,['HTML / CSS','Vanilla JavaScript','Cloudflare Workers','Playwright']);
  assert(p.note[0].includes('aucun compte, paiement ou achat actif'));
  assert(p.note[1].includes('no active accounts, payments or checkout'));
  assert(p.sourceFiles.every(f=>f.path.startsWith('cloudflare/carstore-v8/')));
});

test('BDA project visuals use a real WebP capture in both source and public assets',()=>{
  const p=findAutoPro()[0];
  assert.equal(p.cover,'/assets/autopro-v8-live.webp');
  for(const folder of ['public','site-source']){
    const path=resolve(root,folder,'assets/autopro-v8-live.webp');
    assert(existsSync(path),path);
    const bytes=readFileSync(path);
    assert(bytes.byteLength>10000,'Image asset should be a nonempty WebP');
    assert.equal(bytes.toString('ascii',0,4),'RIFF');
    assert.equal(bytes.toString('ascii',8,12),'WEBP');
  }
});

test('BDA AutoPro card and case page use V8 charcoal and red rather than old sage theme',()=>{
  for(const file of ['site-source/elevated.css','public/elevated.css']){
    const css=readFileSync(resolve(root,file),'utf8');
    assert.match(css,/\.project-autopro \.project-art\{background:#202020;color:#f4f4f4\}/);
    assert.match(css,/\.case-theme-autopro\{--case-bg:#202020;--case-fg:#f4f4f4;--case-accent:#e2263f\}/);
    assert.match(css,/\.case-theme-autopro \.case-source-grid>a\{background:#242424\}/);
  }
});
