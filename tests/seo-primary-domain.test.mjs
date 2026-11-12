import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';

const origin='https://brothers-digital.pages.dev';
const old='https://brothers-digital-studio.wisesnow.chatgpt.site';
const pages=JSON.parse(readFileSync(new URL('../generated/pages.json',import.meta.url),'utf8'));

test('every indexable route has a single correct Pages canonical and crawl directives',()=>{
  assert.equal(pages['/'],pages['/fr/']);
  for(const [route,html] of Object.entries(pages)){
    assert.ok(!html.includes(old),'Old origin in '+route);
    const canon=[...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(x=>x[1]);
    assert.equal(canon.length,1,'Exactly one canonical on '+route);
    assert.equal(canon[0],origin+(route==='/'?'/fr/':route==='/404/'?'/fr/404/':route));
    if(route.endsWith('/404/')){
      assert.match(html,/<meta name="robots" content="noindex,follow">/);
      continue;
    }
    assert.match(html,/<meta name="robots" content="index,follow,max-image-preview:large">/);
    assert.match(html,/property="og:site_name" content="Brothers Digital"/);
    assert.match(html,/name="twitter:card" content="summary_large_image"/);
    const en=html.match(/hreflang="en" href="([^"]+)"/)?.[1];
    const fr=html.match(/hreflang="fr" href="([^"]+)"/)?.[1];
    assert.ok(en?.startsWith(origin+'/en/'),'English alternate missing on '+route);
    assert.ok(fr?.startsWith(origin+'/fr/'),'French alternate missing on '+route);
    const social=html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    assert.ok(social?.startsWith(origin+'/assets/'),'Broken social origin on '+route);
    assert.ok(existsSync(new URL('../public'+new URL(social).pathname,import.meta.url)),'Missing social image on '+route);
  }
});

test('homepages have meaningful bilingual titles and descriptions',()=>{
  for(const [route,keyword] of [['/fr/','Maroc'],['/en/','Morocco']]){
    const html=pages[route];
    const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title?.includes('Brothers Digital')&&title.includes(keyword),title);
    assert.ok(description?.length>=100&&description.length<=185,description);
    assert.ok(html.includes(origin+'/assets/identity-1536.webp'));
  }
});

test('JSON-LD describes the actual organization, website, pages and case breadcrumb',()=>{
  for(const route of ['/fr/','/en/','/fr/services/','/en/work/am-elite-drive/']){
    const html=pages[route];
    const raw=html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
    assert.ok(raw,'Missing JSON-LD for '+route);
    const data=JSON.parse(raw);
    assert.equal(data['@context'],'https://schema.org');
    const org=data['@graph'].find(x=>x['@type']==='Organization');
    assert.equal(org.name,'Brothers Digital');
    assert.deepEqual(org.alternateName,['Brothers Digital Agency','BDA']);
    assert.equal(org.url,origin+'/fr/');
    assert.equal(org.areaServed.name,'Morocco');
    assert.equal(org.address,undefined,'Never invent physical business addresses');
    const site=data['@graph'].find(x=>x['@type']==='WebSite');
    assert.equal(site.url,origin+'/');
    const webpage=data['@graph'].find(x=>x['@type']==='WebPage');
    assert.equal(webpage.url,origin+route);
    if(route.includes('am-elite-drive')){
      const trail=data['@graph'].find(x=>x['@type']==='BreadcrumbList');
      assert.equal(trail.itemListElement.length,3);
      assert.equal(trail.itemListElement[2].item,origin+route);
    }
  }
});

test('robots and sitemap use the primary domain with no obsolete sitemap entries',()=>{
  const robots=readFileSync(new URL('../public/robots.txt',import.meta.url),'utf8');
  const sitemap=readFileSync(new URL('../public/sitemap.xml',import.meta.url),'utf8');
  assert.ok(robots.includes('Sitemap: '+origin+'/sitemap.xml'));
  assert.ok(robots.includes('Disallow: /api/'));
  assert.ok(!robots.includes(old)&&!sitemap.includes(old));
  const locs=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
  assert.ok(locs.length>=25);
  assert.ok(locs.every(x=>x.startsWith(origin+'/')));
  assert.ok(locs.includes(origin+'/fr/'));
  assert.ok(locs.includes(origin+'/en/'));
  assert.ok(!locs.includes(origin+'/'));
});
