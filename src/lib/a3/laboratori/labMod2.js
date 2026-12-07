const LAB_MODULO_2 = {
  moduloId: "mod-2",
  codice: "M2",
  titolo: "Comunicazione Verbale, Non Verbale e Parole in Contesto",
  sottotitolo: "Mixer della voce, sguardo sostenibile e tutti gli esercizi di Unità 2.2 (metafore, ironia, chat, riscrittura e stop).",
  descrizioneUso: "Include sia gli esercizi pratici sul non verbale comodo (Unità 2.1) sia tutte le 5 attività e i 35 casi del laboratorio di Unità 2.2.",
  attivita: [
    {
      id: "lab-m2-mixer",
      unitaId: "u-2-1",
      tab: "Mixer voce",
      titolo: "Il Mixer della Voce e della Bolla",
      durata: "12 minuti",
      consegna: "Regola volume, velocità e distanza prossemica sul mixer, poi prova (o ascolta) come cambia la stessa frase nella scena.",
      tipo: "strumento",
      strumento: "mixer_voce",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m2-mix-1",
          citazione: "«Scusa, posso passare un attimo?»",
          scena: "In corridoio tra due banchi stretti con zaini per terra.",
          illustrazione: "bolla",
          indizio: "Volume 3 (chiaro) · Velocità media · Bolla a un braccio.",
          lettura: "Con tono neutro e distanza chiara la richiesta arriva senza sembrare brusca."
        },
        {
          id: "m2-mix-2",
          citazione: "«Guarda che il prof sta spiegando questa parte»",
          scena: "In classe accanto a un compagno mentre l’insegnante parla.",
          illustrazione: "turno",
          indizio: "Volume 1–2 (sussurro) · Bolla media · Guardando il foglio.",
          lettura: "Abbassare il volume al livello 2 rispetta il contesto aula senza dover fissare negli occhi."
        },
        {
          id: "m2-mix-3",
          citazione: "«È pronto il nostro turno, andiamo!»",
          scena: "In cortile o palestra con un gruppo a 4 metri di distanza.",
          illustrazione: "torre",
          indizio: "Volume 4 (proiettato, non urlato) · Postura orientata verso chi ascolta.",
          lettura: "Orientare spalle e piedi aiuta la voce ad arrivare lontano senza forzare."
        },
        {
          id: "m2-mix-4",
          citazione: "«Preferisco fare un passo indietro, così sto più comodo»",
          scena: "Qualcuno si avvicina molto mentre ti mostra qualcosa sul telefono.",
          illustrazione: "stop",
          indizio: "Volume 3 · Fermo e calmo · Bolla regolata a 70 cm.",
          lettura: "Regolare la propria bolla con un passo gentile protegge lo spazio sensoriale senza offendere."
        },
        {
          id: "m2-mix-5",
          citazione: "«Aspetta, ripeti l’ultima parola più piano?»",
          scena: "Un compagno parla velocissimo mentre ti spiega le regole di un gioco.",
          illustrazione: "semaforo",
          indizio: "Volume 3 · Velocità lenta per mostrare il ritmo richiesto.",
          lettura: "Chiedere un ritmo più lento è una regolazione pratica, non una critica."
        },
        {
          id: "m2-mix-6",
          citazione: "«Non ti guardo fisso ma ti sto ascoltando»",
          scena: "Stai prendendo appunti o guardando il banco mentre l’altro parla.",
          illustrazione: "patto",
          indizio: "Triangolo sostenibile (spalla/fronte/foglio) + breve cenno col capo.",
          lettura: "Mostrare ascolto con un cenno o una parola breve funziona benissimo senza contatto oculare forzato."
        }
      ]
    },
    {
      id: "lab-m2-nonverbale",
      unitaId: "u-2-1",
      tab: "Sguardo e bolla",
      titolo: "Ascolto sostenibile e segnali osservabili",
      durata: "10 minuti",
      consegna: "Osserva la scena e scegli l’azione più comoda ed efficace (senza mascheramento forzato).",
      tipo: "scelta",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m2-nv-1",
          citazione: "«Sento che mi stai ascoltando?»",
          scena: "Tu guardi il tavolo per concentrarti sulle parole di un amico.",
          illustrazione: "bolla",
          opzioni: [
            "Faccio un cenno breve o dico «Sì, continuo a seguirti dal foglio»",
            "Mi sforzo di fissare gli occhi anche se perdo il filo",
            "Resto immobile e in silenzio totale"
          ],
          indizio: "Un segnale uditivo o un piccolo cenno rassicura chi parla senza stancarti.",
          lettura: "Il «Triangolo di sicurezza» + conferma verbale breve tutela la tua concentrazione e chiarisce all’altro che ci sei."
        },
        {
          id: "m2-nv-2",
          citazione: "Due compagni parlano con i piedi girati verso il corridoio",
          scena: "Uno dei due tiene già lo zaino in mano vicino alla porta.",
          illustrazione: "turno",
          opzioni: [
            "Probabilmente stanno per andare via: meglio chiudere o rimandare",
            "Vogliono iniziare una chiacchierata lunga ora",
            "Sono sicuramente arrabbiati"
          ],
          indizio: "Piedi e busto rivolti verso l’uscita indicano spesso poco tempo disponibile.",
          lettura: "Leggere l’orientamento di piedi e zaini aiuta a scegliere se è il momento adatto per parlare."
        },
        {
          id: "m2-nv-3",
          citazione: "Un compagno parla molto vicino al tuo viso",
          scena: "Ti senti schiacciato nella tua bolla prossemica.",
          illustrazione: "stop",
          opzioni: [
            "Faccio mezzo passo indietro e appoggio la mano sul banco per segnare il mio spazio",
            "Resto fermo anche se non riesco più ad ascoltare",
            "Lo spingo via con la sedia"
          ],
          indizio: "Un piccolo passo indietro + gesto calmo comunica il confine senza escalation.",
          lettura: "Regolare la distanza fisica ti permette di restare nella conversazione molto più a lungo."
        },
        {
          id: "m2-nv-4",
          citazione: "«Ok, va bene» (detto con voce bassissima e spalle chiuse)",
          scena: "Dopo un cambiamento di programma, un ragazzo risponde così.",
          illustrazione: "semaforo",
          opzioni: [
            "Controllo con gentilezza: «Vuoi davvero o preferisci un’alternativa?»",
            "Do per scontato che sia entusiasta",
            "Lo ignoro perché ha detto sì"
          ],
          indizio: "Quando parole e tono sembrano diversi, verificare con una domanda semplice evita errori.",
          lettura: "Una verifica gentile («Preferisci confermare dopo?») rispetta l’altro senza fare processi."
        },
        {
          id: "m2-nv-5",
          citazione: "In aula stai guardando la lavagna mentre rispondi",
          scena: "Il conduttore ti ha fatto una domanda tecnica.",
          illustrazione: "barattolo",
          opzioni: [
            "Continuo a guardare lo schema alla lavagna che mi aiuta a pensare",
            "Devo girare subito la testa verso tutti",
            "Smetto di rispondere"
          ],
          indizio: "Guardare il supporto visivo aiuta la memoria di lavoro.",
          lettura: "In Aula 3 nessuno chiede contatto oculare continuo: conta la chiarezza della risposta."
        },
        {
          id: "m2-nv-6",
          citazione: "Un compagno incrocia le braccia perché ha freddo",
          scena: "La finestra dell’aula è aperta in novembre.",
          illustrazione: "ghiaccio",
          opzioni: [
            "Prima controllo il contesto: potrebbe semplicemente avere freddo",
            "Braccia incrociate = chiusura totale garantita",
            "Non gli parlo più per tutto il giorno"
          ],
          indizio: "Mai leggere un singolo gesto senza guardare temperatura, sedia e stanchezza.",
          lettura: "I gesti da soli non sono verità assolute: il contesto fisico spiega spesso molto."
        }
      ]
    },
    {
      id: "lab-m2-metafore",
      unitaId: "u-2-2",
      tab: "Metafore",
      titolo: "Che cosa vuol dire qui?",
      durata: "10 minuti",
      consegna: "Leggete la frase e confrontate le due letture. Indicate il dettaglio che vi ha orientato.",
      tipo: "confronto",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m2-met-1",
          citazione: "«Mi dai una mano?»",
          scena: "Una persona prova ad aprire il barattolo di matite e lo porge a chi le sta accanto.",
          sinistraTitolo: "Alla lettera",
          sinistraTesto: "Mi porgi la tua mano.",
          destraTitolo: "In senso figurato",
          destraTesto: "Mi aiuti a svitare il coperchio.",
          opzioni: ["Alla lettera", "In senso figurato", "Dipende dalla scena"],
          illustrazione: "barattolo",
          lettura: "Il barattolo e il gesto indicano quale aiuto serve. Provate a rendere la richiesta esplicita."
        },
        {
          id: "m2-met-2",
          citazione: "«Ho perso il filo».",
          scena: "Una persona interrompe la spiegazione, guarda la seconda riga del foglio e dice questa frase.",
          sinistraTitolo: "Alla lettera",
          sinistraTesto: "Non trovo più il filo del rocchetto.",
          destraTitolo: "In senso figurato",
          destraTesto: "Non riesco più a seguire la spiegazione.",
          opzioni: ["Alla lettera", "In senso figurato", "Dipende dalla scena"],
          illustrazione: "turno",
          lettura: "Il foglio orienta verso la spiegazione. Una risposta utile è «Riprendiamo dalla seconda riga?»."
        },
        {
          id: "m2-met-3",
          citazione: "«Mi fai spazio?»",
          scena: "Una persona si avvicina al tavolo con un cartellone grande.",
          sinistraTitolo: "Alla lettera",
          sinistraTesto: "Sposti qualcosa per lasciare posto sul tavolo.",
          destraTitolo: "In senso figurato",
          destraTesto: "Mi lasci partecipare o prendere parola.",
          opzioni: ["Alla lettera", "In senso figurato", "Dipende dalla scena"],
          lettura: "Qui è ragionevole fare posto al cartellone. In una riunione, «Mi fai un po’ di spazio nella discussione?» riguarda invece i turni di parola."
        },
        {
          id: "m2-met-4",
          citazione: "«Non mi torna».",
          scena: "Due persone dividono la spesa per una merenda. Una riconta le monete e dice questa frase.",
          sinistraTitolo: "Alla lettera",
          sinistraTesto: "Qualcosa che è andato via non rientra.",
          destraTitolo: "In senso figurato",
          destraTesto: "Il conto non coincide con quello che mi aspettavo.",
          opzioni: ["Alla lettera", "In senso figurato", "Dipende dalla scena"],
          lettura: "Una domanda concreta è «Quanto ti risulta?». Le monete orientano verso un problema di conti."
        },
        {
          id: "m2-met-5",
          citazione: "«Siamo in alto mare».",
          scena: "Durante il lavoro di gruppo qualcuno chiede come procede la presentazione.",
          sinistraTitolo: "Alla lettera",
          sinistraTesto: "Siamo lontani dalla costa, in mare.",
          destraTitolo: "In senso figurato",
          destraTesto: "Il lavoro è ancora lontano dall’essere pronto.",
          opzioni: ["Alla lettera", "In senso figurato", "Dipende dalla scena"],
          lettura: "Per chiarire quanto manca, chiedete «Quale parte è già pronta e quale va iniziata?»."
        },
        {
          id: "m2-met-6",
          citazione: "«Si è rotto il ghiaccio».",
          scena: "Osservate l’illustrazione. Poi leggete il secondo contesto.",
          sinistraTitolo: "Alla lettera",
          sinistraTesto: "Un pezzo di ghiaccio si è spezzato.",
          destraTitolo: "In senso figurato",
          destraTesto: "È diventato più facile iniziare a parlare.",
          opzioni: ["Alla lettera", "In senso figurato", "Dipende dalla scena"],
          illustrazione: "ghiaccio",
          indizio: "A un incontro, dopo un lungo silenzio, due persone scoprono di seguire la stessa serie e iniziano a parlare.",
          lettura: "Le due letture funzionano in scene diverse. Nominate un indizio per ciascuna."
        },
        {
          id: "m2-met-7",
          citazione: "«Mi è caduto tutto».",
          scena: "La frase arriva da sola in chat.",
          sinistraTitolo: "Alla lettera",
          sinistraTesto: "Gli oggetti che tenevo sono caduti.",
          destraTitolo: "In senso figurato",
          destraTesto: "Ho perso il lavoro che stavo facendo, per esempio quando un programma si è chiuso.",
          opzioni: ["Alla lettera", "In senso figurato", "Dipende dalla scena"],
          indizio: "Il messaggio dopo dice «Per fortuna avevo una copia nel Drive».",
          lettura: "Con l’indizio il guasto digitale diventa più plausibile. Una verifica possibile è «Si è chiuso il file o si è rotto qualcosa?»."
        }
      ]
    },
    {
      id: "lab-m2-ironia",
      unitaId: "u-2-2",
      tab: "Ironia",
      titolo: "Leggiamo parole e situazione",
      durata: "10 minuti",
      consegna: "Leggete la battuta. Scegliete una lettura provvisoria e nominate un indizio. Se arriva un dettaglio nuovo, rivedete la scelta.",
      tipo: "scelta",
      origine: "WORKSPACE",
      casi: [
        {
          id: "m2-iro-1",
          citazione: "«Ottimo tempismo».",
          scena: "Una persona entra mentre il gruppo sta mettendo via il materiale.",
          opzioni: ["Commento sincero", "Ironia", "Non è chiaro"],
          indizio: "Avevano concordato di vedersi proprio alla fine per riordinare.",
          lettura: "Il commento può essere sincero se l’arrivo è quello concordato. La frase isolata lascia aperte più letture."
        },
        {
          id: "m2-iro-2",
          citazione: "«Che fortuna».",
          scena: "Alla fermata, l’autobus parte mentre due amici arrivano. Uno di loro commenta.",
          opzioni: ["Commento sincero", "Ironia", "Non è chiaro"],
          indizio: "Subito dopo mostra il telefono: «Quello dopo è diretto, ci mette la metà».",
          lettura: "La frase può essere ironica perché la partenza sembra una seccatura. Il tono e ciò che fanno dopo possono aiutare a capire."
        },
        {
          id: "m2-iro-3",
          citazione: "«Perfetto, ci siamo».",
          scena: "La torre di cartone è crollata. Una persona del gruppo dice la frase.",
          opzioni: ["Commento sincero", "Ironia", "Non è chiaro"],
          illustrazione: "torre",
          indizio: "Avevano deciso di aggiungere pezzi fino al crollo per confrontare due progetti.",
          lettura: "Se serve provare la resistenza, il crollo può essere un risultato utile. Anche la prima lettura andava trattata come ipotesi."
        },
        {
          id: "m2-iro-4",
          citazione: "«Grandissimo».",
          scena: "In chat: «Ho inviato il file alle 18:01». La risposta è «Grandissimo».",
          opzioni: ["Commento sincero", "Ironia", "Non è chiaro"],
          illustrazione: "telefono",
          indizio: "La scadenza era alle 18. Il docente ha appena scritto che accetta i file anche dopo.",
          lettura: "La parola può essere un complimento o un commento ironico. Un minuto di ritardo può essere rilevante oppure trascurabile."
        },
        {
          id: "m2-iro-5",
          citazione: "«Finalmente un po’ di pace».",
          scena: "Suona l’intervallo e il corridoio si riempie di voci. Una persona commenta dalla porta.",
          opzioni: ["Commento sincero", "Ironia", "Non è chiaro"],
          lettura: "L’aumento del rumore contrasta con le parole. Se invece la persona sta per raggiungere un posto tranquillo, potrebbe esprimere sollievo."
        },
        {
          id: "m2-iro-6",
          citazione: "«Ci voleva proprio».",
          scena: "Dopo una lunga prova qualcuno appoggia una bottiglia d’acqua sul tavolo e un compagno dice la frase.",
          opzioni: ["Commento sincero", "Ironia", "Non è chiaro"],
          lettura: "Il gesto e il bisogno di una pausa rendono plausibile una lettura sincera. Che cosa cambierebbe se il tappo perdesse e bagnasse il foglio?"
        },
        {
          id: "m2-iro-7",
          citazione: "«Sì, certo».",
          scena: "A una proposta di uscita la persona risponde senza alzare lo sguardo dal foglio.",
          opzioni: ["Commento sincero", "Ironia", "Non è chiaro"],
          indizio: "Mentre risponde, prende il telefono per controllare l’orario del bus.",
          lettura: "Lo sguardo da solo dà poche informazioni. Per organizzarsi si può chiedere «Ti va davvero? Possiamo decidere dopo»."
        }
      ]
    },
    {
      id: "lab-m2-indizi-chat",
      unitaId: "u-2-2",
      tab: "Indizi in chat",
      titolo: "Che cosa sappiamo dal messaggio?",
      durata: "15 minuti",
      consegna: "Metti le carte in «Si legge» oppure «È un’ipotesi». Poi scegli una domanda che aiuterebbe a capire.",
      tipo: "ordina_due",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m2-ic-1",
          chat: ["Nora · «Ti va di fare una partita dopo cena?»", "Luca · «Forse. Ti scrivo dopo»."],
          carte: ["Luca dice che scriverà dopo", "La partita è confermata", "Luca è infastidito"],
          zone: ["Si legge", "È un’ipotesi"],
          illustrazione: "chat",
          lettura: "Luca lascia la proposta aperta. Per organizzarti puoi chiedere «Ti va di farmi sapere entro le 20?»."
        },
        {
          id: "m2-ic-2",
          chat: ["Mia · «Ho preparato la prima slide».", "Teo · «Ah, ottimo»."],
          carte: ["Teo scrive «ottimo»", "Teo sta prendendo in giro Mia", "Teo ha visto la slide"],
          zone: ["Si legge", "È un’ipotesi"],
          illustrazione: "chat",
          indizio: "Mia aveva detto che sarebbe stata pronta da un’ora. Teo non scrive nulla sul ritardo.",
          lettura: "La risposta contiene «ottimo». Per sapere se Teo l’ha vista: «Riesci a vederla nel file condiviso?»."
        },
        {
          id: "m2-ic-3",
          chat: ["Ari · «L’appuntamento è alle 16».", "Sam · «Va bene».", "Ari · «Spostato alle 17»."],
          carte: ["Sam conferma le 16", "Ari annuncia le 17", "Sam conferma anche le 17"],
          zone: ["Si legge", "È un’ipotesi"],
          illustrazione: "chat",
          lettura: "Chiedete a Sam una nuova conferma. La prima risposta riguarda un altro orario."
        },
        {
          id: "m2-ic-4",
          chat: ["Rui · «Guardate il video fino alla fine».", "Eli · «Io sono in autobus, lo guardo dopo»."],
          carte: ["Eli scrive di essere in autobus", "Eli guarderà il video di sicuro", "Il video non interessa a Eli"],
          zone: ["Si legge", "È un’ipotesi"],
          illustrazione: "chat",
          indizio: "Nel gruppo arriva subito un’altra risposta con uno spoiler. Potete chiedere di aspettare prima di commentare.",
          lettura: "Eli spiega perché rimanda. Aspettare può bastare, senza dedurre il suo interesse."
        },
        {
          id: "m2-ic-5",
          chat: ["Nora · «Vieni al campetto?»", "Ari · «No, oggi passo».", "Nora · «Ok, a domani»."],
          carte: ["Ari oggi non viene", "Nora propone di vedersi domani", "Ari non vuole più giocare"],
          zone: ["Si legge", "È un’ipotesi"],
          illustrazione: "chat",
          lettura: "Il no è riferito a oggi. «A domani» può essere un saluto, senza che ci sia un nuovo accordo."
        },
        {
          id: "m2-ic-6",
          chat: ["Ale · «Ho cambiato il titolo del cartellone».", "Rui · «Ne parliamo domani»."],
          carte: ["Rui rimanda la conversazione", "Il titolo non piace a Rui", "Rui vuole litigare"],
          zone: ["Si legge", "È un’ipotesi"],
          illustrazione: "chat",
          indizio: "Prima Rui aveva scritto «Sto entrando in palestra, non riesco a leggere il file».",
          lettura: "Il testo dice quando parlarne. Per prepararsi: «Preferisci che domani porti anche un’alternativa?»."
        },
        {
          id: "m2-ic-7",
          chat: ["Teo · «Mi mandi il tuo numero?»", "Mia · «Preferisco scriverci qui»."],
          carte: ["Mia indica il canale che preferisce", "Mia non vuole più parlare con Teo", "Mia deve spiegare perché"],
          zone: ["Si legge", "È un’ipotesi"],
          illustrazione: "chat",
          lettura: "Mia propone di restare nella chat. Una risposta possibile è «Va bene, ti scrivo qui»."
        }
      ]
    },
    {
      id: "lab-m2-riscrittura",
      unitaId: "u-2-2",
      tab: "Riscrittura",
      titolo: "Rendiamo chiara la chat",
      durata: "10 minuti",
      consegna: "Scegliete i dettagli che servono. Scrivete un messaggio che aiuti l’altra persona a capire cosa può fare.",
      tipo: "tessere_costruttore",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m2-ris-1",
          chat: ["«Portalo domani»."],
          carte: ["Quale oggetto", "Orario", "Dove", "Possibilità di scegliere"],
          illustrazione: "chat",
          lettura: "«Se ti va, porta il gioco domani alle 16 in aula». Quale dettaglio è indispensabile?"
        },
        {
          id: "m2-ris-2",
          chat: ["«Aspettami lì, arrivo»."],
          carte: ["Luogo preciso", "Tempo stimato", "Piano se ritardo", "Motivo"],
          illustrazione: "chat",
          lettura: "«Sono a circa dieci minuti. Ci vediamo all’ingresso della biblioteca? Se tardo ti scrivo»."
        },
        {
          id: "m2-ris-3",
          chat: ["«Mettila nella chat»."],
          carte: ["Quale immagine", "Quale chat", "Chi si vede", "Permesso"],
          illustrazione: "chat",
          indizio: "La foto ritrae una persona che pensava che l’immagine sarebbe rimasta sul telefono.",
          lettura: "«Prima chiediamo a Sam se possiamo condividere la foto nella chat del progetto»."
        },
        {
          id: "m2-ris-4",
          chat: ["«Non fatelo partire»."],
          carte: ["Che cosa aspettare", "Fino a quando", "Perché serve", "Chi deve rispondere"],
          illustrazione: "chat",
          lettura: "«Aspettate a far partire il video fino alle 16:10. Sto arrivando e devo prendere appunti sulla prima scena»."
        },
        {
          id: "m2-ris-5",
          chat: ["«Ma bravi… senza di me»."],
          carte: ["Che cosa è successo", "Come mi sento", "Che cosa chiedo", "Quando"],
          illustrazione: "chat",
          indizio: "Il gruppo ha iniziato perché pensava che tu fossi d’accordo.",
          lettura: "«Mi dispiace aver perso l’inizio. Mi fate un riassunto prima del prossimo turno?»."
        },
        {
          id: "m2-ris-6",
          chat: ["«Cambia il titolo, così non va»."],
          carte: ["Quale titolo", "Perché", "Una proposta", "Spazio per scegliere"],
          illustrazione: "chat",
          lettura: "«Nel titolo “Progetto” manca l’argomento. Che ne dici di “Idee per il cortile”? Se hai un altro titolo lo guardiamo»."
        },
        {
          id: "m2-ris-7",
          chat: ["«Vabbè, allora niente»."],
          carte: ["Di quale opzione parlo", "Un’alternativa", "Una domanda", "Libertà di scegliere"],
          illustrazione: "chat",
          indizio: "Era una risposta a «Non c’è il bus oggi, ma possiamo trovare un’altra soluzione».",
          lettura: "«Oggi non riesco a venire al parco. A te andrebbe una partita online domani?»."
        }
      ]
    },
    {
      id: "lab-m2-stop",
      unitaId: "u-2-2",
      tab: "Segnale di stop",
      titolo: "Come rispondiamo a uno stop?",
      durata: "10 minuti",
      consegna: "Leggete la richiesta. Scegliete una risposta e provate a dire o mostrare che l’avete rispettata.",
      tipo: "scelta",
      origine: "INTEGRAZIONE_A3",
      casi: [
        {
          id: "m2-st-1",
          chat: ["«Dai, è il soprannome che usiamo sempre».", "«Oggi chiamami col mio nome, per favore»."],
          opzioni: [
            "Va bene, uso il tuo nome.",
            "Allora spiegami perché prima andava bene.",
            "Faccio finta di nulla e lo ripeto."
          ],
          lettura: "La richiesta riguarda come chiamare la persona da adesso. Si può rispondere e poi usare il suo nome."
        },
        {
          id: "m2-st-2",
          chat: ["«Posso mettere questa foto nell’album del gruppo?»", "«Questa no, per favore»."],
          opzioni: [
            "Va bene, questa resta fuori.",
            "Tanto la vedono solo pochi.",
            "Allora non metto foto di nessuno."
          ],
          lettura: "Si può scegliere una foto per cui le persone coinvolte siano d’accordo, senza usare quella rifiutata."
        },
        {
          id: "m2-st-3",
          chat: ["«Metto su un altro vocale».", "«Aspetta, mi serve silenzio per finire la consegna»."],
          opzioni: [
            "Lo metto in pausa.",
            "Lo alzo così finisce prima.",
            "Vuoi che lo ascolti dopo con le cuffie?"
          ],
          lettura: "Mettere in pausa rispetta subito lo stop. Le cuffie sono una possibile alternativa."
        },
        {
          id: "m2-st-4",
          chat: ["«Era una battuta sul tuo modo di giocare».", "«Mi dà fastidio. Possiamo tornare alla partita?»"],
          opzioni: [
            "Va bene, torniamo a giocare.",
            "Dai, tra amici si può dire.",
            "Prima dimmi esattamente cosa ti ha dato fastidio."
          ],
          indizio: "Un’altra persona nel gruppo ride: la richiesta rimane la stessa.",
          lettura: "Il passo osservabile è smettere e tornare alla partita. Capire meglio è una conversazione eventuale."
        },
        {
          id: "m2-st-5",
          chat: ["«Scusa per il commento di prima».", "«Vorrei pensarci. Adesso continuiamo il cartellone»."],
          opzioni: [
            "Va bene, riprendiamo dal cartellone.",
            "Dimmi prima se mi perdoni.",
            "Ne parliamo ora davanti a tutti."
          ],
          indizio: "La persona ha scelto di rimanere al tavolo e ha già preso il pennarello.",
          illustrazione: "stop",
          lettura: "Si può riprendere il compito e lasciare alla persona il tempo che ha chiesto."
        },
        {
          id: "m2-st-6",
          chat: ["«Ti passo le forbici?»", "«No, aspetta, uso quelle sul tavolo»."],
          opzioni: [
            "Ok, le lascio qui.",
            "Gliele metto comunque in mano.",
            "Lascio che scelga e riprendo il mio pezzo."
          ],
          illustrazione: "stop",
          lettura: "Sia lasciare le forbici sia dare spazio rispettano la scelta. Provate a mostrare quel gesto."
        },
        {
          id: "m2-st-7",
          chat: ["«Vuoi unirti alla partita?»", "«Oggi guardo»."],
          opzioni: [
            "Va bene, puoi guardare.",
            "Ti iscrivo lo stesso al prossimo turno.",
            "Ti faccio spazio qui, se ti va."
          ],
          lettura: "Lasciate aperta la possibilità di osservare. La persona può chiedere più tardi di entrare."
        }
      ]
    }
  ]
};
export {
  LAB_MODULO_2
};
