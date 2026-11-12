import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const expected='<meta name="google-site-verification" content="pBRQ1K6E0VWkfEaK21q8tjm8PTdeifob8AGWDCPnp0U">';
const pages=JSON.parse(readFileSync(new URL('../generated/pages.json',import.meta.url),'utf8'));
const source=readFileSync(new URL('../site-source/index.html',import.meta.url),'utf8');

test('GSC URL-prefix property is verified through exactly one meta tag in document head',()=>{
  assert.ok(source.slice(source.indexOf('<head>'),source.indexOf('</head>')).includes(expected));
  for(const route of ['/','/fr/','/en/']){
    const html=pages[route];
    assert.ok(html,route+' missing');
    const head=html.slice(html.indexOf('<head>'),html.indexOf('</head>'));
    assert.ok(head.includes(expected),route+' lacks ownership verification tag');
    assert.equal((html.match(/name="google-site-verification"/g)||[]).length,1,route+' duplicates verification');
    assert.ok(head.includes('<link rel="canonical"'),route+' canonical removed');
  }
});
