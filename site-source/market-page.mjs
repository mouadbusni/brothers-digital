const t = (language, fr, en) => language === 'fr' ? fr : en;

export function marketPage(language, pageRoutes) {
  const isFr = language === 'fr';
  const routes = pageRoutes[language];
  const otherRoutes = pageRoutes[isFr ? 'en' : 'fr'];
  const home = routes.home;
  const contact = routes.contact;
  const route = routes.market;
  const alternate = otherRoutes.market;
  const tr = (fr, en) => t(language, fr, en);
  const labels = {
    all: tr('Tout', 'All'),
    web: 'Web & code',
    identity: tr('Identité', 'Identity'),
    ui: 'UI',
    '3d': '3D',
    motion: tr('Mouvement', 'Motion'),
    business: tr('Entreprise', 'Business'),
  };

  const products = [
    {
      id: 'launchpad', category: 'web', title: 'BDA Launchpad', type: 'WEB & CODE', tag: '01',
      search: 'launchpad website template web code responsive site',
      art: '<div class="market-browser"><div class="market-browser-bar"><i></i><i></i><i></i></div><div class="market-browser-layout"><div class="market-browser-main">A better<br>starting point.</div><div class="market-browser-side"><i></i><i></i></div></div></div>',
      description: tr('Une base de site réfléchie pour les entreprises prêtes à se lancer.', 'A considered website foundation for businesses ready to launch.'),
    },
    {
      id: 'origin', category: 'identity', title: 'Origin Brand Kit', type: tr('IDENTITÉ & GRAPHISME', 'IDENTITY & GRAPHICS'), tag: '02',
      search: 'origin brand identity logo typography visual branding graphics',
      art: '<div class="market-brand-poster"><small>ORIGIN / BRAND STUDY 01</small><strong>Form<br>follows<br>feeling.</strong><i></i></div>',
      description: tr('Un système visuel compact pour donner un caractère reconnaissable à une marque.', 'A compact visual system for shaping a recognizable brand.'),
    },
    {
      id: 'gridline', category: 'ui', title: 'Gridline UI Kit', type: 'UI & DESIGN', tag: '03',
      search: 'gridline figma ui kit components interface system design',
      art: '<div class="market-ui-stack"><span></span><span></span><span></span></div>',
      description: tr('Une bibliothèque d’interfaces structurée pour les designers et développeurs.', 'A structured interface library for designers and developers.'),
    },
    {
      id: 'form', category: '3d', title: 'Form Studies 01', type: '3D & MOCKUPS', tag: '04',
      search: 'form studies blender 3d models mockups material objects scene',
      art: '<div class="market-3d-object"></div>',
      description: tr('Des formes 3D originales pour les visuels produit et les expérimentations.', 'Original 3D forms for product imagery and visual experiments.'),
    },
    {
      id: 'motion', category: 'motion', title: 'Motion Notes', type: tr('CONTENU & MOUVEMENT', 'CONTENT & MOTION'), tag: '05',
      search: 'motion notes social content animation transitions video templates',
      art: '<div class="market-motion-frames"><span>01</span><span>02</span><span>03</span></div>',
      description: tr('Des ressources de mouvement et de contenu pour une communication plus expressive.', 'Motion and content resources for more expressive communication.'),
    },
    {
      id: 'studio', category: 'business', title: 'The Studio Toolkit', type: tr('ENTREPRISE & PRODUCTIVITÉ', 'BUSINESS & PRODUCTIVITY'), tag: '06',
      search: 'studio toolkit business productivity notion workspace proposal project client',
      art: '<div class="market-business-sheet"><small>BDA / FIELD NOTES</small><strong>Make<br>the work<br>work.</strong><i></i><span>PLAN / BUILD / DELIVER</span></div>',
      description: tr('Des ressources pratiques pour organiser et livrer le travail créatif.', 'Practical resources for planning and delivering creative work.'),
    },
  ];

  const filterMarkup = ['all', 'web', 'identity', 'ui', '3d', 'motion', 'business']
    .map((key, index) => '<button class="market-filter" type="button" data-filter="' + key + '" aria-pressed="' + String(index === 0) + '">' + labels[key] + '</button>')
    .join('');

  const productMarkup = products.map(product =>
    '<article class="market-edition" data-category="' + product.category + '" data-search="' + product.search + '">' +
      '<button class="market-edition-button" type="button" data-edition="' + product.id + '" aria-haspopup="dialog">' +
        '<span class="market-edition-art art-' + product.id + '">' +
          '<span class="market-art-label">BDA / EDITION ' + product.tag + '</span>' +
          product.art +
          '<span class="market-art-number">' + product.tag + ' / 06</span>' +
        '</span>' +
        '<span class="market-edition-copy">' +
          '<span class="market-edition-topline"><span class="market-edition-category">' + product.type + '</span><span class="market-edition-state">' + tr('BIENTÔT', 'COMING SOON') + '</span></span>' +
          '<span class="market-edition-title-row"><strong class="market-edition-title">' + product.title + '</strong><span class="market-edition-arrow" aria-hidden="true">↗</span></span>' +
          '<span class="market-edition-description">' + product.description + '</span>' +
        '</span>' +
      '</button>' +
    '</article>'
  ).join('');

  const collections = [
    {
      index: 'COLLECTION / 01', title: tr('Construire une présence', 'Build a presence'),
      body: tr('Sites, interfaces et bases digitales pour passer de l’idée au lancement.', 'Websites, interfaces and digital foundations for moving from idea to launch.'),
      category: 'web',
    },
    {
      index: 'COLLECTION / 02', title: tr('Donner une identité', 'Give it an identity'),
      body: tr('Systèmes de marque, typographie et ressources visuelles pour créer du lien.', 'Brand systems, typography and visual resources that make ideas recognizable.'),
      category: 'identity',
    },
    {
      index: 'COLLECTION / 03', title: tr('Façonner un univers', 'Shape a world'),
      body: tr('Objets 3D, scènes et mouvement pour donner de la matière aux idées.', '3D objects, scenes and motion to give ideas a visual world.'),
      category: '3d',
    },
  ].map(item =>
    '<article class="market-collection"><span class="market-collection-number">' + item.index + '</span>' +
      '<span class="market-collection-shape" aria-hidden="true"></span><strong>' + item.title + '</strong><p>' + item.body + '</p>' +
      '<a class="market-collection-link" href="#editions" data-collection-filter="' + item.category + '">' +
        tr('Explorer la collection', 'Explore collection') + ' <span aria-hidden="true">↗</span></a></article>'
  ).join('');

  const mobileMenu =
    '<nav class="market-mobile-nav" id="market-mobile-nav" inert aria-label="' + tr('Navigation de la boutique', 'Market navigation') + '">' +
      '<a href="#editions">' + tr('Les éditions', 'Editions') + '</a>' +
      '<a href="#collections">' + tr('Collections', 'Collections') + '</a>' +
      '<a href="#about-market">' + tr('À propos', 'About') + '</a>' +
      '<a href="' + home + '">' + tr('Retour au studio BDA', 'Back to BDA Studio') + ' ↗</a>' +
    '</nav>';

  const head =
    '<!doctype html><html lang="' + language + '"><head>' +
      '<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<meta name="theme-color" content="#11130f">' +
      '<title>BDA Market — ' + tr('Éditions créatives originales', 'Original creative editions') + '</title>' +
      '<meta name="description" content="' + tr('BDA Market rassemble les créations numériques originales du studio Brothers Digital : web, identité, UI, 3D et ressources créatives.', 'BDA Market is the home of original digital creations by Brothers Digital: web, identity, UI, 3D and creative resources.') + '">' +
      '<meta property="og:title" content="BDA Market">' +
      '<meta property="og:description" content="' + tr('Les créations numériques originales de Brothers Digital.', 'Original digital creations from Brothers Digital.') + '">' +
      '<meta property="og:type" content="website">' +
      '<meta property="og:url" content="' + route + '">' +
      '<meta property="og:image" content="/assets/identity-1536.webp">' +
      '<link rel="canonical" href="' + route + '">' +
      '<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">' +
      '<link rel="preload" as="font" href="/assets/studio-bold.woff2" type="font/woff2" crossorigin>' +
      '<link rel="stylesheet" href="/market.css"><script defer src="/market.js"></script>' +
    '</head>';

  const body = [
    '<body class="market-page" id="top">',
    '<a class="market-skip" href="#market-main">' + tr('Aller au contenu', 'Skip to content') + '</a>',
    '<div class="market-topnote"><i aria-hidden="true"></i><span>' + tr('Les premières éditions prennent forme', 'The first editions are taking shape') + '</span><span aria-hidden="true">/</span><span>' + tr('Créations originales BDA uniquement', 'BDA originals only') + '</span></div>',
    '<header class="market-header">',
      '<a class="market-brand" href="' + route + '" aria-label="BDA Market — ' + tr('Accueil', 'Home') + '"><span class="market-brand-mark" data-logo></span><span class="market-brand-name">BDA <span>MARKET</span></span></a>',
      '<nav class="market-nav" aria-label="' + tr('Navigation principale', 'Main navigation') + '"><a href="#editions">' + tr('Éditions', 'Editions') + '</a><a href="#collections">Collections</a><a href="#about-market">' + tr('Le studio', 'The studio') + '</a></nav>',
      '<div class="market-head-actions">',
        '<a class="market-studio-link" href="' + home + '">' + tr('Retour au studio', 'Back to studio') + ' <span aria-hidden="true">↗</span></a>',
        '<a class="market-language" href="' + alternate + '" lang="' + (isFr ? 'en' : 'fr') + '" aria-label="' + tr('Switch to English', 'Passer en français') + '">' + (isFr ? '<strong>FR</strong> / EN' : 'FR / <strong>EN</strong>') + '</a>',
        '<button class="market-menu-toggle" id="market-menu-toggle" type="button" aria-label="' + tr('Ouvrir le menu', 'Open menu') + '" aria-expanded="false" aria-controls="market-mobile-nav">☰</button>',
      '</div>',
      mobileMenu,
    '</header>',
    '<main id="market-main">',
      '<section class="market-hero" aria-labelledby="market-heading">',
        '<div class="market-hero-copy">',
          '<span class="market-kicker">' + tr('LA BOUTIQUE CRÉATIVE DE BDA', 'THE BDA CREATIVE MARKET') + '</span>',
          '<h1 id="market-heading">' + tr('Des idées.<br>Des formes.<br>Du <em>possible.</em>', 'Ideas.<br>Made <em>tangible.</em><br>Made to move.') + '</h1>',
          '<p class="market-hero-description">' + tr('Des ressources numériques pensées, dessinées et développées au sein du studio. Des outils pour construire, créer et donner forme à la suite.', 'Digital resources imagined, designed and built inside the studio. Tools to build, create and shape what comes next.') + '</p>',
          '<div class="market-hero-actions"><a class="market-primary-link" href="#editions">' + tr('Explorer les éditions', 'Explore the editions') + ' <span aria-hidden="true">↘</span></a><a class="market-text-link" href="#about-market">' + tr('Pourquoi BDA Market ?', 'Why BDA Market?') + ' <span aria-hidden="true">↗</span></a></div>',
          '<div class="market-hero-foot"><span>' + tr('Un studio. Des créations originales.', 'One studio. Original creations.') + '</span><b aria-hidden="true"></b><span>DESIGN / DIGITAL / OBJECTS</span></div>',
        '</div>',
        '<div class="market-art" role="img" aria-label="' + tr('Composition abstraite en trois dimensions, une forme sculpturale olive entourée d’orbites fines.', 'Abstract three-dimensional composition with an olive sculptural form and fine orbit lines.') + '">',
          '<div class="market-art-grid" aria-hidden="true"></div><span class="market-art-coordinate top">BDA / OBJECT STUDY — 001</span><span class="market-art-coordinate bottom">MATERIAL / FORM / FUNCTION</span>',
          '<div class="market-orbit" aria-hidden="true"></div><div class="market-orbit two" aria-hidden="true"></div><div class="market-orbit three" aria-hidden="true"></div>',
          '<div class="market-sculpture" aria-hidden="true"><div class="market-sculpture-core"></div><div class="market-sculpture-ring"></div><div class="market-sculpture-shadow"></div></div>',
          '<div class="market-art-caption"><strong>FIRST FORM / 001</strong>' + tr('UNE ÉTUDE DE MATIÈRE', 'A STUDY IN MATERIAL') + '</div><span class="market-art-index">01 — 06</span>',
        '</div>',
      '</section>',
      '<div class="market-marquee" aria-hidden="true"><div class="market-marquee-track"><span>' +
        tr('FAIT PAR BDA', 'MADE BY BDA') + ' <i>✳</i> ' + tr('PENSÉ POUR CRÉER', 'MADE TO CREATE') + ' <i>✳</i> ORIGINAL DIGITAL GOODS <i>✳</i> ' +
        tr('CONÇU AU STUDIO', 'BUILT IN THE STUDIO') + ' <i>✳</i> ' + tr('FAIT PAR BDA', 'MADE BY BDA') + ' <i>✳</i> ' +
        tr('PENSÉ POUR CRÉER', 'MADE TO CREATE') + ' <i>✳</i> ORIGINAL DIGITAL GOODS <i>✳</i> ' + tr('CONÇU AU STUDIO', 'BUILT IN THE STUDIO') + ' <i>✳</i>' +
      '</span></div></div>',
      '<section class="market-section" id="editions" aria-labelledby="editions-heading">',
        '<div class="market-section-head"><div><span class="market-section-index">01 / ' + tr('LES PREMIÈRES ÉDITIONS', 'THE FIRST EDITIONS') + '</span><h2 id="editions-heading">' +
          tr('La suite se prépare.<br><em>Voici les premières pistes.</em>', 'The next thing is taking shape.<br><em>Meet the first ideas.</em>') +
        '</h2></div><p>' + tr('Une sélection de créations en développement au sein de BDA. Chaque édition sera publiée avec ses fichiers, aperçus, prérequis, licence et prix clairement présentés.', 'A selection of concepts in development inside BDA. Each edition will launch with its files, previews, requirements, license and price clearly presented.') + '</p></div>',
        '<div class="market-editions-toolbar"><div class="market-filters" role="group" aria-label="' + tr('Filtrer les éditions', 'Filter editions') + '">' + filterMarkup + '</div>',
          '<input class="market-search" id="market-search" type="search" placeholder="' + tr('Rechercher une idée…', 'Search the collection…') + '" aria-label="' + tr('Rechercher une édition', 'Search editions') + '"></div>',
        '<div class="market-editions-grid" id="market-editions-grid">' + productMarkup + '</div>',
        '<p class="market-no-results" id="market-no-results" role="status" hidden>' + tr('Aucune édition ne correspond à cette recherche.', 'No editions match that search.') + '</p>',
        '<span class="market-overline" style="display:block;margin-top:26px">' + tr('APERÇU DES CONCEPTS — PAS ENCORE EN VENTE', 'CONCEPT PREVIEW — NOT YET FOR SALE') + ' <span id="market-result-count">06</span> / 06</span>',
      '</section>',
      '<section class="market-section market-collection-section" id="collections" aria-labelledby="collections-heading">',
        '<div class="market-section-head"><div><span class="market-section-index">02 / ' + tr('COLLECTIONS', 'COLLECTIONS') + '</span><h2 id="collections-heading">' +
          tr('Choisissez votre<br><em>point de départ.</em>', 'Choose your<br><em>starting point.</em>') +
        '</h2></div><p>' + tr('Explorez par intention plutôt que par format. Les collections rassembleront les ressources BDA autour de ce que vous cherchez à créer.', 'Explore by intention, not file format. BDA collections will bring together resources around what you want to create.') + '</p></div>',
        '<div class="market-collections">' + collections + '</div>',
      '</section>',
      '<section class="market-studio-band" id="about-market"><div><span class="market-studio-label">03 / ' + tr('À PROPOS DE BDA MARKET', 'ABOUT BDA MARKET') + '</span></div><div>',
        '<h2>' + tr('Pas une place de marché ouverte.<br><em>Un studio qui partage son travail.</em>', 'Not an open marketplace.<br><em>A studio sharing its work.</em>') + '</h2>',
        '<p>' + tr('BDA Market est exclusivement consacré aux créations originales de Brothers Digital. Pas de catalogues de vendeurs externes, pas de fichiers anonymes, pas de produits revendus. Chaque ressource est imaginée, produite et vérifiée par notre studio avant sa sortie.', 'BDA Market is exclusively for original Brothers Digital creations. No external seller catalogues, no anonymous uploads, no resold products. Every resource is imagined, produced and checked by our studio before release.') + '</p>',
        '<div class="market-studio-proof"><span>' + tr('100 % créations BDA', '100% BDA originals') + '</span><span>' + tr('Qualité vérifiée', 'Reviewed before release') + '</span><span>' + tr('Licence claire', 'Clear licensing') + '</span></div>',
      '</div></section>',
      '<section class="market-bottom-cta"><div><span class="market-overline">' + tr('UN PROJET À CRÉER ?', 'SOMETHING TO BUILD?') + '</span><h2>' +
        tr('Besoin de plus que des ressources ?<br><em>Créons-le ensemble.</em>', 'Need more than a resource?<br><em>Let’s build it together.</em>') +
      '</h2></div><a class="market-primary-link" href="' + contact + '">' + tr('Découvrir les services BDA', 'Explore BDA services') + ' <span aria-hidden="true">↗</span></a></section>',
    '</main>',
    '<footer class="market-footer"><a class="market-footer-brand" href="' + home + '"><span class="market-brand-mark" data-logo></span><span>BDA MARKET</span></a>',
      '<span>© <span id="market-year">2026</span> ' + tr('BROTHERS DIGITAL — FAIT AU STUDIO', 'BROTHERS DIGITAL — MADE IN STUDIO') + '</span>',
      '<nav class="market-footer-links" aria-label="' + tr('Liens utiles', 'Useful links') + '"><a href="' + home + '">' + tr('Studio BDA', 'BDA Studio') + ' ↗</a><a href="' + contact + '">' + tr('Contact', 'Contact') + ' ↗</a><a href="https://www.instagram.com/brothers_digital_agency/" target="_blank" rel="noopener noreferrer">Instagram ↗</a></nav>',
    '</footer>',
    '<dialog class="market-dialog" id="market-dialog" aria-labelledby="market-dialog-title"><div class="market-dialog-inner">',
      '<div class="market-dialog-top"><span class="market-dialog-kicker" id="market-dialog-kicker">BDA MARKET / EDITION PREVIEW</span><button type="button" class="market-dialog-close" id="market-dialog-close" aria-label="' + tr('Fermer l’aperçu', 'Close preview') + '">×</button></div>',
      '<h2 id="market-dialog-title"></h2><p id="market-dialog-description"></p>',
      '<div class="market-dialog-status" id="market-dialog-status"><i aria-hidden="true"></i><span>' + tr('EN PRÉPARATION — PAS ENCORE DISPONIBLE À L’ACHAT', 'IN DEVELOPMENT — NOT AVAILABLE TO PURCHASE') + '</span></div>',
      '<p class="market-dialog-note" id="market-dialog-note">' + tr('Les fichiers, aperçus, prérequis, licence et prix seront publiés ensemble lorsque BDA aura terminé et vérifié cette édition.', 'Product files, previews, requirements, license and price will be published together once BDA has completed and reviewed the edition.') + '</p>',
    '</div></dialog>',
    '</body></html>',
  ].join('');

  return head + body;
}
