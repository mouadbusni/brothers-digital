import fs from 'node:fs';
import crypto from 'node:crypto';
import { projects, projectAsset } from '../site-source/projects.mjs';
import { enhanceDocument } from '../site-source/enhancements.mjs';
import { pageRoutes, pageNavigation, pageFooter, documentLinks, mainPages } from '../site-source/page-templates.mjs';
import { marketPage } from '../site-source/market-page.mjs';
const origin='https://brothers-digital.pages.dev';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const lines=s=>s.split(/\n|\\n/).map(esc).join('<br>');
const t=(language,fr,en)=>language==='fr'?fr:en;
const routes=(language,p)=>language==='fr'?`/fr/projets/${p.id}/`:`/en/work/${p.id}/`;
const svg=fs.readFileSync('public/assets/brand-mark.svg','utf8');
const logo=svg.replace(/<svg[^>]*>/,'<svg class="brand-icon" viewBox="0 0 742 567" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">').replace(' id="bd-mark"','');
const source=fs.readFileSync('site-source/index.html','utf8');
const pages={};
const localized=(html,language)=>html.replace(/(<([a-z0-9]+)\b[^>]*data-fr="([^"]*)"[^>]*data-en="([^"]*)"[^>]*>)([\s\S]*?)(<\/\2>)/gi,(_,open,tag,fr,en,body,close)=>open+lines(language==='fr'?fr:en)+close)
  .replace(/(<[^>]+data-placeholder-fr="([^"]*)"[^>]+data-placeholder-en="([^"]*)"[^>]*>)/g,(_,tag,fr,en)=>tag.replace(/placeholder="[^"]*"/,`placeholder="${esc(language==='fr'?fr:en)}"`))
  .replace(/(<[^>]+data-aria-fr="([^"]*)"[^>]+data-aria-en="([^"]*)"[^>]*>)/g,(_,tag,fr,en)=>tag.replace(/aria-label="[^"]*"/,`aria-label="${esc(language==='fr'?fr:en)}"`));
const applyLogo=html=>html.replace(/<span([^>]*\bdata-logo[^>]*)>\s*<\/span>/g,(_,attrs)=>`<span${attrs}>${logo}</span>`);
const assetMap={'sculpture.png':'sculpture-1024.webp','identity.png':'identity-1536.webp','portfolio.jpg':'portfolio-1200.webp','amine.jpg':'amine-1200.webp','archive.jpg':'archive-1200.webp','brand-mark.png':'brand-mark.svg'};
function images(html,wide=false){html=html.replaceAll('width="1440" height="960"','width="1200" height="750"');for(const[a,b]of Object.entries(assetMap))html=html.replaceAll('/assets/'+a,'/assets/'+b).replaceAll('assets/'+a,'assets/'+b);return html.replace(/<img([^>]*src="\/assets\/(sculpture|identity|portfolio|amine|archive)-(1024|1536|1200)\.webp"[^>]*)>/g,(_,attrs,name,size)=>{const small=name==='identity'?800:640;return `<img${attrs} srcset="/assets/${name}-${small}.webp ${small}w, /assets/${name}-${size}.webp ${size}w" sizes="${wide?'(max-width:760px) 90vw, 92vw':'(max-width:760px) 90vw, 50vw'}">`;});}
let css=fs.readFileSync('site-source/styles.css','utf8').replaceAll('studio-regular.otf','studio-regular.woff2').replaceAll('studio-bold.otf','studio-bold.woff2').replaceAll("format('opentype')","format('woff2')");
fs.writeFileSync('public/styles.css',css);
for(const [from,to]of [['common.js','common.js'],['sculpture.js','sculpture.js'],['v2.css','v2.css'],['multipage.css','multipage.css'],['case.js','case.js'],['work.js','work.js'],['services.js','services.js'],['contact.js','contact.js'],['viewer.js','viewer.js'],['studio.js','studio.js'],['elevated.css','elevated.css'],['living.css','living.css'],['living.js','living.js'],['studio-3d.js','studio-3d.js'],['studio-3d.css','studio-3d.css'],['edition.css','edition.css'],['market.css','market.css'],['market.js','market.js']]){if(from==='contact.js'){const helper=fs.readFileSync('site-source/submission-state.mjs','utf8').replace(/^export /gm,'');fs.writeFileSync('public/'+to,fs.readFileSync('site-source/'+from,'utf8').replace('/* SUBMISSION_STATE */',helper));}else fs.copyFileSync('site-source/'+from,'public/'+to);}
const stamp=crypto.createHash('sha256').update(css+['common.js','work.js','services.js','contact.js','case.js','sculpture.js','v2.css','multipage.css','elevated.css','viewer.js','studio.js','submission-state.mjs','living.js','living.css','studio-3d.js','studio-3d.css','edition.css','market.css','market.js'].map(file=>fs.readFileSync('site-source/'+file,'utf8')).join('')).digest('hex').slice(0,10);
function finish(html,language,url,alternate,title,description){
  const kind=Object.entries(pageRoutes[language]).find(([,path])=>path===url)?.[0]||(/\/(?:projets|work)\/[^/]+\/$/.test(url)?'case':'not-found');
  html=localized(html,language);html=enhanceDocument(html,{language,kind,url,projects,pageRoutes});if(kind==='work'||kind==='case')html=html.replace('</head>','<script defer src="/viewer.js"></script></head>');html=html.replace('</head>','<link rel="stylesheet" href="/living.css"><script defer src="/living.js"></script></head>');if(kind==='studio')html=html.replace('</head>','<link rel="stylesheet" href="/studio-3d.css"><script defer src="/studio-3d.js"></script></head>');html=html.replace('</head>','<link rel="stylesheet" href="/edition.css"></head>');html=applyLogo(html);html=images(html,kind==='case');
  html=html.replace(/<html[^>]*>/,`<html lang="${language}" data-motion="on" data-page="${kind}" data-alternate-path="${alternate}">`);
  html=html.replace(/<title>[\s\S]*?<\/title>/,`<title>${esc(title)}</title>`).replace(/<meta name="description"[^>]*>/,`<meta name="description" content="${esc(description)}">`);
  html=html.replace(/<meta property="og:title"[^>]*>/,`<meta property="og:title" content="${esc(title)}">`).replace(/<meta property="og:description"[^>]*>/,`<meta property="og:description" content="${esc(description)}">`).replace(/<meta property="og:url"[^>]*>/,`<meta property="og:url" content="${origin+url}">`).replace(/<link rel="canonical"[^>]*>/,`<link rel="canonical" href="${origin+url}">`);
  // Search engines and social previews should use the same primary domain.
  html=html.replace(/<meta property="og:image"[^>]*>/,`<meta property="og:image" content="${origin}/assets/identity-1536.webp">`);
  if(kind!=='not-found')html=html.replace('</head>',
    '<meta name="robots" content="index,follow,max-image-preview:large">'+
    '<meta name="twitter:card" content="summary_large_image">'+
    '<meta property="og:site_name" content="Brothers Digital"></head>');
  const fr=language==='fr'?url:alternate,en=language==='en'?url:alternate;
  const organizationId=origin+'/#organization';
  const websiteId=origin+'/#website';
  const seoGraph={'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':organizationId,name:'Brothers Digital',
      alternateName:['Brothers Digital Agency','BDA'],url:origin+'/fr/',
      logo:origin+'/assets/favicon.svg',
      description:'Independent Moroccan digital studio creating websites, applications and visual identities.',
      areaServed:{'@type':'Country',name:'Morocco'},
      sameAs:['https://www.instagram.com/brothers_digital_agency/']},
    {'@type':'WebSite','@id':websiteId,url:origin+'/',name:'Brothers Digital',
      inLanguage:['fr','en'],publisher:{'@id':organizationId}},
    {'@type':'WebPage','@id':origin+url+'#webpage',url:origin+url,name:title,description,
      inLanguage:language,isPartOf:{'@id':websiteId},about:{'@id':organizationId}}
  ]};
  if(kind==='case'){
    const project=projects.find(p=>url.endsWith('/'+p.id+'/'));
    if(project)seoGraph['@graph'].push({'@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:t(language,'Accueil','Home'),item:origin+pageRoutes[language].home},
      {'@type':'ListItem',position:2,name:t(language,'Projets','Work'),item:origin+pageRoutes[language].work},
      {'@type':'ListItem',position:3,name:project.title,item:origin+url}
    ]});
  }
  html=html.replace('</head>',`<link rel="alternate" hreflang="fr" href="${origin+fr}"><link rel="alternate" hreflang="en" href="${origin+en}"><link rel="alternate" hreflang="x-default" href="${origin+fr}"><meta property="og:locale" content="${language==='fr'?'fr_FR':'en_GB'}"><script type="application/ld+json">${JSON.stringify(seoGraph)}</script></head>`);
  html=html.replace(/(href|src)="\/(styles\.css|v2\.css|multipage\.css|elevated\.css|living\.css|living\.js|studio-3d\.css|edition\.css|market\.css|market\.js|studio-3d\.js|viewer\.js|studio\.js|common\.js|work\.js|services\.js|contact\.js|sculpture\.js|case\.js)"/g,(_,attr,file)=>`${attr}="/${file}?v=${stamp}"`);
  if(language==='en')html=html.replaceAll('>MAROC <span','>MOROCCO <span').replaceAll('Sculpture interactive : trois formes interconnectées','Interactive sculpture: three connected forms').replaceAll('Aperçu du portfolio personnel MoD — Field Notes','Preview of the personal portfolio MoD — Field Notes').replaceAll('Concept d’interface AMINE AI inspiré de la culture marocaine','AMINE AI interface concept inspired by Moroccan culture').replaceAll('Site personnel HAMMOU — The Sound Archive, collection musicale et visuelle','HAMMOU — The Sound Archive personal music and visual website').replaceAll('Identité visuelle Brothers Digital : logo interlock, graphite, ivoire et olive','Brothers Digital visual identity: interlock logo, graphite, ivory and olive').replaceAll('aria-label="Switch to English"','aria-label="Passer en français"').replaceAll('aria-label="Navigation principale"','aria-label="Main navigation"').replaceAll('aria-label="Navigation mobile"','aria-label="Mobile navigation"').replaceAll('aria-label="Filtrer les projets"','aria-label="Filter projects"').replaceAll('aria-label="Brothers Digital — Accueil"','aria-label="Brothers Digital — Home"').replaceAll('aria-label="Ouvrir le menu"','aria-label="Open menu"');
  return html;
}
const header=source.match(/<header[\s\S]*?<\/header>/)[0]+source.slice(source.indexOf('<div class="mobile-menu"'),source.indexOf('<main'));
const footer=source.match(/<footer[\s\S]*?<\/footer>/)[0];
const baseHead=source.slice(0,source.indexOf('<body>'))
 .replace('<script defer src="/sculpture.js"></script>','')
 .replace('<script defer src="/app.js"></script>','')
 .replace('</head>','<link rel="stylesheet" href="/multipage.css"><link rel="stylesheet" href="/elevated.css"></head>');
const head=baseHead.replace('</head>','<script defer src="/case.js"></script></head>');
const intro=source.match(/<div class="intro intro-v2"[\s\S]*?<\/div>\s*<div class="scroll-progress"/)[0].replace(/\s*<div class="scroll-progress"$/,'');
const tail=source.slice(source.indexOf('<div class="cursor-follower"'),source.indexOf('</body>'));
for(const language of ['fr','en']){
 const content=mainPages(source,language);
 for(const [kind,page]of Object.entries(content)){
  const url=pageRoutes[language][kind],alternate=pageRoutes[language==='fr'?'en':'fr'][kind];
  const scripts=kind==='home'?'<script defer src="/sculpture.js"></script>':['work','services','studio','contact'].includes(kind)?`<script defer src="/${kind}.js"></script>`:'';
  let html=baseHead.replace('</head>',scripts+'</head>')+`<body class="site-page page-${kind}"><a href="#main" class="skip-link">${t(language,'Aller au contenu','Skip to content')}</a>${kind==='home'?intro:''}<div class="scroll-progress" aria-hidden="true"></div>${pageNavigation(header,language,kind)}<main id="main" tabindex="-1" class="${kind==='home'?'home-main':'standalone-main'}">${page.main}</main>${pageFooter(footer,language,kind)}${tail}</body></html>`;
  for(const p of projects){html=html.replaceAll(`__CASE_${p.id}__`,routes(language,p));html=html.replace(new RegExp(`(data-project-link="${p.id}"[^>]*aria-label=")[^"]*"`),`$1${t(language,'Explorer','Explore')} ${esc(p.title)}"`);}
  html=html.replace('<span class="lang-fr is-active">',`<span class="lang-fr${language==='fr'?' is-active':''}">`).replace('<span class="lang-en">',`<span class="lang-en${language==='en'?' is-active':''}">`);
  pages[url]=finish(html,language,url,alternate,page.title,page.description);
 }
}
for (const language of ['fr','en']) {
  const route = pageRoutes[language].market;
  const alternate = pageRoutes[language === 'fr' ? 'en' : 'fr'].market;
  const title = language === 'fr'
    ? 'BDA Market — Éditions créatives originales'
    : 'BDA Market — Original creative editions';
  const description = language === 'fr'
    ? 'Découvrez les ressources numériques originales de Brothers Digital : web, identité, UI, 3D, mouvement et outils créatifs.'
    : 'Discover original digital resources from Brothers Digital: web, identity, UI, 3D, motion and creative tools.';
  pages[route] = finish(marketPage(language, pageRoutes), language, route, alternate, title, description);
}
pages['/']=pages['/fr/'];
function caseExperience(p,language){
 if(p.repository){const ix=language==='fr'?0:1;return `<div class="case-code"><div class="case-code-heading"><div><span class="eyebrow">${t(language,'DU PROJET AU CODE','FROM THE PROJECT TO THE CODE')}</span><h3>${t(language,'L’idée prend forme.<br>Le code la fait vivre.','An idea takes shape.<br>Code brings it to life.')}</h3></div><a class="case-repository-link" href="${p.repository}" target="_blank" rel="noopener noreferrer">${t(language,'Explorer le dépôt GitHub','Explore the GitHub repository')} <span aria-hidden="true">↗</span></a></div><ul class="case-stack" aria-label="${t(language,'Technologies du projet','Project technologies')}">${p.stack.map(s=>`<li>${esc(s)}</li>`).join('')}</ul><div class="case-source-grid">${p.sourceFiles.map((f,i)=>`<a href="${p.repository}/blob/${p.sourceBranch || "main"}/${f.path.split('/').map(encodeURIComponent).join('/')}" target="_blank" rel="noopener noreferrer"><span class="source-file-index">0${i+1} <span aria-hidden="true">↗</span></span><h4>${esc(f.label[ix])}</h4><p>${esc(f.detail[ix])}</p><code>${esc(f.path)}</code><span class="source-file-link">${t(language,'Voir le fichier source','View source file')} <span aria-hidden="true">↗</span></span></a>`).join('')}</div><p class="case-code-credit">${esc(p.repositoryName)} <span>· ${p.liveUrl ? t(language,'Site publié','Published website') : t(language,'Projet personnel','Personal build')}</span></p></div>`;}
 if(p.id==='identity')return `<div class="case-brand-playground" data-swatch="ivory"><div class="case-brand-preview"><span data-logo></span><strong>brothers<br>digital.</strong><small>DESIGN. DEVELOPMENT. GROWTH.</small></div><div class="case-swatches" role="group" aria-label="${t(language,'Choisir une couleur','Choose a color')}">${[['ivory','Ivoire','Ivory','#f2efe7'],['graphite','Graphite','Graphite','#202522'],['olive','Olive','Olive','#a3aa91']].map(([id,fr,en,color],i)=>`<button type="button" data-case-swatch="${id}" aria-pressed="${i===0}"><i style="background:${color}"></i>${t(language,fr,en)}</button>`).join('')}</div></div>`;
 if(p.id==='archive')return `<div class="case-sound-art"><span>THE SOUND<br><em>ARCHIVE.</em></span><div class="sound-bars" aria-hidden="true">${Array.from({length:24},(_,i)=>`<i style="--bar:${i};--bar-height:${20+(i*37)%80}%"></i>`).join('')}</div><button type="button" id="visualizer-toggle" aria-pressed="false">${t(language,'Pause de l’animation Ⅱ','Pause animation Ⅱ')}</button><small>${t(language,'EXPLORATION VISUELLE / SANS AUDIO','VISUAL EXPLORATION / NO AUDIO')}</small></div>`;
 if(p.id==='amine')return `<div class="case-culture-art"><span class="culture-word" lang="ar" dir="rtl">دارجة</span><div><span class="eyebrow">INTERFACE / CULTURE / DIRECTION</span><p>${t(language,'Un univers reconnaissable.\nUne lecture claire.','A recognizable world.\nA clear conversation.').split('\n').join('<br>')}</p><div class="culture-palette"><i></i><i></i><i></i></div></div></div>`;
 return `<div class="case-type-art"><label for="type-experiment">${t(language,'Donnez un mot à votre univers.','Give your world a word.')}</label><input id="type-experiment" maxlength="18" value="${t(language,'Explorer.','Explore.')}" aria-label="${t(language,'Votre mot','Your word')}"><div class="type-art-output" id="type-art-output">${t(language,'Explorer','Explore')}<span>.</span></div><div class="type-art-choices" role="group" aria-label="${t(language,'Couleur de l’exploration','Exploration color')}"><button type="button" data-type-color="purple" aria-pressed="true">${t(language,'Violet','Purple')}</button><button type="button" data-type-color="ivory" aria-pressed="false">${t(language,'Ivoire','Ivory')}</button><button type="button" data-type-color="olive" aria-pressed="false">Olive</button></div><small>${t(language,'EXPLORATION TYPOGRAPHIQUE INTERACTIVE','INTERACTIVE TYPOGRAPHIC EXPLORATION')}</small></div>`;
}
for(const language of ['fr','en'])for(let i=0;i<projects.length;i++){
 const p=projects[i],next=projects[(i+1)%projects.length],ix=language==='fr'?0:1,url=routes(language,p),alternate=routes(language==='fr'?'en':'fr',p);
 const nav=pageNavigation(header,language,'case');
 const foot=pageFooter(footer,language,'case');
 let html=head+`<body class="case-page case-theme-${p.theme}"><a href="#main" class="skip-link">${t(language,'Aller au contenu','Skip to content')}</a><div class="scroll-progress" aria-hidden="true"></div>${nav}<main id="main" tabindex="-1"><section class="case-page-hero section-pad"><div class="case-breadcrumb"><a href="${pageRoutes[language].work}">← ${t(language,'Tous les projets','All projects')}</a><span>${esc(p.type[ix])}</span><button type="button" id="share-project">${t(language,'Partager ↗','Share ↗')}</button><span class="sr-only" id="share-status" role="status"></span></div><div class="case-title-row"><div><span class="eyebrow">${String(i+1).padStart(2,'0')} / ${t(language,'PROJETS CHOISIS','SELECTED WORK')}</span><h1>${esc(p.title)}</h1><p>${lines(p.headline[ix])}</p></div><span class="case-side-mark" aria-hidden="true">↘</span></div><div class="case-page-cover" style="view-transition-name:project-${p.id};background:${p.color}"><img src="${projectAsset(p)}" width="${p.image==='identity'?1536:1200}" height="${p.cover?900:p.image==='identity'?1024:750}" alt="${esc(p.title+' — '+p.type[ix])}" fetchpriority="high"></div><p class="case-provenance">${esc(p.note[ix])}</p>${p.repository?`<div class="case-repository-bar"><span>${esc(p.repositoryName)}</span><div class="case-repository-actions">${p.liveUrl ? `<a class="case-live-link" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">${t(language,"Visiter le site","Visit live website")} <span aria-hidden="true">↗</span></a>` : ""}<a href="${p.repository}" target="_blank" rel="noopener noreferrer">${t(language,'Voir le code sur GitHub','View code on GitHub')} <span aria-hidden="true">↗</span></a></div></div>`:''}</section><section class="case-story section-pad"><div class="case-story-lead reveal"><span class="eyebrow">${t(language,'LE CONTEXTE','THE CONTEXT')}</span><h2>${esc(p.summary[ix])}</h2></div><div class="case-story-grid"><article class="reveal"><span class="eyebrow">01 / ${t(language,'L’INTENTION','THE IDEA')}</span><p>${esc(p.challenge[ix])}</p></article><article class="reveal"><span class="eyebrow">02 / ${t(language,'L’APPROCHE','THE APPROACH')}</span><p>${esc(p.approach[ix])}</p></article><aside class="reveal"><span class="eyebrow">${t(language,'LE TERRAIN','THE DISCIPLINES')}</span><ul>${p.terrain[ix].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></aside></div></section><section class="case-feature section-pad"><div class="section-label reveal"><span>${t(language,'UNE IDÉE, UN CARACTÈRE','AN IDEA, A CHARACTER')}</span><span>${esc(p.title)}</span></div><div class="case-quote reveal">${lines(p.quote[ix])}</div>${caseExperience(p,language)}</section><section class="case-decision-section section-pad"><div class="case-decisions"><h2 class="reveal">${t(language,'Chaque choix<br><em>a sa raison.</em>','Every choice<br><em>has a reason.</em>')}</h2><ol>${p.decisions[ix].map((x,j)=>`<li class="reveal"><span>0${j+1}</span><p>${esc(x)}</p></li>`).join('')}</ol></div></section><section class="case-explore section-pad"><div class="section-label reveal"><span>${t(language,'EXPLORER LES DÉTAILS','EXPLORE THE DETAILS')}</span><span>${t(language,'APERÇU INTERACTIF','INTERACTIVE PREVIEW')}</span></div><div class="case-explorer-tools" role="group" aria-label="${t(language,'Vue du projet','Project view')}"><button type="button" data-view="overview" aria-pressed="true">${t(language,'Vue d’ensemble','Overview')}</button><button type="button" data-view="layout" aria-pressed="false">${t(language,'Composition','Composition')}</button><button type="button" data-view="detail" aria-pressed="false">${t(language,'Détails','Details')}</button></div><div class="case-explorer" data-view="overview"><img src="${projectAsset(p)}" alt="${esc(p.title)} — ${t(language,'exploration du visuel','visual exploration')}" loading="lazy"></div><p class="case-explore-note" data-overview="${t(language,'Le projet dans son ensemble.','The project at a glance.')}" data-layout="${t(language,'Un regard rapproché sur les proportions et la hiérarchie.','A closer look at proportions and hierarchy.')}" data-detail="${t(language,'Un détail du langage visuel présenté.','A detail of the visual language presented.')}">${t(language,'Le projet dans son ensemble.','The project at a glance.')}</p></section><section class="case-next-section section-pad"><a class="case-next-project" href="${routes(language,next)}"><div><span class="eyebrow">${t(language,'CONTINUER L’EXPLORATION','KEEP EXPLORING')}</span><h2>${esc(next.title)}</h2><p>${esc(next.type[ix])}</p></div><img src="${projectAsset(next,'small')}" alt="" loading="lazy"><span class="next-project-arrow">↗</span></a><div class="case-bottom-cta"><p>${t(language,'Et si on écrivait votre histoire ?','What if we wrote your story?')}</p><a class="text-link" href="${pageRoutes[language].contact}"><span>${t(language,'Parlons de votre projet','Let’s talk about your project')}</span><span>↗</span></a></div></section></main>${foot}</body></html>`;
 html=html.replace('<span class="lang-fr is-active">',`<span class="lang-fr${language==='fr'?' is-active':''}">`).replace('<span class="lang-en">',`<span class="lang-en${language==='en'?' is-active':''}">`);
 pages[url]=finish(html,language,url,alternate,p.title+' — Brothers Digital',p.summary[ix]).replace(/<meta property="og:image"[^>]*>/,`<meta property="og:image" content="${origin}${projectAsset(p)}">`);
}
for (const language of ['fr','en']) {
 const url=`/${language}/404/`, alternate=language==='fr'?'/en/404/':'/fr/404/';
 pages[url]=finish(baseHead+`<body><main class="not-found"><span data-logo></span><span class="eyebrow">404 / ${t(language,'HORS DES SENTIERS','UNCHARTED TERRITORY')}</span><h1>${t(language,'Une autre<br><em>direction.</em>','A different<br><em>direction.</em>')}</h1><p>${t(language,'Cette page n’existe pas. Le prochain projet, lui, commence peut-être ici.','This page doesn’t exist. Your next project could start here.')}</p><a class="button-dark" href="/${language}/">${t(language,'Retour au studio','Back to the studio')} ↗</a></main></body></html>`,language,url,alternate,t(language,'Page introuvable','Page not found')+' — Brothers Digital',t(language,'Retrouvez le studio Brothers Digital.','Return to Brothers Digital studio.')).replace('</head>','<meta name="robots" content="noindex,follow"></head>');
}
pages['/404/']=pages['/fr/404/'];
fs.mkdirSync('generated',{recursive:true});fs.writeFileSync('generated/pages.json',JSON.stringify(pages));
fs.writeFileSync('public/robots.txt',`User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${origin}/sitemap.xml\n`);
const locations=Object.keys(pages).filter(p=>p!=='/'&&!p.endsWith('/404/'));fs.writeFileSync('public/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${locations.map(p=>`<url><loc>${origin+p}</loc></url>`).join('')}</urlset>`);
console.log(`Built ${Object.keys(pages).length} localized HTML documents, shared assets, robots.txt and sitemap.xml.`);
