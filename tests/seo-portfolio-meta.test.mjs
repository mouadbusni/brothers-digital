import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {projects} from '../site-source/projects.mjs';

const pages=JSON.parse(readFileSync(new URL('../generated/pages.json',import.meta.url),'utf8'));
const title=html=>html.match(/<title>([^<]+)<\/title>/)?.[1];
const description=html=>html.match(/<meta name="description" content="([^"]*)"/)?.[1];

test('case studies have distinct French and English titles with specific project disciplines',()=>{
  for(const p of projects){
    const fr=pages['/fr/projets/'+p.id+'/'];
    const en=pages['/en/work/'+p.id+'/'];
    assert.ok(fr&&en,'Missing localized case study: '+p.id);
    assert.notEqual(title(fr),title(en),'Duplicate bilingual title: '+p.id);
    const escapedName=p.title.replaceAll('&','&amp;');
    assert.ok(title(fr).includes(escapedName),'Missing project name in French: '+p.id);
    assert.ok(title(en).includes(escapedName),'Missing project name in English: '+p.id);
    assert.ok(!title(fr).includes('Brothers Digital — Brothers Digital'));
    assert.ok(!title(en).includes('Brothers Digital — Brothers Digital'));
  }
});

test('portfolio case summaries provide concise page-specific search descriptions',()=>{
  const descriptions=new Set();
  for(const p of projects){
    for(const route of ['/fr/projets/'+p.id+'/','/en/work/'+p.id+'/']){
      const value=description(pages[route]);
      assert.ok(value?.length>=40&&value.length<=160,route+' description length: '+value?.length);
      assert.ok(!descriptions.has(value),'Duplicated case description: '+route);
      descriptions.add(value);
    }
  }
});
