export const survey = [
  { name: 'Alcol', value: 75, detail: 'Quota di studenti che riferisce consumo di alcol almeno una volta durante l’anno.' },
  { name: 'Sigarette elettroniche', value: 41, detail: 'Quota di studenti che riferisce l’uso di sigarette elettroniche durante l’anno.' },
  { name: 'Sigarette: almeno una volta nell’anno', value: 37, detail: 'Quota di studenti che riferisce di aver fumato sigarette tradizionali almeno una volta nell’anno. Include chi ha fumato ogni giorno.' },
  { name: 'Sigarette: consumo quotidiano', value: 20, detail: 'Quota di studenti che riferisce di aver fumato almeno una sigaretta tradizionale al giorno durante l’anno.' },
  { name: 'Sigarette senza combustione', value: 16, detail: 'Quota di studenti che riferisce l’uso di sigarette senza combustione durante l’anno.' },
];
export const services = [
  { value: '587', label: 'servizi pubblici per le dipendenze (SerD)' },
  { value: '636', label: 'sedi operative rilevate' },
  { value: '131.328', label: 'persone assistite per uso di sostanze illegali o psicofarmaci senza prescrizione, anche in combinazione' },
  { value: '380', label: 'progetti di prevenzione nelle scuole secondarie' },
];

export const products = [
  { name: 'Sigarette tradizionali', action: 'Bruciano il tabacco', emission: 'Fumo di combustione', risk: 'Il fumo contiene sostanze cancerogene e monossido di carbonio, che ostacola il trasporto di ossigeno nel sangue.' },
  { name: 'Sigarette elettroniche', action: 'Scaldano un liquido', emission: 'Aerosol', risk: 'L’aerosol può contenere nicotina e altre sostanze nocive.' },
  { name: 'Tabacco riscaldato', action: 'Scalda il tabacco', emission: 'Aerosol', risk: 'Scaldare tabacco produce un aerosol che può esporre a nicotina e altre sostanze nocive.' },
];

export const characters = [
  { name: 'Eugenio', role: 'Il commerciante', relation: 'Il commerciante continua a giocare malgrado i debiti e mette a rischio gli affari. Le sue decisioni finiscono per gravare anche sulla moglie Vittoria.' },
  { name: 'Vittoria', role: 'La moglie', relation: 'Vittoria cerca di salvaguardare il matrimonio e affronta le conseguenze delle perdite. La sua prospettiva fa vedere che il rischio economico coinvolge tutta la famiglia.' },
  { name: 'Ridolfo', role: 'Il caffettiere', relation: 'Ridolfo cerca di aiutare Eugenio a uscire dai guai. Il suo sostegno tiene insieme attenzione per l’altro e richiesta di assumersi la responsabilità delle proprie decisioni.' },
  { name: 'Don Marzio', role: 'Il frequentatore del caffè', relation: 'Osserva gli altri e fa circolare pettegolezzi. Accanto al debito e ai conflitti familiari, la commedia mostra il costo sociale della perdita di reputazione.' },
  { name: 'Pandolfo', role: 'Il gestore della bisca', relation: 'Pandolfo gestisce la bisca dove Eugenio gioca e guadagna dall’attività. Il suo interesse è diverso da quello di chi rischia il proprio denaro.' },
];
export const eras = [
  { name: 'Venezia, 1750', paragraphs: ['Venezia. Il caffè è il luogo dove i personaggi si incontrano e dove gli effetti del gioco diventano visibili. La bisca rende il gioco una presenza concreta nel quartiere.'] },
  { name: 'Il gioco online', paragraphs: ['Una piattaforma può rendere il gioco accessibile anche da casa. Il luogo cambia, mentre la rincorsa delle perdite e i conflitti nelle relazioni possono ripresentarsi.'] },
];

export const reflection = [
  { question: 'Conoscere un rischio permette sempre di evitarlo?', cue: 'Distingui tra sapere quali conseguenze potrebbe avere un’azione e riuscire a fermarti quando desideri ripeterla.' },
  { question: 'Quanto pesa il contesto nella possibilità concreta di scegliere?', cue: 'Considera come la disponibilità di sostegno o la facilità di accesso al gioco cambiano le opzioni di una persona.' },
  { question: 'Un aiuto può ampliare la libertà di scelta?', cue: 'Pensa a come una persona informata e sostenuta possa prendere parte alle decisioni sulle proprie cure.' },
];

export const feeds = [
  { id: 'scienza', label: 'Scienza', name: 'Esperimenti visuali', reaction: 4, duration: 4 },
  { id: 'arte', label: 'Arte', name: 'Forme e colori', reaction: 5, duration: 2 },
  { id: 'sport', label: 'Sport', name: 'Allenamento e movimento', reaction: 2, duration: 5 },
];

export const feedWeights = [
  { label: 'Pari peso', reaction: 1, duration: 1 },
  { label: 'Più peso al mi piace', reaction: 3, duration: 1 },
  { label: 'Più peso alla visione', reaction: 1, duration: 3 },
];

export const philosophyArguments = [
  { title: 'Volere adesso, volere nel tempo', text: 'Immaginiamo una persona che voglia smettere di giocare e che, davanti a una nuova occasione, desideri comunque puntare. I due desideri possono coesistere. La volontà esprime anche quale desiderio la persona vorrebbe seguire nel tempo. La ragione aiuta a confrontare le conseguenze con ciò che conta per lei. Riconoscere la ragione migliore lascia ancora aperto il problema di metterla in pratica.' },
  { title: 'Obiezione. Se poteva andarsene, ha scelto di restare', text: 'È vero che la porta della sala è aperta e che uscire è un’alternativa. Ma per giudicare la libertà di quella scelta occorre chiedersi quanto la persona riesca a seguire una decisione già presa mentre sente l’urgenza di giocare. La stessa alternativa può essere facile da seguire in un momento e molto più difficile in un altro. Avere alternative e riuscire ad agire secondo le proprie ragioni sono due condizioni diverse.' },
  { title: 'Obiezione. Se il controllo diminuisce, sparisce la responsabilità?', text: 'Il controllo può diminuire in certi momenti e restare più ampio in altri. Questo invita a distinguere il giudizio su una singola azione da ciò che si può fare prima e dopo. Una persona può riconoscere un danno, concordare limiti o chiedere aiuto quando è più in grado di farlo. Il contesto e il sostegno cambiano ciò che è concretamente possibile. Tenere conto di queste condizioni permette di discutere la responsabilità senza ridurla a una colpa.' },
];

export const recoveryLevels = [
  { name: 'Prevenzione universale', text: 'Si rivolge a tutta una popolazione, per esempio un’intera classe. Può offrire informazioni attendibili e occasioni per discutere i rischi e sapere a chi rivolgersi.' },
  { name: 'Intervento precoce', text: 'Parte da segnali di difficoltà o da un rischio già emerso. Un colloquio e una valutazione iniziale possono aiutare a capire se serve un sostegno più specifico.' },
  { name: 'Trattamento', text: 'Dopo una valutazione professionale, l’équipe e la persona concordano interventi adeguati ai bisogni. Il percorso può includere cure mediche e sostegno psicologico e sociale.' },
];

export const healthRights = [
  { name: 'Prevenire', text: 'A scuola e sul territorio, conoscere i rischi e sapere a chi chiedere aiuto rende concreto l’interesse della collettività alla salute. Le informazioni devono essere comprensibili anche a chi ha poca familiarità con i servizi.' },
  { name: 'Accedere ai servizi', text: 'Un servizio pubblico per le dipendenze può offrire una valutazione e orientare verso un percorso di cura. Sapere dove andare e come avviene il primo contatto aiuta a esercitare il diritto alla salute.' },
  { name: 'Partecipare alle decisioni', text: 'La persona deve poter capire le proposte, fare domande e decidere secondo le regole sul consenso. La prevenzione e la cura mantengono al centro la dignità della persona.' },
];

export const constitution = [
  { date: '2 giugno 1946', title: 'La scelta istituzionale', text: 'Con il referendum l’Italia sceglie la Repubblica. Si elegge l’Assemblea Costituente.' },
  { date: '22 dicembre 1947', title: 'L’approvazione', text: 'L’Assemblea Costituente approva il testo della Costituzione.' },
  { date: '1º gennaio 1948', title: 'L’entrata in vigore', text: 'La Costituzione entra in vigore e riconosce la tutela della salute.' },
];
export const scenarios = [
  { title: 'Acquisto per uso esclusivamente personale', outcome: 'Piano amministrativo', description: 'L’articolo 75 prevede conseguenze amministrative per determinate condotte illecite, tra cui acquisto e detenzione per uso esclusivamente personale. La qualificazione dipende dalle circostanze.' },
  { title: 'Consegna non autorizzata a un’altra persona', outcome: 'Possibile rilevanza penale', description: 'L’articolo 73 disciplina condotte penalmente rilevanti, tra cui la cessione illecita. La cessione può rilevare anche senza pagamento. La valutazione dipende dai fatti.' },
  { title: 'È nota soltanto una quantità', outcome: 'Informazioni insufficienti', description: 'Il peso da solo non determina l’esito. Per distinguere l’uso personale dalla cessione occorre valutare le circostanze del caso.' },
];

export const recovery = [
  { title: 'Chiedere aiuto', detail: 'Parlare con un adulto di fiducia, con il medico o con un servizio pubblico per le dipendenze.' },
  { title: 'Riconoscere la difficoltà', detail: 'Accorgersi che un comportamento è difficile da controllare e interferisce con il proprio benessere.' },
  { title: 'Ricevere una valutazione', detail: 'Un’équipe può valutare bisogni, difficoltà e risorse della persona.' },
  { title: 'Costruire un percorso', detail: 'I professionisti concordano con la persona un percorso adatto alla sua situazione.' },
  { title: 'Sostenere nel tempo', detail: 'Il sostegno e il confronto con i professionisti possono continuare anche dopo una difficoltà o una ricaduta.' },
];

export const quiz = [
  { chapter: 'meccanismi', question: 'Una persona ripete un comportamento perché le riduce per poco il disagio. Quale meccanismo può spiegare la ripetizione?', options: ['Rinforzo positivo, perché l’azione aggiunge una ricompensa', 'Rinforzo negativo, perché il disagio diminuisce', 'Tolleranza, perché la stessa azione produce sempre meno sollievo'], correct: 1, explanation: 'Si parla di rinforzo negativo quando la scomparsa o la riduzione di qualcosa di spiacevole rende più probabile ripetere l’azione.' },
  { chapter: 'dati', question: 'Il 60% ha giocato d’azzardo nell’anno e il 14% ha giocato online. Come leggi questi dati?', options: ['Li sommo per ottenere la quota totale', 'Il 14% è calcolato solo su chi ha giocato d’azzardo', 'Chi ha giocato online può essere già contato nel totale'], correct: 2, explanation: 'Le due percentuali riguardano gli studenti osservati. Il gioco online rientra nel totale di chi ha giocato. Nessuna delle due quote stima una diagnosi.' },
  { chapter: 'dati', question: 'Il 13% degli studenti mostra un uso di Internet con caratteristiche di rischio. Che cosa si può concludere?', options: ['L’indagine rileva segnali di rischio, da distinguere da una diagnosi clinica', 'Il 13% ha una diagnosi di dipendenza', 'Il 13% misura chiunque abbia usato Internet durante l’anno'], correct: 0, explanation: 'L’indicatore considera alcuni comportamenti riferiti dagli studenti. Una diagnosi richiede una valutazione individuale.' },
  { chapter: 'nicotina', question: 'Perché il monossido di carbonio del fumo riduce il trasporto di ossigeno?', options: ['Perché attiva i recettori nicotinici', 'Perché si lega all’emoglobina e ne occupa una parte', 'Perché riduce il numero dei globuli rossi in circolazione'], correct: 1, explanation: 'Quando il monossido di carbonio si lega all’emoglobina forma carbossiemoglobina e lascia meno emoglobina disponibile a trasportare ossigeno.' },
  { chapter: 'gioco', question: 'Un gioco ipotetico restituisce un guadagno netto di 3 € una volta su quattro e una perdita netta di 2 € negli altri casi. Qual è il valore atteso?', options: ['+0,75 €', '−1,50 €', '−0,75 €'], correct: 2, explanation: 'Si sommano entrambi i risultati ponderati: 3 × 0,25 + (−2) × 0,75 = −0,75 € per ripetizione. Il valore atteso non dice quale esito avverrà la prossima volta.' },
  { chapter: 'gioco', question: 'Un gioco ha esiti indipendenti. Dopo tre perdite, che cosa succede alla probabilità di vincere la prossima volta?', options: ['Rimane quella di una singola prova', 'Sale per compensare la serie', 'Coincide con il valore assoluto della perdita media'], correct: 0, explanation: 'L’indipendenza implica che le perdite precedenti non cambiano la probabilità del prossimo esito.' },
  { chapter: 'goldoni', question: 'Quale confronto mostra come il debito di Eugenio diventi anche un problema familiare e pubblico?', options: ['Pandolfo e Don Marzio rappresentano entrambi l’aiuto economico alla famiglia', 'Vittoria subisce gli effetti in famiglia e Don Marzio fa circolare le voci', 'Ridolfo e Vittoria gestiscono la bisca'], correct: 1, explanation: 'Vittoria rende visibili le conseguenze familiari. Don Marzio mostra quanto le voci possano pesare sulla reputazione nella piazza.' },
  { chapter: 'liberta', question: 'Jim conosce i rischi e continua a giocare. Quale distinzione aiuta a leggere la sua scelta?', options: ['La libertà dipende soltanto dal numero di opzioni', 'Comprendere un rischio garantisce il controllo', 'Conoscere le conseguenze e riuscire a fermarsi sono capacità diverse'], correct: 2, explanation: 'La comprensione è importante per scegliere. Il desiderio, il contesto e la capacità concreta di fermarsi possono comunque condizionare l’azione.' },
  { chapter: 'scroll', question: 'Dopo aver guardato a lungo una categoria, ne vedi di più e finisci per interagirci ancora. Che cosa può essere successo?', options: ['Il segnale ha influenzato il ranking e il nuovo feed ha generato altri segnali', 'Il tempo di visione ha accertato con certezza la tua intenzione', 'La frequenza iniziale basta a spiegare tutte le raccomandazioni successive'], correct: 0, explanation: 'Se i segnali aggiornano le raccomandazioni, il feed così modificato cambia le occasioni di interazione. Questo può creare un ciclo di retroazione.' },
  { chapter: 'diritto', question: 'Una persona chiede informazioni sui rischi di un trattamento e poi rifiuta. Quale principio è in gioco?', options: ['La tutela della salute collettiva impone sempre il trattamento', 'Il consenso informato consente di scegliere, salvo i casi previsti dalla legge', 'La gratuità delle cure rende superfluo il consenso'], correct: 1, explanation: 'La legge sul consenso informato tutela la decisione della persona dopo informazioni comprensibili. Un trattamento obbligatorio richiede una previsione di legge e il rispetto della persona.' },
  { chapter: 'diritto', question: 'Si confrontano una cessione illecita e una detenzione illecita per uso esclusivamente personale. Qual è la distinzione di base?', options: ['Entrambe ricadono sempre nell’articolo 75', 'Il peso da solo decide l’articolo da applicare', 'La cessione può avere rilevanza penale, mentre l’uso esclusivamente personale può comportare conseguenze amministrative'], correct: 2, explanation: 'L’articolo 73 disciplina tra l’altro la cessione illecita. L’articolo 75 riguarda determinate condotte illecite per uso esclusivamente personale. Il caso va valutato nelle sue circostanze.' },
  { chapter: 'sostegno', question: 'Dopo una ricaduta una persona torna al SerD. Che cosa può fare l’équipe?', options: ['Rivalutare con la persona bisogni, obiettivi e sostegni', 'Interrompere ogni cura perché il percorso non può più servire', 'Demandare la decisione soltanto ai familiari'], correct: 0, explanation: 'Il percorso può continuare dopo una ricaduta. L’équipe può rivedere gli interventi con la persona e coinvolgere i familiari quando è opportuno.' },
];

export const conclusion = 'Una percentuale dice quanto è diffuso un comportamento. Una storia mostra come quel comportamento può cambiare la vita di una persona e di chi le sta vicino. Dopo aver osservato entrambi, possiamo chiederci dove intervenire: sulle occasioni di rischio, sulle possibilità di scelta o sull’accesso all’aiuto.';

export const articles = {
  dati: {
    title: ['L’Italia delle', 'dipendenze'],
    lead: 'Quanto sono diffusi certi consumi tra gli studenti? Quante sedi offrono assistenza? Le due domande richiedono dati diversi. Per leggerli bene, partiamo da chi è stato contato e in quale periodo.',
  },
  nicotina: {
    title: ['Dietro', 'il fumo'],
    lead: 'Bruciare tabacco, riscaldare un liquido e riscaldare tabacco producono emissioni diverse. Confrontare i meccanismi aiuta a capire il rischio.',
    body: 'La nicotina è una sostanza psicoattiva che agisce sui recettori nicotinici dell’acetilcolina e può instaurare dipendenza. Durante l’adolescenza il cervello è ancora in sviluppo.',
    note: 'I rischi variano con il prodotto e l’esposizione. Ciascuna di queste forme di consumo comporta rischi, anche se i prodotti sono in commercio legalmente.',
  },
  gioco: {
    title: ['L’illusione', 'della vincita'],
    lead: 'Una vincita può essere reale anche quando il gioco porta, in media, a perdere. Il valore atteso spiega come possono essere vere entrambe le cose.',
    body: 'Per calcolarlo, moltiplica ogni esito per la sua probabilità e somma i prodotti. Quando il gestore ha un vantaggio medio, il risultato atteso del giocatore è negativo.',
    fallacy: 'Se gli esiti sono indipendenti, perdere più volte non aumenta la probabilità della prossima vincita. Credere che una vincita sia «in ritardo» è la fallacia del giocatore.',
  },
  goldoni: {
    title: ['Da Goldoni', 'a oggi'],
    lead: 'Nella Bottega del caffè, Eugenio gioca e accumula debiti. A pagarne le conseguenze è anche chi lavora o vive con lui.',
    body: 'Nella commedia del 1750, Goldoni rende riconoscibili i comportamenti dei personaggi attraverso situazioni concrete. Eugenio, commerciante di stoffe, trascura i propri interessi e il rapporto con Vittoria. La commedia permette di osservare le conseguenze del gioco senza attribuire a Eugenio una diagnosi clinica.',
  },
  liberta: {
    title: ['Siamo davvero', 'liberi?'],
    lead: 'Conoscere le conseguenze di un’azione non garantisce di riuscire a evitarla. Che cosa occorre per poter dire di aver scelto?',
    argument: 'La possibilità formale di prendere una decisione e la capacità concreta di controllare un comportamento sono due cose diverse. Sostegno e informazioni possono aiutare una persona a partecipare alle decisioni sulle proprie cure.',
    films: [
      { year: 1974, director: 'Karel Reisz', synopsis: 'Axel Freed insegna letteratura a New York. Accumula debiti al gioco e, quando sua madre gli dà il denaro per saldarli, lo usa per tentare un’altra vincita.' },
      { year: 2014, director: 'Rupert Wyatt', synopsis: 'Jim Bennett insegna letteratura e accumula debiti di gioco. Chiede denaro in prestito a persone pericolose e le conseguenze raggiungono anche chi gli sta vicino.' },
    ],
    filmReflection: 'Axel e Jim conoscono il rischio e continuano a giocare. In entrambi i film possiamo chiederci se scegliere di puntare significhi anche riuscire a fermarsi. Che responsabilità hanno verso le persone coinvolte? Quali possibilità hanno di cambiare direzione?',
  },
  scroll: {
    title: ['Prigionieri', 'dello scroll?'],
    lead: 'Lo stesso gruppo di contenuti può comparire in ordini diversi. Qui puoi cambiare il peso di due segnali e vedere come cambia il primo risultato.',
    body: 'Interazioni, preferenze e tempi di visualizzazione possono orientare le raccomandazioni. Il coinvolgimento è uno degli obiettivi possibili e le piattaforme possono adottare criteri diversi. Notifiche, riproduzione automatica e scorrimento infinito possono ridurre le occasioni per interrompere l’uso.',
    note: 'Un uso intenso, da solo, non definisce una dipendenza. Contano difficoltà di controllo, disagio e interferenza con la vita quotidiana. Pause, notifiche configurabili, criteri trasparenti e accessibilità possono dare più controllo a chi usa il servizio.',
  },
  diritto: {
    title: ['La salute', 'è un diritto'],
    lead: 'La tutela della salute riguarda chi cerca cure e la comunità in cui vive. L’articolo 32 tiene insieme questi due aspetti e pone limiti ai trattamenti obbligatori.',
    history: 'La Costituzione nasce dal percorso democratico seguito alla fine del fascismo.',
  },
  sostegno: {
    title: ['Ritrovare', 'la libertà'],
    lead: 'Una persona può chiedere aiuto anche se ha già provato a cambiare e ha incontrato difficoltà. Vediamo da dove può partire e che ruolo hanno i familiari e i servizi.',
    film: 'Il film intreccia due memorie: Beautiful Boy, scritta dal padre David Sheff, e Tweak, scritta dal figlio Nic. Il racconto attraversa diversi anni e alterna ricordi dell’infanzia di Nic a periodi di cura e ricaduta. Dal punto di vista del padre, cercare una soluzione è anche un modo di reagire all’incertezza. Il punto di vista del figlio fa capire quanto sia difficile mantenere il cambiamento tra un tentativo e l’altro.',
    services: 'I SerD sono servizi pubblici specialistici. Le équipe multidisciplinari valutano le esigenze e propongono percorsi personalizzati. Le modalità di accesso e di riservatezza seguono le regole del servizio.',
    community: 'San Patrignano propone un percorso residenziale educativo e riabilitativo con formazione e vita comunitaria. È uno dei modelli possibili di assistenza.',
  },
};
