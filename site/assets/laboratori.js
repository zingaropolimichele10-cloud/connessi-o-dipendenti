import { annualDays, expectedLoss, feedScore } from './calcoli.js';

const euros = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
const days = new Intl.NumberFormat('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const integer = new Intl.NumberFormat('it-IT');

function displayLoss(loss) {
  return loss > 0 && loss < .01 ? 'Meno di 0,01 €' : euros.format(loss);
}

function scaleMaximum(loss) {
  if (!loss) return 1;
  const step = Math.max(.01, 10 ** Math.floor(Math.log10(loss)));
  const multiplier = [1, 2, 2.5, 5, 10].find(factor => loss <= factor * step);
  return multiplier * step;
}

function calculator(lab, draw, guidance) {
  const inputs = [...lab.querySelectorAll('input[type="number"]')];
  const error = lab.querySelector('[data-error]');
  const update = () => {
    const valid = inputs.every(input => input.validity.valid);
    error.textContent = valid ? '' : guidance;
    draw(valid ? inputs.map(input => input.valueAsNumber) : null);
  };
  lab.querySelector('[data-controls]').hidden = false;
  lab.addEventListener('input', update);
  update();
}

function plotLoss(lab) {
  const value = lab.querySelector('[data-loss]');
  const line = lab.querySelector('[data-loss-line]');
  const dot = lab.querySelector('[data-loss-dot]');
  const end = lab.querySelector('[data-chart-end]');
  const maximum = lab.querySelector('[data-chart-maximum]');
  const caption = lab.querySelector('[data-chart-caption]');
  calculator(lab, values => {
    if (!values) {
      value.textContent = '—';
      line.setAttribute('d', '');
      dot.style.visibility = 'hidden';
      end.textContent = '';
      maximum.textContent = '';
      caption.textContent = 'Il grafico si aggiorna con valori validi.';
      return;
    }

    const [repetitions, amount, margin] = values;
    const loss = expectedLoss(repetitions, amount, margin);
    const ceiling = scaleMaximum(loss);
    const y = 104 - (80 * loss / ceiling);
    value.textContent = displayLoss(loss);
    line.setAttribute('d', `M10 104L300 ${y}`);
    dot.setAttribute('cy', y);
    dot.style.visibility = '';
    end.textContent = `${integer.format(repetitions)} ${repetitions === 1 ? 'ripetizione' : 'ripetizioni'}`;
    maximum.textContent = euros.format(ceiling);
    caption.textContent = `Perdita attesa in ${end.textContent}: ${displayLoss(loss)}. Scala verticale fino a ${euros.format(ceiling)}.`;
  }, 'Valori ammessi: 1–10.000 ripetizioni intere, spesa da 0 a 1.000 € e margine da 0 a 100%.');
}

function rankFeed(widget) {
  const list = widget.querySelector('[data-feed-list]');
  const items = [...list.children];
  const formula = widget.querySelector('[data-feed-formula]');
  const status = widget.querySelector('[data-feed-status]');
  const controls = widget.querySelector('[data-feed-controls]');
  controls.hidden = false;
  controls.addEventListener('change', ({ target }) => {
    const reactionWeight = Number(target.dataset.reactionWeight);
    const durationWeight = Number(target.dataset.durationWeight);
    formula.textContent = `Punteggio = ${reactionWeight} × mi piace + ${durationWeight} × visione`;
    const ranked = items.map(item => {
      const reaction = Number(item.dataset.reaction);
      const duration = Number(item.dataset.duration);
      const score = feedScore(reaction, duration, reactionWeight, durationWeight);
      item.querySelector('[data-feed-score]').textContent =
        `${reactionWeight} × ${reaction} + ${durationWeight} × ${duration} = ${score} punti`;
      return { item, score };
    }).sort((a, b) => b.score - a.score);
    list.append(...ranked.map(({ item }) => item));
    const winner = ranked[0];
    status.textContent = `In cima al feed: ${winner.item.querySelector('[data-feed-label]').textContent}, ${winner.score} punti.`;
  });
}

for (const lab of document.querySelectorAll('[data-loss-lab]')) plotLoss(lab);
for (const lab of document.querySelectorAll('[data-time-lab]')) {
  const result = lab.querySelector('[data-days]');
  calculator(lab, values => {
    result.textContent = values ? `${days.format(annualDays(values[0]))} giorni` : '—';
  }, 'Inserisci un valore tra 0 e 24 ore.');
}
for (const widget of document.querySelectorAll('[data-feed]')) rankFeed(widget);
