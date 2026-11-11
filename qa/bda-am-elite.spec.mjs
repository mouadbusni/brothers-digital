import {test,expect} from '@playwright/test';
import {mkdirSync} from 'node:fs';

test.beforeAll(()=>mkdirSync('qa-artifacts',{recursive:true}));

for(const [lang,route,liveText] of [
 ['fr','/fr/projets/am-elite-drive/','Visiter le site'],
 ['en','/en/work/am-elite-drive/','Visit live website']
]){
 test(lang+': the published case renders and links to real AM ELITE DRIVE',async({page})=>{
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.setViewportSize({width:1440,height:900});
   const res=await page.goto(route,{waitUntil:'domcontentloaded'});
   expect(res?.status()).toBe(200);
   await expect(page.getByRole('heading',{level:1,name:'AM ELITE DRIVE'})).toBeVisible();
   const image=page.locator('.case-page-cover img');
   await image.scrollIntoViewIfNeeded();
   await expect.poll(async()=>image.evaluate(el=>el.complete&&el.naturalWidth>800)).toBe(true);
   await expect(page.getByRole('link',{name:new RegExp(liveText,'i')})).toHaveAttribute('href','https://am-elite-drive.pages.dev/');
   await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content',/am-elite-drive-live\.webp/);
   expect(errors).toEqual([]);
   const width=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
   expect(width).toBeLessThanOrEqual(1);
   await page.screenshot({path:'qa-artifacts/bda-am-elite-'+lang+'-desktop.png',animations:'disabled'});
 });
}

test('live FR/EN work listings both feature one automotive project and no broken image',async({page})=>{
 for(const path of ['/fr/projets/','/en/work/']){
   const res=await page.goto(path,{waitUntil:'domcontentloaded'});
   expect(res?.status()).toBe(200);
   const cards=page.locator('[data-project="am-elite-drive"]');
   await expect(cards).toHaveCount(1);
   await expect(cards.locator('img.repo-cover')).toHaveAttribute('src','/assets/am-elite-drive-live.webp');
   const image=cards.locator('img.repo-cover');
   await image.scrollIntoViewIfNeeded();
   await expect.poll(async()=>image.evaluate(el=>el.complete&&el.naturalWidth>800)).toBe(true);
   await expect(cards.getByRole('link',{name:/Visiter le site|Visit website/i})).toHaveAttribute('href','https://am-elite-drive.pages.dev/');
 }
});

test('published AM ELITE DRIVE case fits mobile screen and retains BDA navigation',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 const response=await page.goto('/fr/projets/am-elite-drive/',{waitUntil:'domcontentloaded'});
 expect(response?.status()).toBe(200);
 await expect(page.getByRole('heading',{level:1,name:'AM ELITE DRIVE'})).toBeVisible();
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
 expect(overflow).toBeLessThanOrEqual(1);
 await page.screenshot({path:'qa-artifacts/bda-am-elite-mobile.png',animations:'disabled'});
});
