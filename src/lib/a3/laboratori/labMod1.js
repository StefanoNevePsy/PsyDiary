const LAB_MODULO_1 = {
  moduloId: "mod-1",
  codice: "M1",
  titolo: "Identità, Punti di Forza e Patto d’Aula",
  sottotitolo: "Decidere cosa condividere, accordarsi sulle regole di sicurezza e conoscere il proprio funzionamento.",
  descrizioneUso: "Esercizi visivi su carte e situazioni concrete: scegli il cerchio di condivisione, regola il profilo circolare e costruisci accordi d’aula senza esporti se non ti va.",
  attivita: [
    {
      id: "lab-m1-cerchi",
      unitaId: "u-1-1",
      tab: "Cosa condivido",
      titolo: "Chi può sapere questa informazione?",
      durata: "12 minuti",
      consegna: "Osserva la carta e scegli in quale cerchio di condivisione metterla. Puoi cambiare idea in qualsiasi momento.",
      tipo: "cerchi_bersaglio",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m1-c1",
          citazione: "«Il mio videogioco o la mia serie preferita»",
          scena: "Prima giornata di gruppo: tutti si presentano con due dettagli facoltativi.",
          illustrazione: "cerchi",
          anelli: ["Tengo per me", "Solo fidati", "Gruppo Aula 3", "Chiunque"],
          domanda: "In quale cerchio la metti oggi?",
          indizio: "È un interesse che spesso aiuta a trovare punti in comune con costi bassi.",
          lettura: "Molti scelgono «Gruppo Aula 3» o «Chiunque», ma restare su «Solo fidati» è sempre legittimo."
        },
        {
          id: "m1-c2",
          citazione: "«Indirizzo di casa e numero di telefono»",
          scena: "Sei su un server Discord nuovo dopo una partita online.",
          illustrazione: "telefono",
          anelli: ["Tengo per me", "Solo fidati", "Gruppo Aula 3", "Chiunque"],
          domanda: "Dove collochi questi dati?",
          indizio: "Online le persone che non conosci dal vivo non hanno bisogno dei tuoi recapiti reali.",
          lettura: "Dati identificativi e indirizzi restano su «Tengo per me» o «Solo fidati»."
        },
        {
          id: "m1-c3",
          citazione: "«I rumori forti della mensa mi stancano subito»",
          scena: "Stai spiegando al gruppo come funziona la tua energia durante la settimana.",
          illustrazione: "batteria",
          anelli: ["Tengo per me", "Solo fidati", "Gruppo Aula 3", "Chiunque"],
          domanda: "A chi è utile saperlo?",
          indizio: "Dirlo in Aula 3 aiuta i conduttori e i compagni ad abbassare il volume quando serve.",
          lettura: "Spesso è utile condividerlo con «Gruppo Aula 3» o «Solo fidati» per ottenere accomodamenti pratici."
        },
        {
          id: "m1-c4",
          citazione: "«La mia diagnosi o il mio profilo clinico»",
          scena: "In classe qualcuno chiede perché usi le cuffie antirumore o fai una pausa.",
          illustrazione: "scudo",
          anelli: ["Tengo per me", "Solo fidati", "Gruppo Aula 3", "Chiunque"],
          domanda: "Sei obbligato a dirlo?",
          indizio: "Puoi spiegare il bisogno («mi serve silenzio») senza dover raccontare la diagnosi.",
          lettura: "La diagnosi appartiene a «Tengo per me» o «Solo fidati»: la scegli tu, non è mai dovuta."
        },
        {
          id: "m1-c5",
          citazione: "«Il soprannome o i pronomi con cui preferisco essere chiamato»",
          scena: "Stiamo scrivendo i segnaposto sul tavolo di Aula 3.",
          illustrazione: "patto",
          anelli: ["Tengo per me", "Solo fidati", "Gruppo Aula 3", "Chiunque"],
          domanda: "Come ti è più comodo?",
          indizio: "Dare un nome chiaro evita fraintendimenti fin dal primo incontro.",
          lettura: "Scegliere come farsi chiamare in «Gruppo Aula 3» protegge il tuo comfort fin da subito."
        },
        {
          id: "m1-c6",
          citazione: "«Una difficoltà scolastica che oggi non voglio raccontare»",
          scena: "Durante il giro di benvenuto ti accorgi che non hai voglia di parlarne.",
          illustrazione: "stop",
          anelli: ["Tengo per me", "Solo fidati", "Gruppo Aula 3", "Chiunque"],
          domanda: "Qual è la tua scelta?",
          indizio: "In Aula 3 vale sempre il diritto di dire «Oggi passo su questa cosa».",
          lettura: "«Tengo per me» è una risposta completa e rispettata da tutto il gruppo."
        }
      ]
    },
    {
      id: "lab-m1-patto",
      unitaId: "u-1-1",
      tab: "Patto d’aula",
      titolo: "Quale regola ci protegge qui?",
      durata: "12 minuti",
      consegna: "Leggi la scena d’aula e scegli l’accordo più rispettoso per tutti.",
      tipo: "scelta",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m1-p1",
          citazione: "«Oggi il vociare è troppo forte, metto le cuffie per 10 minuti»",
          scena: "Un partecipante prende le cuffie dal tavolo durante il lavoro di gruppo.",
          illustrazione: "patto",
          opzioni: [
            "Accordo: le cuffie si possono usare quando serve, restando presenti a modo proprio",
            "Regola: nessuno può usare le cuffie in aula",
            "Chiedere davanti a tutti il motivo preciso"
          ],
          indizio: "Proteggere le orecchie abbassa il costo energetico e permette di restare in gruppo.",
          lettura: "Le cuffie o gli occhiali da sole in aula sono strumenti di regolazione riconosciuti dal Patto."
        },
        {
          id: "m1-p2",
          citazione: "«Su questa domanda preferisco solo ascoltare e passare»",
          scena: "È il turno di un ragazzo durante un giro di carte al tavolo.",
          illustrazione: "stop",
          opzioni: [
            "Rispettare il «passo» senza insistere né chiedere spiegazioni",
            "Convincerlo a dire almeno una parola",
            "Tornare su di lui ogni due minuti"
          ],
          indizio: "Il diritto di passare riduce l’ansia di prestazione e rende sicuro provare più tardi.",
          lettura: "Il segnale di Passo chiude subito la pressione: si prosegue con calma al turno successivo."
        },
        {
          id: "m1-p3",
          citazione: "«Faccio fatica a stare fermo sulla sedia, posso usare un fidget?»",
          scena: "Durante la lavagna qualcuno manipola una pallina morbida o disegna sul margine.",
          illustrazione: "turno",
          opzioni: [
            "Sì, purché non faccia rumore forte né tolga materiali agli altri",
            "No, bisogna tenere le mani ferme sul tavolo",
            "Solo dopo aver finito tutta la scheda"
          ],
          indizio: "Lo stimming sicuro aiuta attenzione e regolazione.",
          lettura: "Muoversi o usare un fidget silenzioso fa parte del funzionamento naturale ed è benvenuto."
        },
        {
          id: "m1-p4",
          citazione: "«Posso fare una foto alla lavagna con tutti voi per ricordarmi?»",
          scena: "Fine incontro: un compagno alza il telefono in direzione del gruppo.",
          illustrazione: "telefono",
          opzioni: [
            "Chiedere prima il permesso: nelle foto della lavagna non inquadriamo i volti senza consenso",
            "Scattare subito e poi mandarla su WhatsApp",
            "Inquadrare solo chi non guarda"
          ],
          indizio: "La privacy dei compagni vale sia in aula sia nelle chat.",
          lettura: "Si fotografano solo appunti e lavagne, mai volti o schede personali senza consenso esplicito."
        },
        {
          id: "m1-p5",
          citazione: "«Stavamo scherzando, dai, non te la prendere»",
          scena: "Un ragazzo dice «questa battuta non mi piace» e un altro minimizza.",
          illustrazione: "scudo",
          opzioni: [
            "Quando qualcuno dice stop alla battuta su di sé, ci si ferma subito",
            "Se ride il resto del tavolo la battuta continua",
            "Bisogna dimostrare che era offensiva"
          ],
          indizio: "Scherzare funziona solo finché si divertono entrambe le persone.",
          lettura: "Lo stop di chi riceve la battuta è sufficiente per fermarla immediatamente."
        },
        {
          id: "m1-p6",
          citazione: "«Sto parlando del mio gioco preferito ma vedo che qualcuno sbadiglia»",
          scena: "Durante la pausa un partecipante parla da 5 minuti di fila.",
          illustrazione: "semaforo",
          opzioni: [
            "Concordare un gesto gentile del conduttore per chiudere e passare la parola",
            "Interrompere dicendo «basta, sei noioso»",
            "Far finta di ascoltare finché non finisce l’ora"
          ],
          indizio: "Segnali chiari e concordati aiutano sia chi parla sia chi ascolta.",
          lettura: "Un gesto visivo concordato nel Patto evita interruzioni brusche e protegge l’interesse di tutti."
        }
      ]
    },
    {
      id: "lab-m1-spettro",
      unitaId: "u-1-2",
      tab: "Ruota del profilo",
      titolo: "Non esiste una linea «più o meno grave»",
      durata: "12 minuti",
      consegna: "Muovi i cursori dello spettro circolare per esplorare come cambiano i profili in situazioni diverse. Poi confronta con le scene.",
      tipo: "strumento",
      strumento: "spettro_profilo",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m1-s1",
          citazione: "Profilo esempio A · «Brillante nel dettaglio, stanco nel caos»",
          scena: "Imposta: Focus intenso 5 · Sensorialità 5 · Socialità in gruppo grande 2 · Struttura 4.",
          illustrazione: "bussola",
          indizio: "Lo stesso cervello può avere punte altissime su un asse e bisogno di supporto su un altro.",
          lettura: "Nessuno ha tutti i cursori al massimo o al minimo: la ruota descrive bisogni e punti di forza reali."
        },
        {
          id: "m1-s2",
          citazione: "Profilo esempio B · «Energia veloce ma batteria sociale corta»",
          scena: "Imposta: Parole in 1-a-1 4 · Cambio rapido di programma 2 · Movimento 5 · Recupero in solitaria 5.",
          illustrazione: "batteria",
          indizio: "Stancarsi dopo 40 minuti di festa non significa non voler bene agli amici.",
          lettura: "Pianificare pause brevi prima di scaricarsi permette di godersi meglio i momenti insieme."
        },
        {
          id: "m1-s3",
          citazione: "Profilo esempio C · «Ottimo organizzatore scritto, fatica al telefono»",
          scena: "Imposta: Messaggi chiari 5 · Chiamate vocali improvvise 1 · Regole visive 4 · Memoria interessi 5.",
          illustrazione: "chat",
          indizio: "Cambiare canale (da vocale a messaggio scritto) cambia subito l’efficacia.",
          lettura: "Il risultato dipende dall’incontro tra caratteristiche della persona e strumenti dell’ambiente."
        },
        {
          id: "m1-s4",
          citazione: "Profilo esempio D · «Oggi il profilo è cambiato rispetto a ieri»",
          scena: "Prova ad abbassare di 2 punti tutti gli assi quando hai dormito poco o c’è molto rumore.",
          illustrazione: "semaforo",
          indizio: "La ruota non è fissa per tutta la vita: cambia con stanchezza, rumore e sicurezza.",
          lettura: "Chiedere più margine nei giorni «gialli» è manutenzione intelligente, non un passo indietro."
        },
        {
          id: "m1-s5",
          citazione: "Il tuo profilo di prova (facoltativo)",
          scena: "Se ti va, regola la ruota su come funziona la tua giornata oggi, oppure osserva.",
          illustrazione: "cerchi",
          indizio: "Puoi tenere la ruota solo per te o mostrare un solo asse al gruppo.",
          lettura: "Conoscere i propri assi aiuta a chiedere l’aiuto giusto al momento giusto."
        }
      ]
    },
    {
      id: "lab-m1-batteria",
      unitaId: "u-1-2",
      tab: "Costi e ricariche",
      titolo: "Che cosa consuma o protegge energia?",
      durata: "10 minuti",
      consegna: "Metti le 3 carte della situazione in «Consuma batteria» oppure «Aiuta o ricarica».",
      tipo: "ordina_due",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m1-b1",
          citazione: "Situazione: Cambio improvviso di aula a scuola",
          scena: "Suona la campanella e la classe deve spostarsi in laboratorio senza avviso.",
          illustrazione: "batteria",
          carte: ["Sapere prima cosa succederà", "Corridoio rumoroso senza preavviso", "Poter tenere le cuffie negli spostamenti"],
          zone: ["Consuma batteria", "Aiuta o ricarica"],
          indizio: "Imprevedibilità e rumore insieme pesano molto di più.",
          lettura: "Anticipare il cambio e proteggere l’udito dimezzano la fatica del passaggio."
        },
        {
          id: "m1-b2",
          citazione: "Situazione: Lavoro di gruppo in Aula 3",
          scena: "Quattro ragazzi preparano un cartellone attorno a un tavolo.",
          illustrazione: "party",
          carte: ["Ruoli chiari scritti sul foglio", "Tutti parlano sopra agli altri", "Timer visibile per la pausa"],
          zone: ["Consuma batteria", "Aiuta o ricarica"],
          indizio: "Chiarezza dei turni e pause prevedibili alleggeriscono il cervello.",
          lettura: "La struttura condivisa sostituisce lo sforzo di indovinare cosa fare."
        },
        {
          id: "m1-b3",
          citazione: "Situazione: Pomeriggio di ricarica a casa",
          scena: "Rientro dopo 6 ore di scuola e verifiche.",
          illustrazione: "bussola",
          carte: ["30 minuti sul proprio interesse preferito", "Rispondere subito a 20 messaggi", "Luce soffusa nella propria stanza"],
          zone: ["Consuma batteria", "Aiuta o ricarica"],
          indizio: "Il monotropismo sugli interessi che ami è spesso una vera ricarica.",
          lettura: "Proteggere un blocco di decompressione prima dei compiti evita il crollo serale."
        },
        {
          id: "m1-b4",
          citazione: "Situazione: Uscita in centro commerciale",
          scena: "Sabato pomeriggio con luci forti e negozi pieni.",
          illustrazione: "bolla",
          carte: ["Scegliere un orario più tranquillo", "Luci al neon + musica alta", "Concordare un punto di uscita rapida"],
          zone: ["Consuma batteria", "Aiuta o ricarica"],
          indizio: "Avere una via d’uscita concordata abbassa la tensione prima ancora di usarla.",
          lettura: "Progettare l’ambiente rende possibili attività che altrimenti esaurirebbero subito."
        },
        {
          id: "m1-b5",
          citazione: "Situazione: Verifica orale o interrogazione",
          scena: "Bisogna rispondere davanti alla classe.",
          illustrazione: "turno",
          carte: ["Domande una alla volta per iscritto", "Fissare negli occhi mentre pensi", "Tenere una scaletta visibile sul banco"],
          zone: ["Consuma batteria", "Aiuta o ricarica"],
          indizio: "Forzare il contatto oculare mentre si ragiona sottrae memoria di lavoro.",
          lettura: "Guardare il foglio o un punto neutro libera risorse per rispondere bene."
        },
        {
          id: "m1-b6",
          citazione: "Situazione: Fine della giornata sul divano",
          scena: "Qualcuno ti chiede «com’è andata oggi?» con dieci domande insieme.",
          illustrazione: "chat",
          carte: ["Scegliere 1 parola o un numero da 1 a 5", "Interrogatorio subito appena entrato", "Parlarne dopo cena se ne hai voglia"],
          zone: ["Consuma batteria", "Aiuta o ricarica"],
          indizio: "Chiedere tempo prima di raccontare protegge le relazioni in famiglia.",
          lettura: "Un check-in veloce con numero o colore sostituisce lunghi discorsi quando sei stanco."
        }
      ]
    },
    {
      id: "lab-m1-manuale",
      unitaId: "u-1-2",
      tab: "Manuale cervello",
      titolo: "Una riga del Manuale d’Istruzioni",
      durata: "10 minuti",
      consegna: "Seleziona i mattoncini utili per questa situazione e componi una frase breve di istruzioni per chi lavora con te.",
      tipo: "tessere_costruttore",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m1-m1",
          citazione: "«Quando entro in un’aula nuova e c’è molto eco…»",
          scena: "Devi spiegare a un compagno o a un insegnante cosa ti aiuta nei primi 5 minuti.",
          illustrazione: "bussola",
          carte: ["Avvisami prima", "Posto vicino al muro", "5 minuti di pausa", "Cuffie ok"],
          indizio: "Frase corta = facile da ricordare e da applicare subito.",
          lettura: "Esempio: «Se entriamo in un’aula rumorosa, mi aiuta sedermi al lato e tenere le cuffie per 5 minuti»."
        },
        {
          id: "m1-m2",
          citazione: "«Quando mi chiedi tre cose tutte insieme a voce…»",
          scena: "Un compagno ti dà istruzioni veloci durante un lavoro a coppie.",
          illustrazione: "turno",
          carte: ["Una cosa alla volta", "Scriviamola sul foglio", "3 secondi di tempo", "Rileggo io"],
          indizio: "Chiedere un elenco scritto non è un favore strano, è chiarezza operativa.",
          lettura: "Esempio: «Mi aiuta avere i passaggi uno alla volta o scritti in tre righe sul foglio»."
        },
        {
          id: "m1-m3",
          citazione: "«Quando non rispondo subito in chat…»",
          scena: "Un amico ti scrive alle 21 ma la tua batteria è al 10%.",
          illustrazione: "chat",
          carte: ["Batteria bassa", "Rispondo domani", "Non sono arrabbiato", "Messaggio breve"],
          indizio: "Chiarire che il silenzio è stanchezza evita fraintendimenti relazionali.",
          lettura: "Esempio: «Se non rispondo subito non è rabbia: sto ricaricando e ti scrivo domani»."
        },
        {
          id: "m1-m4",
          citazione: "«Quando parlo di una mia passione…»",
          scena: "Vuoi avvisare il gruppo che ti accorgi volentieri se stai andando lungo.",
          illustrazione: "semaforo",
          carte: ["Segnale gentile", "Trailer 30 sec", "Se vuoi chiedi", "Passa parola"],
          indizio: "Concordare un segnale amichevole ti lascia libero di entusiasmarti in sicurezza.",
          lettura: "Esempio: «Quando mi appassiono vado lungo: se alzi la mano faccio un riassunto in 30 secondi»."
        },
        {
          id: "m1-m5",
          citazione: "«Quando mi serve uno stop durante un gioco…»",
          scena: "La tensione sta salendo e preferisci fermarti prima del sovraccarico.",
          illustrazione: "stop",
          carte: ["Faccio pausa", "Torno tra 5 min", "Nessun interrogatorio", "Osservo soltanto"],
          indizio: "Uscire prima del picco significa proteggere te e la partita.",
          lettura: "Esempio: «Se dico Pausa esco un attimo per respirare e torno tra 5 minuti senza domande»."
        }
      ]
    }
  ]
};
export {
  LAB_MODULO_1
};
