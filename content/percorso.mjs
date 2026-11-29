export const parts = [
  { first: '01', title: 'Riconoscere il problema', range: ['meccanismi', 'dati', 'nicotina'] },
  { first: '04', title: 'Capire che cosa orienta le scelte', range: ['gioco', 'goldoni', 'liberta', 'scroll'] },
  { first: '08', title: 'Tutela, prevenzione e sostegno', range: ['diritto', 'sostegno'] },
];

export const bridges = {
  meccanismi: {
    prompt: 'Per capire quanto pesa un’abitudine, quali domande faresti oltre a «quanto spesso succede»?',
    links: [
      ['dati', 'Passa dalla singola persona a una popolazione. Che cosa può dirti la frequenza di un consumo?'],
      ['scroll', 'Confronta il ruolo dello stimolo nel ciclo con quello di una notifica nell’uso di un feed.'],
      ['nicotina', 'Approfondisci come la nicotina agisce e quali esposizioni accompagnano i diversi prodotti.'],
      ['sostegno', 'Segui le conseguenze della perdita di controllo sulla vita di Nic e della sua famiglia in Beautiful Boy.'],
    ],
  },
  dati: {
    links: [
      ['meccanismi', 'Dalla diffusione del consumo passa ai criteri che aiutano a distinguere un comportamento da una dipendenza.'],
      ['nicotina', 'I consumi descrivono quanto è diffuso l’uso. Il confronto scientifico chiarisce che cosa cambia nell’esposizione.'],
      ['sostegno', 'Dopo i numeri di servizi e sedi, vedi che cosa può accadere quando una persona chiede aiuto.'],
    ],
  },
  nicotina: {
    links: [
      ['dati', 'Confronta le percentuali d’uso senza trattarle come una graduatoria di rischio.'],
      ['meccanismi', 'Collega il ruolo della nicotina alla distinzione tra desiderio, tolleranza e astinenza.'],
    ],
  },
  gioco: {
    prompt: 'Il risultato medio del laboratorio cambia il modo in cui interpreteresti una vincita isolata? Spiega la differenza tra i due risultati.',
    links: [
      ['dati', 'Nel laboratorio ragioni su probabilità teoriche. Nell’indagine leggi percentuali osservate in un gruppo di studenti.'],
      ['goldoni', 'Dai numeri alle relazioni. Osserva come la rincorsa del gioco incide sulle decisioni di Eugenio.'],
      ['liberta', 'Considera quando conoscere le probabilità aiuta a scegliere e che cosa può ostacolare il controllo.'],
    ],
  },
  goldoni: {
    links: [
      ['gioco', 'Il laboratorio fa vedere perché una singola vincita dice poco sul risultato medio del gioco.'],
      ['liberta', 'Confronta le scelte di Eugenio con quelle di Jim Bennett. Entrambi coinvolgono le persone che hanno vicino.'],
      ['scroll', 'Dalla bisca alla piattaforma, osserva come l’accesso e l’ambiente cambiano le occasioni per fermarsi.'],
    ],
  },
  liberta: {
    links: [
      ['meccanismi', 'Rileggi il ciclo per distinguere la capacità di fermarsi dalla consapevolezza delle conseguenze.'],
      ['diritto', 'Collega l’autodeterminazione alla possibilità di ricevere informazioni e partecipare alle scelte di cura.'],
    ],
  },
  scroll: {
    prompt: 'Per un feed che usi, quali occasioni di fermarti puoi riconoscere? Quale scelta di progettazione ne aggiungerebbe una?',
    links: [
      ['meccanismi', 'Il tempo di utilizzo acquista senso insieme al controllo e alle conseguenze nella vita quotidiana.'],
      ['goldoni', 'Confronta il modo in cui un ambiente fisico e uno digitale rendono più facile ripetere un comportamento.'],
      ['liberta', 'Dopo aver cambiato l’ordine del feed, chiediti che margine di scelta rimane a chi lo usa.'],
    ],
  },
  diritto: {
    links: [
      ['liberta', 'Riprendi la domanda su libertà e sostegno per leggere il consenso informato dalla prospettiva della persona.'],
      ['sostegno', 'Dalla tutela della salute passa ai servizi e alle persone che accompagnano un percorso di recupero.'],
    ],
  },
  sostegno: {
    prompt: 'Se qualcuno ti confidasse che fa fatica a fermarsi, che cosa potresti dire per aiutarlo a fare il primo passo?',
    links: [
      ['meccanismi', 'Rileggi le risorse protettive del modello biopsicosociale alla luce del percorso raccontato dal film.'],
      ['diritto', 'Collega l’accesso ai servizi alla tutela della salute e al rispetto della persona.'],
    ],
  },
};
