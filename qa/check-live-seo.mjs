import assert from 'node:assert/strict';

const origin='https://brothers-digital.pages.dev';
const legacy='brothers-digital-studio.wisesnow.chatgpt.site';
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));

async function get(path){
  const response=await fetch(origin+path,{signal:AbortSignal.timeout(30000),redirect:'follow',headers:{'user-agent':'Mozilla/5.0 (compatible; BDA-Live-SEO-QA/1.0)'}});
  const body=await response.text();
  return {status:response.status,body,response};
}

async function awaitProduction(){
  for(let i=0;i<20;i++){
    try {
      const page=await get('/fr/');
      if(page.status===200&&page.body.includes('Agence web &amp; design au Maroc'))return;
    }catch(error){if(i===19)throw error;}
    if(i===19)throw Error('Production SEO title is not visible within live verification window');
    await sleep(5000);
  }
}
await awaitProduction();

for(const [path,title] of [
  ['/fr/','Brothers Digital | Agence web &amp; design au Maroc'],
  ['/en/','Brothers Digital | Web Design &amp; Development in Morocco'],
  ['/fr/services/','Création de sites web, apps &amp; branding'],
  ['/en/work/am-elite-drive/','AM ELITE DRIVE']
]){
  const {status,body}=await get(path);
  assert.equal(status,200,path+' returned an unexpected status');
  assert.ok(body.includes(title),'SEO page title missing '+path);
  assert.ok(body.includes('<link rel="canonical" href="'+origin+path+'">'),'Bad canonical '+path);
  assert.ok(body.includes('hreflang="fr" href="'+origin+'/fr/'),'FR hreflang missing on '+path);
  assert.ok(body.includes('hreflang="en" href="'+origin+'/en/'),'EN hreflang missing on '+path);
  assert.ok(body.includes('content="index,follow,max-image-preview:large"'),'Indexability meta missing '+path);
  assert.ok(body.includes('application/ld+json'),'JSON-LD missing '+path);
  assert.ok(!body.includes(legacy),'Legacy origin still present '+path);
  const social=body.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(social?.startsWith(origin+'/assets/'),'Social preview not on primary host '+path);
  const data=body.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
  assert.ok(data,'Missing structured data '+path);
  const graph=JSON.parse(data)['@graph'];
  assert.equal(graph.find(x=>x['@type']==='Organization')?.name,'Brothers Digital');
  console.log('PASS',path,'SEO title, canonical, language alternates, crawler directive, structured data, OG image');
}

const home=await get('/');
assert.equal(home.status,200);
assert.ok(home.body.includes('<link rel="canonical" href="'+origin+'/fr/">'));
console.log('PASS / duplicate homepage correctly canonicalized to /fr/');

const robots=await get('/robots.txt');
assert.equal(robots.status,200);
assert.ok(robots.body.includes('Sitemap: '+origin+'/sitemap.xml'));
assert.ok(robots.body.includes('Disallow: /api/'));
assert.ok(!robots.body.includes(legacy));
console.log('PASS /robots.txt preferred sitemap');

const sitemap=await get('/sitemap.xml');
assert.equal(sitemap.status,200);
const locs=[...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
assert.ok(locs.length>=25,'Too few public routes in sitemap');
assert.ok(locs.every(x=>x.startsWith(origin+'/')));
assert.ok(!sitemap.body.includes(legacy));
assert.ok(locs.includes(origin+'/fr/'));
assert.ok(locs.includes(origin+'/en/'));
console.log('PASS /sitemap.xml',locs.length,'public canonical URLs');

const social=await get('/assets/identity-1536.webp');
assert.equal(social.status,200);
assert.match(social.response.headers.get('content-type')||'',/image\/webp/);
assert.ok(social.body.length>1000);
console.log('PASS /assets/identity-1536.webp social cover');

console.log('ALL LIVE SEO CHECKS PASSED');
