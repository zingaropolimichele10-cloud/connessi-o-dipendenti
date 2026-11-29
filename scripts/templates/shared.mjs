import { chapters, disciplines, project } from '../../content/chapters.mjs';
import { bridges } from '../../content/percorso.mjs';

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

export const disciplineName = id => disciplines.find(discipline => discipline.id === id).name;
export const disciplineLine = chapter => chapter.disciplines.map(disciplineName).join(' · ');
export const chapterHref = (chapter, base = './') => base + 'capitoli/' + chapter.slug + '/';

export function credits() {
  return `<div class="credits">
    <div><span class="label">Realizzato da</span>
      <div class="authors">${project.authors.map((author, index) => `<strong>${escapeHtml(author)}${index === project.authors.length - 1 ? '.' : ''}</strong>`).join(' <span class="author-divider">e</span> ')}</div>
    </div>
    <p>${escapeHtml(project.school)}<br>${escapeHtml(project.year)}</p>
  </div>`;
}

export function connections(slug, base = './') {
  const { links, prompt } = bridges[slug];
  return `<section id="collegamenti" class="topic-links" aria-labelledby="collegamenti-heading">
    <div>
      <h2 id="collegamenti-heading">Tra le discipline</h2>
      ${prompt ? `<p class="topic-prompt">${escapeHtml(prompt)}</p>` : ''}
    </div>
    <ul role="list">${links.map(([target, why]) => {
    const chapter = chapters.find(item => item.slug === target);
    return `<li><a class="accent-${chapter.accent}" href="${chapterHref(chapter, base)}"><span>${chapter.number}</span> ${escapeHtml(chapter.title)}</a>
      <p>${escapeHtml(why)}</p></li>`;
  }).join('')}</ul>
  </section>`;
}

export function chapterTurn(slug, base = './') {
  const sequence = [...chapters, { slug: 'quiz', title: 'Quiz interdisciplinare' }];
  const position = sequence.findIndex(chapter => chapter.slug === slug);
  const links = [sequence[position - 1], sequence[position + 1]];
  return `<nav class="shell chapter-turn" aria-label="Prosegui la lettura">
    ${links.map((item, index) => {
    if (!item) return '<span aria-hidden="true"></span>';
    const href = item.slug === 'quiz' ? base + 'quiz/' : chapterHref(item, base);
    return `<a href="${href}"${index === 1 ? ' class="turn-next"' : ''}><span class="label">${index === 0 ? 'Precedente' : 'Successivo'}</span><strong>${escapeHtml(item.title)}</strong></a>`;
  }).join('')}
  </nav>`;
}

export function layout({ title, description, base = './', page, body, stylesheet, module, publication }) {
  const home = page === 'home';
  const notFound = page === 'not-found';
  const indexBase = home ? '' : base;
  const previewImage = publication?.site ? new URL('assets/anteprima.jpg', publication.site).href : base + 'assets/anteprima.jpg';
  return `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(description)}">
  <title>${escapeHtml(title)}</title>
  ${notFound ? '<meta name="robots" content="noindex">' : `<meta property="og:type" content="website">
  <meta property="og:locale" content="it_IT">
  <meta property="og:site_name" content="${escapeHtml(project.title)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:image" content="${escapeHtml(previewImage)}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Copertina di Connessi o dipendenti? Due fili si intrecciano su fondo bordeaux.">
  <meta name="twitter:card" content="summary_large_image">
  ${publication?.url ? `<meta property="og:url" content="${escapeHtml(publication.url)}">
  <link rel="canonical" href="${escapeHtml(publication.url)}">` : ''}`}
  <link rel="icon" href="${base}assets/marchio.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${base}assets/base.css">
  ${stylesheet ? `<link rel="stylesheet" href="${base}assets/${stylesheet}">` : ''}
  <link rel="stylesheet" href="${base}assets/rivista.css">
  ${notFound ? '' : `<script type="module" src="${base}assets/site.js"></script>`}
  ${module ? `<script type="module" src="${base}assets/${module}"></script>` : ''}
</head>
<body id="inizio" class="page-${page}">
  <a class="skip-link" href="#contenuto">Salta al contenuto</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="brand" href="${home ? '#inizio' : base}">
        <img src="${base}assets/marchio.svg" width="36" height="36" alt="">
        <span>${escapeHtml(project.title)}</span>
      </a>
      <nav class="header-nav" aria-label="Esplora il progetto">
        <a href="${indexBase}#capitoli">Capitoli</a>
        <a href="${indexBase}#discipline">Discipline</a>
      </nav>
    </div>
    <progress class="read-progress" data-reading-progress aria-label="Avanzamento della lettura" max="100" value="0" hidden></progress>
  </header>
  ${body}
  <footer class="site-footer">
    <div class="shell footer-inner">
      <a class="brand" href="${home ? '#inizio' : base}">
        <img src="${base}assets/marchio.svg" width="36" height="36" alt="">
        <span>${escapeHtml(project.title)}</span>
      </a>
      ${credits()}
    </div>
  </footer>
</body>
</html>\n`;
}
