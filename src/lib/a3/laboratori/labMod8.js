const LAB_MODULO_8 = {
  moduloId: "mod-8",
  codice: "M8",
  titolo: "La Mia Cassetta degli Attrezzi e Piano Futuro",
  sottotitolo: "Scegliere lo strumento giusto fuori dall’aula, assemblare il Kit tascabile, preparare Cope Ahead e chiudere il gruppo.",
  descrizioneUso: "Consolida il repertorio personale di Aula 3: seleziona fino a 6 carte-strumento reali da portare a scuola e a casa e prepara piani concreti per i prossimi passi.",
  attivita: [
    {
      id: "lab-m8-scelta",
      unitaId: "u-8-1",
      tab: "Quale strumento uso?",
      titolo: "Scegli lo strumento A3 giusto per la situazione",
      durata: "12 minuti",
      consegna: "Leggi la situazione reale fuori dall’aula e scegli quale strumento del percorso può aiutare di più a basso costo.",
      tipo: "scelta",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m8-sc-1",
          citazione: "«Entri nel corso pomeridiano nuovo e due ragazzi parlano di un tema che conosci»",
          scena: "Vorresti provare a scambiare due parole senza sembrare brusco.",
          illustrazione: "semaforo",
          opzioni: [
            "Semaforo ingresso + una delle 3 Porte SST (M3)",
            "Parto subito con 10 minuti di spiegazione tecnica",
            "Resto bloccato tutto l’anno"
          ],
          indizio: "Osserva 2 secondi, verifica luce verde/gialla, entra con commento o domanda semplice.",
          lettura: "Portare la Porta 1 o 2 in tasca rende i primi 2 minuti prevedibili."
        },
        {
          id: "m8-sc-2",
          citazione: "«A metà settimana senti la testa piena, poca pazienza e rumori insopportabili»",
          scena: "La tua batteria è scesa al 20%.",
          illustrazione: "batteria",
          opzioni: [
            "Contabilità Energetica + Termometro + pausa/STOP-TIPP (M4)",
            "Mi forzo a uscire ogni sera lo stesso",
            "Smetto di parlare con tutti senza spiegazioni"
          ],
          indizio: "Prima leggi la batteria, poi tagli i prelievi non essenziali e inserisci una ricarica vera.",
          lettura: "Prevenire al 20% evita il crollo totale il venerdì."
        },
        {
          id: "m8-sc-3",
          citazione: "«Un messaggio breve ti fa pensare che l’amico sia arrabbiato con te»",
          scena: "Ha scritto solo «Ok» alle 16:30.",
          illustrazione: "dado",
          opzioni: [
            "Telecamera dei Fatti + Dado delle 3 Piste (M4) + chiarimento gentile (M2)",
            "Gli scrivo «ho capito che mi odi»",
            "Lo blocco subito"
          ],
          indizio: "Prima separa il fatto dal pensiero, poi trova 3 spiegazioni alternative.",
          lettura: "Il Dado delle 3 Piste ti dà il tempo di non reagire alla prima paura."
        },
        {
          id: "m8-sc-4",
          citazione: "«Hai risposto male a un compagno mentre eri sovraccarico e vuoi sistemare»",
          scena: "Il giorno dopo vi rivedete in aula.",
          illustrazione: "riparazione",
          opzioni: [
            "Protocollo Crash & Repair in 4 mosse brevi (M6)",
            "Cambio scuola per non vederlo più",
            "Faccio finta che non sia mai successo nulla"
          ],
          indizio: "Riconoscere + scusa breve + proposta futura è rapido e dignitoso.",
          lettura: "Riparare rafforza le relazioni molto più che cercare di essere perfetti."
        },
        {
          id: "m8-sc-5",
          citazione: "«Nel gruppo chat stanno girando una foto per ridere di un compagno»",
          scena: "Qualcuno chiede «allora che ne pensi?».",
          illustrazione: "scudo",
          opzioni: [
            "Spezza la Catena: non inoltro, frase neutra e supporto privato (M5)",
            "Metto un’emoji che ride per adeguarmi",
            "Inoltro per fare vedere che ho letto"
          ],
          indizio: "Scegliere di non inoltrare protegge sia l’altro sia i tuoi valori.",
          lettura: "Anche un piccolo rifiuto neutro toglie forza alla catena."
        },
        {
          id: "m8-sc-6",
          citazione: "«Qualcuno insiste per avere una foto o un contatto che non ti va»",
          scena: "Ti senti messo alle strette.",
          illustrazione: "consenso",
          opzioni: [
            "Legge F.R.I.E.S. + «No» fermo + rete adulta se continua (M7)",
            "Accetto una volta sola così smette",
            "Tengo il segreto per paura di reazioni"
          ],
          indizio: "I confini non si negoziano sotto pressione.",
          lettura: "Dire No + chiedere supporto sono la tua corazza più affidabile."
        },
        {
          id: "m8-sc-7",
          citazione: "«Devi spiegare a un nuovo insegnante cosa ti aiuta a rendere meglio»",
          scena: "Inizio del nuovo anno o cambio materia.",
          illustrazione: "bussola",
          opzioni: [
            "Manuale d’Istruzioni breve + Sguardo sostenibile (M1–M2)",
            "Aspetto che indovini da solo",
            "Mi sforzo di mascherare tutto fino a stancarmi"
          ],
          indizio: "Dare 2 istruzioni concrete («scaletta visiva e 1 cosa alla volta») aiuta tutti.",
          lettura: "Chiedere accomodamenti chiari risparmia energie per studiare e stare bene."
        }
      ]
    },
    {
      id: "lab-m8-cassetta",
      unitaId: "u-8-1",
      tab: "Cassetta tascabile",
      titolo: "Assembla il tuo Kit Scuola · Casa · Tempo Libero",
      durata: "15 minuti",
      consegna: "Seleziona fino a 6 strumenti che funzionano davvero per te (puoi anche stamparli come promemoria tascabile).",
      tipo: "strumento",
      strumento: "cassetta_builder",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m8-cas-1",
          citazione: "Kit Scuola · «Cosa metto nello zaino mentale per le lezioni»",
          scena: "Scegli 2 strumenti per rumore, pause e richieste agli insegnanti.",
          illustrazione: "cassetta",
          indizio: "Esempio: Sguardo sostenibile + Richiesta scritta + Pausa breve.",
          lettura: "Avere 2 mosse pronte riduce l’improvvisazione durante le ore pesanti."
        },
        {
          id: "m8-cas-2",
          citazione: "Kit Tempo Libero · «Cosa porto alle uscite o nei server di gioco»",
          scena: "Scegli 2 strumenti per entrare, stare nello scambio o uscire quando serve.",
          illustrazione: "cassetta",
          indizio: "Esempio: Trailer 30 sec + Invito con Piano B + Biglietto d’uscita.",
          lettura: "Decidere l’orario di fine prima di uscire rende tutto più leggero."
        },
        {
          id: "m8-cas-3",
          citazione: "Kit Casa & Ricarica · «Cosa uso quando rientro stanco»",
          scena: "Scegli 2 strumenti per batteria bassa, chat e check-in rapidi.",
          illustrazione: "batteria",
          indizio: "Esempio: Contabilità Energetica + Segnale 1–5 senza interrogatori.",
          lettura: "Proteggere 30 minuti di decompressione cambia la serata di tutta la famiglia."
        },
        {
          id: "m8-cas-4",
          citazione: "Kit Emergenza · «Quando il Termometro tocca 4/5»",
          scena: "Scegli la tua mossa fisica veloce + la persona di fiducia da contattare.",
          illustrazione: "stop",
          indizio: "Acqua fredda + respiro 4/6 + uscita concordata.",
          lettura: "Quando sei al 4 non serve pensare: basta eseguire il piano già scelto a freddo."
        }
      ]
    },
    {
      id: "lab-m8-copeahead",
      unitaId: "u-8-1",
      tab: "Piano Cope Ahead",
      titolo: "Prepara prima un passaggio impegnativo",
      durata: "12 minuti",
      consegna: "Scegli i mattoncini (Quando/Dove · Cosa potrebbe succedere · Strumento scelto · Piano B di sicurezza) per preparare una situazione futura.",
      tipo: "tessere_costruttore",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m8-cp-1",
          citazione: "«Inizio di un nuovo anno scolastico o cambio di classe»",
          scena: "Nuovi compagni, orari diversi, tanto rumore nei primi giorni.",
          illustrazione: "bussola",
          carte: ["Arrivo 5 min prima", "Sguardo sostenibile", "Cuffie negli spostamenti", "1 frase per il prof"],
          indizio: "Preparare l’ambiente prima abbassa l’energia spesa il primo giorno.",
          lettura: "Esempio: «Arrivo con calma, tengo cuffie nei cambi d’ora e preparo una riga scritta su cosa mi aiuta»."
        },
        {
          id: "m8-cp-2",
          citazione: "«Gita scolastica o campo estivo di un giorno intero»",
          scena: "Molte ore fuori casa con poca privacy.",
          illustrazione: "batteria",
          carte: ["Kit sensoriale nello zaino", "Compagno/posto sicuro", "Pause programmate", "Piano di chiamata casa"],
          indizio: "Avere tappi, acqua, felpa e una pausa concordata con l’accompagnatore dà sicurezza.",
          lettura: "Esempio: «Metto nello zaino cuffie e felpa, e concordo con l’educatore un punto tranquillo per i momenti di pausa»."
        },
        {
          id: "m8-cp-3",
          citazione: "«Festa di compleanno o cena di gruppo rumorosa»",
          scena: "Ti va di salutare l’amico ma temi di scaricarti subito.",
          illustrazione: "timer",
          carte: ["Orario di arrivo/uscita", "Angolo più tranquillo", "Biglietto d’uscita pronto", "Ricarica il giorno dopo"],
          indizio: "Restare 60 minuti bene vale molto più che restare 4 ore fino al crollo.",
          lettura: "Esempio: «Vado dalle 18 alle 19:30, uso il biglietto d’uscita se sono stanco e tengo la mattina dopo leggera»."
        },
        {
          id: "m8-cp-4",
          citazione: "«Un esame orale o presentazione davanti al gruppo»",
          scena: "Devi esporre un argomento per 5 minuti.",
          illustrazione: "torre",
          carte: ["Scaletta in 3 punti", "Respiro 4/6 prima", "Guardo un punto neutro", "Trailer chiaro"],
          indizio: "Tenere la scaletta visibile libera la memoria di lavoro.",
          lettura: "Esempio: «Preparo 3 cartoncini guida, faccio 3 respiri lenti prima e parto dal punto più semplice»."
        },
        {
          id: "m8-cp-5",
          citazione: "«Ritrovarsi davanti a una chat o discussione che si scalda»",
          scena: "Qualcuno inizia a provocare nel gruppo.",
          illustrazione: "stop",
          carte: ["Skill STOP 5 minuti", "Controllo telecamera fatti", "Non rispondo a caldo", "Chiedo parere se serve"],
          indizio: "Mettere giù il telefono 5 minuti evita quasi ogni escalation.",
          lettura: "Esempio: «Se sento caldo alle mani appoggio il telefono, bevo acqua e rileggo a mente fredda dopo 10 minuti»."
        },
        {
          id: "m8-cp-6",
          citazione: "«Fine del percorso di Aula 3: come mantengo i contatti che voglio»",
          scena: "Vorresti restare in contatto con uno o due compagni senza pressione.",
          illustrazione: "patto",
          carte: ["Chiedo consenso prima", "Scelgo canale comodo", "Frequenza leggera", "Libertà per entrambi"],
          indizio: "Chiedere con chiarezza se fa piacere scambiarsi un contatto rispetta entrambi.",
          lettura: "Esempio: «Mi ha fatto piacere lavorare insieme: ti va se ci teniamo il contatto per qualche partita ogni tanto?»."
        }
      ]
    },
    {
      id: "lab-m8-feedback",
      unitaId: "u-8-1",
      tab: "Feedback e saluto",
      titolo: "Lasciare un riconoscimento specifico e vero",
      durata: "10 minuti",
      consegna: "Usa i mattoncini osservabili (cosa ha fatto l’altro o cosa ha aiutato il gruppo) per scrivere un feedback non imbarazzante. Puoi anche tenerlo per te o passare.",
      tipo: "tessere_costruttore",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m8-fb-1",
          citazione: "«Per chi ha aiutato il gruppo a restare organizzato o nei tempi»",
          scena: "Hai notato un gesto concreto durante i laboratori.",
          illustrazione: "party",
          carte: ["«Mi ha aiutato quando…»", "Gesto specifico visto", "Effetto sul tavolo", "«Grazie!»"],
          indizio: "Descrivere un fatto concreto evita complimenti falsi o generici.",
          lettura: "Esempio: «Mi ha aiutato molto quando hai tenuto il timer senza mettere fretta: abbiamo finito il ponte sereni»."
        },
        {
          id: "m8-fb-2",
          citazione: "«Per chi ha portato idee creative, disegni o soluzioni inattese»",
          scena: "Un compagno ha sbloccato una sfida col suo sguardo originale.",
          illustrazione: "bussola",
          carte: ["«Mi è piaciuta l’idea di…»", "Dettaglio preciso", "«Ci ha fatto vedere un’altra strada»", "Saluto semplice"],
          indizio: "Valorizzare un dettaglio reale fa sentire davvero visti.",
          lettura: "Esempio: «Mi è piaciuto quando hai proposto il Piano B nella sfida: ci ha tolto subito dall’impasse»."
        },
        {
          id: "m8-fb-3",
          citazione: "«Per chi ha rispettato i confini, il silenzio o i segnali di stop»",
          scena: "Ha reso l’aula un posto più sicuro e tranquillo.",
          illustrazione: "scudo",
          carte: ["«Ho apprezzato che…»", "Rispetto dello stop/pausa", "«Mi sono sentito a mio agio»", "«Alla prossima!»"],
          indizio: "Anche chi parla poco contribuisce tantissimo alla sicurezza del gruppo.",
          lettura: "Esempio: «Ho apprezzato la calma che porti al tavolo e come rispetti sempre i turni e le pause»."
        },
        {
          id: "m8-fb-4",
          citazione: "«Un riconoscimento verso me stesso per questo percorso»",
          scena: "Una cosa concreta che hai provato o imparato su di te (puoi tenerla privata).",
          illustrazione: "cassetta",
          carte: ["«Ho scoperto che mi aiuta…»", "Uno strumento reale", "«Ho provato almeno una volta…»", "Tengo per me se voglio"],
          indizio: "Anche aver usato il segnale di Passo o chiesto una pausa è un risultato clinico reale.",
          lettura: "Esempio: «Ho imparato a leggere quando la batteria scende al 25% e a prendermi 5 minuti prima del crollo»."
        },
        {
          id: "m8-fb-5",
          citazione: "«Saluto finale a basso costo energetico»",
          scena: "Ultimo minuto di gruppo: scegli come vuoi salutare.",
          illustrazione: "patto",
          carte: ["Leggo biglietto", "Consegno in silenzio", "Cenno con la mano", "«Buona strada!»"],
          indizio: "Ognuno sceglie la forma di saluto più sostenibile per sé.",
          lettura: "Consegnare il biglietto in silenzio o fare un cenno sono saluti completi e validi."
        }
      ]
    }
  ]
};
export {
  LAB_MODULO_8
};
