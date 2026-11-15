import { projects, projectAsset } from './projects.mjs';
import { homePage } from './home-page.mjs';

export const pageRoutes = {
  fr: { home: '/fr/', work: '/fr/projets/', services: '/fr/services/', studio: '/fr/studio/', contact: '/fr/contact/', market: '/fr/marche/' },
  en: { home: '/en/', work: '/en/work/', services: '/en/services/', studio: '/en/studio/', contact: '/en/contact/', market: '/en/market/' },
};

const text = (language, fr, en) => language === 'fr' ? fr : en;
const labels = {
  fr: { home: 'Accueil', work: 'Projets', services: 'Services', studio: 'Le studio', contact: 'Contact', market: 'Boutique' },
  en: { home: 'Home', work: 'Work', services: 'Services', studio: 'The studio', contact: 'Contact', market: 'Market' },
};

export function pageNavigation(header, language, active) {
  const routes = pageRoutes[language];
  const localize = html => html.replaceAll('href="#accueil"', `href="${routes.home}"`)
    .replaceAll('href="#projets"', `href="${routes.work}"`)
    .replaceAll('href="#expertises"', `href="${routes.services}"`)
    .replaceAll('href="#studio"', `href="${routes.studio}"`)
    .replaceAll('href="#contact"', `href="${routes.contact}"`)
    .replaceAll('data-fr="Expertises" data-en="Expertise">Expertises', 'data-fr="Services" data-en="Services">Services');
  let html = localize(header);
  const marketLink = `<a class="market-nav-link" href="${routes.market}">${labels[language].market}<span aria-hidden="true"> ↗</span></a>`;
  html = html.replace('</nav>', `${marketLink}</nav>`);
  html = html.replace('</nav>', `${marketLink}</nav>`);
  const current = routes[active === 'case' ? 'work' : active];
  if (current) html = html.replaceAll(`href="${current}"`, `href="${current}" aria-current="page"`);
  return html;
}

export function pageFooter(footer, language, active) {
  const routes = pageRoutes[language];
  if (active === 'home') return `<footer class="hook-footer"><span>© <span id="year">2026</span> Brothers Digital</span><div><a href="https://www.instagram.com/brothers_digital_agency/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><button type="button" id="motion-toggle" aria-pressed="true">${text(language, 'Animations : oui', 'Motion: on')}</button><button type="button" id="replay-intro" class="hook-replay" aria-label="${text(language, 'Revoir l’intro', 'Replay intro')}" title="${text(language, 'Revoir l’intro', 'Replay intro')}">↻</button></div></footer>`;
  const nav = `<nav class="footer-pages" aria-label="${text(language, 'Explorer le studio', 'Explore the studio')}">${Object.entries(routes).map(([key, href]) => `<a href="${href}"${key === (active === 'case' ? 'work' : active) ? ' aria-current="page"' : ''}>${labels[language][key]}<span aria-hidden="true">↗</span></a>`).join('')}</nav>`;
  let html = footer.replace('href="#accueil"', `href="${routes.home}"`).replaceAll('href="#accueil"', 'href="#main"');
  if (active !== 'home') html = html.replace(/<button[^>]*id="replay-intro"[\s\S]*?<\/button>/, '');
  return html.replace('<div class="footer-big"', nav + '<div class="footer-big"');
}

export function documentLinks(html, language) {
  const routes = pageRoutes[language];
  const map = { accueil: routes.home, projets: routes.work, expertises: routes.services, studio: routes.studio, contact: routes.contact, questions: routes.services + '#questions' };
  for (const [id, href] of Object.entries(map)) html = html.replaceAll(`href="#${id}"`, `href="${href}"`);
  return html.replace(/<button([^>]*data-brief-service="([^"]+)"[^>]*)>([\s\S]*?)<\/button>/g, (_, attrs, service, body) => `<a${attrs.replace(/\s+type="button"/, '')} href="${routes.contact}?service=${service}">${body}</a>`);
}

function section(source, id) {
  const expression = new RegExp(`<section\\b[^>]*${id.startsWith('.') ? `class="${id.slice(1)}[^"]*"` : `id="${id}"`}[^>]*>[\\s\\S]*?<\\/section>`);
  const found = source.match(expression);
  if (!found) throw new Error('Missing page source section: ' + id);
  return found[0];
}

function promote(html, id) {
  const expression = new RegExp(`<h2([^>]*id="${id}"[^>]*)>([\\s\\S]*?)<\\/h2>`);
  return html.replace(expression, (_, attrs, content) => `<h1${attrs.replace('class="reveal"', 'class="page-heading reveal"')}>${content}</h1>`);
}

function nextStep(language, title, body, label, href) {
  return `<section class="page-next section-pad"><div class="page-next-copy reveal"><span class="eyebrow">${text(language, 'ÉCRIVONS LA SUITE', 'LET’S WRITE WHAT’S NEXT')}</span><h2>${title}</h2><p>${body}</p></div><a class="page-next-link reveal" href="${href}"><span>${label}</span><span aria-hidden="true">↗</span></a></section>`;
}

function repositoryCards(language) {
  const ix = language === 'fr' ? 0 : 1;
  return projects.filter(p => p.repository).map(p => `<article class="project-card project-github project-${p.id} reveal" data-category="web code" data-project="${p.id}"><a class="project-open" data-project-link="${p.id}" href="__CASE_${p.id}__" aria-label="${text(language,'Explorer','Explore')} ${p.title}"><div class="project-art"><img class="repo-cover" src="${projectAsset(p)}" alt="${p.liveUrl ? text(language,"Capture du site en ligne","Screenshot of the live site") : text(language,"Présentation éditoriale du projet","Editorial project cover for")} ${p.title}" width="1200" height="900" loading="lazy"><span class="project-badge">${p.liveUrl ? text(language,"SITE EN LIGNE","LIVE WEBSITE") : text(language,"PROJET GITHUB","GITHUB PROJECT")}</span><span class="project-arrow" aria-hidden="true">↗</span><span class="project-hover-label">${text(language,'EXPLORER','EXPLORE')}</span></div><div class="project-caption"><div><h3>${p.title}</h3><p>${p.card[ix]}</p></div><span class="project-type">${p.stack.slice(0,2).join(' / ').toUpperCase()}</span></div></a><div class="project-source"><span>${p.liveUrl ? text(language,"SITE PUBLIÉ","PUBLISHED WEBSITE") : text(language,"PROJET PERSONNEL","PERSONAL BUILD")}</span><div class="project-source-actions">${p.liveUrl ? `<a class="project-visit" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" aria-label="${text(language,"Visiter le site","Visit website")} ${p.title}">${text(language,"Voir le site","Visit website")} <span aria-hidden="true">↗</span></a>` : ""}<a href="${p.repository}" target="_blank" rel="noopener noreferrer" aria-label="${text(language,"Voir le code de","View the source for")} ${p.title} ${text(language,"sur GitHub, nouvel onglet","on GitHub, new tab")}">${text(language,"Code sur GitHub","Code on GitHub")} <span aria-hidden="true">↗</span></a></div></div></article>`).join('');
}

export function mainPages(source, language) {
  const routes = pageRoutes[language];
  const work = section(source, 'projets')
    .replace('<div class="project-grid" id="project-grid">', '<div class="project-grid" id="project-grid">' + repositoryCards(language))
    .replace('<span id="work-count">04</span>', `<span id="work-count">${String(projects.length).padStart(2,'0')}</span>`);
  const hero = homePage(language, routes);
  const cta = nextStep(language, text(language, 'Votre prochaine idée.<br><em>Notre prochain projet.</em>', 'Your next idea.<br><em>Our next project.</em>'), text(language, 'Un premier échange pour découvrir ce que nous pouvons créer ensemble.', 'A first conversation to discover what we can create together.'), text(language, 'Parlons de votre projet', 'Let’s talk about your project'), routes.contact);
  const services = promote(section(source, 'expertises'), 'expertise-heading').replace('02 / ', '01 / ') + section(source, 'questions').replace('05 / ', '02 / ');
  const studio = promote(section(source, 'studio'), 'studio-heading').replace('03 / ', '01 / ') + section(source, '.process').replace('04 / ', '02 / ');
  const contact = promote(section(source, 'contact'), 'contact-heading').replace('06 / ', '01 / ');
  const all = {
    home: { main: hero, title: text(language, 'Brothers Digital | Agence web & design au Maroc', 'Brothers Digital | Web Design & Development in Morocco'), description: text(language, 'Studio digital au Maroc : création de sites web, développement d’applications, design de marque et stratégie digitale pour vos projets.', 'Moroccan digital studio for web design, website development, applications and visual identity. Explore our work and creative services.') },
    work: { main: promote(work, 'work-heading') + nextStep(language, text(language, 'À votre projet<br><em>de prendre forme.</em>', 'Time for your project<br><em>to take shape.</em>'), text(language, 'Vous avez une idée en tête ? Donnons-lui un caractère qui vous ressemble.', 'Have something in mind? Let’s give it a character of its own.'), text(language, 'Créer avec nous', 'Create with us'), routes.contact), title: text(language, 'Projets web, applications & design | Brothers Digital', 'Websites, Apps & Design Portfolio | Brothers Digital'), description: text(language, 'Explorez les sites, applications, boutiques et identités visuelles conçus par Brothers Digital, dont AM ELITE DRIVE, OFFRUE et AURA.', 'Explore websites, apps and visual identities by Brothers Digital, including AM ELITE DRIVE, OFFRUE and AURA.') },
    services: { main: services + cta, title: text(language, 'Création de sites web, apps & branding | Brothers Digital', 'Services — Web, applications & design — Brothers Digital'), description: text(language, 'Création de sites web, développement d’applications, identité visuelle et stratégie digitale au Maroc. Découvrez les services de Brothers Digital.', 'Explore web development, apps, visual identity and digital design services by Brothers Digital, an independent studio based in Morocco.') },
    studio: { main: studio + cta, title: text(language, 'Studio digital au Maroc | Équipe Brothers Digital', 'Meet the Moroccan Digital Studio | Brothers Digital'), description: text(language, 'Découvrez les quatre membres de Brothers Digital : un studio marocain associant design, développement web et stratégie pour vos projets.', 'Meet the four-person Brothers Digital studio in Morocco, combining design, web development and strategy for digital projects.') },
    contact: { main: contact, title: text(language, 'Contact agence web & design | Brothers Digital', 'Contact Brothers Digital | Web & Design Projects'), description: text(language, 'Contactez Brothers Digital pour votre site web, application, branding ou communication digitale. Décrivez votre idée et échangeons sur votre projet.', 'Contact Brothers Digital in Morocco about website development, applications, branding and creative digital services.') },
  };
  for (const value of Object.values(all)) value.main = documentLinks(value.main, language);
  return all;
}
