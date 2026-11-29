import { project } from '../../content/chapters.mjs';
import { escapeHtml, layout } from './shared.mjs';

export function renderNotFound(publication) {
  const base = escapeHtml(publication.site?.pathname ?? '/');
  return layout({
    title: 'Pagina non trovata · ' + project.title,
    description: 'La pagina cercata non è disponibile. Puoi riprendere il percorso dall’indice dei capitoli.',
    base,
    page: 'not-found',
    stylesheet: 'editorial.css',
    body: `<main id="contenuto" class="feature-page" tabindex="-1">
      <header class="feature-hero">
        <div class="shell quiz-intro">
          <p class="label chapter-kicker">Errore 404</p>
          <h1>Pagina non trovata</h1>
          <p class="chapter-lead">Puoi riprendere il percorso dall’indice dei capitoli.</p>
          <a class="button not-found-link" href="${base}#capitoli">Torna all’indice</a>
        </div>
      </header>
    </main>`,
  });
}
