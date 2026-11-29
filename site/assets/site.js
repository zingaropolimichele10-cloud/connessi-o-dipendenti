export function updateExplorer(explorer, active) {
  const controls = [...explorer.querySelectorAll('input[type="radio"]')];
  const index = controls.findIndex(control => control.value === active);
  if (index < 0) return;

  for (const panel of explorer.querySelectorAll('[data-panel]')) {
    panel.hidden = panel.dataset.panel !== active;
  }
  for (const marker of explorer.querySelectorAll('[data-marker]')) {
    marker.classList.toggle('is-current', marker.dataset.marker === active);
  }
  const counter = explorer.querySelector('[data-cycle-current]');
  if (counter) counter.textContent = String(index + 1).padStart(2, '0');
}

function initializeExplorers() {
  for (const explorer of document.querySelectorAll('[data-explorer]')) {
    const selected = explorer.querySelector('input:checked');
    if (!selected) continue;

    updateExplorer(explorer, selected.value);
    const options = explorer.querySelector('[data-options]');
    options.hidden = false;
    explorer.classList.add('is-enhanced');
    for (const marker of explorer.querySelectorAll('[data-pointer-select]')) {
      marker.addEventListener('click', () => {
        const radio = [...options.querySelectorAll('input[type="radio"]')]
          .find(control => control.value === marker.dataset.marker);
        if (radio) radio.click();
      });
    }
    options.addEventListener('change', event => {
      if (event.target.matches('input[type="radio"]')) {
        updateExplorer(explorer, event.target.value);
      }
    });
  }
}

function initializeProgress() {
  const progress = document.querySelector('[data-reading-progress]');
  if (!progress) return;

  const root = document.documentElement;
  let frame = null;
  function update() {
    frame = null;
    const span = root.scrollHeight - root.clientHeight;
    const proportion = span > 0 ? window.scrollY / span : 1;
    progress.value = Math.round(Math.max(0, Math.min(1, proportion)) * 100);
  }

  function schedule() {
    if (frame === null) frame = window.requestAnimationFrame(update);
  }

  progress.hidden = false;
  update();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
}

if (typeof document !== 'undefined') {
  initializeExplorers();
  initializeProgress();
}
