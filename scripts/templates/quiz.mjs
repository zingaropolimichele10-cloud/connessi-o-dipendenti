import { chapters, project } from '../../content/chapters.mjs';
import { conclusion, quiz } from '../../content/editorial.mjs';
import { chapterHref, chapterTurn, escapeHtml as e, layout } from './shared.mjs';

const base = '../';

function renderQuestion(item, index) {
  const number = index + 1;
  const chapter = chapters.find(candidate => candidate.slug === item.chapter);
  const review = `<a href="${chapterHref(chapter, base)}">Rileggi «${e(chapter.title)}»</a>`;
  const next = number < quiz.length
    ? `<a href="#domanda-${number + 1}">Domanda successiva</a>`
    : '<a href="#bilancio-heading">Vai al riepilogo</a>';
  return `<li id="domanda-${number}" class="quiz-question" tabindex="-1">
    <form data-question data-correct="${item.correct}" hidden>
      <fieldset>
        <legend><span class="label question-number">${String(number).padStart(2, '0')}</span> ${e(item.question)}</legend>
        <div class="quiz-options">${item.options.map((option, choice) => `<label class="option">
          <input type="radio" name="risposta-${number}" value="${choice}" required><span>${e(option)}</span>
        </label>`).join('')}</div>
        <button type="submit" class="button button-outline">Verifica risposta</button>
        <div class="quiz-feedback" aria-live="polite">
          <p class="feedback-state" data-state></p>
          <div data-explanation hidden><p>${e(item.explanation)}</p><div class="quiz-feedback-links">${review}${next}</div></div>
        </div>
      </fieldset>
    </form>
    <details class="quiz-fallback" data-fallback>
      <summary>${e(item.question)}</summary>
      <p><strong>${e(item.options[item.correct])}</strong></p>
      <p>${e(item.explanation)}</p>${review}
    </details>
  </li>`;
}

export function renderQuiz(publication) {
  return layout({
    publication,
    title: 'Quiz interdisciplinare · ' + project.title,
    description: conclusion,
    base,
    page: 'quiz',
    stylesheet: 'editorial.css',
    module: 'quiz.js',
    body: `<main id="contenuto" tabindex="-1" class="feature-page feature-quiz accent-lime">
      <header class="feature-hero">
        <div class="shell quiz-intro">
          <a class="back-link" href="${base}#capitoli">Indice dei capitoli</a>
          <p class="label chapter-kicker">Conclusione</p>
          <h1>Quiz interdisciplinare</h1>
        </div>
      </header>
      <section class="shell quiz-content" aria-labelledby="quiz-heading" data-quiz>
        <div class="quiz-top">
          <div><h2 id="quiz-heading">Le domande</h2><p>Verifica ogni risposta per leggere la spiegazione.</p></div>
          <div class="quiz-toolbar" data-quiz-toolbar hidden><p data-quiz-count aria-live="polite"></p><button type="button" class="button button-outline" data-quiz-reset>Ricomincia</button></div>
        </div>
        <ol class="quiz-questions" role="list">${quiz.map(renderQuestion).join('')}</ol>
      </section>
      <section class="shell quiz-debrief" aria-labelledby="bilancio-heading">
        <h2 id="bilancio-heading" tabindex="-1">Il filo del percorso</h2>
        <p class="chapter-lead">${e(conclusion)}</p>
      </section>
      ${chapterTurn('quiz', base)}
    </main>`,
  });
}
