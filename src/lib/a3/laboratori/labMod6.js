const LAB_MODULO_6 = {
  moduloId: "mod-6",
  codice: "M6",
  titolo: "Amicizie, Inviti, Riparazione e Assertività",
  sottotitolo: "Gradi di amicizia, radar relazioni sane, inviti con Piano B, protocollo Crash & Repair e officina DEAR MAN / FAST.",
  descrizioneUso: "Distingui i gradi di vicinanza su segnali osservabili, progetta uscite accessibili e allena frasi di riparazione a basso costo.",
  attivita: [
    {
      id: "lab-m6-gradi",
      unitaId: "u-6-1",
      tab: "Gradi di amicizia",
      titolo: "In quale cerchio si trova questo rapporto?",
      durata: "10 minuti",
      consegna: "Leggi i gesti concreti che vedi nel rapporto e colloca la persona sul livello corrispondente. Non serve citare nomi reali.",
      tipo: "cerchi_bersaglio",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m6-gr-1",
          citazione: "«Ci salutiamo in corridoio ma non conosciamo i nostri gusti o la nostra vita»",
          scena: "Vi siete visti qualche volta a scuola o in palestra.",
          illustrazione: "cerchi",
          anelli: ["Amico fidato", "Compagno attività", "Conoscente", "Sconosciuto"],
          domanda: "Qual è il livello più realistico oggi?",
          indizio: "C’è cordialità ma ancora poca conoscenza reciproca.",
          lettura: "«Conoscente»: potete salutarvi o scambiare due battute senza dover organizzare subito uscite intime."
        },
        {
          id: "m6-gr-2",
          citazione: "«Giochiamo bene insieme al corso di fumetto ma non ci sentiamo fuori»",
          scena: "Condividete un hobby fisso ogni settimana.",
          illustrazione: "party",
          anelli: ["Amico fidato", "Compagno attività", "Conoscente", "Sconosciuto"],
          domanda: "Dove lo collochi?",
          indizio: "Un «Compagno di attività» è prezioso così com’è, e può restare tale o crescere col tempo.",
          lettura: "«Compagno di attività»: non tutti i compagni devono diventare migliori amici per stare bene insieme."
        },
        {
          id: "m6-gr-3",
          citazione: "«Ci scriviamo anche fuori dal corso, rispetta i miei no e posso dire quando sono stanco»",
          scena: "Vi siete già visti o sentiti più volte con reciprocità.",
          illustrazione: "patto",
          anelli: ["Amico fidato", "Compagno attività", "Conoscente", "Sconosciuto"],
          domanda: "Che grado descrive questi segnali?",
          indizio: "Reciprocità + rispetto dei confini + affidabilità nel tempo.",
          lettura: "«Amico fidato»: c’è fiducia costruita con fatti concreti e spazio per entrambi."
        },
        {
          id: "m6-gr-4",
          citazione: "«Abbiamo appena iniziato a giocare nella stessa squadra online da ieri»",
          scena: "Non lo conosci dal vivo e non sai chi c’è dietro l’account.",
          illustrazione: "telefono",
          anelli: ["Amico fidato", "Compagno attività", "Conoscente", "Sconosciuto"],
          domanda: "Come lo consideri per sicurezza?",
          indizio: "La sintonia in una partita veloce non equivale a conoscenza reale.",
          lettura: "Resta tra «Sconosciuto» e «Conoscente online»: niente dati personali né incontri non protetti."
        },
        {
          id: "m6-gr-5",
          citazione: "«Ho provato a mandargli un invito due volte e dice sempre che ha altro da fare»",
          scena: "A scuola è educato ma non propone mai alternative.",
          illustrazione: "semaforo",
          anelli: ["Amico fidato", "Compagno attività", "Conoscente", "Sconosciuto"],
          domanda: "Come leggi questo segnale?",
          indizio: "Dopo due inviti senza controproposta conviene lasciare spazio e tornare a livello «Conoscente».",
          lettura: "Riconoscere che l’interesse è diverso ti risparmia energia senza rancore."
        }
      ]
    },
    {
      id: "lab-m6-radar",
      unitaId: "u-6-1",
      tab: "Relazioni sane",
      titolo: "Segnale verde o segnale rosso?",
      durata: "10 minuti",
      consegna: "Dividi i 3 comportamenti osservabili tra «Segnale verde (rapporto sano)» e «Segnale rosso (attenzione)».",
      tipo: "ordina_due",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m6-rad-1",
          citazione: "Situazione: Quando dici «Oggi sono troppo stanco per uscire»",
          scena: "Osserva le reazioni possibili di un amico.",
          illustrazione: "batteria",
          carte: [
            "«Ok, riposati, facciamo un’altra volta»",
            "«Se mi volessi davvero bene verresti lo stesso»",
            "Accetta il no senza farti sentire in colpa"
          ],
          zone: ["Segnale verde (sano)", "Segnale rosso (attenzione)"],
          lettura: "Chi ti vuole bene rispetta la tua batteria e non usa il senso di colpa."
        },
        {
          id: "m6-rad-2",
          citazione: "Situazione: Uso delle informazioni personali e dei segreti",
          scena: "Come gestisce ciò che sa di te.",
          illustrazione: "scudo",
          carte: [
            "Chiede prima di condividere una tua foto",
            "Minaccia di raccontare cose tue se non fai come vuole",
            "Rispetta i tuoi limiti davanti agli altri"
          ],
          zone: ["Segnale verde (sano)", "Segnale rosso (attenzione)"],
          lettura: "Il ricatto emotivo o la minaccia di esporre dati è sempre un segnale rosso."
        },
        {
          id: "m6-rad-3",
          citazione: "Situazione: Reciprocità nel tempo e nei turni",
          scena: "Guardiamo cosa succede nell’arco di un mese.",
          illustrazione: "turno",
          carte: [
            "A volte scegliamo il suo gioco, a volte il mio",
            "Mi cerca solo quando gli serve un compito o un favore",
            "Ascolta anche quando l’argomento piace soprattutto a me"
          ],
          zone: ["Segnale verde (sano)", "Segnale rosso (attenzione)"],
          lettura: "La reciprocità non è 50/50 esatto ogni minuto, ma equilibrio reale nel tempo."
        },
        {
          id: "m6-rad-4",
          citazione: "Situazione: Gestione degli errori e delle incomprensioni",
          scena: "È successo un malinteso tra voi due.",
          illustrazione: "riparazione",
          carte: [
            "Dice «Scusa, non avevo capito che ti dava fastidio»",
            "Scompare per giorni poi fa finta di nulla pretendendo scuse solo da te",
            "Cerca una regola chiara per la prossima volta"
          ],
          zone: ["Segnale verde (sano)", "Segnale rosso (attenzione)"],
          lettura: "La capacità di riparare senza umiliare distingue un’amicizia solida da una faticosa."
        },
        {
          id: "m6-rad-5",
          citazione: "Situazione: Altre amicizie e spazi tuoi",
          scena: "Hai voglia di stare anche con altri amici o un po’ da solo.",
          illustrazione: "bolla",
          carte: [
            "È felice se hai altri amici o interessi tuoi",
            "Pretende che parli solo con lui e controlla le tue chat",
            "Ti lascia scegliere cosa indossare e cosa dire"
          ],
          zone: ["Segnale verde (sano)", "Segnale rosso (attenzione)"],
          lettura: "Controllo, gelosia possessiva e isolamento dagli altri sono segnali rossi forti."
        }
      ]
    },
    {
      id: "lab-m6-invito",
      unitaId: "u-6-1",
      tab: "Invito + Piano B",
      titolo: "Progettare un invito chiaro e accessibile",
      durata: "12 minuti",
      consegna: "Seleziona i 4 mattoncini (Cosa · Quando/Dove · Piano B comodo · Porta aperta al no) e componi il messaggio d’invito.",
      tipo: "tessere_costruttore",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m6-inv-1",
          citazione: "Vuoi invitare un compagno in fumetteria o a prendere un gelato sabato.",
          scena: "Sabato pomeriggio il centro a volte è molto affollato.",
          illustrazione: "bussola",
          carte: ["Attività precisa", "Orario di inizio e fine", "Piano B se c’è folla", "«Se non ti va nessun problema»"],
          indizio: "Sapere l’orario di fine abbassa moltissimo l’ansia di chi accetta l’invito.",
          lettura: "Esempio: «Ti va sabato dalle 16 alle 17:30 in fumetteria? Se c’è troppa gente prendiamo un succo al parchetto vicino. Se non riesci tranquillo!»."
        },
        {
          id: "m6-inv-2",
          citazione: "Vuoi organizzare una sessione di gioco online dopo scuola.",
          scena: "Vorresti provare un gioco cooperativo per 45 minuti.",
          illustrazione: "chat",
          carte: ["Quale gioco", "Durata chiara", "Solo chat o anche voce", "Libertà di staccare"],
          indizio: "Chiarire prima se si usa la voce o solo chat testuale evita sorprese.",
          lettura: "Esempio: «Stasera alle 18 ti va 45 minuti a Minecraft? Possiamo anche stare solo in chat scritta se sei stanco. Dimmi tu!»."
        },
        {
          id: "m6-inv-3",
          citazione: "Vuoi invitare due compagni a fare i compiti e poi giocare 20 min a carte.",
          scena: "A casa tua c’è una stanza tranquilla.",
          illustrazione: "party",
          carte: ["Che materia/gioco", "Orario preciso", "Cosa portare", "Pausa merenda"],
          indizio: "Sapere cosa succede prima e dopo rende l’invito prevedibile.",
          lettura: "Esempio: «Giovedì alle 15:30 venite da me per scienze e poi 20 minuti di carte? Portate solo il quaderno, alla merenda penso io»."
        },
        {
          id: "m6-inv-4",
          citazione: "Hai proposto qualcosa ma l’amico dice «Forse, non so se ce la faccio»",
          scena: "Ti serve sapere se organizzarti diversamente entro venerdì.",
          illustrazione: "timer",
          carte: ["Nessuna pressione", "Termine chiaro", "Piano B in solitaria", "Tono sereno"],
          indizio: "Chiedere una conferma entro un’ora precisa ti protegge dall’attesa infinita.",
          lettura: "Esempio: «Tranquillo! Se riesci fammelo sapere entro venerdì alle 19, così mi organizzo»."
        },
        {
          id: "m6-inv-5",
          citazione: "Devi rifiutare un invito gentile perché oggi sei scarico.",
          scena: "Vuoi dire di no mantenendo viva la relazione.",
          illustrazione: "batteria",
          carte: ["Ringrazio per l’invito", "Motivo breve vero", "Controproposta se voglio", "Saluto caldo"],
          indizio: "Un no chiaro + controproposta (se ti va) dimostra che l’interesse resta.",
          lettura: "Esempio: «Grazie dell’invito! Oggi sono proprio scarico e resto a casa, ma domenica prossima ci sono volentieri»."
        }
      ]
    },
    {
      id: "lab-m6-repair",
      unitaId: "u-6-2",
      tab: "Crash & Repair",
      titolo: "Riparare un attrito in 4 mosse",
      durata: "12 minuti",
      consegna: "Dopo un «crash» relazionale, scegli i mattoncini delle 4 mosse (Riconosci · Verifica impatto · Scusa/Azione concreta · Accordo futuro) e scrivi la riparazione.",
      tipo: "tessere_costruttore",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m6-rep-1",
          citazione: "«Ho interrotto un compagno tre volte e poi sono stato zitto per l’imbarazzo»",
          scena: "Durante il laboratorio avevi troppa fretta di dire la tua idea.",
          illustrazione: "riparazione",
          carte: ["Nomino il fatto", "Nessuna scusa finta", "Restituisco spazio", "Accordo per la prossima"],
          indizio: "Riparare è come correggere un bug nel codice: diretto, breve, senza drammi infiniti.",
          lettura: "Esempio: «Scusa per prima quando ti ho interrotto. Adesso ti ascolto volentieri fino in fondo»."
        },
        {
          id: "m6-rep-2",
          citazione: "«Ho risposto male in chat perché ero in sovraccarico, ma l’amico non lo sapeva»",
          scena: "Due ore dopo la batteria è risalita e vuoi sistemare.",
          illustrazione: "chat",
          carte: ["Mi assumo la mia parte", "Spiego senza scaricare colpa", "Chiedo come sta", "Accordo pausa"],
          indizio: "Spiegare il sovraccarico non cancella l’effetto sull’altro: prima riconosci l’impatto, poi proponi il segnale futuro.",
          lettura: "Esempio: «Scusa per il tono brusco di prima, ero in sovraccarico ma non dovevo risponderlo così a te. Tutto ok?»."
        },
        {
          id: "m6-rep-3",
          citazione: "«Ho fatto una battuta su un errore di gioco ma ho visto che ci è rimasto male»",
          scena: "Pensavi fosse divertente ma l’effetto non lo è stato.",
          illustrazione: "stop",
          carte: ["«Ho visto che ha dato fastidio»", "«Mi dispiace»", "«La smetto subito»", "«Torniamo al gioco se ti va»"],
          indizio: "Non dire «stavo solo scherzando» come giustificazione: conta l’effetto reale.",
          lettura: "Esempio: «Ehi, ho capito che quella battuta non era divertente, scusa davvero. Non la faccio più»."
        },
        {
          id: "m6-rep-4",
          citazione: "«Ho dimenticato di portare i materiali che avevo promesso al gruppo»",
          scena: "Arrivi al tavolo senza i fogli concordati.",
          illustrazione: "barattolo",
          carte: ["Ammetto la dimenticanza", "Propongo soluzione ora", "Mi metto promemoria", "Chiedo di recuperare"],
          indizio: "Una riparazione pratica vale più di mille giustificazioni.",
          lettura: "Esempio: «Scusate, li ho dimenticati a casa. Oggi scrivo io tutto e per la prossima metto la sveglia sullo zaino»."
        },
        {
          id: "m6-rep-5",
          citazione: "«Un compagno prova a riparare con me, ma io ho ancora bisogno di 10 minuti»",
          scena: "Accetti la riparazione ma non sei subito pronto a scherzare.",
          illustrazione: "timer",
          carte: ["«Grazie di avermelo detto»", "«Mi serve un attimo»", "«Tra poco riprendiamo»", "Confine chiaro"],
          indizio: "Chi riceve le scuse ha diritto al proprio tempo di decompressione.",
          lettura: "Esempio: «Grazie per essertene accorto. Accetto le scuse, mi prendo solo 5 minuti tranquillo e poi giochiamo»."
        }
      ]
    },
    {
      id: "lab-m6-dearman",
      unitaId: "u-6-2",
      tab: "DEAR MAN & FAST",
      titolo: "Chiedere e dire no con assertività sostenibile",
      durata: "12 minuti",
      consegna: "Leggi la scena e scegli la frase assertiva che protegge insieme obiettivo, relazione e rispetto di sé.",
      tipo: "scelta",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m6-dm-1",
          citazione: "Un compagno ti chiede gli appunti prima di ogni verifica senza mai ricambiare.",
          scena: "Oggi hai già speso molto tempo a riassumerli.",
          illustrazione: "scudo",
          opzioni: [
            "«Oggi mi serve tempo per ripassare i miei, ma possiamo guardarli insieme 10 minuti all’intervallo»",
            "Glieli do tutti anche se resto indietro io",
            "«Sei un parassita, sparisci!»"
          ],
          indizio: "FAST = Fair (equo), no Apologies (non scusarsi di esistere), Stick to values, Truthful.",
          lettura: "Restare fermi ma rispettosi protegge il tuo tempo senza rompere il dialogo."
        },
        {
          id: "m6-dm-2",
          citazione: "Vuoi chiedere al gruppo di spostare la seduta di gioco in un posto meno rumoroso.",
          scena: "Siete in cinque vicino alle casse del bar o della palestra.",
          illustrazione: "bolla",
          opzioni: [
            "«Ragazzi qui c’è molto eco e faccio fatica a sentirvi: ci spostiamo al tavolo in fondo che ci sentiamo meglio?»",
            "Resto lì a soffrire in silenzio",
            "Me ne vado senza dire niente a nessuno"
          ],
          indizio: "DEAR MAN: Descrivi il fatto, Esprimi l’effetto, Chiedi chiaro, Rinforza il vantaggio comune.",
          lettura: "Mostrare il vantaggio per tutti («ci sentiamo meglio») rende facile dire sì alla tua richiesta."
        },
        {
          id: "m6-dm-3",
          citazione: "Un adulto o un compagno ti dà tre correzioni veloci tutte insieme.",
          scena: "Hai bisogno che rallenti per riuscire a fare bene il lavoro.",
          illustrazione: "turno",
          opzioni: [
            "«Voglio fare bene questo pezzo: me le puoi scrivere in due punti o dirmele una alla volta?»",
            "Dico «sì sì» anche se non ho capito niente",
            "Chiudo il quaderno e rifiuto tutto"
          ],
          indizio: "Chiedere supporto chiaro aumenta la tua efficacia reale.",
          lettura: "Formulare la richiesta come aiuto pratico abbatte i fraintendimenti."
        },
        {
          id: "m6-dm-4",
          citazione: "Un compagno insiste perché tu resti ancora mezz’ora ma devi prendere il bus.",
          scena: "Ti dice «Dai, altri 10 minuti cosa vuoi che siano!».",
          illustrazione: "stop",
          opzioni: [
            "Disco rotto calmo: «Capisco che ti vada di continuare, ma devo prendere il bus delle 17. Alla prossima!»",
            "Cedo e poi perdo il bus andando nel panico",
            "Invento una scusa complicatissima che poi devo ricordare"
          ],
          indizio: "Broken Record: ripeti con calma la tua decisione senza giustificarti all’infinito.",
          lettura: "Riconoscere l’altro + ripetere il confine breve è chiarissimo e impossibile da manipolare."
        },
        {
          id: "m6-dm-5",
          citazione: "Vuoi proporre un cambiamento nelle regole della sfida prima che inizi.",
          scena: "Senza limiti di tempo la partita diventa troppo caotica.",
          illustrazione: "timer",
          opzioni: [
            "«Che ne dite se proviamo round da 5 minuti? Così sappiamo tutti quando si finisce»",
            "Aspetto che scoppi il caos e poi mi lamento",
            "Prendo il timer e lo imposto di nascosto"
          ],
          indizio: "Negoziare le regole prima della partenza aiuta tutta la squadra.",
          lettura: "Proporre una regola concreta prima di iniziare è leadership collaborativa."
        }
      ]
    }
  ]
};
export {
  LAB_MODULO_6
};
