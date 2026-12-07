const LAB_MODULO_7 = {
  moduloId: "mod-7",
  codice: "M7",
  titolo: "Confini, 6 Cerchi, Tutela e Consenso F.R.I.E.S.",
  sottotitolo: "Bersaglio a 6 Cerchi, Privacy vs Segreti Tossici, diritto al NO, Realtà vs Miti online e legge del Consenso.",
  descrizioneUso: "Esercizi 100% didattici, sicuri e rispettosi su esempi osservabili: nessuna richiesta di raccontare esperienze intime personali.",
  attivita: [
    {
      id: "lab-m7-cerchi",
      unitaId: "u-7-1",
      tab: "6 Cerchi",
      titolo: "Il Bersaglio a 6 Cerchi delle Relazioni",
      durata: "12 minuti",
      consegna: "Osserva il gesto o l’informazione sulla carta e scegli in quale cerchio di distanza è adatto e sicuro. Puoi sempre osservare o passare.",
      tipo: "cerchi_bersaglio",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m7-c1",
          citazione: "«Decido io cosa mostrare del mio corpo e quando dire no a un abbraccio»",
          scena: "Anche con persone vicine, puoi preferire un saluto a distanza o un pugno chiuso.",
          illustrazione: "cerchi",
          anelli: ["Io", "Famiglia/Affetti", "Amici stretti", "Conoscenti", "Professionisti", "Sconosciuti"],
          domanda: "A chi appartiene sempre la decisione finale sui confini del corpo?",
          indizio: "Il cerchio centrale sei tu: ogni contatto fisico richiede il tuo permesso.",
          lettura: "«Io»: il tuo corpo appartiene solo a te. Anche un abbraccio di saluto può essere sostituito con «Ciao»."
        },
        {
          id: "m7-c2",
          citazione: "«Controllo medico o colloquio educativo programmato con i genitori»",
          scena: "In ambulatorio o in seduta con operatori qualificati.",
          illustrazione: "scudo",
          anelli: ["Io", "Famiglia/Affetti", "Amici stretti", "Conoscenti", "Professionisti", "Sconosciuti"],
          domanda: "Quale cerchio descrive medici, insegnanti ed educatori?",
          indizio: "I professionisti aiutano in ruoli e luoghi chiari, non sono amici alla pari né familiari.",
          lettura: "«Professionisti»: hanno regole precise, orari e confini professionali a tua tutela."
        },
        {
          id: "m7-c3",
          citazione: "«Un profilo sconosciuto chiede una foto privata o la scuola che frequenti»",
          scena: "Messaggio diretto arrivato dopo una partita o sotto un video.",
          illustrazione: "telefono",
          anelli: ["Io", "Famiglia/Affetti", "Amici stretti", "Conoscenti", "Professionisti", "Sconosciuti"],
          domanda: "Dove si trova questa persona, anche se usa emoji amichevoli?",
          indizio: "Online chi non conosci nella vita reale resta nel cerchio più esterno.",
          lettura: "«Sconosciuti»: zero foto personali, zero luoghi quotidiani, e avvisa subito un adulto se insiste."
        },
        {
          id: "m7-c4",
          citazione: "«Battere il cinque o salutare a voce un compagno del corso»",
          scena: "Vi incontrate una volta a settimana in laboratorio.",
          illustrazione: "patto",
          anelli: ["Io", "Famiglia/Affetti", "Amici stretti", "Conoscenti", "Professionisti", "Sconosciuti"],
          domanda: "Che cerchio corrisponde a gesti leggeri e pubblici come questo?",
          indizio: "Saluti semplici e rispettosi vanno bene con conoscenti se entrambi sono d’accordo.",
          lettura: "«Conoscenti»: gesti pubblici, chiari, non invasivi e sempre facoltativi."
        },
        {
          id: "m7-c5",
          citazione: "«Abbracciarsi per salutarsi quando entrambi abbiamo voglia e l’abbiamo chiesto»",
          scena: "Tra amici di fiducia o familiari stretti.",
          illustrazione: "bolla",
          anelli: ["Io", "Famiglia/Affetti", "Amici stretti", "Conoscenti", "Professionisti", "Sconosciuti"],
          domanda: "In quali cerchi questo gesto può stare se c’è il sì di tutti?",
          indizio: "Anche nei cerchi interni «famiglia» o «amici stretti» vale sempre il diritto di preferire un saluto senza contatto.",
          lettura: "«Famiglia/Affetti» o «Amici stretti», ma solo quando entrambi sono d’accordo."
        },
        {
          id: "m7-c6",
          citazione: "«Password del telefono o PIN della carta»",
          scena: "Qualcuno dice «se siamo veri amici dimmi il codice del telefono».",
          illustrazione: "stop",
          anelli: ["Io", "Famiglia/Affetti", "Amici stretti", "Conoscenti", "Professionisti", "Sconosciuti"],
          domanda: "Chi deve gestire credenziali e accesso al tuo spazio digitale?",
          indizio: "L’amicizia sana non chiede di consegnare le proprie password.",
          lettura: "«Io» (con eventuale supporto dei genitori per sicurezza): nessuno tra pari ha diritto alle tue password."
        },
        {
          id: "m7-c7",
          citazione: "«Un commento o una confidenza delicata scelta da te»",
          scena: "Hai voglia di chiedere un consiglio a qualcuno di fidato.",
          illustrazione: "bussola",
          anelli: ["Io", "Famiglia/Affetti", "Amici stretti", "Conoscenti", "Professionisti", "Sconosciuti"],
          domanda: "A chi ti rivolgi nei cerchi più vicini?",
          indizio: "Scegli tu tra «Famiglia/Affetti», «Amici stretti» o «Professionisti» in base al tema.",
          lettura: "Decidere a quale cerchio affidare un tema ti dà controllo sulla tua privacy."
        }
      ]
    },
    {
      id: "lab-m7-segreti",
      unitaId: "u-7-1",
      tab: "Privacy vs Segreti",
      titolo: "Privacy sana / Sorpresa bella vs Segreto tossico",
      durata: "12 minuti",
      consegna: "Classifica le 3 carte della situazione in «Privacy o sorpresa bella» oppure «Segreto tossico: chiedi aiuto».",
      tipo: "ordina_due",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m7-seg-1",
          citazione: "Confronto 1 · Feste, regali e pressioni",
          scena: "Leggi cosa viene chiesto di non dire.",
          illustrazione: "scudo",
          carte: [
            "Non svelare il regalo di compleanno fino a sabato",
            "«Non dirlo ai tuoi genitori altrimenti ti succede qualcosa»",
            "Tenere per sé la propria password"
          ],
          zone: ["Privacy / Sorpresa bella", "Segreto tossico: chiedi aiuto"],
          indizio: "Una sorpresa ha una data vicina e fa stare bene; un segreto tossico usa paura, colpa o isolamento.",
          lettura: "Ogni richiesta di silenzio accompagnata da minacce o disagio è un segreto tossico da rompere con un adulto."
        },
        {
          id: "m7-seg-2",
          citazione: "Confronto 2 · Chat online",
          scena: "Messaggi che arrivano su piattaforme di gioco o social.",
          illustrazione: "telefono",
          carte: [
            "Usare un nickname inventato invece del nome reale",
            "Un adulto sconosciuto online chiede di passare su chat segreta",
            "Chiudere il diario personale nel proprio cassetto"
          ],
          zone: ["Privacy / Sorpresa bella", "Segreto tossico: chiedi aiuto"],
          lettura: "Spostare la chat in privato «tra noi due soli» o chiedere foto private è un campanello d’allarme immediato."
        },
        {
          id: "m7-seg-3",
          citazione: "Confronto 3 · Tra compagni e gruppi",
          scena: "Situazioni che possono capitare a scuola o nel tempo libero.",
          illustrazione: "stop",
          carte: [
            "Non voler raccontare davanti alla classe un proprio voto",
            "«Se racconti che prendiamo in giro Luca ti escludiamo dalla gita»",
            "«Fai finta di niente se qualcuno ti tocca senza permesso»"
          ],
          zone: ["Privacy / Sorpresa bella", "Segreto tossico: chiedi aiuto"],
          lettura: "La privacy protegge i tuoi confini; il segreto tossico protegge chi fa del male."
        },
        {
          id: "m7-seg-4",
          citazione: "Confronto 4 · Immagini e telefono",
          scena: "Regole sull’uso di foto e video.",
          illustrazione: "chat",
          carte: [
            "Chiedere il permesso prima di postare una foto di gruppo",
            "«Mandami una foto privata, poi la cancello subito, giuro»",
            "Tenere una cartella personale con i propri disegni"
          ],
          zone: ["Privacy / Sorpresa bella", "Segnale / Segreto tossico: chiedi aiuto"],
          lettura: "Una foto inviata online può essere salvata con screenshot in mezzo secondo: non esistono garanzie di «poi cancello»."
        },
        {
          id: "m7-seg-5",
          citazione: "Confronto 5 · Confini emotivi",
          scena: "Come ci si sente con certe richieste.",
          illustrazione: "batteria",
          carte: [
            "Decidere di parlare di un tema personale solo quando sei pronto",
            "Sentire nodo allo stomaco perché qualcuno impone «acqua in bocca»",
            "Scegliere un diario privato per sfogarsi senza mostrarlo"
          ],
          zone: ["Privacy / Sorpresa bella", "Segreto tossico: chiedi aiuto"],
          lettura: "Se un segreto ti fa stare male o in ansia, parlarne con due adulti fidati è sempre la scelta giusta."
        }
      ]
    },
    {
      id: "lab-m7-no",
      unitaId: "u-7-1",
      tab: "Il mio No",
      titolo: "Alleniamo un «No» fermo a basso costo",
      durata: "10 minuti",
      consegna: "Leggi la scena di pressione e scegli la risposta che difende il confine con chiarezza, senza doverti giustificare a lungo.",
      tipo: "scelta",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m7-no-1",
          citazione: "«Dai, fammi vedere cosa hai scritto sul tuo diario / telefono!»",
          scena: "Un compagno prova ad allungare la mano verso il tuo quaderno o schermo.",
          illustrazione: "stop",
          opzioni: [
            "Chiudo il quaderno e dico fermo: «No, questa è una cosa mia privata»",
            "Lo lascio leggere per non sembrare antipatico",
            "Scappo fuori dall’aula piangendo"
          ],
          indizio: "Gesto fisico sicuro (chiudere) + frase corta neutra.",
          lettura: "Non serve scusarsi per proteggere la propria privacy."
        },
        {
          id: "m7-no-2",
          citazione: "«Se siamo amici veri, prova almeno un tiro / fai questa challenge stupida»",
          scena: "Pressione di gruppo fuori scuola.",
          illustrazione: "scudo",
          opzioni: [
            "«No, non mi va. Vado a prendere qualcosa al bar, ci vediamo dopo»",
            "Lo faccio controvoglia per non sembrare fifone",
            "Resto lì a spiegare 15 motivi medici"
          ],
          indizio: "Dire no secco + cambiare posto o argomento spegne la pressione.",
          lettura: "Chi ti chiede di metterti a rischio per «dimostrare amicizia» non sta usando amicizia."
        },
        {
          id: "m7-no-3",
          citazione: "«Mandami una foto senza maglietta, dai ci fidiamo»",
          scena: "Richiesta arrivata in chat privata.",
          illustrazione: "telefono",
          opzioni: [
            "«No, non mando foto private a nessuno» + blocco/parlo con un adulto se insiste",
            "La mando mettendo un adesivo sul viso",
            "Rispondo «forse dopo» per non litigare"
          ],
          indizio: "La legge tutela i minori anche dall’invio e dalla diffusione di immagini intime.",
          lettura: "Un «No» netto protegge te adesso e in futuro; se l’altro insiste o ricatta, salva screen e chiedi subito aiuto."
        },
        {
          id: "m7-no-4",
          citazione: "«Abbracciami forte dai, perché sei così freddo?»",
          scena: "Qualcuno si avvicina ignorando che ti stai irrigidendo.",
          illustrazione: "bolla",
          opzioni: [
            "Faccio un passo indietro e tendo il pugno/mano: «Preferisco salutare così, ciao!»",
            "Subisco l’abbraccio anche se mi fa venire l’ansia",
            "Urlo che mi fa schifo"
          ],
          indizio: "Offrire subito l’alternativa (pugno chiuso / ciao con la mano) mantiene il rispetto reciproco.",
          lettura: "Nessuno ha diritto al contatto fisico con te se in quel momento non ti va."
        },
        {
          id: "m7-no-5",
          citazione: "«Non fare il noioso, rispondi subito a questo messaggio alle 23:30!»",
          scena: "Ti stai preparando per dormire e continuano le notifiche.",
          illustrazione: "batteria",
          opzioni: [
            "Metto «Non disturbare» e scrivo domani con calma: «Ieri dormivo»",
            "Resto sveglio fino alle 2 per paura che si offendano",
            "Rispondo insultando tutti"
          ],
          indizio: "Anche il tempo e il sonno sono un confine personale.",
          lettura: "Spegnere le notifiche di notte protegge sonno, umore ed energia del giorno dopo."
        }
      ]
    },
    {
      id: "lab-m7-miti",
      unitaId: "u-7-2",
      tab: "Realtà vs Miti",
      titolo: "Corpo, adolescenza e immagini online: cosa è vero?",
      durata: "12 minuti",
      consegna: "Confronta ciò che mostrano social, filtri e pornografia online con la realtà scientifica e relazionale.",
      tipo: "confronto",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m7-mit-1",
          citazione: "«Nei video online nessuno chiede mai se all’altro va bene o se è comodo»",
          scena: "Confronto tra copioni commerciali di internet e relazioni reali.",
          sinistraTitolo: "Finzione / Copione online",
          sinistraTesto: "Tutto sembra automatico, senza parole, pause o accordi.",
          destraTitolo: "Realtà relazionale",
          destraTesto: "Le persone reali parlano, chiedono («ti va?», «così è ok?»), ridono, cambiano idea e si rispettano.",
          opzioni: ["È finzione costruita", "Vale anche nella realtà", "Dipende dal consenso"],
          illustrazione: "consenso",
          lettura: "I video online sono recite montate per vendere clic, mai un manuale su come ci si tratta tra persone reali."
        },
        {
          id: "m7-mit-2",
          citazione: "«Tutti i corpi veri hanno pelle liscia, misure uguali e nessun cambiamento»",
          scena: "Foto ritoccate su social e pubblicità.",
          sinistraTitolo: "Mito dei filtri",
          sinistraTesto: "Luci artificiali, filtri digitali, pose fisse e chirurgia nascosta.",
          destraTitolo: "Realtà biologica",
          destraTesto: "Durante la pubertà ogni corpo cresce con tempi diversi; brufoli, peli, sudore e asimmetrie sono normalissimi.",
          opzioni: ["Effetto filtri", "Corpo reale naturale", "Normalità in crescita"],
          illustrazione: "iceberg",
          lettura: "I ritmi di crescita tra 11 e 16 anni variano moltissimo da persona a persona ed è del tutto sano."
        },
        {
          id: "m7-mit-3",
          citazione: "«Un vero ragazzo/una vera ragazza non ha mai dubbi e deve provarci sempre»",
          scena: "Stereotipi visti in film e commenti tra coetanei.",
          sinistraTitolo: "Stereotipo rigido",
          sinistraTesto: "Pressione a recitare sicurezza finta e ignorare i segnali dell’altro.",
          destraTitolo: "Realtà sana",
          destraTesto: "Avere dubbi, andare piano, chiedere con gentilezza e rispettare un «non ora» sono segni di maturità.",
          opzioni: ["Stereotipo dannoso", "Rispetto e maturità", "Serve comunicazione chiara"],
          illustrazione: "patto",
          lettura: "Nessuno deve dimostrare nulla forzando se stesso o gli altri."
        },
        {
          id: "m7-mit-4",
          citazione: "«Se uno dice no significa che devi insistere finché cede»",
          scena: "Messaggio sbagliato presente in molte storie romanticizzate.",
          sinistraTitolo: "Mito pericoloso",
          sinistraTesto: "«Chi disprezza compra» o l’insistenza vista come romanticismo.",
          destraTitolo: "Legge del rispetto",
          destraTesto: "No significa stop. Insistere dopo un rifiuto è pressione o molestia, mai affetto.",
          opzioni: ["Mito pericoloso", "Stop immediato", "Chiedi un passo indietro"],
          illustrazione: "stop",
          lettura: "L’attrazione o la simpatia sana lasciano sempre l’altra persona libera di scegliere."
        },
        {
          id: "m7-mit-5",
          citazione: "«Se hai un dubbio sul corpo o la pubertà è meglio chiedere a un sito anonimo qualunque»",
          scena: "Ricerca veloce sul telefono di notte.",
          sinistraTitolo: "Rischio online",
          sinistraTesto: "Forum non verificati o contenuti commerciali che creano ansia o disinformazione.",
          destraTitolo: "Fonti affidabili",
          destraTesto: "Manuali scientifici, medico di base, psicologo, consultorio giovani o adulto di fiducia.",
          opzioni: ["Fonte non affidabile", "Chiedi a fonti sicure", "Scatola domande anonime"],
          illustrazione: "bussola",
          lettura: "In Aula 3 è sempre possibile usare domande anonime scritte su foglio per ricevere risposte scientifiche serene."
        },
        {
          id: "m7-mit-6",
          citazione: "«Condividere informazioni su igiene, emozioni e confini vale per tutti i generi e orientamenti»",
          scena: "Educazione all’affettività in gruppo misto.",
          sinistraTitolo: "Pregiudizio",
          sinistraTesto: "Temi divisi in compartimenti rigidi o tabù.",
          destraTitolo: "Principio A3",
          destraTesto: "Rispetto, consenso, tutela della salute e libertà identitaria valgono per ogni persona.",
          opzioni: ["Vale per tutti", "Serve rispetto", "Libertà di non esporsi"],
          illustrazione: "cerchi",
          lettura: "Ogni identità e orientamento merita rispetto, chiarezza e protezione dei confini."
        }
      ]
    },
    {
      id: "lab-m7-consenso",
      unitaId: "u-7-2",
      tab: "Consenso F.R.I.E.S.",
      titolo: "Il Semaforo del Consenso F.R.I.E.S.",
      durata: "12 minuti",
      consegna: "Valuta ogni scena secondo i 5 principi F.R.I.E.S. (Libero · Reversibile · Informato · Entusiasta · Specifico).",
      tipo: "scelta",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m7-con-1",
          citazione: "«Ti va di sederti qui vicino mentre guardiamo il film?» — «Sì, volentieri!»",
          scena: "Entrambi hanno spazio libero per alzarsi quando vogliono.",
          illustrazione: "consenso",
          opzioni: ["Sì chiaro (F.R.I.E.S.)", "Fermati e chiedi", "No / Stop immediato"],
          indizio: "Libero + Entusiasta + Specifico (sedersi vicino per il film).",
          lettura: "Verde: accordo chiaro, specifico e libero, con possibilità di cambiare posto se uno si stanca."
        },
        {
          id: "m7-con-2",
          citazione: "«Prima aveva detto di sì a tenersi per mano, ma ora ritira la mano»",
          scena: "Passano dieci minuti e la persona cambia idea.",
          illustrazione: "stop",
          opzioni: ["Sì chiaro (F.R.I.E.S.)", "Fermati e chiedi", "No / Stop immediato"],
          indizio: "R = Reversibile: chiunque può ritirare il consenso in ogni momento, senza spiegazioni obbligatorie.",
          lettura: "Stop immediato e sereno: lasciare la mano subito senza fare il muso."
        },
        {
          id: "m7-con-3",
          citazione: "«Non risponde nulla e guarda fisso il muro»",
          scena: "Hai fatto una proposta di vicinanza o scherzo fisico.",
          illustrazione: "semaforo",
          opzioni: ["Sì chiaro (F.R.I.E.S.)", "Fermati e chiedi", "No / Stop immediato"],
          indizio: "Il silenzio o il congelamento NON sono un sì.",
          lettura: "Fermarsi subito, fare spazio e verificare solo con gentilezza («Preferisci stare più largo? Tutto ok?»)."
        },
        {
          id: "m7-con-4",
          citazione: "«Aveva detto sì a una foto insieme, quindi posso pubblicarla su Instagram?»",
          scena: "Non avete ancora parlato di dove andrà la foto.",
          illustrazione: "telefono",
          opzioni: ["Sì chiaro (F.R.I.E.S.)", "Fermati e chiedi", "No / Stop immediato"],
          indizio: "S = Specifico: dire sì a scattare una foto non è dire sì a metterla sui social.",
          lettura: "Fermati e chiedi esplicitamente: «La teniamo solo tra noi o sei d’accordo a postarla?»."
        },
        {
          id: "m7-con-5",
          citazione: "«Dai dimmi sì altrimenti mi offendo e vado via»",
          scena: "Qualcuno usa ricatto emotivo per ottenere una risposta.",
          illustrazione: "scudo",
          opzioni: ["Sì chiaro (F.R.I.E.S.)", "Fermati e chiedi", "No / Stop immediato"],
          indizio: "F = Freely given (Libero): un sì estorto con pressioni o minacce non è consenso.",
          lettura: "Non c’è consenso libero dove c’è pressione: stop immediato."
        },
        {
          id: "m7-con-6",
          citazione: "«Mi scrivi troppo spesso: 20 messaggi al giorno dopo che ho detto che non mi interessa»",
          scena: "Corteggiamento insistente dopo un rifiuto chiaro.",
          illustrazione: "chat",
          opzioni: ["Sì chiaro (F.R.I.E.S.)", "Fermati e chiedi", "No / Stop immediato"],
          indizio: "Accettare un rifiuto con dignità significa smettere di scrivere o inseguire.",
          lettura: "Stop immediato: il corteggiamento sano rispetta subito il primo no."
        },
        {
          id: "m7-con-7",
          citazione: "«Posso darti un consiglio prima o preferisci che ti ascolti e basta?»",
          scena: "Un amico sta raccontando una giornata storta.",
          illustrazione: "patto",
          opzioni: ["Sì chiaro (F.R.I.E.S.)", "Fermati e chiedi", "No / Stop immediato"],
          indizio: "Il consenso vale anche per ascolto, consigli e condivisioni quotidiane.",
          lettura: "Chiedere prima di dare consigli non richiesti è una forma bellissima di rispetto quotidiano."
        }
      ]
    }
  ]
};
export {
  LAB_MODULO_7
};
