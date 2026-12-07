const LAB_MODULO_4 = {
  moduloId: "mod-4",
  codice: "M4",
  titolo: "Emozioni, Energia, STOP/TIPP e Lettura del Contesto",
  sottotitolo: "Iceberg dei sentimenti, Contabilità Energetica live, emergenza STOP/TIPP, Telecamera dei Fatti e Dado delle 3 Piste.",
  descrizioneUso: "Dall’interocezione alle prove visive: simula Prelievi/Ricariche sulla batteria, separa i fatti dalle ipotesi e lancia le 3 piste alternative.",
  attivita: [
    {
      id: "lab-m4-iceberg",
      unitaId: "u-4-1",
      tab: "Iceberg e corpo",
      titolo: "Cosa si vede fuori e cosa succede sotto?",
      durata: "12 minuti",
      consegna: "Confronta la punta visibile con i possibili segnali corporei ed emotivi sotto l’acqua. Indica un dettaglio fisico osservabile.",
      tipo: "confronto",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m4-ice-1",
          citazione: "«Risponde a monosillabi e chiude forte l’astuccio»",
          scena: "Un ragazzo torna in classe dopo un’ora molto caotica.",
          sinistraTitolo: "Punta visibile (comportamento)",
          sinistraTesto: "Sembra chiuso o «scontroso» dall’esterno.",
          destraTitolo: "Sotto la superficie (corpo/bisogno)",
          destraTesto: "Spalle tese, sovraccarico acustico, bisogno di silenzio per non esplodere.",
          opzioni: ["È solo rabbia verso gli altri", "Potrebbe essere sovraccarico sensoriale", "Servono più indizi"],
          illustrazione: "iceberg",
          indizio: "Se gli chiediamo subito «perché sei arrabbiato?» il carico sale ancora.",
          lettura: "Guardare sotto la punta aiuta a offrire spazio e pausa invece di giudicare il carattere."
        },
        {
          id: "m4-ice-2",
          citazione: "«Ride forte o fa battute continue prima della verifica»",
          scena: "Cinque minuti prima di un test difficile in classe.",
          sinistraTitolo: "Punta visibile",
          sinistraTesto: "Sembra che prenda tutto alla leggera.",
          destraTitolo: "Sotto la superficie",
          destraTesto: "Battito accelerato, stomaco chiuso, scarico di tensione nervosa.",
          opzioni: ["Sicuro che non gli importa", "Potrebbe essere ansia mascherata", "Servono più indizi"],
          illustrazione: "iceberg",
          lettura: "L’agitazione e l’umorismo improvviso spesso coprono preoccupazione o paura di sbagliare."
        },
        {
          id: "m4-ice-3",
          citazione: "«Guarda il pavimento e non tocca il gioco sul tavolo»",
          scena: "Tutti gli altri stanno già scegliendo le pedine.",
          sinistraTitolo: "Punta visibile",
          sinistraTesto: "Sembra disinteressato o svogliato.",
          destraTitolo: "Sotto la superficie",
          destraTesto: "Timore di non capire subito le regole, nodo alla gola, esitazione.",
          opzioni: ["Non gli interessa il gioco", "Potrebbe essere incertezza o timidezza", "Servono più indizi"],
          illustrazione: "iceberg",
          indizio: "Chiedere «Vuoi vedere un turno di prova o fare il Time Keeper?» apre una strada sicura.",
          lettura: "Spesso ciò che sembra rifiuto è solo bisogno di istruzioni chiare prima di buttarsi."
        },
        {
          id: "m4-ice-4",
          citazione: "«Parla velocissimo e gesticola molto mentre mostra un progetto»",
          scena: "Ha lavorato tutta la settimana su una sua passione.",
          sinistraTitolo: "Punta visibile",
          sinistraTesto: "Qualcuno pensa che stia gridando o litigando.",
          destraTitolo: "Sotto la superficie",
          destraTesto: "Entusiasmo alto, gioia pura, calore al viso ed energia che trabocca.",
          opzioni: ["È arrabbiato", "È entusiasmo intenso", "Servono più indizi"],
          illustrazione: "iceberg",
          lettura: "L’attivazione fisica di gioia ed entusiasmo può somigliare alla rabbia se si guarda solo il volume."
        },
        {
          id: "m4-ice-5",
          citazione: "«Sbadiglia e appoggia la testa sulle braccia»",
          scena: "È appena finita una ricreazione con molti stimoli.",
          sinistraTitolo: "Punta visibile",
          sinistraTesto: "Sembra pigrizia o mancanza di rispetto.",
          destraTitolo: "Sotto la superficie",
          destraTesto: "Occhi pesanti, stanchezza sensoriale post-camouflaging, batteria quasi a zero.",
          opzioni: ["È maleducato", "È calo energetico reale", "Servono più indizi"],
          illustrazione: "batteria",
          lettura: "Dopo aver retto un ambiente rumoroso il corpo chiede recupero immediato."
        },
        {
          id: "m4-ice-6",
          citazione: "«Stringe i denti e riscrive la stessa riga tre volte»",
          scena: "Una frase della scheda non viene come aveva in mente.",
          sinistraTitolo: "Punta visibile",
          sinistraTesto: "Sembra ostinato o bloccato.",
          destraTitolo: "Sotto la superficie",
          destraTesto: "Frustrazione crescente, perfezionismo, caldo alle mani.",
          opzioni: ["Non vuole collaborare", "Frustrazione e ricerca di controllo", "Servono più indizi"],
          illustrazione: "iceberg",
          lettura: "Notare i segnali fisici (mani strette, mascella) permette di proporre una pausa prima che il foglio si strappi."
        }
      ]
    },
    {
      id: "lab-m4-batteria",
      unitaId: "u-4-2",
      tab: "Batteria & Termometro",
      titolo: "Contabilità Energetica e Termometro 0–5",
      durata: "15 minuti",
      consegna: "Simula una giornata tipica cliccando Prelievi (-) e Ricariche (+) sulla Batteria live, e controlla a che livello sale il Termometro.",
      tipo: "strumento",
      strumento: "batteria_energia",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m4-bat-1",
          citazione: "Scenario A · «Giornata scolastica standard + imprevisto»",
          scena: "Prova: Autobus rumoroso (-15) + Verifica (-20) + Cambio aula (-15). Come compensi prima del pomeriggio?",
          illustrazione: "batteria",
          indizio: "Se arrivi al 30%, anche una piccola richiesta sembra enorme.",
          lettura: "Inserire 2 ricariche brevi (cuffie/silenzio +15, interesse personale +20) riporta margine di scelta."
        },
        {
          id: "m4-bat-2",
          citazione: "Scenario B · «Festa di compleanno o centro commerciale»",
          scena: "Parti dall’80%, poi togli: Musica alta (-25) + Tante persone insieme (-25).",
          illustrazione: "batteria",
          indizio: "Quando il Termometro arriva a 4/5, serve un piano pausa prima del 5.",
          lettura: "Uscire 10 minuti in un posto fresco (+15) permette spesso di tornare senza crollare."
        },
        {
          id: "m4-bat-3",
          citazione: "Scenario C · «Debito energetico del giorno dopo»",
          scena: "Ieri hai mascherato tutto il giorno senza pause (-40). Stamattina parti già dal 55%.",
          illustrazione: "batteria",
          indizio: "Il giorno dopo uno sforzo grande il punto di partenza non è 100%.",
          lettura: "Abbassare il ritmo nei giorni dopo un grande evento evita il burnout settimanale."
        },
        {
          id: "m4-bat-4",
          citazione: "Scenario D · «Ricariche finte vs ricariche vere»",
          scena: "Confronta: scorrere video frenetici per 40 min vs 15 min di gioco/lettura che ti calma davvero.",
          illustrazione: "bussola",
          indizio: "Alcune pause apparenti continuano a bombardare gli occhi di stimoli.",
          lettura: "Ognuno sceglie le proprie ricariche reali osservando come si sente la testa 10 minuti dopo."
        },
        {
          id: "m4-bat-5",
          citazione: "Scenario E · «Quando il Termometro segna 4 o 5»",
          scena: "Porta il Termometro su 4 e prova quali tasti funzionano ancora (frasi lunghe no, pause sì).",
          illustrazione: "stop",
          indizio: "Sopra il livello 4 non è il momento di discutere o fare ragionamenti complicati.",
          lettura: "Al livello 4–5 si usa prima STOP/TIPP per scendere di 1–2 tacche, poi si parla."
        }
      ]
    },
    {
      id: "lab-m4-tipp",
      unitaId: "u-4-2",
      tab: "STOP & TIPP",
      titolo: "Quale mossa fisica abbassa l’onda?",
      durata: "10 minuti",
      consegna: "Leggi la scena ad alta attivazione e scegli la mossa STOP o TIPP più concreta e praticabile sul momento.",
      tipo: "scelta",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m4-tipp-1",
          citazione: "«Mi viene voglia di rispondere subito con un vocale furioso in chat»",
          scena: "Hai letto una presa in giro nel gruppo classe e il cuore batte fortissimo.",
          illustrazione: "stop",
          opzioni: [
            "STOP: appoggio il telefono a faccia in giù, bevo acqua fresca e aspetto 5 minuti",
            "Mando subito 4 messaggi vocali gridando",
            "Cancello tutto il gruppo e spengo il telefono per sempre"
          ],
          indizio: "S = Stop (non agire d’impulso). T = Temperatura (acqua fredda su polsi/viso).",
          lettura: "Fermare le dita per 5 minuti salva da risposte di cui poi ti pentiresti."
        },
        {
          id: "m4-tipp-2",
          citazione: "«Ho il respiro corto prima di entrare nella stanza nuova»",
          scena: "Senti formicolio alle mani e voglia di scappare via.",
          illustrazione: "batteria",
          opzioni: [
            "Respiro con espirazione lunga (inspiro 4 sec, espiro 6 sec) per 4 cicli",
            "Mi dico «non devo avere paura» sempre più veloce",
            "Trattengo il respiro finché entro"
          ],
          indizio: "Allungare l’espirazione attiva il freno fisiologico del corpo (Paced Breathing).",
          lettura: "Quattro respiri con espirazione più lunga dell’inspirazione abbassano il battito in meno di un minuto."
        },
        {
          id: "m4-tipp-3",
          citazione: "«Le gambe tremano e sento rabbia nelle spalle dopo una sconfitta»",
          scena: "La partita si è chiusa in modo ingiusto e sei tesissimo.",
          illustrazione: "torre",
          opzioni: [
            "Movimento breve intenso o stretta/rilascio dei pugni per 20 secondi, poi acqua",
            "Continuo subito una rivincita mentre sono furioso",
            "Incolpo il compagno più vicino"
          ],
          indizio: "I/P = Intense exercise / Progressive muscle relaxation scaricano l’adrenalina accumulata.",
          lettura: "Scaricare fisicamente la tensione in modo sicuro ti rimette in controllo."
        },
        {
          id: "m4-tipp-4",
          citazione: "«In classe fa caldissimo e non riesco più a leggere il testo»",
          scena: "Termometro al livello 4 durante la quarta ora.",
          illustrazione: "semaforo",
          opzioni: [
            "Chiedo di uscire 2 minuti in bagno a bagnare polsi e viso con acqua fredda",
            "Resto immobile sperando che passi da solo",
            "Butto via il quaderno"
          ],
          indizio: "Cambiare temperatura sul viso o sui polsi dà un segnale immediato di calma al sistema nervoso.",
          lettura: "Una pausa breve concordata con acqua fredda è veloce, discreta e molto efficace."
        },
        {
          id: "m4-tipp-5",
          citazione: "«Sento tutti i muscoli di spalle e collo duri come pietra»",
          scena: "Sei seduto al PC da due ore su un lavoro difficile.",
          illustrazione: "iceberg",
          opzioni: [
            "Alzo le spalle forte per 5 secondi e poi le lascio cadere giù di colpo × 3",
            "Ignoro il corpo finché viene mal di testa",
            "Inizio un altro compito subito"
          ],
          indizio: "Tendere apposta un muscolo e poi rilasciarlo insegna al corpo a mollare la presa.",
          lettura: "Il rilassamento muscolare rapido richiede 30 secondi e non attira sguardi."
        },
        {
          id: "m4-tipp-6",
          citazione: "«Non voglio fare esercizi di respiro davanti agli altri»",
          scena: "Sei in aula ma senti l’agitazione salire.",
          illustrazione: "patto",
          opzioni: [
            "Uso il segnale concordato di Pausa per sedermi all’angolo quieto o bere un sorso d’acqua",
            "Devo per forza fare tutto davanti al gruppo",
            "Faccio finta che vada tutto bene fino al crollo"
          ],
          indizio: "La regolazione funziona ancora meglio quando puoi scegliere uno spazio tranquillo.",
          lettura: "Prendersi una pausa in autonomia prima del sovraccarico è già una competenza avanzata."
        }
      ]
    },
    {
      id: "lab-m4-facts",
      unitaId: "u-4-3",
      tab: "Telecamera dei Fatti",
      titolo: "Cosa riprende la telecamera vs cosa immagino?",
      durata: "12 minuti",
      consegna: "Dividi le 3 carte in «Lo riprende la telecamera (Fatto)» oppure «È un’interpretazione (Pensiero)».",
      tipo: "ordina_due",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m4-fac-1",
          chat: ["Tu · «Ci vediamo sabato?»", "Compagno · Visualizzato alle 17:10 · Nessuna risposta alle 17:40."],
          carte: ["Messaggio visualizzato alle 17:10", "Non mi sopporta più", "Nessuna risposta da 30 minuti"],
          zone: ["Lo riprende la telecamera", "È un’interpretazione"],
          illustrazione: "chat",
          lettura: "La telecamera vede l’orario del visualizzato, mai il motivo nella testa dell’altro."
        },
        {
          id: "m4-fac-2",
          citazione: "Entri in aula e due compagni smettono di parlare e guardano la porta.",
          scena: "Hanno in mano un foglio piegato.",
          carte: ["Smettono di parlare quando apro la porta", "Stavano sicuramente spettegolando su di me", "Guardano verso la porta"],
          zone: ["Lo riprende la telecamera", "È un’interpretazione"],
          illustrazione: "dado",
          lettura: "Quando entra qualcuno quasi tutti smettono di parlare per un secondo o si girano per riflesso."
        },
        {
          id: "m4-fac-3",
          citazione: "Il compagno non ride alla tua battuta e guarda il quaderno.",
          scena: "Sta ricopiando gli ultimi appunti prima che suoni.",
          carte: ["Non ride in quel momento", "Pensa che io sia stupido", "Sta guardando il quaderno"],
          zone: ["Lo riprende la telecamera", "È un’interpretazione"],
          illustrazione: "turno",
          lettura: "Separare «non ha riso» da «pensa che io sia stupido» abbassa subito la vergogna."
        },
        {
          id: "m4-fac-4",
          chat: ["Gruppo · «Chi porta le carte domani?»", "Risposta · «Ok»."],
          carte: ["Qualcuno ha scritto solo «Ok»", "È arrabbiato con tutto il gruppo", "Non è ancora chiaro chi le porta"],
          zone: ["Lo riprende la telecamera", "È un’interpretazione"],
          illustrazione: "chat",
          lettura: "Fatto utile: manca chi porta le carte! Basta chiedere «Ok nel senso che le porti tu?»."
        },
        {
          id: "m4-fac-5",
          citazione: "L’insegnante ti restituisce il foglio con tre correzioni a matita rossa.",
          scena: "Sotto c’è scritto «Rivedi il punto 2».",
          carte: ["Ci sono tre segni sul punto 2", "Sono un disastro totale in questa materia", "C’è scritto «Rivedi il punto 2»"],
          zone: ["Lo riprende la telecamera", "È un’interpretazione"],
          illustrazione: "barattolo",
          lettura: "I segni riguardano il punto 2 dell’esercizio, non il tuo valore come persona."
        },
        {
          id: "m4-fac-6",
          citazione: "Il tuo amico oggi pranza con un altro compagno al tavolo accanto.",
          scena: "Ti saluta con la mano quando entri in mensa.",
          carte: ["Oggi siede al tavolo accanto", "Mi ha sostituito per sempre", "Mi ha salutato con la mano"],
          zone: ["Lo riprende la telecamera", "È un’interpretazione"],
          illustrazione: "bolla",
          lettura: "Avere più conoscenze o un lavoro di gruppo insieme non cancella automaticamente l’amicizia."
        }
      ]
    },
    {
      id: "lab-m4-dado",
      unitaId: "u-4-3",
      tab: "Dado 3 Piste",
      titolo: "Il Dado delle 3 Spiegazioni Alternative",
      durata: "12 minuti",
      consegna: "Davanti a una scena ambigua, scopri tutte e 3 le spiegazioni possibili prima di scegliere cosa pensare o chiedere.",
      tipo: "dado_piste",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m4-dad-1",
          citazione: "«Ha letto il mio messaggio due ore fa e non ha ancora risposto»",
          scena: "Avevate parlato di vedervi nel weekend.",
          illustrazione: "dado",
          piste: [
            "Pista A: Ha aperto per sbaglio mentre stava facendo altro e poi se n’è dimenticato.",
            "Pista B: Sta aspettando che i genitori confermino gli orari di casa.",
            "Pista C: Oggi ha la batteria sociale bassa e risponderà domani."
          ],
          domanda: "Quale azione THINK fai dopo aver visto tutte e 3 le piste?",
          lettura: "Invece di scrivere «perché mi ignori?», aspetti qualche ora o chiedi semplicemente «Riesci a farmi sapere entro domani?»."
        },
        {
          id: "m4-dad-2",
          citazione: "«Un compagno mi passa accanto in corridoio senza salutarmi»",
          scena: "Di solito vi scambiate almeno un cenno.",
          illustrazione: "dado",
          piste: [
            "Pista A: Non ti ha proprio visto perché era immerso nei suoi pensieri o senza occhiali.",
            "Pista B: È in ritardo per un’ora difficile o un’interrogazione.",
            "Pista C: Aveva le cuffie e stava ascoltando qualcosa di assorbente."
          ],
          domanda: "Come puoi verificare senza andare in allarme?",
          lettura: "La prossima volta lo saluti normalmente: nel 90% dei casi ti risponderà sorpreso di non averti visto."
        },
        {
          id: "m4-dad-3",
          citazione: "«Hanno riso proprio mentre passavo davanti al loro banco»",
          scena: "Erano in tre intorno a un telefono.",
          illustrazione: "dado",
          piste: [
            "Pista A: Ridevano di un meme o un video che stavano guardando sul telefono.",
            "Pista B: Uno di loro ha fatto una battuta su ciò che stavano studiando.",
            "Pista C: Anche se fosse una battuta infelice, posso verificare con calma o passare oltre."
          ],
          domanda: "Quale pista è più probabile guardando il telefono sul banco?",
          lettura: "Il nostro cervello tende a mettersi al centro degli eventi ambigui: guardare cosa hanno in mano aiuta a verificare."
        },
        {
          id: "m4-dad-4",
          citazione: "«Mi hanno cambiato il gruppo di lavoro all’ultimo minuto»",
          scena: "L’educatore o l’insegnante sposta due nomi sulla lavagna.",
          illustrazione: "dado",
          piste: [
            "Pista A: Mancava una persona in un altro tavolo per fare numero pari.",
            "Pista B: Servivano competenze diverse distribuite tra i tavoli.",
            "Pista C: Volevano far mescolare i ruoli per provare qualcosa di nuovo."
          ],
          domanda: "Cosa posso chiedere per sentirmi più sicuro?",
          lettura: "Chiedere «Qual è il mio ruolo in questo nuovo tavolo?» trasforma la sorpresa in azione chiara."
        },
        {
          id: "m4-dad-5",
          citazione: "«Un amico ha risposto solo con 👍 al mio messaggio lungo»",
          scena: "Gli avevi raccontato un’idea per il progetto.",
          illustrazione: "dado",
          piste: [
            "Pista A: È d’accordo con l’idea e stava andando di fretta.",
            "Pista B: Non sa scrivere risposte lunghe dal telefono mentre cammina.",
            "Pista C: Ha letto solo la prima parte e ci tornerà dopo."
          ],
          domanda: "Quale messaggio gentile puoi mandare se serve conferma?",
          lettura: "«Grazie! Quindi procedo con la parte 1 come ho scritto?» toglie ogni dubbio in 10 secondi."
        },
        {
          id: "m4-dad-6",
          citazione: "«Nessuno ha commentato il disegno o l’idea che ho mostrato»",
          scena: "Sul momento erano tutti distratti da un rumore fuori.",
          illustrazione: "dado",
          piste: [
            "Pista A: Il rumore fuori o un altro compito ha catturato l’attenzione proprio in quel secondo.",
            "Pista B: Non hanno capito che aspettavi un loro parere.",
            "Pista C: Hanno bisogno di un attimo per guardarlo meglio."
          ],
          domanda: "Come puoi riproporlo senza vergogna?",
          lettura: "«Quando avete finito di guardare, mi dite cosa ne pensate di questa parte?» rimette in chiaro l’invito."
        }
      ]
    }
  ]
};
export {
  LAB_MODULO_4
};
