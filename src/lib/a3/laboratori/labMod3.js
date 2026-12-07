const LAB_MODULO_3 = {
  moduloId: "mod-3",
  codice: "M3",
  titolo: "Abilità di Conversazione e Connessione",
  sottotitolo: "Semaforo dei contesti, le 3 Porte SST, Torre dei Gettoni, Trailer 30 secondi e Biglietto d’Uscita.",
  descrizioneUso: "Scegli il momento giusto per entrare, usa gettoni visivi e timer da 30 secondi senza info-dumping faticoso, e chiudi con garbo.",
  attivita: [
    {
      id: "lab-m3-semaforo",
      unitaId: "u-3-1",
      tab: "Semaforo ingresso",
      titolo: "È il momento giusto per entrare?",
      durata: "10 minuti",
      consegna: "Osserva la scena del gruppo e scegli la luce del semaforo: Verde (entra ora), Giallo (aspetta una pausa) o Rosso (rimanda).",
      tipo: "scelta",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m3-sem-1",
          citazione: "Tre ragazzi sfogliano le carte sul tavolo e ridono tranquilli.",
          scena: "C’è spazio libero accanto alla sedia e non stanno facendo un conteggio.",
          illustrazione: "semaforo",
          opzioni: ["Verde: entra ora", "Giallo: aspetta un attimo", "Rosso: rimanda"],
          indizio: "Postura aperta, spazio fisico disponibile, nessuna urgenza.",
          lettura: "Luce verde: puoi avvicinarti, osservare due secondi e usare una delle 3 Porte."
        },
        {
          id: "m3-sem-2",
          citazione: "Due compagni parlano sottovoce vicino all’armadietto con faccia tesa.",
          scena: "Stanno discutendo qualcosa di privato prima che entri il professore.",
          illustrazione: "semaforo",
          opzioni: ["Verde: entra ora", "Giallo: aspetta un attimo", "Rosso: rimanda"],
          indizio: "Spalle chiuse l’uno verso l’altro e tono molto serio segnalano conversazione privata.",
          lettura: "Luce rossa: meglio lasciare spazio e rimandare a un momento più adatto."
        },
        {
          id: "m3-sem-3",
          citazione: "Il compagno è concentrato al turno decisivo con le cuffie addosso.",
          scena: "Sta finendo una partita al computer o leggendo le ultime tre righe del compito.",
          illustrazione: "timer",
          opzioni: ["Verde: entra ora", "Giallo: aspetta un attimo", "Rosso: rimanda"],
          indizio: "Mancano pochi istanti alla fine dell’azione, poi sarà libero.",
          lettura: "Luce gialla: attendi la fine del turno o manda un cenno visivo invece di interrompere a metà."
        },
        {
          id: "m3-sem-4",
          citazione: "In palestra stanno già contando le squadre e manca un giocatore.",
          scena: "Uno del gruppo guarda verso la panchina dicendo «ci serve ancora uno».",
          illustrazione: "party",
          opzioni: ["Verde: entra ora", "Giallo: aspetta un attimo", "Rosso: rimanda"],
          indizio: "Stanno cercando attivamente qualcuno che si unisca.",
          lettura: "Luce verde: è una porta già aperta per avvicinarsi con una frase breve."
        },
        {
          id: "m3-sem-5",
          citazione: "Un compagno corre verso l’uscita guardando l’orologio.",
          scena: "Sta per perdere l’autobus delle 13:05.",
          illustrazione: "stop",
          opzioni: ["Verde: entra ora", "Giallo: aspetta un attimo", "Rosso: rimanda"],
          indizio: "Quando qualcuno ha fretta reale, iniziare un discorso lo mette in difficoltà.",
          lettura: "Luce rossa: un saluto rapido o «ti scrivo dopo» funziona molto meglio."
        },
        {
          id: "m3-sem-6",
          citazione: "Due ragazzi guardano la bacheca dei fumetti o delle uscite vicino a te.",
          scena: "Nessuno sta parlando, stanno solo leggendo la locandina.",
          illustrazione: "bussola",
          opzioni: ["Verde: entra ora", "Giallo: aspetta un attimo", "Rosso: rimanda"],
          indizio: "Avete davanti lo stesso oggetto su cui fare un commento semplice.",
          lettura: "Luce verde: la locandina è un aggancio naturale a costo bassissimo."
        }
      ]
    },
    {
      id: "lab-m3-porte",
      unitaId: "u-3-1",
      tab: "Le 3 Porte SST",
      titolo: "Come entro senza forzature?",
      durata: "12 minuti",
      consegna: "Leggi il contesto reale e scegli una delle 3 Porte (Commento sull’ambiente · Domanda semplice · Offerta o richiesta).",
      tipo: "scelta",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m3-pt-1",
          citazione: "Sei al tavolo del gioco da tavolo e guardi la scatola aperta.",
          scena: "Non conosci bene gli altri giocatori ma il tema ti interessa.",
          illustrazione: "party",
          opzioni: [
            "Commento breve: «Questa espansione ha delle carte nuove interessanti»",
            "Parto subito spiegando tutte le regole per 5 minuti",
            "Resto dietro di loro in silenzio senza dire nulla per 20 minuti"
          ],
          indizio: "Osservare due secondi e commentare ciò che fanno tutti è la Porta 1.",
          lettura: "Un commento breve sullo stesso oggetto apre lo scambio senza metterti al centro."
        },
        {
          id: "m3-pt-2",
          citazione: "Un compagno ha sullo zaino la spilla di un videogioco o di una band.",
          scena: "Siete in attesa fuori dall’aula.",
          illustrazione: "bussola",
          opzioni: [
            "Domanda semplice: «Hai già provato il nuovo capitolo di quella serie?»",
            "Domanda da interrogatorio: «Elencami tutti i personaggi»",
            "Tocco la spilla sullo zaino senza chiedere"
          ],
          indizio: "Porta 2: una domanda aperta leggera su un segnale visibile.",
          lettura: "Chiedere su qualcosa che l’altro ha scelto di mostrare è naturale e lascia spazio di risposta."
        },
        {
          id: "m3-pt-3",
          citazione: "Sul tavolo mancano due matite o segnapunti per iniziare.",
          scena: "Tu ne hai qualcuna in più nell’astuccio.",
          illustrazione: "barattolo",
          opzioni: [
            "Offerta concreta: «Se vi servono due segnapunti ve li presto volentieri»",
            "Metto le mie cose nel mezzo senza dire niente",
            "Aspetto che finiscano il gioco per chiedere come si chiama"
          ],
          indizio: "Porta 3: aiutare o chiedere una piccola cosa pratica.",
          lettura: "Offrire o chiedere un oggetto utile crea subito collaborazione concreta."
        },
        {
          id: "m3-pt-4",
          citazione: "Nel server Discord della classe stanno decidendo la mappa di gioco.",
          scena: "Leggi tre messaggi in chat vocale o testuale.",
          illustrazione: "chat",
          opzioni: [
            "Scrivo in chat: «Io ci sono come supporto, quale mappa state provando?»",
            "Cambio subito discorso su un altro gioco",
            "Mando dieci sticker uno dietro l’altro"
          ],
          indizio: "Agganciarsi all’argomento già aperto funziona anche online.",
          lettura: "Allinearsi alla mappa in corso ti inserisce nel turno senza creare rumore in chat."
        },
        {
          id: "m3-pt-5",
          citazione: "Sei arrivato tardi e non sai cosa stanno facendo in Aula 3.",
          scena: "I gruppi stanno già tagliando o compilando una scheda.",
          illustrazione: "turno",
          opzioni: [
            "Richiesta semplice: «Mi dite in due parole a che punto siete arrivati?»",
            "Mi siedo e aspetto 15 minuti senza chiedere",
            "Prendo la scheda di un compagno dal banco"
          ],
          indizio: "Chiedere il punto di partenza dimostra interesse e chiarezza.",
          lettura: "Una domanda pratica sul compito attuale è sempre una porta sicura."
        },
        {
          id: "m3-pt-6",
          citazione: "Qualcuno sta disegnando un personaggio sul taccuino durante la pausa.",
          scena: "È appoggiato di lato al tavolo.",
          illustrazione: "ghiaccio",
          opzioni: [
            "«Mi piace come hai fatto i dettagli, è un personaggio inventato?»",
            "«Fammelo subito vedere meglio!» prendendo il quaderno",
            "«È uguale a uno che disegno molto meglio io»"
          ],
          indizio: "Mostrare curiosità rispettando lo spazio del foglio.",
          lettura: "Commento gentile + domanda breve lasciano decidere all’altro se mostrare di più."
        }
      ]
    },
    {
      id: "lab-m3-trailer",
      unitaId: "u-3-2",
      tab: "Trailer 30s & Gettoni",
      titolo: "La Torre dei Gettoni e il Trailer da 30 Secondi",
      durata: "15 minuti",
      consegna: "Usa il timer da 30 secondi per raccontare l’essenziale di una carta-argomento, poi passa il turno con una domanda.",
      tipo: "strumento",
      strumento: "trailer_gettoni",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m3-tr-1",
          citazione: "Carta argomento · «Un videogioco, film o serie che consiglio»",
          scena: "Hai 30 secondi per dare l’idea generale (non tutta la trama) e lasciare un aggancio.",
          illustrazione: "torre",
          indizio: "Formula Trailer: 1) Di cosa tratta in 1 frase · 2) Perché ti piace · 3) Domanda all’altro.",
          lettura: "Un buon trailer accende la curiosità: se l’altro vuole i dettagli, te li chiederà con un gettone blu."
        },
        {
          id: "m3-tr-2",
          citazione: "Carta argomento · «Come funziona il mio sport o hobby»",
          scena: "Spiega le 2 regole base senza elencare ogni eccezione tecnica.",
          illustrazione: "bussola",
          indizio: "Se restano domande, le risolverete nello scambio a turni.",
          lettura: "Alternare i gettoni (Blu domanda · Verde risposta · Giallo collegamento) mantiene la torre equilibrata."
        },
        {
          id: "m3-tr-3",
          citazione: "Carta argomento · «Una notizia curiosa di scienza, musica o fumetti»",
          scena: "Riassumi la cosa più sorprendente in due frasi.",
          illustrazione: "chat",
          indizio: "Fermarti quando suona il timer ti allena a chiudere lasciando spazio.",
          lettura: "«Tu cosa ne pensi?» o «Hai mai sentito qualcosa di simile?» passa subito il gettone."
        },
        {
          id: "m3-tr-4",
          citazione: "Carta argomento · «Il cibo o la merenda più strana o buona»",
          scena: "Racconta in 30 secondi cosa sceglieresti e chiedi all’altro.",
          illustrazione: "barattolo",
          indizio: "È un tema leggero perfetto per allenare l’alternanza veloce dei gettoni.",
          lettura: "Scambi brevi e alternati costano meno energia sia a chi parla sia a chi ascolta."
        },
        {
          id: "m3-tr-5",
          citazione: "Carta argomento · «Se potessi aggiungere una regola a scuola…»",
          scena: "Proponi una regola concreta in mezzo minuto.",
          illustrazione: "patto",
          indizio: "Resta su un dettaglio pratico (es. pause, orari, spazio quieto).",
          lettura: "Dopo i 30 secondi, l’ascoltatore mette un gettone giallo («Aggiungo una cosa») o blu («Domanda»)."
        },
        {
          id: "m3-tr-6",
          citazione: "Carta argomento · «Oggi scelgo di osservare e fare il Time Keeper»",
          scena: "Puoi tenere il timer per gli altri senza parlare tu al centro.",
          illustrazione: "stop",
          indizio: "Tenere il tempo è un ruolo attivo vero e prezioso.",
          lettura: "Anche da osservatore puoi appoggiare un gettone solo quando ti va."
        }
      ]
    },
    {
      id: "lab-m3-vagone",
      unitaId: "u-3-2",
      tab: "Aggancia il vagone",
      titolo: "Come mantengo lo scambio sul binario?",
      durata: "10 minuti",
      consegna: "Leggi la battuta o il messaggio e scegli la risposta che aggancia il vagone invece di deragliare.",
      tipo: "scelta",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m3-vag-1",
          chat: ["Sam · «Ieri sono andato a vedere il torneo di basket della scuola»."],
          illustrazione: "chat",
          opzioni: [
            "«Com’è andata la partita, hanno vinto i vostri?»",
            "«Io invece odio lo sport e guardo solo anime».",
            "«Ok»."
          ],
          indizio: "Prendi una parola dal messaggio dell’altro («torneo», «partita») e agganciati lì.",
          lettura: "La domanda collegata dà a Sam un binario chiaro su cui continuare."
        },
        {
          id: "m3-vag-2",
          chat: ["Mia · «Sto provando a imparare a suonare il basso, ma mi fanno male le dita»."],
          illustrazione: "chat",
          opzioni: [
            "«All’inizio succede spesso, che pezzo stai provando?»",
            "«La chitarra elettrica è molto meglio del basso».",
            "«Ieri ho mangiato la pizza»."
          ],
          indizio: "Prima riconosci ciò che ha detto Mia, poi aggiungi una piccola domanda.",
          lettura: "Validare la fatica + chiedere quale brano suona tiene viva la connessione."
        },
        {
          id: "m3-vag-3",
          chat: ["Luca · «Nel nuovo aggiornamento hanno cambiato tutta la mappa sud»."],
          illustrazione: "chat",
          opzioni: [
            "«Davvero? È diventata più comoda o più caotica?»",
            "«Non mi interessa».",
            "«Aspetta che ti leggo tutte le 40 note della patch»."
          ],
          indizio: "Una domanda binaria semplice è facilissima da seguire anche in chat.",
          lettura: "Chiedere un parere («più comoda o più caotica?») evita il monologo e invita al confronto."
        },
        {
          id: "m3-vag-4",
          chat: ["Eli · «Oggi pomeriggio devo finire la ricerca di geografia sul Giappone»."],
          illustrazione: "chat",
          opzioni: [
            "«Su quale aspetto la fai: città, natura o cultura?»",
            "«Io ho già finito tutte le mie materie ieri».",
            "«Il Giappone è lontano»."
          ],
          indizio: "Chiedere un dettaglio concreto aiuta chi parla a scegliere cosa raccontare.",
          lettura: "Offrire 2-3 piste nella domanda rende facile rispondere."
        },
        {
          id: "m3-vag-5",
          chat: ["Teo · «Scusa se ieri non sono venuto, ho avuto mal di testa forte»."],
          illustrazione: "chat",
          opzioni: [
            "«Mi dispiace, oggi stai meglio? Se vuoi ti passo gli appunti».",
            "«Comunque abbiamo giocato benissimo senza di te».",
            "«Perché non hai preso una pastiglia?»"
          ],
          indizio: "Quando qualcuno segnala un problema, l’aggancio empatico breve viene prima dei dettagli.",
          lettura: "Chiedere come sta oggi + offrire un aiuto pratico rafforza il legame."
        },
        {
          id: "m3-vag-6",
          chat: ["Nora · «Non so mai che taglio di capelli scegliere»."],
          illustrazione: "chat",
          opzioni: [
            "«Ne hai già visto qualcuno che ti convince di più?»",
            "«I tuoi capelli vanno tagliati corti per forza».",
            "«Non importa»."
          ],
          indizio: "Restituire spazio decisionale all’altro funziona meglio che decidere al posto suo.",
          lettura: "La domanda esplora le sue idee senza imporre gusti personali."
        }
      ]
    },
    {
      id: "lab-m3-uscita",
      unitaId: "u-3-3",
      tab: "Biglietto d’uscita",
      titolo: "Chiudere una conversazione con garbo",
      durata: "12 minuti",
      consegna: "Seleziona i mattoncini dei 4 passi SST (Segnale · Motivo/Riassunto · Saluto · Ponte opzionale) e scrivi un’uscita pulita.",
      tipo: "tessere_costruttore",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m3-us-1",
          citazione: "Suona la campanella di rientro e devi tornare nella tua aula.",
          scena: "Il compagno sta ancora parlando con entusiasmo del suo cane.",
          illustrazione: "turno",
          carte: ["Aspetto pausa breve", "«Devo rientrare in classe»", "«Mi ha fatto piacere»", "«Continuiamo domani»"],
          indizio: "Non scappare in silenzio e non restare bloccato finché prendi una nota.",
          lettura: "Esempio: «Scusa se ti fermo qui, sta entrando il prof. Bella storia, continuiamo domani all’intervallo!»."
        },
        {
          id: "m3-us-2",
          citazione: "La tua batteria sociale è scesa al 15% durante una chiamata vocale.",
          scena: "Siete su Discord da un’ora e hai bisogno di staccare.",
          illustrazione: "batteria",
          carte: ["«Sto finendo energie»", "«Grazie della partita»", "«Vado a ricaricare»", "«Ci sentiamo domani»"],
          indizio: "Dire che sei stanco è un motivo chiaro e onesto che protegge l’amicizia.",
          lettura: "Esempio: «Ragazzi mi si sta scaricando la testa, grazie della partita! Stacco e ci sentiamo domani»."
        },
        {
          id: "m3-us-3",
          citazione: "Arrivano i tuoi genitori fuori dal centro per riportarti a casa.",
          scena: "Sei nel corridoio di Aula 3 a parlare con due compagni.",
          illustrazione: "semaforo",
          carte: ["«Sono arrivati i miei»", "«Buona serata»", "«Ci vediamo venerdì»", "Saluto con la mano"],
          indizio: "Un riassunto breve + saluto chiude bene anche in 5 secondi.",
          lettura: "Esempio: «È arrivato mio padre, devo andare. Buona settimana, ci vediamo venerdì!»."
        },
        {
          id: "m3-us-4",
          citazione: "In chat ti stanno arrivando molti messaggi ma devi studiare.",
          scena: "Non vuoi sparire di colpo lasciando l’amico nel dubbio.",
          illustrazione: "chat",
          carte: ["«Adesso metto silenzioso»", "«Devo studiare»", "«Ti rispondo stasera»", "«A dopo!»"],
          indizio: "Avvisare prima di mettere il telefono via evita l’effetto ghosting.",
          lettura: "Esempio: «Ora metto via il telefono per finire storia, ti rispondo dopo cena. A dopo!»."
        },
        {
          id: "m3-us-5",
          citazione: "Un compagno che conosci poco ti tiene bloccato su un discorso che non ti interessa.",
          scena: "Non vuoi essere sgarbato ma hai bisogno di andare dai tuoi amici.",
          illustrazione: "stop",
          carte: ["«Capisco, interessante»", "«Devo andare al mio tavolo»", "«Buon lavoro»", "Mi sposto con calma"],
          indizio: "Breve riconoscimento + spostamento verso un impegno reale.",
          lettura: "Esempio: «Capisco, grazie! Adesso devo tornare al mio gruppo a finire il foglio, buon proseguimento»."
        },
        {
          id: "m3-us-6",
          citazione: "Devi chiudere l’incontro di gruppo di oggi e salutare.",
          scena: "Hai preferito parlare poco oggi ma vuoi fare un saluto semplice.",
          illustrazione: "patto",
          carte: ["Cenno con la mano", "«Ciao a tutti»", "«Alla prossima»", "Senza spiegazioni lunghe"],
          indizio: "Un’uscita corta e sincera vale esattamente quanto un saluto elaborato.",
          lettura: "Esempio: «Ciao a tutti, grazie di oggi, ci vediamo alla prossima!»."
        }
      ]
    }
  ]
};
export {
  LAB_MODULO_3
};
