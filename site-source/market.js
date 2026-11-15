(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const language = root.lang === 'fr' ? 'fr' : 'en';
  const words = {
    en: {
      noResults: 'No editions match that search. Try another term or category.',
      dialogKicker: 'BDA MARKET / EDITION PREVIEW',
      dialogStatus: 'IN DEVELOPMENT — NOT AVAILABLE TO PURCHASE',
      dialogNote: 'The product files, previews, requirements, license and price will be published together after BDA has completed and reviewed the edition.',
      close: 'Close preview',
      items: {
        launchpad: ['BDA Launchpad', 'A considered website foundation for businesses ready to launch with clarity. The planned edition focuses on responsive page layouts, a flexible visual system and practical handoff notes.'],
        origin: ['Origin Brand Kit', 'A compact identity system for shaping a recognizable brand. The planned edition brings together logo directions, typography, color rules and presentation layouts.'],
        gridline: ['Gridline UI Kit', 'A structured interface library for designers and developers. The planned edition focuses on reusable components, thoughtful spacing and consistent interface patterns.'],
        form: ['Form Studies 01', 'A collection of original 3D forms for product imagery and visual experiments. The planned edition is being developed around clean geometry, useful scene files and material studies.'],
        motion: ['Motion Notes', 'A set of motion and content resources for more expressive communication. The planned edition explores social layouts, transitions and adaptable visual sequences.'],
        studio: ['The Studio Toolkit', 'Practical resources for planning and delivering creative work. The planned edition explores project briefs, proposals, client handoff and simple workspace systems.']
      }
    },
    fr: {
      noResults: 'Aucune édition ne correspond à cette recherche. Essayez un autre terme ou une catégorie.',
      dialogKicker: 'BDA MARKET / APERÇU DE L’ÉDITION',
      dialogStatus: 'EN PRÉPARATION — PAS ENCORE DISPONIBLE À L’ACHAT',
      dialogNote: 'Les fichiers, aperçus, prérequis, licence et prix seront publiés ensemble lorsque BDA aura terminé et vérifié cette édition.',
      close: 'Fermer l’aperçu',
      items: {
        launchpad: ['BDA Launchpad', 'Une base de site soignée pour les entreprises prêtes à se lancer avec clarté. L’édition prévue mettra l’accent sur des mises en page adaptatives, un système visuel flexible et des notes pratiques.'],
        origin: ['Origin Brand Kit', 'Un système d’identité compact pour construire une marque reconnaissable. L’édition prévue réunira pistes de logo, typographie, règles de couleur et mises en situation.'],
        gridline: ['Gridline UI Kit', 'Une bibliothèque d’interfaces structurée pour les designers et développeurs. L’édition prévue privilégiera les composants réutilisables, les espacements soignés et la cohérence.'],
        form: ['Form Studies 01', 'Une collection de formes 3D originales pour les visuels produit et les expérimentations. L’édition prévue réunira géométries nettes, scènes utiles et études de matières.'],
        motion: ['Motion Notes', 'Des ressources de mouvement et de contenu pour une communication plus expressive. L’édition prévue explore mises en page sociales, transitions et séquences adaptables.'],
        studio: ['The Studio Toolkit', 'Des ressources pratiques pour organiser et livrer le travail créatif. L’édition prévue explore briefs, propositions, remise client et espaces de travail simples.']
      }
    }
  };
  const copy = words[language];
  const cards = $$('.market-edition');
  const filters = $$('.market-filter');
  const search = $('#market-search');
  const empty = $('#market-no-results');
  const resultCount = $('#market-result-count');
  let activeFilter = 'all';

  function filterEditions() {
    const query = (search?.value || '').trim().toLocaleLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const categoryMatches = activeFilter === 'all' || card.dataset.category === activeFilter;
      const searchMatches = !query || (card.dataset.search || '').toLocaleLowerCase().includes(query);
      const show = categoryMatches && searchMatches;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (empty) empty.hidden = visible > 0;
    if (resultCount) resultCount.textContent = String(visible).padStart(2, '0');
  }

  filters.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter || 'all';
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    filterEditions();
  }));
  search?.addEventListener('input', filterEditions);

  $$('[data-collection-filter]').forEach(link => link.addEventListener('click', () => {
    const chosen = link.dataset.collectionFilter || 'all';
    activeFilter = chosen;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.filter === chosen)));
    if (search) search.value = '';
    filterEditions();
  }));

  const dialog = $('#market-dialog');
  const dialogTitle = $('#market-dialog-title');
  const dialogDescription = $('#market-dialog-description');
  const dialogKicker = $('#market-dialog-kicker');
  const dialogStatus = $('#market-dialog-status');
  const dialogNote = $('#market-dialog-note');
  const closeButton = $('#market-dialog-close');

  function openEdition(button) {
    const item = copy.items[button.dataset.edition];
    if (!dialog || !item) return;
    if (dialogTitle) dialogTitle.textContent = item[0];
    if (dialogDescription) dialogDescription.textContent = item[1];
    if (dialogKicker) dialogKicker.textContent = copy.dialogKicker;
    if (dialogStatus) dialogStatus.lastChild.textContent = copy.dialogStatus;
    if (dialogNote) dialogNote.textContent = copy.dialogNote;
    if (closeButton) closeButton.setAttribute('aria-label', copy.close);
    dialog.showModal();
  }

  $$('[data-edition]').forEach(button => button.addEventListener('click', () => openEdition(button)));
  closeButton?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  const menuButton = $('#market-menu-toggle');
  const mobileNav = $('#market-mobile-nav');
  function setMenu(open) {
    if (!menuButton || !mobileNav) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? (language === 'fr' ? 'Fermer le menu' : 'Close menu') : (language === 'fr' ? 'Ouvrir le menu' : 'Open menu'));
    mobileNav.classList.toggle('is-open', open);
    mobileNav.inert = !open;
  }
  menuButton?.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  $$('#market-mobile-nav a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenu(false);
  });
  matchMedia('(min-width:1001px)').addEventListener?.('change', event => {
    if (event.matches) setMenu(false);
  });

  const year = $('#market-year');
  if (year) year.textContent = String(new Date().getFullYear());
  filterEditions();
})();