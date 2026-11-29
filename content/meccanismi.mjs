export const mechanisms = {
  heading: ['Quando perdiamo', 'il controllo'],
  introduction: [
    'Quanto spesso facciamo qualcosa è solo il primo dato da osservare. Nelle dipendenze contano anche la difficoltà di fermarsi, la priorità che il comportamento assume e le conseguenze sulla salute, sulle relazioni o sullo studio.',
    'Il cervello associa una situazione a ciò che succede dopo. Se un comportamento procura sollievo, la stessa situazione può far tornare il desiderio di ripeterlo. Il diagramma ne mostra un esempio.',
  ],
  reinforcement: [
    { term: 'Rinforzo positivo', definition: 'Dopo un’azione compare un effetto che la rende più probabile in futuro. Per esempio, l’eccitazione provata durante una giocata può favorire la ripetizione.' },
    { term: 'Rinforzo negativo', definition: 'Dopo un’azione diminuisce una sensazione spiacevole e l’azione diventa più probabile in futuro. Per esempio, chi usa nicotina può ripetere il consumo per attenuare temporaneamente il disagio dell’astinenza. «Negativo» indica che qualcosa viene tolto.' },
  ],
  plasticity: 'La neuroplasticità è la capacità dei circuiti nervosi di cambiare con l’esperienza. Se un comportamento si ripete, alcuni segnali possono associarsi sempre più al suo esito. La dopamina partecipa ai processi che fanno apprendere il valore dei segnali e orientano la motivazione. Da sola non spiega perché una persona sviluppi una dipendenza. Apprendimento e cambiamento restano possibili anche durante il recupero.',
  glossary: [
    { term: 'Craving', definition: 'Un desiderio intenso.' },
    { term: 'Tolleranza', definition: 'La riduzione dell’effetto a parità di esposizione.' },
    { term: 'Astinenza', definition: 'Sintomi fisici o psicologici che possono comparire dopo aver ridotto o interrotto l’uso di una sostanza.' },
  ],
  glossaryNote: 'Questi fenomeni variano secondo la persona, la sostanza o il comportamento.',
  cycle: [
    { id: 'stimolo', label: 'Stimolo', description: 'Un segnale o una situazione può richiamare un comportamento.' },
    { id: 'desiderio', label: 'Desiderio', description: 'Può emergere un impulso a ripetere il comportamento.' },
    { id: 'comportamento', label: 'Comportamento', description: 'La persona può agire in risposta al desiderio.' },
    { id: 'sollievo', label: 'Sollievo temporaneo', description: 'Il sollievo può durare poco e contribuire a rinforzare il comportamento.' },
    { id: 'ripetizione', label: 'Ripetizione', description: 'Se il comportamento ha avuto un effetto cercato, un segnale simile può far tornare la voglia di ripeterlo.' },
  ],
  cycleNote: 'Lo schema è illustrativo. I passaggi possono variare e la loro successione non è inevitabile.',
  modelIntro: 'Il modello biopsicosociale considera insieme predisposizione biologica, regolazione emotiva e contesto sociale. Nessun singolo fattore determina inevitabilmente la dipendenza.',
  model: [
    { id: 'biologico', label: 'Biologico', risk: 'L’esposizione a nicotina durante l’adolescenza può interferire con lo sviluppo cerebrale e favorire la dipendenza.', protection: 'Ritardare o evitare l’inizio dell’uso riduce l’esposizione durante questa fase dello sviluppo.', care: 'Un professionista può valutare l’astinenza e proporre un trattamento adatto alla persona e all’età.' },
    { id: 'psicologico', label: 'Psicologico', risk: 'Usare sempre lo stesso comportamento per attenuare l’ansia può renderlo più difficile da interrompere.', protection: 'Avere più modi di affrontare il disagio, come parlarne e fare pause, amplia le alternative disponibili.', care: 'Un intervento psicologico può aiutare a riconoscere i segnali che precedono il comportamento e a preparare risposte alternative.' },
    { id: 'sociale', label: 'Sociale', risk: 'La pressione del gruppo e la disponibilità di sostanze o occasioni di gioco possono aumentare le opportunità di ripetere il comportamento.', protection: 'Adulti di fiducia e relazioni in cui è possibile chiedere aiuto offrono sostegno.', care: 'Quando utile, il percorso di cura può coinvolgere familiari e figure educative o includere un sostegno sociale.' },
  ],
};
