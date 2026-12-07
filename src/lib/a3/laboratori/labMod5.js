const LAB_MODULO_5 = {
  moduloId: "mod-5",
  codice: "M5",
  titolo: "Squadra, Ruoli Asimmetrici e Scudo Anti-Bullismo",
  sottotitolo: "Party a ruoli complementari, gestire imprevisti e sconfitte, distinguere scherzo da bullismo e spezzare le catene social.",
  descrizioneUso: "Assegna i ruoli della squadra, pesca carte imprevisto sul momento e allena mosse concrete da alleato sicuro online e offline.",
  attivita: [
    {
      id: "lab-m5-party",
      unitaId: "u-5-1",
      tab: "Party & Ruoli",
      titolo: "Il Party a Ruoli Asimmetrici e le Carte Imprevisto",
      durata: "15 minuti",
      consegna: "Assegna i ruoli al tavolo (anche «Osservatore / Pass» è un ruolo valido!) ed estrai una Carta Imprevisto durante la costruzione.",
      tipo: "strumento",
      strumento: "party_ruoli",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m5-par-1",
          citazione: "Missione 1 · «Ponte di carta alto almeno 25 cm»",
          scena: "Architetto disegna (non tocca i pezzi) · Magazziniere dosa il materiale · Costruttore assembla · Time Keeper tiene i 6 minuti.",
          illustrazione: "party",
          indizio: "Se nessuno può fare tutto da solo, collaborare diventa utile invece che caotico.",
          lettura: "I ruoli separati evitano che due persone si strappino i pezzi di mano."
        },
        {
          id: "m5-par-2",
          citazione: "Missione 2 · «Torre di cartone che regge una gomma»",
          scena: "Prima della partenza concordate il segnale di Stop se qualcuno sente troppo caos.",
          illustrazione: "torre",
          indizio: "L’Osservatore con griglia aiuta il gruppo a notare chi sta parlando meno.",
          lettura: "Ruotare i ruoli al turno dopo permette di provare punti di vista diversi senza pressione."
        },
        {
          id: "m5-par-3",
          citazione: "Missione 3 · «Mappa di un posto sicuro immaginario in 4 minuti»",
          scena: "Ogni ruolo propone 2 elementi e vota con pollice su / pollice di lato.",
          illustrazione: "bussola",
          indizio: "Le decisioni prese a maggioranza veloce o sorteggio evitano stalli di 10 minuti.",
          lettura: "Se due idee sono belle entrambe, potete unirle o usare un dado."
        },
        {
          id: "m5-par-4",
          citazione: "Missione 4 · «Sfida con Regola Variabile a metà tempo»",
          scena: "A metà costruzione il Time Keeper pesca una Carta Imprevisto dal widget.",
          illustrazione: "dado",
          indizio: "Quando cambia una regola usate 30 secondi di pausa per riorganizzarvi prima di toccare i pezzi.",
          lettura: "Allenarsi agli imprevisti in un gioco sicuro abbassa lo stress quando succede fuori."
        },
        {
          id: "m5-par-5",
          citazione: "Missione 5 · «Chiusura e ringraziamento specifico di ruolo»",
          scena: "Ogni membro dice una cosa concreta che ha funzionato nel ruolo di un compagno (o passa).",
          illustrazione: "patto",
          indizio: "«Mi ha aiutato quando hai tenuto il tempo» è molto più reale di «bravo».",
          lettura: "Riconoscere il contributo specifico rende chiaro il valore di ogni profilo nel gruppo."
        }
      ]
    },
    {
      id: "lab-m5-coopera",
      unitaId: "u-5-1",
      tab: "Perdere e accordarsi",
      titolo: "Cosa facciamo quando c’è attrito o si perde?",
      durata: "10 minuti",
      consegna: "Osserva la scena di gioco o lavoro in gruppo e scegli la mossa più costruttiva.",
      tipo: "scelta",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m5-co-1",
          citazione: "«No! Questo pezzo va lì come dico io!»",
          scena: "Due compagni vogliono mettere lo stesso pezzo in punti diversi della torre.",
          illustrazione: "torre",
          opzioni: [
            "Proviamo la prima idea per 30 secondi, se non regge proviamo la seconda",
            "Smetto di giocare e rovescio il tavolo",
            "Decide chi urla più forte"
          ],
          indizio: "Testare velocemente una prova toglie il conflitto personale.",
          lettura: "Trasformare il disaccordo in un test da 30 secondi fa collaborare entrambi."
        },
        {
          id: "m5-co-2",
          citazione: "La tua squadra perde l’ultimo round per un punto.",
          scena: "Senti caldo al viso e voglia di lanciare la pedina.",
          illustrazione: "stop",
          opzioni: [
            "Faccio 2 respiri, dico «Bella partita, ci rifacciamo al prossimo» o prendo 2 min di pausa",
            "Dico che il gioco era truccato e insulto chi ha vinto",
            "Accuso il mio compagno di squadra davanti a tutti"
          ],
          indizio: "Una sconfitta non misura il valore delle persone, solo l’esito di un round.",
          lettura: "Complimentarsi in breve o prendere 2 minuti di pausa protegge l’amicizia oltre la partita."
        },
        {
          id: "m5-co-3",
          citazione: "Uno del tavolo resta zitto ai margini mentre gli altri decidono tutto.",
          scena: "Il gruppo sta andando molto veloce.",
          illustrazione: "party",
          opzioni: [
            "Chiedo: «Tu vuoi aggiungere un pezzo o preferisci osservare questo turno?»",
            "Lo ignoro perché tanto non dice nulla",
            "Gli metto i pezzi in mano a forza"
          ],
          indizio: "Lasciare la scelta tra contribuire e osservare include senza forzare.",
          lettura: "Chiedere con semplicità apre la porta rispettando il ritmo dell’altro."
        },
        {
          id: "m5-co-4",
          citazione: "La squadra vince facilmente contro un altro tavolo.",
          scena: "Qualcuno vorrebbe esultare prendendo in giro i perdenti.",
          illustrazione: "scudo",
          opzioni: [
            "Festeggiamo tra noi senza prese in giro e ringraziamo gli avversari",
            "Ridiamo in faccia all’altro gruppo",
            "Diciamo che erano scarsi"
          ],
          indizio: "Saper vincere significa proteggere la voglia di rigiocare insieme.",
          lettura: "Chi sa vincere con rispetto trova sempre compagni disposti a fare nuove partite."
        },
        {
          id: "m5-co-5",
          citazione: "A metà sfida cambia una regola («Adesso avete solo una mano»)",
          scena: "Il cambiamento ti blocca e fa salire la tensione.",
          illustrazione: "batteria",
          opzioni: [
            "Chiedo 20 secondi di stop di squadra per ridistribuire i gesti",
            "Continuo con tutte e due le mani facendo finta di nulla",
            "Abbandono subito la stanza arrabbiato"
          ],
          indizio: "Fermarsi 20 secondi a riprogettare calma la sorpresa del cambiamento.",
          lettura: "Anche nelle regole reali, chiedere mezzo minuto per riorganizzarsi è una grande risorsa."
        }
      ]
    },
    {
      id: "lab-m5-bullismo",
      unitaId: "u-5-2",
      tab: "Scherzo vs Bullismo",
      titolo: "Scherzo riparabile o bullismo da fermare?",
      durata: "12 minuti",
      consegna: "Dividi le 3 carte della situazione in «Scherzo / Episodio isolato» oppure «Bullismo / Esclusione da fermare».",
      tipo: "ordina_due",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m5-bu-1",
          citazione: "Situazione in corridoio e in chat di classe",
          scena: "Osserva cosa succede durante tutta la settimana.",
          illustrazione: "scudo",
          carte: [
            "Ridono entrambi e se uno dice basta finisce lì",
            "Ripetuto ogni giorno sullo stesso compagno",
            "Tolto lo zaino o nascoste le cose quando è solo"
          ],
          zone: ["Scherzo / Episodio riparabile", "Bullismo / Da fermare"],
          indizio: "Tre criteri chiave del bullismo: intenzionalità, ripetizione nel tempo, squilibrio di potere.",
          lettura: "Quando ci sono ripetizione e squilibrio non è più uno scherzo: va fermato con supporto adulto."
        },
        {
          id: "m5-bu-2",
          citazione: "Situazione nel gruppo WhatsApp",
          scena: "Qualcuno pubblica una foto modificata di un compagno.",
          illustrazione: "telefono",
          carte: [
            "Una gaffe chiarita subito chiedendo scusa",
            "Sticker ridicolizzante inoltrato in più chat senza permesso",
            "Commenti sul corpo ripetuti dopo che ha chiesto di smettere"
          ],
          zone: ["Scherzo / Episodio riparabile", "Bullismo / Da fermare"],
          lettura: "Diffondere immagini umilianti o body shaming contro il consenso è cyberbullismo."
        },
        {
          id: "m5-bu-3",
          citazione: "Situazione a mensa / cortile",
          scena: "Due tavoli si organizzano per mangiare o giocare.",
          illustrazione: "bolla",
          carte: [
            "Posti finiti oggi al tavolo, invitato a unirsi dopo",
            "Tutti si spostano appena si siede lo stesso ragazzo ogni giorno",
            "Voce sparsa apposta per farlo escludere dalle uscite"
          ],
          zone: ["Scherzo / Episodio riparabile", "Bullismo / Da fermare"],
          lettura: "L’esclusione sistematica e il gossip costruito apposta sono forme di bullismo relazionale."
        },
        {
          id: "m5-bu-4",
          citazione: "Situazione nel gioco online",
          scena: "Partita tra compagni di scuola su Discord.",
          illustrazione: "chat",
          carte: [
            "Scherzo sul punteggio accettato da tutti e due",
            "Espulso apposta dalla stanza vocale ogni sera con insulti",
            "Minacce in chat privata se racconta cosa succede"
          ],
          zone: ["Scherzo / Episodio riparabile", "Bullismo / Da fermare"],
          lettura: "Minacce di tenere il segreto e attacchi ripetuti vanno salvati con screenshot e segnalati."
        },
        {
          id: "m5-bu-5",
          citazione: "Situazione durante i lavori di squadra",
          scena: "Si distribuiscono i compiti tra compagni.",
          illustrazione: "party",
          carte: [
            "Incomprensione sui turni risolta parlando con calma",
            "Gli danno apposta solo compiti umilianti deridendolo",
            "Strappano il foglio che ha preparato davanti alla classe"
          ],
          zone: ["Scherzo / Episodio riparabile", "Bullismo / Da fermare"],
          lettura: "Danneggiare cose o umiliare davanti al gruppo non è mai un gioco."
        }
      ]
    },
    {
      id: "lab-m5-catena",
      unitaId: "u-5-2",
      tab: "Spezza la Catena",
      titolo: "Cosa posso fare in chat senza rischiare?",
      durata: "12 minuti",
      consegna: "Leggi la chat o scena social e scegli la mossa da alleato sicuro che spezza la catena senza metterti in pericolo.",
      tipo: "scelta",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m5-cat-1",
          chat: ["Gruppo 2B · Qualcuno manda una foto imbarazzante di Leo mentre inciampa.", "Altri due scrivono «ahahaha che sfigato»."],
          illustrazione: "chat",
          opzioni: [
            "Non inoltro né metto like; cambio argomento in chat e scrivo in privato a Leo «Come stai?»",
            "Inoltro la foto a un altro gruppo per ridere",
            "Inizio a insultare tutto il gruppo pubblico creando una rissa"
          ],
          indizio: "Non alimentare la catena + sostenere in privato abbassa subito la forza dell’attacco.",
          lettura: "Un messaggio privato breve («Non era ok quello che hanno mandato, ci sono») fa una differenza enorme."
        },
        {
          id: "m5-cat-2",
          chat: ["Chat · «Gira voce che Sara abbia fatto questa figuraccia, mandiamolo a tutti»."],
          illustrazione: "scudo",
          opzioni: [
            "Scrivo neutro «Io passo, queste cose non le giro» o esco dallo scambio e avviso un adulto se continua",
            "Chiedo tutti i dettagli del pettegolezzo",
            "Metto un’emoji che ride così non mi prendono di mira"
          ],
          indizio: "Rifiutare di inoltrare senza fare prediche toglie carburante al gossip.",
          lettura: "Anche una frase neutra e corta («Non mi va di girare foto di altri») spezza il branco."
        },
        {
          id: "m5-cat-3",
          chat: ["Server gioco · «Se entra Marco mutiamolo tutti e facciamogli perdere punti apposta»."],
          illustrazione: "stop",
          opzioni: [
            "Propongo «Io gioco solo se giochiamo pulito», salvo lo screen se insistono e invito Marco in un’altra stanza",
            "Accetto per non restare fuori io",
            "Fingo di non vedere e rido insieme a loro"
          ],
          indizio: "Creare un’alternativa per chi viene escluso è una mossa sicura ed efficace.",
          lettura: "Aprire una stanza separata o invitare il compagno fuori dal gruppo ostile lo protegge subito."
        },
        {
          id: "m5-cat-4",
          chat: ["Commenti social · Qualcuno prende in giro l’aspetto fisico di un compagno sotto un video."],
          illustrazione: "telefono",
          opzioni: [
            "Segnalo il commento sulla piattaforma, faccio screenshot di prova e supporto il compagno in privato",
            "Rispondo con altri insulti sull’aspetto di chi commenta",
            "Taggo altre persone per far vedere la lite"
          ],
          indizio: "Segnalazione + screenshot + sostegno privato proteggono senza alimentare l’algoritmo.",
          lettura: "Litigare nei commenti dà più visibilità al post offensivo; segnalare e aiutare in privato lo spegne."
        },
        {
          id: "m5-cat-5",
          chat: ["Chat privata · «Non dirlo a nessuno o ti togliamo dal gruppo della gita»."],
          illustrazione: "scudo",
          opzioni: [
            "Faccio subito screenshot e ne parlo con un adulto fidato (genitore, prof o conduttore)",
            "Resto zitto per paura di perdere il posto",
            "Cancello tutta la chat così non ci sono prove"
          ],
          indizio: "Mai cancellare le prove di minacce o ricatti: salvarle dà forza a chi ti aiuta.",
          lettura: "Un gruppo che chiede segreti sotto ricatto non è sicuro: coinvolgere subito due adulti di fiducia."
        }
      ]
    },
    {
      id: "lab-m5-piano",
      unitaId: "u-5-2",
      tab: "Piano di protezione",
      titolo: "Costruiamo il Piano di Aiuto in 4 mosse",
      durata: "10 minuti",
      consegna: "Seleziona i passaggi concreti per preparare una risposta chiara e chiedere aiuto senza restare solo.",
      tipo: "tessere_costruttore",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m5-pia-1",
          citazione: "«Mi arrivano messaggi offensivi da un account anonimo»",
          scena: "Succede da tre giorni su Instagram o TikTok.",
          illustrazione: "scudo",
          carte: ["Faccio screenshot", "Blocco e segnalo", "Non rispondo", "Mostro a un adulto fidato"],
          indizio: "Conserva prima gli screenshot con data e ora, poi blocca l’account.",
          lettura: "Esempio: «Salvo gli screenshot, blocco e segnalo l’account e li mostro stasera a casa»."
        },
        {
          id: "m5-pia-2",
          citazione: "«Ogni giorno a ricreazione due ragazzi mi spintonano vicino alle scale»",
          scena: "Non vuoi affrontare tutto da solo né fare a botte.",
          illustrazione: "stop",
          carte: ["Resto vicino a persone sicure", "Cambio percorso", "Segno giorni e orari", "Avviso prof + famiglia"],
          indizio: "Doppia rete adulta (scuola + casa) impedisce che la segnalazione cada nel vuoto.",
          lettura: "Esempio: «A ricreazione resto vicino al corridoio dei prof, annoto gli episodi e avviso sia scuola sia casa»."
        },
        {
          id: "m5-pia-3",
          citazione: "«Ho visto un compagno preso di mira e non so come aiutarlo»",
          scena: "Sei testimone in cortile o davanti agli armadietti.",
          illustrazione: "party",
          carte: ["Mi avvicino con un pretesto", "«Vieni con me di là»", "Avviso un adulto", "Chiedo dopo come sta"],
          indizio: "Allontanare la persona dalla scena («Ehi, ti cerca il prof» o «Vieni un attimo») è sicuro e rapido.",
          lettura: "Esempio: «Mi avvicino e dico “Vieni un attimo di là che dobbiamo prendere i fogli”, poi avvisiamo un adulto»."
        },
        {
          id: "m5-pia-4",
          citazione: "«Ho paura che chiedere aiuto sembri fare la spia»",
          scena: "Ti blocca l’idea di essere giudicato dagli altri.",
          illustrazione: "bussola",
          carte: ["Spia = per mettere nei guai", "Aiuto = per proteggere sicurezza", "Scelgo adulto affidabile", "Chiedo colloquio riservato"],
          indizio: "Chiedere protezione quando qualcuno sta male o è minacciato è responsabilità, non spia.",
          lettura: "Esempio: «Posso chiedere di parlare con l’educatore o il docente in privato a fine lezione»."
        },
        {
          id: "m5-pia-5",
          citazione: "«Devo scrivere un messaggio breve per chiedere aiuto a un adulto»",
          scena: "A voce ti viene l’ansia o ti blocchi.",
          illustrazione: "chat",
          carte: ["«Mi serve una mano»", "«Succede questo da…»", "«Ho salvato gli screen»", "«Possiamo vederci dopo?»"],
          indizio: "Scrivere 3 righe prima o consegnare un biglietto evita il blocco vocale.",
          lettura: "Esempio: «Ciao, avrei bisogno di 5 minuti dopo l’ora per mostrarti alcuni messaggi che mi mettono a disagio»."
        }
      ]
    }
  ]
};
export {
  LAB_MODULO_5
};
