const quiz = document.querySelector('[data-quiz]');
if (quiz) {
  const questions = [...quiz.querySelectorAll('[data-question]')];
  const count = quiz.querySelector('[data-quiz-count]');
  const answered = new Set();

  function updateCount() {
    count.textContent = `${answered.size} di ${questions.length} domande verificate`;
  }

  for (const form of questions) {
    const state = form.querySelector('[data-state]');
    const explanation = form.querySelector('[data-explanation]');
    form.addEventListener('change', () => {
      state.textContent = '';
      explanation.hidden = true;
      if (answered.delete(form)) updateCount();
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const choice = form.querySelector('input:checked');
      if (!choice) return;

      const correct = choice.value === form.dataset.correct;
      state.textContent = correct ? 'Risposta corretta.' : 'Risposta da rivedere.';
      state.dataset.result = correct ? 'correct' : 'review';
      explanation.querySelector('[data-review]').hidden = correct;
      explanation.hidden = false;
      answered.add(form);
      updateCount();
    });
    form.hidden = false;
    form.nextElementSibling.hidden = true;
  }

  quiz.querySelector('[data-quiz-reset]').addEventListener('click', () => {
    for (const form of questions) {
      form.reset();
      form.querySelector('[data-state]').textContent = '';
      form.querySelector('[data-explanation]').hidden = true;
    }
    answered.clear();
    updateCount();
  });
  quiz.querySelector('[data-quiz-toolbar]').hidden = false;
  updateCount();
}
