const lungs = `<path d="M231 40v77m20-77v77m-20-18-38 39m58-39 37 39" stroke-width="4"/>
  <path d="M211 98c-24-37-64-14-94 22-32 37-61 90-50 117 7 22 40 31 70 21 45-13 75-49 76-91zM269 98c24-37 64-14 94 22 32 37 61 90 50 117-7 22-40 31-70 21-45-13-75-49-76-91z" class="art-fill"/>
  <path d="M198 133l-43 20-27 28m17-22-8 48m18-54-36 3m169-23 43 20 27 28m-17-22 8 48m-18-54 36 3"/>
  <path d="M67 132h82m185 87h80M32 132h24m368 87h22" class="art-guide"/>
  <g class="anatomy-label"><text x="32" y="119">Vie aeree</text><text x="449" y="244" text-anchor="end">Tessuto polmonare</text></g>`;

export function artwork(slug, base) {
  if (slug === 'goldoni') {
    return `<figure class="portrait">
      <img src="${base}assets/goldoni.webp" width="490" height="590" alt="Ritratto dipinto di Carlo Goldoni, con parrucca bianca e abito scuro">
      <figcaption>Carlo Goldoni, ritratto di Alessandro Longhi, XVIII secolo.</figcaption>
    </figure>`;
  }
  if (slug === 'nicotina') {
    return `<svg class="chapter-art anatomy-figure" viewBox="0 0 480 290" role="img" aria-label="Schema anatomico dei polmoni e delle vie aeree">${lungs}</svg>`;
  }
  if (slug === 'diritto') return '<div class="law-plate" aria-hidden="true">Art.<strong>32</strong></div>';
  return '';
}

const teaching = {
  nicotina: {
    label: 'Due esempi schematici di legame dell’emoglobina',
    paths: '<path d="M173 73h68m-11-7 11 7-11 7M173 145h68m-11-7 11 7-11 7"/><circle cx="268" cy="73" r="17"/><circle cx="268" cy="145" r="17"/><circle cx="268" cy="145" r="8" class="diagram-dot"/>',
    labels: [['Senza CO', 95, 79], ['Emoglobina disponibile', 413, 79], ['CO nel sangue', 95, 151], ['Carbossiemoglobina', 413, 151]],
    caption: 'Quando il monossido di carbonio (CO) si lega all’emoglobina, rimane meno emoglobina disponibile per il trasporto di ossigeno. Lo schema mostra un legame, senza indicare quantità.',
  },
  liberta: {
    label: 'La decisione coinvolge alternative, motivi e azione',
    paths: '<path d="M98 112h364M280 112v51" class="diagram-guide"/><circle cx="98" cy="112" r="9"/><circle cx="280" cy="112" r="9" class="diagram-dot"/><circle cx="462" cy="112" r="9"/>',
    labels: [['Alternative', 98, 78], ['Ragioni e desideri', 280, 78], ['Azione', 462, 78], ['Condizioni sociali', 280, 187]],
    caption: 'Le alternative disponibili sono una parte della scelta. Contano anche i motivi della persona, il contesto e la possibilità concreta di agire.',
  },
  scroll: {
    label: 'Ciclo tra interazione, segnali, ranking e nuovi contenuti',
    paths: '<path d="M169 55h202m-13-7 13 7-13 7M451 74v73m-7-13 7 13 7-13M390 172H199m13-7-13 7 13 7M108 150V78m-7 13 7-13 7 13"/>',
    labels: [['Interazione', 108, 61], ['Segnali', 451, 61], ['Ranking', 451, 178], ['Nuovi contenuti', 108, 178]],
    caption: 'Un’interazione può produrre segnali. Il sistema può usarli per aggiornare il ranking. I contenuti mostrati creano nuove occasioni di interazione, da cui possono arrivare altri segnali.',
  },
};

export function learningDiagram(slug) {
  const diagram = teaching[slug];
  const mobile = slug === 'nicotina' ? `<div class="co-comparison" aria-hidden="true">
    ${[0, 2].map(index => `<div><span>${diagram.labels[index][0]}</span>
      <i></i><span>${diagram.labels[index + 1][0]}</span></div>`).join('')}
  </div>` : '';
  return `<figure class="teaching-diagram">
    <svg viewBox="0 0 560 210" role="img" aria-label="${diagram.label}">
      ${diagram.paths}
      <g>${diagram.labels.map(([label, x, y]) => `<text x="${x}" y="${y}">${label}</text>`).join('')}</g>
    </svg>
    ${mobile}
    <figcaption>${diagram.caption}</figcaption>
  </figure>`;
}
