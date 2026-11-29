import { project } from '../../content/chapters.mjs';
import { mechanisms } from '../../content/meccanismi.mjs';
import { chapterTurn, connections, disciplineLine, escapeHtml, layout } from './shared.mjs';

const base = '../../';

function selection({ id, label, choices, illustration, description, cycle = false }) {
  return `<div class="explorer ${cycle ? 'explorer-cycle' : 'explorer-model'}" data-explorer>
    ${illustration}
    <div class="explorer-content">
      <fieldset class="explorer-options" data-options hidden>
        <legend>${label}</legend>
        <div class="option-list">${choices.map((choice, index) => `<label class="option accent-${choice.accent ?? 'lime'}">
          <input type="radio" name="${id}" value="${choice.id}"${index === 0 ? ' checked' : ''}>
          <span>${cycle ? `<span class="step-index" aria-hidden="true">0${index + 1}</span>` : ''}${escapeHtml(choice.label)}</span>
        </label>`).join('')}</div>
      </fieldset>
      <div class="explorer-panels" data-panels aria-live="polite">
        ${choices.map(choice => `<div class="explorer-panel accent-${choice.accent ?? 'lime'}" data-panel="${choice.id}">
          <h3>${escapeHtml(choice.label)}</h3>
          ${description(choice)}
        </div>`).join('')}
      </div>
    </div>
  </div>`;
}

function cycleIllustration() {
  const markers = [[180, 33], [298, 118], [253, 254], [107, 254], [62, 118]];
  return `<div class="explorer-figure cycle-figure" aria-hidden="true">
    <svg viewBox="0 0 360 308" fill="none">
      <circle cx="180" cy="157" r="143" class="cycle-guide"/>
      <circle cx="180" cy="157" r="124" class="cycle-trace"/>
      ${[36, 108, 180, 252, 324].map(angle => `<path d="M175 28l6 5-6 5" class="cycle-trace" transform="rotate(${angle} 180 157)"/>`).join('')}
      <circle cx="180" cy="157" r="85" class="cycle-guide"/>
      <path d="M180 76v162m-81-81h162" class="cycle-guide"/>
      ${markers.map(([x, y], i) => `<g data-pointer-select data-marker="${mechanisms.cycle[i].id}" transform="translate(${x} ${y})">
        <circle r="20"/><text y="5" text-anchor="middle">0${i + 1}</text>
      </g>`).join('')}
      <text x="180" y="169" text-anchor="middle" class="cycle-current" data-cycle-current>01</text>
    </svg>
  </div>`;
}

const modelAccents = ['violet', 'pink', 'blue'];

function modelIllustration() {
  return `<div class="explorer-figure model-figure" aria-hidden="true">
    <svg viewBox="0 0 360 294" fill="none">
      <path d="M26 147h308M180 22v248" class="cycle-guide"/>
      <circle cx="180" cy="147" r="121" class="cycle-guide"/>
      <circle data-marker="biologico" class="accent-violet" cx="137" cy="123" r="76"/>
      <circle data-marker="psicologico" class="accent-pink" cx="223" cy="123" r="76"/>
      <circle data-marker="sociale" class="accent-blue" cx="180" cy="193" r="76"/>
      <circle cx="180" cy="147" r="5" class="model-point"/>
    </svg>
  </div>`;
}

export function renderMechanisms(chapter, publication) {
  return layout({
    publication,
    title: chapter.title + ' · ' + project.title,
    description: mechanisms.introduction[0],
    base,
    page: 'chapter',
    body: `<main id="contenuto" tabindex="-1">
    <div class="chapter-hero">
      <div class="shell chapter-hero-inner">
        <div class="chapter-hero-copy">
          <a class="back-link" href="${base}#capitoli">Indice dei capitoli</a>
          <p class="label chapter-kicker">Capitolo ${chapter.number} <span aria-hidden="true">/</span> ${escapeHtml(disciplineLine(chapter))}</p>
          <h1>${escapeHtml(mechanisms.heading[0])}<br><em>${escapeHtml(mechanisms.heading[1])}</em></h1>
          <p class="chapter-lead">${escapeHtml(mechanisms.introduction[0])}</p>
        </div>
        <span class="chapter-ordinal" aria-hidden="true">${chapter.number}</span>
      </div>
    </div>
    <div class="shell article-layout">
      <aside class="article-nav">
        <nav aria-label="In questo capitolo">
          <p class="label">In questo capitolo</p>
          <ul>
            <li><a href="#parole">Parole chiave</a></li>
            <li><a href="#ciclo">Il ciclo della dipendenza</a></li>
            <li><a href="#modello">Il modello biopsicosociale</a></li>
            <li><a href="#collegamenti">Tra le discipline</a></li>
          </ul>
        </nav>
      </aside>
      <article>
        <section id="parole" class="article-section" aria-labelledby="parole-heading">
          <h2 id="parole-heading">Parole chiave</h2>
          <dl class="glossary">${mechanisms.glossary.map(entry => `<div><dt>${escapeHtml(entry.term)}</dt><dd>${escapeHtml(entry.definition)}</dd></div>`).join('')}</dl>
          <p class="editorial-note">${escapeHtml(mechanisms.glossaryNote)}</p>
        </section>
        <section id="ciclo" class="article-section" aria-labelledby="ciclo-heading">
          <h2 id="ciclo-heading">Il ciclo della dipendenza</h2>
          <p>${escapeHtml(mechanisms.introduction[1])}</p>
          ${selection({
    id: 'ciclo-diagramma',
    label: 'Esplora i passaggi',
    choices: mechanisms.cycle,
    illustration: cycleIllustration(),
    description: choice => `<p>${escapeHtml(choice.description)}</p>`,
    cycle: true,
  })}
          <p class="editorial-note">${escapeHtml(mechanisms.cycleNote)}</p>
          <details class="chapter-note">
            <summary>Che cosa si impara ripetendo un comportamento?</summary>
            <dl class="learning-pair">${mechanisms.reinforcement.map(item => `<div><dt>${escapeHtml(item.term)}</dt><dd>${escapeHtml(item.definition)}</dd></div>`).join('')}</dl>
            <p>${escapeHtml(mechanisms.plasticity)}</p>
          </details>
        </section>
        <section id="modello" class="article-section" aria-labelledby="modello-heading">
          <h2 id="modello-heading">Il modello biopsicosociale</h2>
          <p>${escapeHtml(mechanisms.modelIntro)}</p>
          ${selection({
    id: 'modello-dimensioni',
    label: 'Esplora le dimensioni',
    choices: mechanisms.model.map((choice, index) => ({ ...choice, accent: modelAccents[index] })),
    illustration: modelIllustration(),
    description: choice => `<dl class="model-notes"><div><dt>Fattore di rischio</dt><dd>${escapeHtml(choice.risk)}</dd></div><div><dt>Fattore protettivo</dt><dd>${escapeHtml(choice.protection)}</dd></div><div><dt>Un possibile intervento</dt><dd>${escapeHtml(choice.care)}</dd></div></dl>`,
  })}
        </section>
        ${connections(chapter.slug, base)}
      </article>
    </div>
    ${chapterTurn(chapter.slug, base)}
  </main>`,
  });
}
