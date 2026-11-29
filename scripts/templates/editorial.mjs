import { project } from '../../content/chapters.mjs';
import {
  articles, characters, constitution, eras, feeds, feedWeights, healthRights, philosophyArguments, products,
  recovery, recoveryLevels, reflection, scenarios,
  services, survey,
} from '../../content/editorial.mjs';
import { approfondimenti, articolo32, consenso, indicatoriComportamentali } from '../../content/approfondimenti.mjs';
import { feedScore } from '../../site/assets/calcoli.js';
import { artwork, learningDiagram } from './artwork.mjs';
import { chapterTurn, connections, disciplineLine, escapeHtml as e, layout } from './shared.mjs';

const base = '../../';
const section = (id, title, markup) => `<section id="${id}" class="feature" aria-labelledby="${id}-heading">
  <h2 id="${id}-heading">${e(title)}</h2>
  ${markup}
</section>`;

const paragraph = text => `<p>${e(text)}</p>`;
const note = text => `<p class="feature-note">${e(text)}</p>`;
const disclosure = (title, body, group = '', open = false) =>
  `<details${group ? ` name="${group}"` : ''}${open ? ' open' : ''}><summary>${e(title)}</summary>${body}</details>`;

const readingNotes = slug => `<div class="reading-notes">${approfondimenti[slug]
  .map(item => disclosure(item.title, paragraph(item.text))).join('')}</div>`;

function dati() {
  const bars = survey.map(({ name, value, detail }) => `<li><details name="consumo">
    <summary>
      <span class="survey-label"><span><i aria-hidden="true" class="survey-toggle"></i>${e(name)}</span><strong>${value}%</strong></span>
      <span class="survey-track" aria-hidden="true"><span style="--value:${value}%"></span></span>
    </summary>
    ${paragraph(detail)}
  </details></li>`).join('');
  return section('consumi', 'Che cosa riferiscono gli studenti', `
    <figure class="survey">
      <figcaption><strong>Consumo nell’anno</strong><span>ESPAD Italia 2025 · Studenti in Italia, 15–19 anni</span></figcaption>
      <div class="survey-scale" aria-hidden="true"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
      <ul class="survey-bars" role="list">${bars}</ul>
    </figure>
    ${note('La stessa persona può comparire in più categorie, quindi le percentuali non vanno sommate.')}
    <div class="survey-spotlight"><strong>20%</strong><div>
      <p>Quota di studenti che riferisce di aver fumato almeno una sigaretta al giorno durante l’anno. È un indicatore di frequenza, distinto dall’aver fumato almeno una volta.</p>
      <details class="smoking-comparison">
        <summary>Confronta le frequenze</summary>
        <dl><div><dt>Almeno una volta nell’anno</dt><dd>37%</dd></div><div><dt>Almeno una sigaretta al giorno</dt><dd>20%</dd></div></dl>
        <p>Le percentuali descrivono la stessa popolazione. Il fumo quotidiano è compreso nel consumo nell’anno.</p>
      </details>
    </div></div>
  `) + section('comportamenti', 'Gioco d’azzardo e uso di Internet', `
    <p>Queste quote si riferiscono all’intera popolazione studentesca di 15–19 anni considerata da ESPAD Italia 2025. Il grafico dei consumi e gli indicatori qui sotto derivano dalle risposte degli studenti.</p>
    <dl class="behavior-ledger">${indicatoriComportamentali.map(item => `<div><dt>${e(item.label)}</dt><dd><strong>${e(item.value)}</strong>${paragraph(item.context)}</dd></div>`).join('')}</dl>
    ${note('Partecipazione al gioco e uso di Internet a rischio sono indicatori diversi. La rilevazione descrive una popolazione e non sostituisce una valutazione clinica.')}
  `) + section('servizi', 'Servizi e prevenzione', `
    <p>Italia, 2025. I dati distinguono organizzazione territoriale, assistenza e prevenzione.</p>
    <dl class="metrics">${services.map(item => `<div><dt>${e(item.label)}</dt><dd>${item.value}</dd></div>`).join('')}</dl>
    ${note('Il conteggio delle persone assistite riguarda il gruppo indicato. Il totale dell’utenza comprende anche altri percorsi di cura.')}
  `);
}

function nicotina(article) {
  return section('confronto', 'Tre meccanismi, tre profili di esposizione', `
    ${paragraph(article.body)}
    <div class="product-comparison">${products.map(product => `<article>
      <h3>${e(product.name)}</h3>
      <dl><div><dt>Meccanismo</dt><dd>${e(product.action)}</dd></div><div><dt>Emissione</dt><dd>${e(product.emission)}</dd></div></dl>
      ${paragraph(product.risk)}
    </article>`).join('')}</div>
    ${note(article.note)}
  `) + section('distinzioni', 'Dal fumo all’organismo', `
    ${learningDiagram('nicotina')}
    ${readingNotes('nicotina')}
  `);
}

function gioco(article) {
  return section('laboratorio', 'Laboratorio del valore atteso', `
    ${paragraph(article.body)}
    <p class="formula"><strong>Perdita attesa</strong> = ripetizioni × spesa per ripetizione × margine</p>
    <div class="math-lab" data-loss-lab>
      <div class="lab-fields" data-controls hidden>
        <label>Ripetizioni <input name="repetitions" type="number" min="1" max="10000" step="1" value="100" required></label>
        <label>Spesa per ripetizione (€) <input name="amount" type="number" min="0" max="1000" step=".01" value="5" required></label>
        <label>Margine del gestore (%) <input name="margin" type="number" min="0" max="100" step=".01" value="5" required></label>
        <p class="input-error" data-error role="status"></p>
      </div>
      <div class="lab-result">
        <div class="loss-display"><span>Perdita attesa</span><output data-loss aria-live="polite">25,00 €</output></div>
        <figure class="loss-chart">
          <div class="loss-chart-y" aria-hidden="true"><span data-chart-maximum>25,00 €</span><span>0 €</span></div>
          <svg viewBox="0 0 310 132" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path class="loss-guide" d="M10 104h290M10 64h290M10 24h290"/>
            <path class="loss-axis" d="M10 8v96h291"/>
            <path class="loss-line" data-loss-line d="M10 104l290-80"/>
            <circle data-loss-dot cx="300" cy="24" r="4"/>
          </svg>
          <div class="loss-chart-axis"><span>0</span><span data-chart-end>100 ripetizioni</span></div>
          <figcaption data-chart-caption>Perdita attesa in 100 ripetizioni: 25,00 €. Scala verticale fino a 25,00 €.</figcaption>
        </figure>
      </div>
    </div>
    <p class="feature-note">Nella formula usa il margine in forma decimale. Ad esempio, 5% diventa 0,05. Il risultato è una media teorica, senza puntate reali o esiti casuali.</p>
  `) + section('indipendenza', 'Dalla probabilità alla perdita media', `
    <p class="formula"><strong>E(X) = Σ xᵢ × pᵢ</strong></p>
    <p>X è il risultato netto di una giocata. xᵢ è uno dei possibili esiti, pᵢ è la sua probabilità e Σ indica che si sommano tutti i prodotti. Le probabilità sommano a 1.</p>
    <table class="worked-example">
      <caption>Esempio ipotetico · esito netto per giocata</caption>
      <thead><tr><th scope="col">Esito</th><th scope="col">Probabilità</th><th scope="col">Prodotto</th></tr></thead>
      <tbody><tr><th scope="row">+3 €</th><td>25%</td><td>+0,75 €</td></tr><tr><th scope="row">−2 €</th><td>75%</td><td>−1,50 €</td></tr></tbody>
      <tfoot><tr><th scope="row" colspan="2">Valore atteso</th><td>−0,75 €</td></tr></tfoot>
    </table>
    <p>La probabilità di vincere è 25%. Il risultato effettivo di una giocata è +3 € oppure −2 €. Il valore atteso di −0,75 € descrive la media teorica per giocata su molte ripetizioni.</p>
    ${note(article.fallacy)}
  `);
}

function goldoni(article) {
  const map = `<div class="character-map">
    <p class="label">Relazioni attorno a Eugenio</p>
    <div class="character-layout">
      <svg viewBox="0 0 380 208" aria-hidden="true" focusable="false">
        <path d="M190 93L82 38m108 55 110-55m-110 55-108 75m108-75 110 75"/>
        <g><circle cx="190" cy="93" r="8"/><circle cx="82" cy="38" r="5"/><circle cx="300" cy="38" r="5"/><circle cx="82" cy="168" r="5"/><circle cx="300" cy="168" r="5"/></g>
        <g><text x="190" y="125">Eugenio</text><text x="82" y="22">Vittoria</text><text x="300" y="22">Ridolfo</text><text x="82" y="197">Pandolfo</text><text x="300" y="197">Don Marzio</text></g>
      </svg>
      <div>${characters.map((person, index) => disclosure(person.name,
    `<p class="character-role">${e(person.role)}</p>${paragraph(person.relation)}`, 'personaggi', index === 0)).join('')}</div>
    </div>
  </div>`;
  return section('personaggi', 'Le relazioni sulla scena', paragraph(article.body) + map)
    + section('contesti', 'La piazza, il teatro, il gioco', `${readingNotes('goldoni')}<div class="era-spread">${eras.map(era =>
      `<section><h3>${e(era.name)}</h3>${era.paragraphs.map(paragraph).join('')}</section>`).join('')}</div>`);
}

function liberta(article) {
  return section('scelta', 'Ragione, desiderio, responsabilità', `
    ${paragraph(article.argument)}
    ${learningDiagram('liberta')}
    <div class="argument-notes">${philosophyArguments.map(item => `<section><h3>${e(item.title)}</h3>${paragraph(item.text)}</section>`).join('')}</div>
    <div class="film-strip"><h3><cite>The Gambler</cite></h3><p class="film-meta">Il film discusso qui · 2014, Rupert Wyatt</p>${paragraph(article.film)}</div>
  `) + section('riflessione', 'Tre domande da portare con sé', `
    <div class="reflection">${reflection.map(item => disclosure(item.question, paragraph(item.cue))).join('')}</div>
  `);
}

function scroll(article) {
  const initial = feedWeights[0];
  return section('raccomandazioni', 'Che cosa sale in cima al feed?', `
    ${paragraph(article.body)}
    <div class="feed-experiment" data-feed>
      <div>
        <fieldset class="explorer-options" data-feed-controls hidden>
          <legend>Quale segnale pesa di più?</legend>
          <div class="option-list">${feedWeights.map(({ label, reaction, duration }, index) => `<label class="option"><input type="radio" name="pesi-feed" value="${index}" data-reaction-weight="${reaction}" data-duration-weight="${duration}"${index === 0 ? ' checked' : ''}><span>${e(label)}</span></label>`).join('')}</div>
        </fieldset>
        <p>Ogni contenuto ha due valori ipotetici, da 0 a 5: il segnale «mi piace» e il tempo di visione, espresso come punteggio. A parità di punteggio, vale l’ordine iniziale.</p>
        <p data-feed-formula>Punteggio = ${initial.reaction} × mi piace + ${initial.duration} × visione</p>
        <p class="feed-status" data-feed-status role="status" aria-atomic="true"></p>
      </div>
      <ol class="feed-list" data-feed-list>${feeds.map(feed => `<li data-category="${feed.id}" data-reaction="${feed.reaction}" data-duration="${feed.duration}">
        <span data-feed-label>${e(feed.label)}</span><strong>${e(feed.name)}</strong><span data-feed-score>${initial.reaction} × ${feed.reaction} + ${initial.duration} × ${feed.duration} = ${feedScore(feed.reaction, feed.duration, initial.reaction, initial.duration)} punti</span>
      </li>`).join('')}</ol>
    </div>
    ${note('Qui cambiano solo i pesi e il modello usa tre contenuti fissi. Un sistema reale può avere più obiettivi, usare molti segnali e aggiornare i punteggi con nuovi dati. Questa prova usa valori inventati per il calcolo e non registra le scelte.')}
  `) + section('retroazione', 'Come cambiano le raccomandazioni', `
    ${learningDiagram('scroll')}
    ${readingNotes('scroll')}
  `) + section('tempo', 'Dalle ore ai giorni', `
    <p class="formula"><strong>Giorni equivalenti</strong> = ore al giorno × 365 ÷ 24</p>
    <div class="time-lab" data-time-lab>
      <label data-controls hidden>Ore al giorno nello scenario <input name="hours" type="number" min="0" max="24" step=".01" value="2" required></label>
      <p class="input-error" data-error role="status"></p>
      <div><output data-days aria-live="polite">30,42 giorni</output><p>Equivalenti in un anno di 365 giorni.</p></div>
    </div>
    ${paragraph(article.note)}
  `);
}

function diritto(article) {
  return section('costituzione', 'Articolo 32 della Costituzione', `
    ${paragraph(article.history)}
    <ol class="history" role="list">${constitution.map(item => `<li><span>${e(item.date)}</span><h3>${e(item.title)}</h3>${paragraph(item.text)}</li>`).join('')}</ol>
      ${articolo32.map((comma, index) => `<div class="constitutional-text">
        <p class="label">${index === 0 ? 'Primo comma' : 'Secondo comma'}</p>
        <blockquote>${paragraph(comma.text)}</blockquote>
        ${paragraph(comma.explanation)}
      </div>`).join('')}
  `) + section('consenso', 'Come si decide un trattamento', paragraph(consenso))
    + section('accesso-cure', 'Dalla tutela della salute all’accesso alle cure', `
    <dl class="health-rights">${healthRights.map(item => `<div><dt>${e(item.name)}</dt><dd>${e(item.text)}</dd></div>`).join('')}</dl>
  `) + section('legalita', 'Distinguere le situazioni', `
    <p>Gli articoli 73 e 75 del DPR 309/1990 distinguono condotte di rilevanza penale e illeciti amministrativi. Negli scenari qui sotto conta l’insieme delle circostanze.</p>
    <div class="editorial-disclosures">${scenarios.map(item => disclosure(item.title,
    `<p><strong>${e(item.outcome)}</strong></p>${paragraph(item.description)}`)).join('')}</div>
    ${note('Gli esempi sono astratti e hanno finalità didattiche. La qualificazione giuridica di un caso reale richiede una valutazione specifica.')}
  `);
}

function sostegno(article) {
  return section('film', 'Che cosa cambia per una famiglia', `
    <div class="family-reading"><header><h3><cite>Beautiful Boy</cite></h3><p class="film-meta">2018 · Felix van Groeningen</p></header><div>${paragraph(article.film)}
    ${paragraph('Il montaggio torna al legame fra padre e figlio prima delle ricadute. Questi ricordi aiutano a leggere l’ostinazione di David e la distanza che si crea quando non riesce a capire che cosa stia vivendo Nic. Un padre può ascoltare e offrire aiuto. Il film mostra quanto sia difficile accettare che la vicinanza, da sola, non consenta di decidere per un’altra persona.')}</div></div>
  `) + section('aiuto', 'Dalla richiesta di aiuto al sostegno', `
    <ol class="recovery-steps" role="list">${recovery.map((item, index) => `<li><span aria-hidden="true">0${index + 1}</span>${disclosure(item.title, paragraph(item.detail), 'recupero', index === 0)}</li>`).join('')}</ol>
    ${note('Il percorso illustrato aiuta a orientarsi. Ogni persona può avere bisogni e tempi diversi.')}
  `) + section('interventi', 'Prevenire, intervenire presto, curare', `
    <dl class="health-rights">${recoveryLevels.map(item => `<div><dt>${e(item.name)}</dt><dd>${e(item.text)}</dd></div>`).join('')}</dl>
  `) + section('cure', 'Servizi pubblici e percorsi residenziali', `
    <div class="era-spread support-directory"><section class="support-public"><h3>Servizi pubblici per le dipendenze</h3>${paragraph(article.services)}</section>
    <section><h3>San Patrignano</h3>${paragraph(article.community)}</section></div>
    ${readingNotes('sostegno')}
    <p class="emergency">In un’emergenza sanitaria chiama il <a href="tel:112">112</a>.</p>
  `);
}

const renderers = { dati, nicotina, gioco, goldoni, liberta, scroll, diritto, sostegno };
const labs = new Set(['gioco', 'scroll']);

export function renderEditorial(chapter, publication) {
  const { slug } = chapter;
  const article = articles[slug];
  return layout({
    publication,
    title: chapter.title + ' · ' + project.title,
    description: article.lead,
    base,
    page: 'editorial',
    stylesheet: 'editorial.css',
    module: labs.has(slug) ? 'laboratori.js' : undefined,
    body: `<main id="contenuto" tabindex="-1" class="feature-page accent-${chapter.accent} feature-${slug}">
      <header class="feature-hero">
        <div class="shell feature-hero-grid">
          <div>
            <a class="back-link" href="${base}#capitoli">Indice dei capitoli</a>
            <p class="label chapter-kicker">Capitolo ${chapter.number} <span aria-hidden="true">/</span> ${e(disciplineLine(chapter))}</p>
            <h1>${e(article.title[0])} <span class="chapter-title-line">${e(article.title[1])}</span></h1>
            <p class="chapter-lead">${e(article.lead)}</p>
          </div>
          ${artwork(slug, base)}
        </div>
      </header>
      <article class="shell feature-content">${renderers[slug](article)}${connections(slug, base)}</article>
      ${chapterTurn(slug, base)}
    </main>`,
  });
}
