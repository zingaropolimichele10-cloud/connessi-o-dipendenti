export const project = {
  title: 'Connessi o dipendenti?',
  authors: ['Michele Zingaropoli', 'Giuseppe Latagliata'],
  school: 'Classe 4 FS – Liceo scientifico Galileo Ferraris.',
  year: 'Educazione civica – A.S. 2026/2027.',
  headline: 'Educazione civica · Classe 4 FS',
  lead: 'Quando un’abitudine smette di essere una scelta?',
  intro: 'Che cosa hanno in comune una sigaretta, una scommessa e un feed che continua a scorrere? In ciascun caso conviene chiedersi che cosa spinge a ripetere un comportamento e quali conseguenze ha. Partiamo dai meccanismi della dipendenza, usiamo dati, racconti e simulazioni didattiche per leggere le situazioni, poi vediamo quali tutele e forme di aiuto sono disponibili.',
};

export const disciplines = [
  { id: 'educazione-civica', name: 'Educazione civica' },
  { id: 'filosofia', name: 'Filosofia' },
  { id: 'italiano', name: 'Italiano' },
  { id: 'matematica', name: 'Matematica' },
  { id: 'scienze', name: 'Scienze' },
  { id: 'informatica', name: 'Informatica' },
];

export const chapters = [
  { number: '01', slug: 'meccanismi', title: 'Quando perdiamo il controllo', disciplines: ['educazione-civica', 'scienze'], accent: 'lime' },
  { number: '02', slug: 'dati', title: 'L’Italia delle dipendenze', disciplines: ['educazione-civica', 'matematica'], accent: 'blue' },
  { number: '03', slug: 'nicotina', title: 'Dietro il fumo', disciplines: ['scienze'], accent: 'orange' },
  { number: '04', slug: 'gioco', title: 'L’illusione della vincita', disciplines: ['matematica'], accent: 'blue' },
  { number: '05', slug: 'goldoni', title: 'Da Goldoni a oggi', disciplines: ['italiano'], accent: 'pink' },
  { number: '06', slug: 'liberta', title: 'Siamo davvero liberi?', disciplines: ['filosofia'], accent: 'violet' },
  { number: '07', slug: 'scroll', title: 'Prigionieri dello scroll?', disciplines: ['informatica'], accent: 'violet' },
  { number: '08', slug: 'diritto', title: 'La salute è un diritto', disciplines: ['educazione-civica'], accent: 'orange' },
  { number: '09', slug: 'sostegno', title: 'Ritrovare la libertà', disciplines: ['educazione-civica'], accent: 'pink' },
];
