import { chapters, disciplines, project } from '../../content/chapters.mjs';
import { parts } from '../../content/percorso.mjs';
import { chapterHref, credits, disciplineLine, escapeHtml, layout } from './shared.mjs';

function renderChapter(chapter) {
  const title = escapeHtml(chapter.title);
  const label = `<span class="chapter-number">${chapter.number}</span>
    <span class="chapter-name">${title}</span>
    <span class="chapter-subjects">${escapeHtml(disciplineLine(chapter))}</span>`;

  return `<li id="capitolo-${chapter.slug}" class="chapter-list-item accent-${chapter.accent}">
    <a class="chapter-row" href="${chapterHref(chapter)}">${label}</a>
  </li>`;
}

function renderDiscipline(discipline) {
  const selected = chapters.filter(chapter => chapter.disciplines.includes(discipline.id));
  return `<details class="discipline">
    <summary><span>${escapeHtml(discipline.name)}</span></summary>
    <ul>${selected.map(chapter => {
    const href = chapterHref(chapter);
    return `<li><a href="${href}"><span>${chapter.number}</span> ${escapeHtml(chapter.title)}</a></li>`;
  }).join('')}</ul>
  </details>`;
}

export function renderHome(publication) {
  return layout({
    publication,
    title: project.title,
    description: project.headline + '. ' + project.lead,
    page: 'home',
    body: `<main id="contenuto" tabindex="-1">
    <section class="hero">
      <div class="shell hero-inner">
        <div class="hero-copy">
          <p class="label hero-kicker"><span aria-hidden="true"></span> ${escapeHtml(project.headline)}</p>
          <h1>Connessi o<br><em>dipendenti?</em></h1>
          <p class="hero-question">${escapeHtml(project.lead)}</p>
          <a class="button" href="#capitoli">Esplora il percorso</a>
        </div>
        <figure class="cover-figure">
          <img src="./assets/fili.svg" width="640" height="520" alt="" fetchpriority="high">
          <figcaption>Fili che si stringono. Una figura per raccontare come la ripetizione può ridurre il margine di scelta.</figcaption>
        </figure>
      </div>
      <div class="shell hero-meta">
        ${credits()}
      </div>
    </section>
    <section class="shell editorial-section intro" aria-labelledby="intro-heading">
      <h2 id="intro-heading">Il percorso</h2>
      <p>${escapeHtml(project.intro)}</p>
    </section>
    <section id="capitoli" class="shell editorial-section editorial-index" aria-labelledby="indice-heading">
      <div class="section-heading">
        <h2 id="indice-heading">I capitoli</h2>
      </div>
      <div class="chapter-map">${parts.map(part => `<section aria-labelledby="tappa-${part.first}">
        <h3 id="tappa-${part.first}">${escapeHtml(part.title)}</h3>
        <ol class="chapter-list" role="list" start="${Number(part.first)}">${part.range.map(slug => renderChapter(chapters.find(chapter => chapter.slug === slug))).join('')}</ol>
      </section>`).join('')}</div>
    </section>
    <section id="discipline" class="shell editorial-section discipline-section" aria-labelledby="discipline-heading">
      <div class="section-heading">
        <h2 id="discipline-heading">Per disciplina</h2>
      </div>
      <div class="discipline-list">${disciplines.map(renderDiscipline).join('')}</div>
    </section>
    <section class="home-quiz">
      <div class="shell home-quiz-inner">
        <div>
          <h2>Quiz interdisciplinare</h2>
          <p>Dodici domande per riprendere i concetti del percorso.</p>
        </div>
        <a class="button" href="./quiz/">Vai al quiz</a>
      </div>
    </section>
  </main>`,
  });
}
