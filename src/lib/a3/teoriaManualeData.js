import { PROPOSTE_LABORATORIO } from "./materialiPerAttivita.js";
import { MATERIALI_RAPIDI } from "./materialiRapidi.js";
import { LABORATORI_MODULI } from "./laboratori/index.js";
const CAPITOLI_TEORICI_UNITA = {
  "u-1-1": {
    unitaId: "u-1-1",
    titoloCapitolo: "Teoria · Autoconsapevolezza, Finestra di Johari e Bussola dei Valori (DNA-V)",
    sottotitoloCapitolo: "Come si costruisce l’identità in adolescenza tra passioni assorbenti, valori personali e scelta consapevole di cosa condividere nel gruppo.",
    paragrafiTeorici: [
      {
        titolo: "1. Che cos’è l’Autoconsapevolezza (OMS · Life Skills)",
        testo: "Secondo l’Organizzazione Mondiale della Sanità (1993) e il manuale Life Skills (Cap. 6), l’autoconsapevolezza è il prerequisito fondamentale di tutte le competenze socio-relazionali: consiste nella capacità di riconoscere le proprie caratteristiche, i propri punti di forza, i propri bisogni, i propri gusti e i propri confini. In preadolescenza e adolescenza (11-16 anni), tuttavia, i ragazzi neurodivergenti rischiano spesso di sviluppare un’autoconsapevolezza «per sottrazione» (basata solo su ciò che a scuola o in famiglia viene segnalato come errore o lentezza) oppure di ricorrere al camouflaging (mascheramento), nascondendo i propri veri interessi per paura di apparire «strani» o infantili."
      },
      {
        titolo: "2. La Finestra di Johari applicata alla sicurezza nel gruppo",
        testo: "Il modello della Finestra di Johari (Luft & Ingham, 1955; ripreso in Life Skills Cap. 6) divide la conoscenza di sé in quattro quadranti: 1) Area Aperta/Pubblica (ciò che so di me e scelgo di mostrare agli altri); 2) Area Cieca (ciò che gli altri notano del mio stile comunicativo senza che io me ne accorga); 3) Area Nascosta/Privata (pensieri, passioni o vulnerabilità che conosco ma scelgo di tenere per me); 4) Area Ignota (potenzialità non ancora esplorate). In ottica neuro-affermativa, il lavoro del primo incontro non consiste nel forzare i ragazzi a «svuotare» l’Area Nascosta (autorivelazione forzata), ma nel restituire loro il controllo attivo sul confine tra Area Privata e Area Pubblica: ciascuno decide cosa mettere sul tavolo oggi."
      },
      {
        titolo: "3. Interessi Assorbenti vs Valori Personali (Modello ACT DNA-V & DBT-A)",
        testo: "Nei volumi di Alice Kassotaki (Interagire con gli altri, Cap. 1-3) e nel modello ACT per adolescenti DNA-V (Hayes & Ciarrochi, 2015), è essenziale distinguere tra Interessi/Passioni (ciò che mi ricarica, mi diverte e cattura la mia attenzione profonda, il cosiddetto monotropismo) e Valori (che tipo di amico e di persona voglio essere, es. lealtà, giustizia, autenticità, rispetto dei patti, ripreso anche in DBT-A Emotion Regulation Handout 13 · Wise Mind Values). Gli interessi assorbenti non sono «fissazioni da ridurre», ma il principale motore motivazionale e il ponte più naturale per creare legami autentici tra pari."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "Il Saluto Sostenibile e la Presentazione per Gradi (SST Passi 1-2)",
        spiegazioneConduttore: "Nel protocollo SST (Castaldo et al., Incontro 1 e Passi 1-2), il saluto e la presentazione sono i segnali con cui dichiariamo agli altri «ti ho visto, sono disponibile (o non disponibile) a interagire».",
        comeSpiegarloAiRagazzi: '«Salutare non significa dover fare grandi discorsi o abbracciare tutti: basta un segnale chiaro e scelto da noi (un "ciao", un cenno del capo, una mano alzata) per dire al gruppo che ci siamo.»',
        esempioAdolescenti: "Entrare in aula o nel server Discord del gruppo: differenza tra entrare in silenzio assoluto (gli altri non sanno se sei arrabbiato o timido) e fare un cenno veloce con la mano."
      },
      {
        titolo: "I 4 Quadranti della Finestra di Johari (Cosa mostro e cosa tengo privato)",
        spiegazioneConduttore: "Spiegare che avere un’Area Privata è sano e protettivo: nessuno in Aula 3 è obbligato a raccontare cose intime se non si sente pronto.",
        comeSpiegarloAiRagazzi: "«Immaginate la vostra identità come un profilo con impostazioni della privacy: c’è la bio pubblica (Area Aperta), i post solo per gli amici stretti (Area Privata), le cose che gli altri notano di noi in automatico (Area Cieca) e le skill che non abbiamo ancora sbloccato (Area Ignota).»",
        esempioAdolescenti: "Scegliere di condividere la propria passione per un videogioco o una serie (Area Aperta), tenendo invece privato un episodio imbarazzante successo a scuola (Area Privata)."
      },
      {
        titolo: "Passioni (Carburante) vs Valori (Bussola)",
        spiegazioneConduttore: "Aiutare il gruppo a distinguere ciò che piace fare (interessi) da ciò che conta nelle relazioni (valori).",
        comeSpiegarloAiRagazzi: "«Le passioni sono il nostro carburante (es. Minecraft, manga, calcio, astronomia, musica); i valori sono la nostra bussola, cioè come vogliamo trattare gli altri ed essere trattati (es. sincerità, non prendere in giro, mantenere i segreti). Due persone possono avere passioni diverse ma andare d’accordo perché hanno la stessa bussola.»",
        esempioAdolescenti: "Amico che non gioca al tuo stesso videogioco ma difende sempre chi viene escluso nel gruppo classe."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Manuale SST (Castaldo, Bari, Tocchi, Keller) · Incontro 1 & Passi 1-2",
        concettoChiave: "Costruzione del clima di gruppo, regole condivise, Il Saluto e Presentarsi",
        contenutoTeorico: "Il primo incontro fonda la sicurezza psicologica del gruppo attraverso la co-costruzione delle regole (rispetto dei turni, assenza di giudizio, riservatezza). I Passi 1 e 2 scompongono l’ingresso sociale in micro-azioni osservabili: orientare il corpo, scegliere una formula di saluto congruente col contesto e selezionare 2-3 informazioni pertinenti per presentarsi."
      },
      {
        manuale: "Life Skills (Cap. 6 · Autoconsapevolezza) & Libro ChatGPT (Incontro 01 · S01)",
        concettoChiave: "Finestra di Johari e identità sfaccettata",
        contenutoTeorico: "L’autoconsapevolezza permette di riconoscere che non siamo definiti da un’unica etichetta. Attraverso i 4 quadranti di Johari, l’adolescente impara che la conoscenza reciproca avviene allargando gradualmente l’Area Aperta attraverso lo scambio libero e il feedback rispettoso."
      },
      {
        manuale: "Kassotaki (Interagire con gli altri · Cap. 1-3) & DBT-A (Handout 13 · Valori)",
        concettoChiave: "Unicità personale, mappa degli interessi e priorità valoriali",
        contenutoTeorico: "Riconoscere la propria unicità riduce il confronto sociale svalutante. Identificare i propri interessi e i propri valori relazionali permette ai ragazzi di cercare gruppi affini (la propria «tribù») invece di inseguire l’approvazione a tutti i costi."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non forzare mai il giro di presentazione a voce alta se un ragazzo è in blocco ansioso: offrire sempre l’opzione di mostrare il cartellino scritto o far leggere un compagno/conduttore.",
      "Non svalutare gli interessi assorbenti o ripetitivi definendoli «ossessioni» o «argomenti noiosi»: valorizzarli come punti di competenza.",
      "Non esigere il contatto oculare diretto nei gli occhi durante il saluto."
    ]
  },
  "u-1-2": {
    unitaId: "u-1-2",
    titoloCapitolo: "Teoria · Neurodivergenza, Spettro Circolare e Self-Advocacy",
    sottotitoloCapitolo: "Dal modello medico del deficit al modello neuro-affermativo: capire come funziona il proprio cervello per ridurre il costo del camouflaging e spiegare i propri bisogni agli altri.",
    paragrafiTeorici: [
      {
        titolo: "1. Il superamento del modello lineare («lieve vs grave») a favore dello Spettro Circolare",
        testo: "Nella psicoeducazione contemporanea (Pontis, Sviluppare l’intelligenza emotiva; letteratura neuro-affermativa), la neurodivergenza non è una linea retta che va da «poco autistico/ADHD» a «molto autistico/ADHD». È invece un profilo circolare (a ragnatela o ruota dei colori) composto da più domini indipendenti: sensibilità sensoriale, attenzione profonda (monotropismo), memoria di dettagli, bisogno di prevedibilità, lettura implicita del non-detto, velocità di recupero energetico. Ogni adolescente ha picchi di grande efficienza in alcune aree e vulnerabilità in altre che dipendono fortemente dal carico ambientale."
      },
      {
        titolo: "2. Il Modello della Doppia Empatia (Damian Milton) e l’Equazione di Luke Beardon",
        testo: "Damian Milton (2012) ha dimostrato che le incomprensioni comunicative non dipendono da una «mancanza di empatia» delle persone neurodivergenti, ma da una differenza bidirezionale tra due stili di elaborazione diversi (Doppia Empatia): così come per un adolescente neurodivergente è faticoso decodificare i sottintesi neurotipici, per un interlocutore neurotipico è difficile leggere la mimica o la schiettezza neurodivergente. Luke Beardon riassume questo principio nell’equazione clinica fondamentale: Neurodivergenza + Ambiente = Risultato. Lo stesso tratto (es. udito ipersensibile o pensiero analitico) produce sofferenza in un ambiente caotico e ostile, ma diventa una risorsa in un ambiente regolato e prevedibile."
      },
      {
        titolo: "3. Il costo del Camouflaging (Masking) e la nascita della Self-Advocacy",
        testo: "Tra gli 11 e i 16 anni molti ragazzi spendono quantità enormi di energia cognitiva per imitare la postura, le battute e i tempi dei coetanei (camouflaging), arrivando a fine mattinata scolastica in stato di esaurimento o meltdown/shutdown. L’alternativa clinica sana al masking è la Self-Advocacy (autotutela comunicativa): conoscere il proprio «Manuale d’Istruzioni» cerebrale e saper tradurre i propri bisogni in frasi brevi, chiare e non colpevolizzanti per insegnanti, genitori e amici."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "Cervelli con Sistemi Operativi Diversi (Non «rotti», ma diversi)",
        spiegazioneConduttore: "Usare la metafora informatica (macOS, Windows, Linux, iOS) per spiegare la neurodiversità senza linguaggio patologizzante.",
        comeSpiegarloAiRagazzi: "«Se provate a far girare un’app progettata per iPhone su un PC Windows senza adattatore, si blocca. Non significa che il PC sia rotto: ha solo un sistema operativo diverso, che eccelle in certi compiti e fatica in altri.»",
        esempioAdolescenti: "Riuscire a concentrarsi per 3 ore sul montaggio di un video o su una strategia di gioco (iperfocus/monotropismo), ma andare in tilt se tre persone parlano contemporaneamente in corridoio."
      },
      {
        titolo: "La Ruota dello Spettro Circolare vs l’etichetta «Lieve/Grave»",
        spiegazioneConduttore: "Spiegare perché dire «sei ad alto funzionamento, quindi per te è facile» è un’idea sbagliata che invalida la fatica invisibile.",
        comeSpiegarloAiRagazzi: "«Come nelle schede personaggio dei giochi di ruolo (Character Sheet), nessuno ha tutte le statistiche a zero o tutte a cento: ognuno ha una combinazione unica di Percezione Sensoriale, Focus, Batteria Sociale, Bisogno di Preavviso e Velocità di Ricarica.»",
        esempioAdolescenti: "Andare benissimo nelle interrogazioni scritte ma avere la batteria sociale a zero dopo l’intervallo in un corridoio rumoroso."
      },
      {
        titolo: "Self-Advocacy: il mio «Manuale d’Istruzioni» per gli altri",
        spiegazioneConduttore: "Insegnare che gli altri non leggono nel pensiero: dichiarare in anticipo come funzioniamo previene conflitti e fraintendimenti.",
        comeSpiegarloAiRagazzi: "«Se non guardo negli occhi mentre ascolto non è perché vi sto ignorando, ma perché così sento meglio le parole. Se lo spiego prima con una frase semplice, l’altro capisce e non si offende.»",
        esempioAdolescenti: "Dire a un amico: «Quando torno da scuola non rispondo subito ai vocali lunghi perché ho bisogno di mezz’ora di silenzio, ti rispondo dopo cena»."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Pontis · Sviluppare l’intelligenza emotiva e le abilità sociali",
        concettoChiave: "Profilo di funzionamento individualizzato e punti di forza",
        contenutoTeorico: "L’intervento psicoeducativo efficace parte dalla mappatura condivisa del profilo sensoriale, cognitivo ed emotivo del ragazzo, trasformando i comportamenti-problema in segnali di sovraccarico ambientale comprensibili."
      },
      {
        manuale: "Milton (2012) Doppia Empatia & Beardon (2017) Neurodivergenza + Ambiente",
        concettoChiave: "Bidirezionalità della comunicazione e adattamento ecologico",
        contenutoTeorico: "La fatica relazionale nasce dal mismatch tra stili comunicativi differenti e ambienti sensorialmente ostili. Ridurre il masking e negoziare piccoli accomodamenti ambientali protegge la salute mentale in adolescenza."
      },
      {
        manuale: "Life Skills (Cap. 6) · Autoconsapevolezza e autoefficacia",
        concettoChiave: "Conoscere i propri limiti e risorse per fare richieste efficaci",
        contenutoTeorico: "Saper dare un nome preciso a ciò che ci facilita e a ciò che ci ostacola aumenta il senso di autoefficacia (Bandura) e riduce l’impotenza appresa nelle situazioni sociali."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non obbligare nessun partecipante a usare etichette diagnostiche cliniche se non le sente proprie: si lavora sul «come funziona il mio cervello», non sui timbri medici.",
      "Non presentare le strategie compensative (es. cuffie antirumore, pause, avvisi anticipati) come «stampelle per chi non ce la fa», ma come strumenti intelligenti di gestione delle risorse."
    ]
  },
  "u-2-1": {
    unitaId: "u-2-1",
    titoloCapitolo: "Teoria · I 5 Canali della Comunicazione Non Verbale e Paraverbale",
    sottotitoloCapitolo: "Come viaggiano i messaggi oltre le parole: sguardo sostenibile, prossemica, postura, gesti e il ruolo decisivo di tono e volume della voce.",
    paragrafiTeorici: [
      {
        titolo: "1. L’architettura della Comunicazione Non Verbale (CNV) e Paraverbale",
        testo: "Nel Manuale SST (Passi 3 e 4 · Ascoltare e Riconoscere i segnali non verbali) e nel volume di Alice Kassotaki (La comunicazione non verbale), la comunicazione faccia a faccia viene scomposta in tre livelli che agiscono contemporaneamente: 1) Verbale (le parole che scegliamo); 2) Paraverbale (tono, volume, ritmo, timbro e pause della voce); 3) Non Verbale corporeo (orientamento dello sguardo, mimica facciale, postura, gestualità e distanza interpersonale o prossemica). Quando il canale verbale e quello non verbale/paraverbale sono in contraddizione (es. dire «Tutto bene» con voce piatta, spalle rigide e sguardo basso), l’interlocutore tende a credere al segnale non verbale più che alle parole."
      },
      {
        titolo: "2. Lo Sguardo Sostenibile: ascoltare senza dolore sensoriale",
        testo: "Molti protocolli tradizionali imponevano il contatto oculare fisso negli occhi come segno di ascolto. La ricerca clinica sulle neurodivergenze mostra invece che fissare le pupille altrui può attivare un’iper-attivazione amigdalica e sensoriale tale da impedire l’elaborazione uditiva di ciò che l’altro sta dicendo. Nella cornice neuro-affermativa A3 introduciamo il concetto di «Sguardo Sostenibile»: orientare il viso verso il «Triangolo Sociale» (ponte del naso, sopracciglia, zigomi o spalla) per brevi istanti (2-3 secondi all’inizio del turno) e accompagnare l’ascolto con segnali alternativi chiari (annuire, dire «sì, ti ascolto», orientare il busto), così che l’altro si senta ascoltato senza sovraccaricare chi ascolta."
      },
      {
        titolo: "3. Prossemica (La Bolla Personale) e Paraverbale (Tono e Volume)",
        testo: "Secondo la prossemica di Edward Hall (ripresa in Kassotaki CNV pp. 35-58), attorno a ogni persona esiste una «bolla invisibile» la cui ampiezza varia in base al grado di confidenza e al contesto: zona intima (0-45 cm, solo per affetti stretti e con consenso), zona personale/amicale (circa 1 braccio di distanza, 45-120 cm), zona sociale (1,2-3,5 m) e zona pubblica. Allo stesso modo, il volume della voce si regola su una scala da 1 a 5 in base all’ambiente (biblioteca vs cortile), mentre il tono può cambiare radicalmente il significato della stessa identica frase."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "I 5 Canali del Corpo: Sguardo, Viso, Postura, Gesti, Distanza",
        spiegazioneConduttore: "Analizzare i fotogrammi a colori del Manuale SST (Appendice Fig. 3.2 - L’Era Glaciale) mostrando che per capire un’emozione non basta guardare un solo dettaglio, ma serve incrociare viso, postura e contesto.",
        comeSpiegarloAiRagazzi: '«Il corpo manda sottotitoli continui mentre parliamo: anche quando siamo in silenzio, le spalle, la distanza e le mani dicono agli altri "avvicinati pure" oppure "lasciami in pace".»',
        esempioAdolescenti: "Stare col telefono davanti al viso e il busto girato di lato mentre un compagno ti parla: anche se lo stai ascoltando con le orecchie, i suoi occhi leggono «non mi interessa»."
      },
      {
        titolo: "Il Triangolo dello Sguardo Sostenibile + Segnali di Ascolto Attivo",
        spiegazioneConduttore: "Legittimare chi fa fatica a guardare negli occhi offrendo strategie pratiche che rassicurano l’interlocutore senza forzare lo sguardo fisso.",
        comeSpiegarloAiRagazzi: '«Trucco da professionisti: se guardare nella pupilla dà fastidio o distrae, guardate la radice del naso tra le sopracciglia. Da un metro di distanza per l’altro è identico! E se state guardando il quaderno per concentrarvi, dite "Ti sto ascoltando, intanto disegno così mi concentro meglio".»',
        esempioAdolescenti: "Spiegare al prof durante un’interrogazione o a un amico che annuire con la testa significa che siamo sintonizzati."
      },
      {
        titolo: "La Regola del Braccio (Prossemica) e il Doppiatore del Tono",
        spiegazioneConduttore: "Rendere visibile e misurabile la distanza confortevole (1 braccio = circa 60-80 cm) e mostrare come la stessa frase cambi senso cambiando l’intonazione.",
        comeSpiegarloAiRagazzi: '«La regola generale tra compagni è la distanza di un braccio: se entro dentro il braccio di qualcuno senza preavviso, il suo cervello può sentirsi invaso; se parlo da tre metri, sembra che non parli con lui. E attenzione al tono: la frase "Bella giocata!" detta con tono caldo è un complimento, detta con tono piatto e occhi al cielo diventa una presa in giro.»',
        esempioAdolescenti: "Dire «Fai come vuoi» con tono tranquillo (ti lascio scegliere) vs con tono secco e volume alto (sono arrabbiato)."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Manuale SST · Passi 3 e 4 + Appendice Fig. 3.2 (Fotogrammi L’Era Glaciale)",
        concettoChiave: "Ascoltare attivamente e decodificare la mimica nel contesto",
        contenutoTeorico: "Il Passo 3 insegna i segnali comportamentali dell’ascolto (orientarsi, non interrompere, dare cenni di assenso). Il Passo 4 utilizza sequenze visive per allenare il riconoscimento di sopracciglia, bocca e tensione posturale collegandoli a ciò che sta accadendo nella scena."
      },
      {
        manuale: "Kassotaki · GRANDI ABILITÀ SOCIALI: La comunicazione non verbale (pp. 7-58)",
        concettoChiave: "Progressione Riconoscere · Esprimere · Regolare su 5 canali",
        contenutoTeorico: "Scompone sistematicamente contatto visivo (p. 7), espressioni facciali (p. 15), tono/volume della voce (p. 24), postura e gesti (p. 35) e spazio personale/contatto fisico (p. 48), fornendo criteri visivi concreti per calibrare ogni canale."
      },
      {
        manuale: "Life Skills · Cap. 2 Comunicazione Efficace (pp. 12-16)",
        concettoChiave: "Congruenza tra messaggio verbale, paraverbale e non verbale",
        contenutoTeorico: "La comunicazione è efficace quando ciò che diciamo con le parole è coerente con il modo in cui lo pronunciamo (paraverbale) e con l’atteggiamento corporeo (non verbale), evitando messaggi doppi o ambigui."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non usare mai comandi come «Guardami negli occhi quando ti parlo!»: sostituire sempre con l’invito a orientare il corpo o dare un segnale verbale di ascolto.",
      "Non etichettare la prossemica ravvicinata o il volume alto come «maleducazione», ma trattarli come parametri sensoriali/propriocettivi da tarare insieme con indicatori visivi."
    ]
  },
  "u-2-2": {
    unitaId: "u-2-2",
    titoloCapitolo: "Teoria · Pragmatica del Linguaggio, Ironia vs Sarcasmo e Comunicazione Digitale",
    sottotitoloCapitolo: "Come decodificare il linguaggio figurato e gestire le chat (WhatsApp, Discord, social) dove spariscono tono di voce ed espressioni del viso.",
    paragrafiTeorici: [
      {
        titolo: "1. Linguaggio Letterale vs Linguaggio Figurato (Pragmatica cognitiva)",
        testo: "Nel funzionamento neurodivergente l’elaborazione linguistica privilegia spesso la precisione semantica e letterale. Nella comunicazione tra adolescenti (11-16 anni), però, gran parte degli scambi quotidiani utilizza forme non letterali: iperboli («Ho studiato tremila pagine»), metafore («Sono fuso»), battute amichevoli e ironia. Per decodificare una frase non letterale non basta analizzare il vocabolario: occorre incrociare tre indizi: 1) Il Contesto reale (cosa è appena successo?); 2) Gli Indizi Paraverbali/Visivi (sorriso condiviso vs tono tagliente); 3) La Relazione e l’Intenzione (questa persona è un amico che ride con me o qualcuno che vuole mettermi in imbarazzo davanti agli altri?)."
      },
      {
        titolo: "2. La distinzione clinica fondamentale: Scherzo Amichevole vs Sarcasmo/Presa in giro",
        testo: "Una delle difficoltà più frequenti tra gli 11 e i 16 anni è distinguere il teasing affiliativo (la battuta scherzosa tra amici che segnala confidenza) dal sarcasmo ostile o bullismo verbale. La regola teorica da insegnare esplicitamente si basa sull’effetto e sulla simmetria: nello scherzo amichevole si ride INSIEME, il bersaglio non riguarda una vulnerabilità profonda e, se chi lo riceve dice «Questa cosa mi dà fastidio», l’altro si ferma subito e si scusa. Nella presa in giro o nel sarcasmo ostile si ride DI qualcuno per abbassarlo davanti al gruppo e, se si chiede di smettere, chi offende rincara la dose o usa la scusa «Ma non sai stare allo scherzo!»."
      },
      {
        titolo: "3. Psicologia della Comunicazione Digitale (Chat, WhatsApp, Discord)",
        testo: "Come evidenziato nelle Schede S05 e S08 (Libro ChatGPT, Incontri 05 e 08), la comunicazione via testo rimuove di colpo il tono della voce e l’espressione del viso. Una risposta breve come «Ok.» col punto fermo o una spunta blu senza risposta attivano facilmente il cosiddetto negativity bias (la tendenza del cervello a interpretare un messaggio ambiguo nel modo più minaccioso o rifiutante possibile) e il rimuginio ansioso. Inoltre, la velocità istantanea delle chat riduce il tempo di inibizione prefrontale, portando a inviare «muri di testo» impulsivi o a fare oversharing (condividere dettagli privati in chat di gruppo che possono essere inoltrati o screenshottati)."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "La Formula dei 3 Indizi per capire Ironia e Sarcasmo",
        spiegazioneConduttore: "Fornire un algoritmo logico in 3 passaggi per capire quando una frase significa il contrario di ciò che dice letteralmente.",
        comeSpiegarloAiRagazzi: '«Quando una frase suona strana rispetto alla realtà (es. diluvia e qualcuno dice "Che giornata da spiaggia!"), fate il controllo dei 3 indizi: 1) Guarda i fatti attorno a te; 2) Ascolta la musica della voce e guarda gli occhi; 3) Chiediti: vuole farci ridere insieme o vuole colpire qualcuno?»',
        esempioAdolescenti: "Prendere 4 in verifica e dire al compagno di banco «Oggi sono proprio un genio» (autoironia per sdrammatizzare) vs sentirsi dire da un bullo «Complimenti, sei sempre il più intelligente» (sarcasmo ostile)."
      },
      {
        titolo: "Perché in Chat ci si fraintende così facilmente (E come usare i Tone Indicators)",
        spiegazioneConduttore: "Spiegare che sullo schermo manca il 70% degli indizi emotivi (voce e viso) e il nostro cervello riempie il vuoto con l’umore che abbiamo in quel momento.",
        comeSpiegarloAiRagazzi: '«In chat le parole sono "piatte": senza voce né faccia, se sei già un po’ agitato leggerai un semplice "Va bene" come se l’altro stesse urlando. Per questo aiutano le emoji scelte bene o i chiarimenti espliciti come "(scherzo!)" o "/s".»',
        esempioAdolescenti: "Differenza tra scrivere «Stasera non ci sono.» (sembra freddo/arrabbiato) e «Stasera sono cotto dallo studio 😅 recuperiamo venerdì?» (chiarisce il motivo e mantiene il legame)."
      },
      {
        titolo: "Le 3 Regole d’Oro di Sopravvivenza nelle Chat di Gruppo",
        spiegazioneConduttore: "Dare regole comportamentali chiare per spunte blu, vocali e conflitti online (Schede S05 e S08).",
        comeSpiegarloAiRagazzi: '«1) Spunta blu NON significa "ti odio": l’altro può avere la batteria scarica o essere impegnato; 2) Mai chiarire un litigio via testo a caldo: se sale la rabbia, metti in pausa il telefono; 3) Regola dello Screenshot: in una chat di gruppo scrivi solo cose che non ti darebbe fastidio se venissero mostrate a tutta la classe.»',
        esempioAdolescenti: "Evitare di mandare 12 messaggi consecutivi («Ci sei?», «Perché non rispondi?», «Ho capito, non ti importa niente») quando un amico visualizza e non risponde per due ore."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Libro ChatGPT · Incontro 05 (Scheda S05) & Incontro 08 (Scheda S08)",
        concettoChiave: "Comunicazione online, fraintendimenti digitali e gestione dei gruppi chat",
        contenutoTeorico: "Analizza le differenze strutturali tra interazione dal vivo e interazione mediata dallo schermo (asincronia, permanenza del testo, assenza di feedback non verbale immediato), proponendo strategie di verifica prima di reagire impulsivamente."
      },
      {
        manuale: "Kassotaki · La comunicazione non verbale (pp. 24-34) & Interagire con gli altri (p. 95)",
        concettoChiave: "Paraverbale dell’ironia e riconoscimento dello scherzo",
        contenutoTeorico: "Mostra come l’ironia sia segnalata da variazioni specifiche di intonazione (allungamento vocalico, enfasi esagerata) e mimica (ammiccamento, sorriso asimmetrico), offrendo criteri per distinguere lo scherzo benigno dalla derisione."
      },
      {
        manuale: "Life Skills · Cap. 2 Comunicazione Efficace (Ostacoli alla comunicazione)",
        concettoChiave: "Lettura del pensiero e interpretazioni affrettate",
        contenutoTeorico: "Tra i principali blocchi della comunicazione vi è la tendenza ad attribuire intenzioni negative all’interlocutore in assenza di dati («lettura della mente»). Chiedere chiarimenti in modo diretto («Intendevi per scherzo o sul serio?») disinnesca l’escalation."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non colpevolizzare i ragazzi se non colgono una battuta sarcastica: insegnare che chiedere «Stai scherzando o dici sul serio?» è un diritto comunicativo legittimo e maturo.",
      "Non demonizzare i social o i gruppi WhatsApp/Discord: per molti adolescenti neurodivergenti sono un canale prezioso di socializzazione che va reso più sicuro con regole chiare."
    ]
  },
  "u-3-1": {
    unitaId: "u-3-1",
    titoloCapitolo: "Teoria · Avviare una Conversazione ed Entrare in un Gruppo di Pari (PEERS® & SST)",
    sottotitoloCapitolo: "Come leggere il contesto prima di avvicinarsi, trovare un gancio ecologico (cold reading) ed entrare in una conversazione già iniziata senza bloccarsi.",
    paragrafiTeorici: [
      {
        titolo: "1. Perché iniziare a parlare è il momento cognitivamente più difficile",
        testo: "Avviare una conversazione da zero o inserirsi in un capannello di coetanei durante l’intervallo richiede una complessa pianificazione esecutiva: inibire l’ansia anticipatoria, valutare se l’altro è libero o occupato, avvicinarsi alla giusta distanza, scegliere le prime parole e tollerare l’incertezza della risposta. Senza una procedura esplicita passo-passo (Manuale SST Passo 6; protocollo PEERS® di Elizabeth Laugeson), gli adolescenti neurodivergenti tendono a oscillare tra due estremi: restare in disparte aspettando che siano sempre gli altri ad avvicinarsi, oppure entrare «a freddo» interrompendo il discorso altrui con un argomento scollegato dal contesto."
      },
      {
        titolo: "2. L’Osservazione Ecologica e la ricerca del «Gancio» (Cold Reading)",
        testo: "Il segreto clinico del protocollo PEERS® (Laugeson, 2014) e del Passo 6 SST è che una conversazione naturale non inizia quasi mai nel vuoto con un generico «Ciao, come stai?» detto a chi si conosce poco, ma parte da un indizio visibile nell’ambiente condiviso (il «Gancio contestuale»): un accessorio (la spilla di un anime sullo zaino, la cover del telefono), un’attività in corso (il videogioco a cui l’altro sta giocando, il disegno che sta facendo) o una situazione comune appena vissuta (la verifica di matematica appena finita, l’attesa dell’allenamento)."
      },
      {
        titolo: "3. La Sequenza in 4 Passi per entrare in un gruppo che sta già parlando",
        testo: "Entrare in un gruppo già formato richiede prima di tutto di distinguere tra «Gruppo Aperto» (corpi disposti a semicerchio, sguardi che si muovono intorno, argomento generale) e «Gruppo Chiuso» (corpi molto vicini a cerchio stretto, tono basso/confidenziale o discussione accesa: in questo caso la scelta sociale competente è NON entrare e rimandare). Se il gruppo è aperto, la sequenza PEERS® prevede: 1) Avvicinarsi e ascoltare per 15-20 secondi per capire il tema; 2) Usare uno sguardo intermittente e annuire mostrando interesse; 3) Aspettare una micro-pausa nel discorso; 4) Inserirsi con un commento breve o una domanda collegata esattamente a ciò di cui stavano parlando."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "Gruppo Aperto (Semaforo Verde) vs Gruppo Chiuso (Semaforo Rosso)",
        spiegazioneConduttore: "Insegnare a leggere la geometria dei piedi e delle spalle prima ancora di avvicinarsi, in modo da evitare rifiuti prevedibili.",
        comeSpiegarloAiRagazzi: "«Prima di lanciarvi verso un gruppetto, guardate i loro piedi e il volume della voce: se formano un muro chiuso e bisbigliano, il semaforo è rosso (non è un rifiuto verso di voi, stanno solo parlando di qualcosa di privato). Se invece c’è spazio tra le spalle e parlano a voce normale, il semaforo è verde.»",
        esempioAdolescenti: "Due compagni che parlano fitto vicino agli armadietti guardandosi intorno con aria seria (Semaforo Rosso) vs tre compagni che commentano ridendo l’ultima partita o un meme (Semaforo Verde)."
      },
      {
        titolo: "La Tecnica del Detective: trovare il «Gancio» visivo o situazionale",
        spiegazioneConduttore: "Mostrare come osservare oggetti, abbigliamento o contesto dia subito una prima frase pronta e naturale.",
        comeSpiegarloAiRagazzi: '«Invece di chiedervi "E adesso cosa dico?", fate i detective: guardate cosa ha in mano l’altro, che felpa indossa o cosa state facendo entrambi in quel momento. Fare una domanda o un commento su quel dettaglio ("Anche tu segui One Piece?", "Ma quanto era difficile l’esercizio 3?") apre subito la porta.»',
        esempioAdolescenti: "Notare un portachiavi di Zelda o sentire che stanno nominando una serie TV che conosci."
      },
      {
        titolo: "Regola dello Svincolo Autostradale (Entrare in corsa senza tamponare)",
        spiegazioneConduttore: "Usare la metafora dell’ingresso in autostrada: prima ti affianchi alla stessa velocità (ascolti il tema per 15 secondi), poi metti la freccia ed entri nella corsia (fai un commento sullo stesso tema).",
        comeSpiegarloAiRagazzi: '«Se tre ragazzi stanno parlando di calcio e io arrivo dicendo a voce alta "Ieri ho comprato una scheda grafica nuova!", è come entrare in autostrada contromano: tutti frenano di colpo. Se invece ascolto 15 secondi, capisco di cosa parlano e mi aggancio a quel tema, entro nel flusso senza urti.»',
        esempioAdolescenti: "Ascoltare due compagni che si lamentano dei compiti del weekend e inserirsi nella pausa dicendo: «Anch’io ne ho tantissimi, soprattutto di storia»."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Manuale SST · Passo 6 (Iniziare una conversazione) + Appendice Fig. 3.4",
        concettoChiave: "Scelta del momento, della distanza e del primo argomento",
        contenutoTeorico: "Il Passo 6 struttura l’avvio conversazionale in fasi sequenziali: verificare che l’interlocutore non sia impegnato, posizionarsi a distanza adeguata, salutare e introdurre un argomento legato al contesto presente o a un interesse noto dell’altro."
      },
      {
        manuale: "Protocollo PEERS® for Adolescents (Laugeson) & Kassotaki (Interagire · Cap. 4)",
        concettoChiave: "Peer Entry Strategies e distinzione tra gruppi aperti e chiusi",
        contenutoTeorico: "La ricerca empirica PEERS® dimostra che i tentativi di ingresso falliscono quando si chiede «Posso giocare/stare con voi?» a freddo o si cambia bruscamente discorso; hanno invece successo quando si osserva, ci si affianca gradualmente e si contribuisce al tema già attivo."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non suggerire frasi artificiali da adulti: far costruire ai ragazzi un loro repertorio di frasi-gancio autentiche con il gergo della loro fascia d’età (11-13 vs 14-16).",
      "Ricordare che scegliere di NON entrare in una conversazione perché si ha bisogno di ricaricare le energie all’intervallo è una scelta legittima."
    ]
  },
  "u-3-2": {
    unitaId: "u-3-2",
    titoloCapitolo: "Teoria · Reciprocità Conversazionale, Turn-Taking e Gestione dell’Info-Dumping",
    sottotitoloCapitolo: "Come mantenere viva una conversazione a due vie: il Ping-Pong tra domande e commenti, le domande di follow-up e il «Trailer da 30 secondi» per condividere le proprie passioni.",
    paragrafiTeorici: [
      {
        titolo: "1. La struttura del Turn-Taking e la Reciprocità (Manuale SST Passo 7)",
        testo: "Mantenere una conversazione (Manuale SST Passo 7 · Conversare; Scheda S02) richiede un equilibrio dinamico chiamato reciprocità: i turni di parola si alternano come in una partita di ping-pong in cui ciascuno restituisce la pallina all’altro. Quando la reciprocità si rompe, la conversazione cade in due trappole opposte: 1) Il Monologo (uno parla per 10 minuti senza lasciare spazio e senza verificare se l’altro sta seguendo); 2) L’Interrogatorio o il Muro (uno fa dieci domande chiuse di fila come un poliziotto, oppure risponde solo a monosillabi «Sì / No / Boh» lasciando cadere la pallina)."
      },
      {
        titolo: "2. L’Info-Dumping in ottica Neurodiversity-Affirming",
        testo: "Nel funzionamento autistico e ADHD, condividere in modo entusiasta e dettagliato tutto ciò che si sa sul proprio interesse speciale (info-dumping) è una forma autentica di connessione e generosità sociale («Ti regalo le informazioni più belle che conosco»). Tra coetanei neurodivergenti che condividono la stessa passione, l’info-dumping reciproco è piacevolissimo e non va mai patologizzato. Tuttavia, con interlocutori che non conoscono quell’argomento o hanno tempi di attenzione brevi, un monologo tecnico di 10 minuti può generare sovraccarico e ritiro. L’obiettivo clinico A3 non è vietare di parlare delle proprie passioni, ma insegnare la tecnica del «Trailer Cinematografico da 30 secondi» seguito dal controllo del Semaforo dell’interlocutore."
      },
      {
        titolo: "3. L’arte dei Ponti Conversazionali: Domande Aperte, Commenti Empatici e Follow-up",
        testo: "Come illustrato nella Scheda S02 (I Gettoni della Conversazione) e in Life Skills (Cap. 2), una conversazione fluida alterna tre mosse: 1) Domanda di esplorazione o di follow-up (che riprende un dettaglio appena detto dall’altro: «Davvero? E com’è finita?»); 2) Commento di connessione o validazione («Anche a me succede!», «Che fatica dev’essere stata»); 3) Condivisione personale misurata (aggiungere la propria esperienza senza «rubare» il palco all’altro cambiando totalmente argomento)."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "La Metafora del Ping-Pong vs Il Muro vs Il Lanciapalle",
        spiegazioneConduttore: "Rendere visivamente immediata la dinamica dei turni di parola usando la metafora sportiva (Appendice SST Fig. 3.5).",
        comeSpiegarloAiRagazzi: '«Conversare è giocare a ping-pong: io mando la pallina con un racconto breve o una domanda, tu la rispedisci aggiungendo un pezzo tuo. Se rispondo solo "Sì/No" faccio il Muro (la pallina cade a terra); se parlo solo io per dieci minuti senza mai fare una domanda faccio la Macchina Lanciapalle (l’altro viene sommerso di palline e scappa).»',
        esempioAdolescenti: "Se un compagno ti chiede «Com’è andato il weekend?» e rispondi «Bene. E a te?» rilanci la pallina; se rispondi «Bene.» e guardi il muro, lo scambio muore."
      },
      {
        titolo: "La Tecnica del «Trailer da 30 Secondi» + Semaforo Verde/Giallo/Rosso",
        spiegazioneConduttore: "Insegnare a condividere i propri interessi assorbenti a «pacchetti» verificando i segnali di interesse dell’altro.",
        comeSpiegarloAiRagazzi: '«Quando volete raccontare la vostra passione preferita, fate come i trailer dei film: date prima un assaggio super interessante di 30 secondi, poi fermatevi e guardate il Semaforo dell’altro. Se fa domande e vi guarda incuriosito (Semaforo Verde), potete raccontare un altro pezzo! Se guarda l’orologio, fa passi indietro o risponde "Ah, ok" (Semaforo Giallo/Rosso), passategli la palla con una domanda su di lui.»',
        esempioAdolescenti: "Raccontare in 30 secondi l’idea base di un gioco o di un manga e chiedere «Tu hai mai provato giochi di questo tipo?» prima di spiegare tutta la lore di 5 stagioni."
      },
      {
        titolo: "I 3 Gettoni della Conversazione (Scheda S02)",
        spiegazioneConduttore: "Spiegare il bilanciamento concreto tra Gettone Blu (Domanda all’altro), Gettone Verde (Racconto mio) e Gettone Giallo (Commento/Ponte su ciò che ha detto l’altro).",
        comeSpiegarloAiRagazzi: "«Se a fine chiacchierata avete usato solo gettoni verdi (ho parlato solo di me) o solo gettoni blu (ho fatto il terzo grado all’altro), la conversazione era sbilanciata. Il segreto è alternare tutti e tre i colori!»",
        esempioAdolescenti: "Usare un Gettone Giallo («Che assurdo che il prof abbia spostato la verifica!») prima di raccontare il proprio episodio."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Manuale SST · Passo 7 (Mantenere la conversazione) + Appendice Fig. 3.5",
        concettoChiave: "Alternanza dei turni, pertinenza tematica e segnali di sazietà",
        contenutoTeorico: "Il Passo 7 evidenzia le componenti del mantenimento conversazionale: ascoltare ciò che dice l’altro, fare domande collegate al tema, rispondere in modo pertinente senza monopolizzare il tempo e cogliere i segnali non verbali di interesse o noia."
      },
      {
        manuale: "Libro ChatGPT · Incontro 02 & Scheda S02 (La Conversazione)",
        concettoChiave: "Bilanciamento visivo dei turni tramite gettoni",
        contenutoTeorico: "Rende tangibile e autoregolabile un processo astratto (l’equilibrio conversazionale) trasformando ogni intervento verbale in un gettone fisico, permettendo ai ragazzi di vedere in tempo reale la distribuzione della parola."
      },
      {
        manuale: "Kassotaki · Interagire con gli altri (Cap. 4 · Avviare e mantenere una conversazione, p. 54)",
        concettoChiave: "Rispettare il turno, non interrompere e fare domande di approfondimento",
        contenutoTeorico: "Illustra come le interruzioni frequenti o i cambi improvvisi di argomento facciano sentire l’interlocutore non ascoltato, proponendo formule concrete per prenotare la parola o ricollegarsi al discorso altrui."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non mortificare mai un ragazzo interrompendolo bruscamente con frasi come «Stai annoiando tutti col tuo monologo»: usare il segnale concordato e gentile del «Trailer» per allenare l’autoregolazione.",
      "Ricordare che tra due amici che condividono lo stesso interesse profondo fare info-dumping insieme è una risorsa preziosa di amicizia."
    ]
  },
  "u-3-3": {
    unitaId: "u-3-3",
    titoloCapitolo: "Teoria · Concludere una Conversazione e Uscire da Scambi Faticosi con Garbo",
    sottotitoloCapitolo: "Come chiudere uno scambio dal vivo o in chat lasciando una buona impressione e proteggendo la propria batteria sociale.",
    paragrafiTeorici: [
      {
        titolo: "1. L’effetto «Recency» nelle relazioni: perché il modo in cui ci salutiamo conta",
        testo: "In psicologia cognitiva e sociale, l’effetto recency indica che gli ultimi 30 secondi di un’interazione determinano in gran parte il ricordo emotivo che l’interlocutore conserverà dell’intero incontro. Molti adolescenti neurodivergenti, quando esauriscono l’argomento o sentono che la propria batteria energetica è arrivata a zero, tendono a interrompere lo scambio voltandosi e andandosene senza preavviso («ghosting dal vivo»), oppure al contrario restano intrappolati in conversazioni faticose perché non sanno come sganciarsi senza sembrare scortesi."
      },
      {
        titolo: "2. La Struttura in 3 Passi della Chiusura Efficace (Manuale SST Passo 8 & Scheda S04)",
        testo: "Il Passo 8 del Manuale SST (Concludere una conversazione) e la Scheda S04 scompongono l’uscita conversazionale in una sequenza prevedibile di 3 micro-passi: 1) Segnale preparatorio non verbale e frase-ponte («Devo proprio andare ora...» accompagnato da un leggero passo indietro o dallo sguardo verso la porta/orologio); 2) Motivazione breve e realistica + apprezzamento («...perché sta iniziando la lezione / devo prendere il bus, è stato bello chiacchierare»); 3) Formula di saluto finale ed eventuale rimando («Ci vediamo domani / ci sentiamo su Discord!»)."
      },
      {
        titolo: "3. Tutela Energetica: il diritto di chiudere una conversazione quando si è sovraccarichi",
        testo: "In ottica neuro-affermativa, saper concludere una conversazione è una fondamentale competenza di autoregolazione e protezione dal burnout sensoriale. Non serve inventare bugie complicate per sganciarsi quando ci si sente stanchi: una formula breve, onesta e gentile («Ora ho bisogno di staccare un attimo le orecchie prima che suoni la campanella, parliamo dopo!») protegge i propri confini e rassicura l’amico sul fatto che l’allontanamento dipende dalla stanchezza e non da un rifiuto personale."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "Perché andarsene di colpo («Sparizione Ninja») confonde gli altri",
        spiegazioneConduttore: "Spiegare cosa pensa l’interlocutore quando qualcuno si gira e se ne va a metà discorso senza una frase di chiusura.",
        comeSpiegarloAiRagazzi: '«Quando avete finito le cose da dire o siete stanchi e vi girate di scatto andandovene, per voi è solo "conversazione finita". Ma il cervello dell’altro si chiede: "Ho detto qualcosa di sbagliato? Si è offeso con me?". Bastano 5 secondi di frase-cuscinetto per evitare il malinteso.»',
        esempioAdolescenti: "Chiudere una chiamata su Discord staccando l’audio di colpo vs dire «Ragazzi, io stacco che vado a cena, bella partita, a domani!»."
      },
      {
        titolo: "La Formula 1-2-3 dell’Atterraggio Morbido (Ponte + Motivo + Saluto)",
        spiegazioneConduttore: "Dare una struttura fissa e facile da memorizzare per chiudere qualsiasi scambio in 10 secondi.",
        comeSpiegarloAiRagazzi: '«Come un aereo che atterra, servono 3 mosse: 1) Avviso ("Ora devo andare..."), 2) Motivo breve ("...perché mi aspettano / devo finire una cosa"), 3) Saluto ("Ci vediamo domani, ciao!").»',
        esempioAdolescenti: "Alla fine dell’intervallo: «Suona tra un minuto, vado al banco a prendere il libro di inglese, a dopo!»."
      },
      {
        titolo: "Come sganciarsi da chi non smette più di parlare (o quando la batteria è al 5%)",
        spiegazioneConduttore: "Fornire frasi di uscita gentili ma ferme per non restare ostaggio di conversazioni estenuanti.",
        comeSpiegarloAiRagazzi: '«Non siete obbligati a restare in una conversazione se siete stanchi o in ritardo. Aspettate che l’altro prenda fiato, alzate leggermente una mano o fate mezzo passo indietro e usate una frase-scudo: "Scusa se ti fermo, mi interessa ma adesso devo proprio scappare, me lo finisci di raccontare domani!".»',
        esempioAdolescenti: "Uscire da una chat infinita alle 22:30: «Ora metto via il telefono che sono cotto, buonanotte, ti rispondo domani!»."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Manuale SST · Passo 8 (Concludere una conversazione) + Appendice Fig. 3.6",
        concettoChiave: "Sincronia tra segnali di pre-chiusura corporei e formula verbale di congedo",
        contenutoTeorico: "Il Passo 8 insegna a non troncare né prolungare indefinitamente lo scambio, coordinando l’allontanamento fisico graduale con una frase conclusiva cortese che preservi la continuità della relazione."
      },
      {
        manuale: "Libro ChatGPT · Incontro 04 & Scheda S04 (Concludere una conversazione)",
        concettoChiave: "Scenari pratici di congedo dal vivo e online",
        contenutoTeorico: "Propone un repertorio graduato di formule di uscita adattate a diversi interlocutori (amici, compagni di classe, adulti) e contesti (corridoio, uscita pomeridiana, chat/videogioco)."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non insegnare che bisogna restare ad ascoltare a oltranza per «educazione» anche quando si è in sovraccarico sensoriale: validare sempre il diritto di congedarsi."
    ]
  },
  "u-4-1": {
    unitaId: "u-4-1",
    titoloCapitolo: "Teoria · Interocezione, Alfabetizzazione Emotiva e Termometro dell’Intensità (1-5)",
    sottotitoloCapitolo: "Come nascono le emozioni nel corpo, perché servono tutte e come intercettarle ai livelli 1-2 prima che diventino un’esplosione o un blocco.",
    paragrafiTeorici: [
      {
        titolo: "1. Interocezione e Alessitimia nella Neurodivergenza",
        testo: "L’interocezione è l’ottavo senso: la capacità del sistema nervoso di percepire e interpretare i segnali interni del corpo (battito cardiaco, tensione muscolare, calore, respiro, nodo allo stomaco, fame, stanchezza). Molti adolescenti neurodivergenti presentano un profilo interocettivo peculiare (spesso associato ad alessitimia, ovvero la difficoltà a tradurre le sensazioni fisiche in etichette emotive verbali): possono non accorgersi che la tensione sta salendo ai livelli bassi (1-2) e percepire l’emozione solo quando raggiunge la soglia critica (livello 4-5), sotto forma di esplosione improvvisa (meltdown) o spegnimento protettivo (shutdown)."
      },
      {
        titolo: "2. La Funzione Evolutiva e Informativa delle Emozioni (DBT-A & Kassotaki V2)",
        testo: "Secondo il manuale DBT-A di Rathus & Miller (Emotion Regulation Handout 3 · What Emotions Do for You) e il volume di Alice Kassotaki (Riconoscere ed esprimere le emozioni), non esistono emozioni «buone» o «cattive», né emozioni «sbagliate». Ogni emozione primaria è una bussola biologica che ci dà un’informazione precisa e ci prepara all’azione: la Rabbia segnala che un nostro confine o valore è stato violato; la Paura/Ansia segnala un potenziale pericolo o un’incertezza da preparare; la Tristezza segnala una perdita o il bisogno di rallentare e ricevere supporto; il Disgusto segnala qualcosa di nocivo o sgradevole; la Gioia/Interesse segnala ciò che ci nutre e ci ricarica."
      },
      {
        titolo: "3. Il Termometro Emotivo Graduato (1-5) e l’Espressione Sostenibile (SST Passi 5, 9, 11, 13)",
        testo: "Nel protocollo SST i Passi 5 (Esprimere emozioni positive), 9 (Esprimere emozioni negative), 11 (Riconoscere le emozioni altrui) e 13 (Controllare la rabbia) lavorano in sinergia: per comunicare efficacemente ciò che si prova occorre prima misurarne l’intensità su una scala da 1 (calma/leggera attivazione) a 5 (allarme rosso/fuori controllo). Fino al livello 2-3 la corteccia prefrontale è pienamente attiva e possiamo esprimere l’emozione a parole («Questa cosa mi dà fastidio perché...»); ai livelli 4-5 la parola non basta più e serve prima abbassare l’attivazione fisiologica del corpo."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "Il Corpo parla prima della Mente (La Mappa Termica Interocettiva)",
        spiegazioneConduttore: "Insegnare ai ragazzi a riconoscere i propri «sensori di preallarme» fisici personali prima ancora di cercare il nome dell’emozione.",
        comeSpiegarloAiRagazzi: '«Spesso è difficile rispondere alla domanda "Come ti senti?", ma è molto più facile rispondere a "Cosa sta facendo il tuo corpo adesso?". Magari le spalle sono salite vicino alle orecchie, la mascella è stretta, le mani sudano o lo stomaco è chiuso: quelli sono i sensori della macchina che si accendono sul cruscotto.»',
        esempioAdolescenti: "Accorgersi che si sta stringendo fortissimo la penna o battendo il piede a mitraglia prima di un’interrogazione o durante una discussione."
      },
      {
        titolo: "A cosa servono le Emozioni (Anche quelle scomode!)",
        spiegazioneConduttore: "Validare tutte le emozioni spiegando che provare rabbia, ansia o tristezza è normale: la differenza la fa come le gestiamo.",
        comeSpiegarloAiRagazzi: '«Le emozioni sono come le notifiche del telefono: la rabbia ti avvisa "Qualcuno ha calpestato un tuo confine!", l’ansia ti avvisa "Stai per affrontare qualcosa di importante!". Non serve rompere il telefono perché è arrivata una notifica: basta leggerla e decidere cosa fare.»',
        esempioAdolescenti: "Provare rabbia quando un compagno prende le tue cose senza chiedere: la rabbia ha ragione, ti serve per dire con fermezza «Chiedimelo prima di prenderlo»."
      },
      {
        titolo: "Il Termometro da 1 a 5: intervenire quando siamo a Livello 2 o 3",
        spiegazioneConduttore: "Spiegare perché è fondamentale accorgersi dell’emozione quando è ancora a livello 2-3 anziché aspettare il livello 5.",
        comeSpiegarloAiRagazzi: "«A livello 1-2 siamo tranquilli; a livello 3 sentiamo che il fastidio o l’agitazione stanno salendo ma abbiamo ancora il volante in mano: è lì che possiamo parlare o chiedere una pausa! A livello 5 il cervello entra in modalità emergenza (attacco, fuga o blocco) e ragionare diventa quasi impossibile.»",
        esempioAdolescenti: "Chiedere di uscire 3 minuti in bagno quando si è a livello 3 in classe, evitando di urlare o lanciare il quaderno a livello 5."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Kassotaki · Riconoscere ed Esprimere le Emozioni V2 & Pontis (Cap. 2-3)",
        concettoChiave: "Alfabetizzazione emotiva visiva, segnali corporei e intensità graduata",
        contenutoTeorico: "Propone una progressione strutturata che collega ogni emozione ai suoi correlati somatici (viso, voce, postura, sensazioni interne) e ai contesti tipici che la innescano, facilitando il passaggio dalla sensazione confusa alla parola."
      },
      {
        manuale: "Manuale SST · Passi 5, 9, 11 e 13 + Appendice Fig. 3.7, 3.11, 3.13",
        concettoChiave: "Esprimere emozioni positive e negative in modo assertivo",
        contenutoTeorico: "I Passi 5 e 9 insegnano a comunicare il proprio stato emotivo usando il messaggio-Io («Mi sento... quando succede... perché...») invece di agire l’emozione in modo esplosivo o reprimerla totalmente."
      },
      {
        manuale: "DBT-A Skills Manual (Rathus & Miller) · Emotion Regulation Handouts 3-5",
        concettoChiave: "Modello sistemico delle emozioni (Evento -> Interpretazione -> Corpo -> Urgenza -> Azione)",
        contenutoTeorico: "Illustra come ogni emozione sia un sistema composto da un evento attivante, pensieri, modificazioni fisiologiche interne, espressioni corporee e una spinta all’azione (action urge)."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non dire mai a un ragazzo neurodivergente «Non hai motivo di arrabbiarti / agitarti per una cosa così piccola»: validare sempre il vissuto soggettivo e sensoriale.",
      "Non confondere una mimica facciale neutra («flat affect») con assenza di emozioni: un ragazzo può avere il viso immobile ed essere a livello 4 di ansia o entusiasmo internamente."
    ]
  },
  "u-4-2": {
    unitaId: "u-4-2",
    titoloCapitolo: "Teoria · Regolazione Emotiva, Tolleranza della Sofferenza (STOP & TIPP) ed Energy Accounting",
    sottotitoloCapitolo: "Cosa fare quando il termometro sale a 4-5 e come gestire il budget quotidiano della propria batteria energetica e sensoriale.",
    paragrafiTeorici: [
      {
        titolo: "1. Neurobiologia del Sovraccarico: Meltdown, Shutdown e «Sequestro dell’Amigdala»",
        testo: "Quando il carico emotivo o sensoriale supera la soglia di tolleranza (livelli 4-5 del termometro), il sistema nervoso autonomo attiva la risposta di emergenza simpatica (attacco/fuga -> meltdown, rabbia esplosiva, panico) o dorso-vagale (congelamento -> shutdown, mutismo temporaneo, ritiro). In questa fase la corteccia prefrontale (sede del ragionamento logico e del linguaggio verbale) riduce drasticamente la propria attività: per questo motivo chiedere a un adolescente in crisi acuta di «ragionare», «spiegare cosa c’è che non va» o «calmarsi con la forza di volontà» è neurologicamente inefficace e spesso peggiora il sovraccarico."
      },
      {
        titolo: "2. Le Skill di Emergenza DBT-A per Adolescenti: STOP e TIPP (Rathus & Miller)",
        testo: "Il manuale DBT-A (Distress Tolerance Handouts 5 e 6) fornisce due strumenti d’azione immediata pensati proprio per i momenti di picco emotivo: 1) La skill STOP per bloccare l’impulso prima di fare danni relazionali (S = Stop, fermati e congela i muscoli; T = Take a step back, fai un passo indietro fisico e un respiro; O = Observe, osserva cosa succede dentro e fuori di te; P = Proceed mindfully, procedi chiedendoti cosa funziona davvero per il tuo obiettivo); 2) La skill TIPP per abbassare rapidamente la chimica corporea attraverso il sistema nervoso parasimpatico (T = Temperatura fresca su viso/polsi per attivare il riflesso di immersione che rallenta il battito cardiaco; I = Intenso movimento breve per scaricare l’adrenalina; P = Paced breathing, respiro rallentato con espirazione più lunga dell’inspirazione, es. 4s dentro / 6s fuori; P = Paired muscle relaxation, contrarre e rilasciare le spalle e i pugni)."
      },
      {
        titolo: "3. La Contabilità Energetica (Energy Accounting di Maja Toudal)",
        testo: "La migliore regolazione emotiva è la prevenzione del crollo energetico. Il modello dell’Energy Accounting sviluppato da Maja Toudal (e integrato con Attwood) insegna agli adolescenti neurodivergenti a gestire la propria energia quotidiana come un conto in banca o la batteria di uno smartphone: esistono attività in «Uscita / Prelievo» (es. ore in classe rumorosa, interrogazioni, cambi imprevisti di programma, masking sociale, luci al neon) e attività in «Entrata / Ricarica» (es. 20 minuti di silenzio in cuffia, coltivare il proprio interesse speciale, stimming libero, movimento, tempo con un animale domestico). Se i prelievi superano i versamenti per tutta la giornata, qualsiasi piccolo imprevisto serale scatenerà un livello 5."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "Perché a Livello 4-5 bisogna partire dal Corpo e non dalle Parole (Skill TIPP)",
        spiegazioneConduttore: "Spiegare il trucco biologico della Temperatura e dell’Espirazione lunga per spegnere l’allarme del cervello in 60 secondi.",
        comeSpiegarloAiRagazzi: "«Quando il termometro è a 4 o 5, il vostro cervello crede che ci sia una tigre nella stanza: il cuore corre e le parole si bloccano. Per dirgli che siete al sicuro non servono i discorsi, serve parlare la lingua del corpo: acqua fresca sui polsi e sul viso (Temperatura) e buttare fuori l’aria più lentamente di come la tirate dentro (es. inspiro contando fino a 4, espiro contando fino a 6).»",
        esempioAdolescenti: "Chiedere di andare al bagno a sciacquarsi i polsi e il viso con acqua fresca quando sale il panico o la rabbia prima di rispondere in classe."
      },
      {
        titolo: "Il Tasto Pausa prima di agire d’impulso: la Skill STOP",
        spiegazioneConduttore: "Mostrare come i primi 3 secondi decidano se una situazione finirà con una litigata o con una soluzione.",
        comeSpiegarloAiRagazzi: "«Tra lo stimolo che vi fa arrabbiare e la vostra risposta c’è uno spazio di 3 secondi: se usate STOP (Fermati, Fai un passo indietro, Osserva, Procedi con saggezza), evitate di inviare quel messaggio o dire quella frase di cui vi pentireste 5 minuti dopo.»",
        esempioAdolescenti: "Appoggiare il telefono sul tavolo a schermo in giù per 2 minuti quando arriva un messaggio provocatorio nel gruppo classe."
      },
      {
        titolo: "Il Bilancio della Batteria: Prelievi (-) e Ricariche (+)",
        spiegazioneConduttore: "Insegnare a progettare la giornata inserendo micro-ricariche programmate prima che la batteria arrivi allo 0%.",
        comeSpiegarloAiRagazzi: "«Nessuno aspetta che il telefono si spenga allo 0% prima di metterlo in carica se sa che deve uscire! Se la mattina a scuola vi costa -70% di batteria, appena tornate a casa vi serve una ricarica vera (+30% di quiete o passione personale) prima di affrontare i compiti o una discussione.»",
        esempioAdolescenti: "Concordare con i genitori 30 minuti di «zona decompressione senza domande» appena rientrati da scuola."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "DBT-A Skills Manual (Rathus & Miller) · Distress Tolerance Handouts 5 (STOP) & 6 (TIPP)",
        concettoChiave: "Strategie di tolleranza della crisi ad azione rapida",
        contenutoTeorico: "Le skill di Distress Tolerance della DBT-A non mirano a risolvere tutti i problemi sul momento, ma a superare il picco emotivo acuto («surf the wave») senza compiere azioni impulsive che peggiorino la situazione."
      },
      {
        manuale: "Libro ChatGPT · Incontro 11 & Scheda S11 (Gestire le emozioni forti) + SST Passo 13",
        concettoChiave: "Piano personale di raffreddamento e controllo della rabbia",
        contenutoTeorico: "Guida il ragazzo a costruire in anticipo (quando è calmo a livello 1) il proprio protocollo di emergenza personale: quali segnali mi avvisano, dove posso spostarmi, cosa mi aiuta e cosa gli altri devono evitare di fare mentre mi calmo."
      },
      {
        manuale: "Maja Toudal & Tony Attwood · Energy Accounting (Contabilità Energetica)",
        concettoChiave: "Prevenzione del sovraccarico sensoriale e sociale",
        contenutoTeorico: "Quantifica in modo visivo e non giudicante il dispendio energetico invisibile legato all’elaborazione sensoriale e sociale, trasformando il riposo e gli interessi speciali in prescrizioni protettive."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non considerare mai lo stimming autoregolatorio innocuo (dondolarsi, usare un fidget, camminare avanti e indietro) come un comportamento da bloccare: è una voce di ricarica (+) fondamentale.",
      "Ricordare agli adulti e ai conduttori che durante un livello 4-5 bisogna ridurre drasticamente il numero di parole pronunciate verso il ragazzo."
    ]
  },
  "u-4-3": {
    unitaId: "u-4-3",
    titoloCapitolo: "Teoria · Lettura del Contesto, Teoria della Mente e «Il Dado delle 3 Spiegazioni»",
    sottotitoloCapitolo: "Perché la stessa azione può avere intenzioni diverse: superare la «lettura del pensiero» catastrofica attraverso il controllo dei fatti (Check the Facts).",
    paragrafiTeorici: [
      {
        titolo: "1. Teoria della Mente e Prospettiva Cognitiva in Adolescenza",
        testo: "La Teoria della Mente (ToM) è la capacità di comprendere che gli altri possiedono stati mentali, conoscenze, punti di vista, intenzioni ed emozioni diversi dai nostri e non immediatamente visibili dall’esterno. In adolescenza, sia nei ragazzi neurodivergenti sia nei coetanei, le situazioni sociali ambigue (es. un amico che passa in corridoio senza salutare, una risata in lontananza, una risposta secca) attivano facilmente automatismi interpretativi rigidi: se un ragazzo ha vissuto precedenti esperienze di esclusione o incomprensione, il suo sistema di allarme tenderà ad attribuire automaticamente un’intenzione ostile o rifiutante («Ce l’hanno con me», «Mi sta ignorando apposta»)."
      },
      {
        titolo: "2. Distinguere i Fatti Osservabili dalle Interpretazioni (CBT & DBT-A Check the Facts)",
        testo: "Nel modello cognitivo-comportamentale (CBT) e nella skill DBT-A Check the Facts (Emotion Regulation Handout 8), il principio cardine è che la nostra reazione emotiva non è causata direttamente dal fatto in sé, ma dall’interpretazione che diamo a quel fatto. Un Fatto è ciò che una telecamera potrebbe riprendere (es. «Marco è passato a tre metri da me guardando per terra e non ha detto ciao»); un’Interpretazione è la storia che la nostra mente aggiunge («Marco è arrabbiato con me e non vuole più essere mio amico»). Imparare a separare ciò che ho VISTO da ciò che ho PENSATO riduce immediatamente l’ansia e la rabbia reattiva."
      },
      {
        titolo: "3. Flessibilità Cognitiva: «Il Dado delle 3 Spiegazioni» (Scheda S03 & SST Passo 11)",
        testo: "Per allenare la flessibilità cognitiva senza invalidare la prudenza del ragazzo, nella Scheda S03 (Punti di vista) e nella tecnica A3 del «Dado delle 3 Spiegazioni» ci alleniamo a generare sempre almeno tre ipotesi diverse davanti a un comportamento ambiguo altrui: 1) La prima spiegazione automatica (spesso centrata su di sé o negativa); 2) Una spiegazione legata allo stato interno dell’altro (era sovrappensiero, stanco, senza occhiali, di fretta, con le cuffiette); 3) Una spiegazione legata al contesto esterno. Infine, invece di tirare a indovinare, scegliamo come verificare i fatti con una domanda calma."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "Fatti (La Telecamera) vs Pensieri (Il Regista nella nostra testa)",
        spiegazioneConduttore: "Usare la metafora della telecamera per aiutare il gruppo a distinguere i dati oggettivi dalle supposizioni.",
        comeSpiegarloAiRagazzi: '«Una telecamera di sicurezza registra solo i FATTI: "Luca ha visualizzato il messaggio alle 16:00 e alle 18:00 non ha ancora risposto". Tutto il resto ("Mi odia", "Sta uscendo con altri senza dirmelo") non è nella telecamera: è un film scritto dal regista ansioso nella nostra testa!»',
        esempioAdolescenti: "Sentire due compagni ridere mentre entri in classe: il fatto è che ridono; che stiano ridendo di te è solo una delle tante ipotesi possibili."
      },
      {
        titolo: "La Regola del Dado delle 3 Spiegazioni",
        spiegazioneConduttore: "Insegnare che un buon investigatore non si ferma mai al primo sospetto, ma trova sempre almeno 3 piste diverse.",
        comeSpiegarloAiRagazzi: "«Ogni volta che il comportamento di qualcuno vi sembra strano o vi fa rimanere male, vietato fermarsi alla Spiegazione n° 1! Costringete il cervello a trovare anche la Spiegazione n° 2 (forse l’altro aveva un problema suo?) e la Spiegazione n° 3 (forse non mi ha proprio visto/sentito?).»",
        esempioAdolescenti: "Amico che risponde a monosillabi all’uscita da scuola: 1) È arrabbiato con me; 2) Ha preso un brutto voto e ha la batteria a zero; 3) Ha mal di testa."
      },
      {
        titolo: "Il Contesto cambia le Regole (Cosa funziona dove)",
        spiegazioneConduttore: "Spiegare che la stessa battuta o lo stesso comportamento cambiano significato a seconda del luogo, del momento e del ruolo delle persone presenti.",
        comeSpiegarloAiRagazzi: "«Fare una battuta rumorosa durante una partita su Discord con gli amici è perfetto; fare la stessa identica battuta mentre un compagno sta piangendo o mentre il prof spiega cambia completamente effetto, perché il contesto è diverso.»",
        esempioAdolescenti: "Leggere la «temperatura» della stanza prima di fare uno scherzo."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Libro ChatGPT · Incontro 03 & Scheda S03 (Punti di vista e contesti)",
        concettoChiave: "Decentramento cognitivo e molteplicità delle prospettive",
        contenutoTeorico: "Attraverso scenari illustrati e situazioni quotidiane, guida gli adolescenti a confrontare come due persone presenti nella stessa scena possano avere pensieri, informazioni ed emozioni completamente differenti."
      },
      {
        manuale: "DBT-A Skills Manual · Emotion Regulation Handout 8 (Check the Facts) & Mindfulness «What» Skills",
        concettoChiave: "Descrivere i fatti senza giudizi e verificare le ipotesi",
        contenutoTeorico: "Insegna a sostituire le interpretazioni giudicanti o catastrofiche con la descrizione fattuale («Just the facts»), verificando nella realtà se la propria minaccia percepita è fondata."
      },
      {
        manuale: "Manuale SST · Passo 11 (Riconoscere le emozioni altrui) & Kassotaki (Emozioni V2)",
        concettoChiave: "Collegare indizi situazionali ed espressioni emotive",
        contenutoTeorico: "Allena a leggere non solo il volto dell’altro, ma la storia immediata che lo precede (cosa gli è appena accaduto), sviluppando una comprensione contestuale dell’empatia."
      }
    ],
    erroriCliniciDaEvitare: [
      "Attenzione a non fare gaslighting: a volte un ragazzo neurodivergente coglie davvero un’esclusione o una presa in giro reale! Il Check the Facts serve a distinguere i falsi allarmi dalle situazioni reali (che vanno poi affrontate con gli strumenti del Modulo 5 e 6)."
    ]
  },
  "u-5-1": {
    unitaId: "u-5-1",
    titoloCapitolo: "Teoria · Cooperazione, Ruoli Asimmetrici in Gruppo e Negoziazione (Stile LeGoff)",
    sottotitoloCapitolo: "Come lavorare e giocare in squadra valorizzando talenti diversi, gestendo la frustrazione della sconfitta e prendendo decisioni condivise.",
    paragrafiTeorici: [
      {
        titolo: "1. Perché il lavoro di gruppo tradizionale spesso fallisce (e come riprogettarlo)",
        testo: "A scuola o nello sport, «lavorare in gruppo» viene spesso proposto senza ruoli definiti: tutti parlano insieme, chi ha la voce più forte impone la propria idea e chi ha bisogno di chiarezza strutturale finisce per fare tutto da solo (perché gli altri «sbagliano il metodo») oppure per isolarsi. Ispirandosi alla Lego®-Based Therapy di Daniel LeGoff (2004) e ai giochi di ruolo cooperativi (TTRPG), la cooperazione diventa accessibile e gratificante quando il gruppo opera con Ruoli Complementari e Asimmetrici: ciascuno ha un compito chiaro, specifico e indispensabile per il risultato comune (es. Progettista/Architetto, Ricercatore/Gestore risorse, Costruttore/Esecutore, Regista dei tempi e della qualità)."
      },
      {
        titolo: "2. Negoziazione e Compromesso: oltre la logica «O vinco io o perdo tutto» (Scheda S10)",
        testo: "Quando due o più ragazzi hanno idee diverse su cosa fare o come svolgere un progetto (Scheda S10 · Lavorare in squadra; Kassotaki Far parte di un gruppo Cap. 2-3), il pensiero rigido tende a vedere solo due esiti: imporre la propria idea al 100% oppure cedere passivamente arrabbiandosi. La negoziazione matura introduce una terza via (il Compromesso Costruttivo): 1) Ascoltare la proposta dell’altro senza bocciarla nei primi 5 secondi; 2) Trovare un punto di fusione («Prendiamo metà della tua idea e metà della mia»); 3) Oppure usare la turnazione equa («Nel primo round proviamo la tua strategia, nel secondo round proviamo la mia»)."
      },
      {
        titolo: "3. Competizione Sana vs Frustrazione: gestire vittoria e sconfitta",
        testo: "Nei giochi di squadra e nelle sfide tra pari (Kassotaki Far parte di un gruppo Cap. 4 · Competizione), la sconfitta può innescare un forte senso di ingiustizia o fallimento personale, mentre la vittoria può portare a esultanze eccessive che umiliano gli avversari. Dal punto di vista teorico-clinico, l’obiettivo primario di un gioco tra amici non è vincere la singola partita, ma «farsi invitare anche alla partita successiva» (mantenere il legame di gioco nel tempo)."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "Una Squadra funziona quando i Ruoli sono diversi e chiari",
        spiegazioneConduttore: "Spiegare che cooperare non significa fare tutti la stessa cosa contemporaneamente, ma dividere i compiti secondo i punti di forza di ciascuno.",
        comeSpiegarloAiRagazzi: "«In un party di gioco o in una troupe cinematografica, se tutti vogliono fare lo stesso ruolo si perde subito. Quando invece c’è chi progetta la strategia, chi controlla i dettagli, chi costruisce e chi tiene il tempo, il talento di ognuno diventa utile a tutti.»",
        esempioAdolescenti: "In una ricerca scolastica di gruppo: chi è bravissimo a fare le slide grafiche, chi cerca le fonti precise e chi espone a voce."
      },
      {
        titolo: "Le 3 Formule per Negoziare quando abbiamo idee diverse",
        spiegazioneConduttore: "Dare 3 opzioni concrete quando il gruppo è bloccato tra due proposte opposte.",
        comeSpiegarloAiRagazzi: '«Quando io voglio fare A e tu vuoi fare B, invece di litigare per mezz’ora abbiamo 3 scelte rapide: 1) Il Mix ("Uniamo il tuo inizio col mio finale"); 2) Il Turno ("Adesso facciamo A per 15 minuti e poi B per 15 minuti"); 3) Il Voto o il Dado se il tempo stringe.»',
        esempioAdolescenti: "Decidere a che gioco giocare o che film guardare in un pomeriggio tra amici."
      },
      {
        titolo: "L’Obiettivo Segreto di ogni Gioco: essere invitati alla prossima partita",
        spiegazioneConduttore: "Riformulare il concetto di vittoria sociale rispetto alla vittoria nel punteggio.",
        comeSpiegarloAiRagazzi: '«Se vinci una partita ma prendi in giro chi ha perso, o se perdi e urli che gli altri barano lanciando il controller, hai perso il gioco più importante: la prossima volta nessuno vorrà giocare con te. Il vero pro-player sa dire "Bella partita (GG)" sia quando vince sia quando perde.»',
        esempioAdolescenti: "Gestire una sconfitta su FIFA, Brawl Stars o in un gioco da tavolo senza fare rage-quit."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Kassotaki · GRANDI ABILITÀ SOCIALI: Far parte di un gruppo (Cap. 1-4, pp. 7-74)",
        concettoChiave: "Appartenenza, rispetto delle regole, cooperazione e gestione della competizione",
        contenutoTeorico: "Analizza cosa rende un gruppo accogliente e funzionante: la divisione equa dei compiti, l’incoraggiamento reciproco, la gestione dell’errore di un compagno senza colpevolizzarlo e la sportività nella vittoria e nella sconfitta."
      },
      {
        manuale: "Libro ChatGPT · Incontro 10 & Scheda S10 + Modello LeGoff (Lego-Based Therapy)",
        concettoChiave: "Divisione strutturata dei ruoli e problem solving di squadra",
        contenutoTeorico: "Mostra come l’assegnazione esplicita di ruoli interdipendenti riduca l’ansia sociale e favorisca gli scambi comunicativi spontanei finalizzati a uno scopo concreto condiviso."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non lasciare mai i sottogruppi in autogestione caotica senza aver prima assegnato i cartellini dei ruoli e i tempi.",
      "Evitare giochi a eliminazione in cui chi perde resta a guardare da fuori: privilegiare sempre sfide cooperative contro il tempo o a punteggio cumulativo."
    ]
  },
  "u-5-2": {
    unitaId: "u-5-2",
    titoloCapitolo: "Teoria · Inclusività, Pressione dei Pari e Tutela da Bullismo e Cyberbullismo",
    sottotitoloCapitolo: "Come distinguere il conflitto tra pari dalla prevaricazione, disinnescare le provocazioni verbali (Fogging) e attivare la rete di alleanza.",
    paragrafiTeorici: [
      {
        titolo: "1. Conflitto fisiologico vs Bullismo / Prevaricazione (I 3 Criteri di Olweus)",
        testo: "Per gli adolescenti (e per gli adulti) è fondamentale distinguere con precisione un normale litigio tra coetanei dal bullismo o cyberbullismo. Secondo la definizione scientifica di Dan Olweus (ripresa in Kassotaki Far parte di un gruppo Cap. 5 e nella Scheda S13), si parla di bullismo quando sono presenti contemporaneamente tre caratteristiche: 1) Intenzionalità (l’azione è fatta apposta per ferire, umiliare o escludere); 2) Sistematicità / Ripetizione nel tempo (o diffusione virale nel caso del cyberbullismo); 3) Asimmetria di potere (uno o più ragazzi contro uno solo, o sfruttamento di una vulnerabilità sociale/comunicativa)."
      },
      {
        titolo: "2. Perché chi provoca cerca la «Reazione Spettacolo» e come funziona il Fogging (Tecnica della Nebbia)",
        testo: "Nel teasing ostile verbale (le frecciatine o provocazioni in corridoio), chi provoca spesso cerca una reazione emotiva esplosiva (urla, pianto, rincorsa, insulti) che diventi uno «spettacolo» davanti al pubblico dei pari, facendo per di più passare la vittima dalla parte del torto agli occhi degli adulti. La tecnica cognitivo-comportamentale del Fogging (Bancarella della Nebbia / Disarmo annoiato, integrata nel programma PEERS® e nel Passo 14 SST · Rispondere alle prese in giro) consiste nel togliere carburante al provocatore attraverso una risposta brevissima, con tono neutro/annoiato e indifferente («Può darsi», «Se lo dici tu», «Ok, buona giornata», alzata di spalle) seguita dall’allontanamento verso un gruppo di amici."
      },
      {
        titolo: "3. Il Ruolo degli Spettatori (Bystanders -> Upstanders) e la differenza tra «Fare la spia» e «Chiedere tutela»",
        testo: "Molti adolescenti subiscono in silenzio perché temono l’etichetta sociale del «fare la spia» (snitching). La teoria clinica chiarisce una distinzione netta: «Fare la spia» significa segnalare una sciocchezza innocua solo per mettere nei guai un compagno; «Chiedere tutela / Difendere un diritto» significa segnalare ad adulti di fiducia una situazione in cui l’integrità fisica, psicologica o digitale propria o altrui è in pericolo. Inoltre, chi assiste a un’esclusione (bystander) non ha bisogno di fare l’eroe scontrandosi fisicamente col bullo: il gesto più potente di alleanza (upstander) è avvicinarsi a chi è stato preso di mira, portarlo via con sé o sedersi accanto a lui."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "Il Termometro delle Situazioni: Scherzo vs Litigio vs Bullismo",
        spiegazioneConduttore: "Dare criteri oggettivi per valutare la gravità di ciò che accade e scegliere lo strumento giusto.",
        comeSpiegarloAiRagazzi: '«Non usiamo lo stesso strumento per tutto: se è uno scherzo che non ci piace tra amici, basta dire "Basta così, non mi diverte"; se è una provocazione verbale isolata di chi vuole farci scattare, usiamo lo Scudo della Nebbia; se invece è ripetuto, pesante, fisico o online, non si gestisce da soli ma si attiva la Rete di Sicurezza.»',
        esempioAdolescenti: "Distinguere una battuta infelice di un amico dalla creazione di sticker offensivi in una chat di classe."
      },
      {
        titolo: "Lo Scudo della Nebbia (Fogging): non regalare il telecomando a chi ti provoca",
        spiegazioneConduttore: "Spiegare il meccanismo psicologico per cui una risposta corta e annoiata spegne il divertimento di chi provoca.",
        comeSpiegarloAiRagazzi: '«Chi vi lancia una frecciatina verbale sta provando a premere i tasti del vostro controller per vedervi esplodere. Se rispondete con un tono tranquillissimo "Ah, ok, pensa pure quello che vuoi" o "Che fantasia" e tornate a parlare coi vostri amici, il suo attacco attraversa la nebbia senza colpire nulla.»',
        esempioAdolescenti: "Qualcuno dice «Ma che zaino da sfigato hai?»: invece di urlare o giustificarsi per 5 minuti, alzare le spalle, dire «A me piace così, ciao» e andare in classe."
      },
      {
        titolo: "Spia vs Tutela + Il potere dell’Alleato Silenzioso (Upstander)",
        spiegazioneConduttore: "Smontare il tabù del chiedere aiuto agli adulti quando la situazione supera il limite e mostrare come sostenere un compagno escluso.",
        comeSpiegarloAiRagazzi: '«La spia racconta che il compagno ha mangiato una caramella in classe per farlo punire; chi chiede tutela ferma un’ingiustizia o un danno. E se vedete qualcuno preso di mira, non serve fare a botte: basta dirgli "Ehi, vieni con me che andiamo a prendere da bere" per rompere il suo isolamento.»',
        esempioAdolescenti: "Salvare le prove (screenshot senza rispondere agli insulti) e mostrarle a un genitore o al referente scolastico."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Manuale SST · Passo 14 (Rispondere alle prese in giro e gestire l’esclusione)",
        concettoChiave: "Disinnesco comportamentale e ricerca di alternative relazionali",
        contenutoTeorico: "Il Passo 14 insegna a riconoscere quando un tentativo di interazione riceve una risposta ostile o derisoria, evitando l’escalation aggressiva e attivando strategie di sganciamento e richiesta di supporto."
      },
      {
        manuale: "Kassotaki · Far parte di un gruppo (Cap. 5 · Bullismo, p. 75) & Scheda S13",
        concettoChiave: "Riconoscere le forme di bullismo (fisico, verbale, relazionale, cyber) e la rete di aiuto",
        contenutoTeorico: "Fornisce indicatori chiari per identificare le dinamiche di esclusione sistematica e guida i ragazzi a mappare i propri adulti e pari di riferimento a scuola, a casa e nello sport."
      },
      {
        manuale: "Pandora Editorial (Il mio corpo è solo mio) & Giommi-Perrotta (Cap. Pressione del gruppo)",
        concettoChiave: "Resistere alla pressione dei pari (Peer Pressure) quando viola i propri valori",
        contenutoTeorico: "Un vero gruppo di amici non chiede mai una «prova di coraggio» o la presa in giro di un terzo come prezzo per essere accettati: dire NO al branco quando qualcosa è ingiusto o pericoloso è un atto di forza."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non dire mai che il Fogging (ignora/rispondi breve) basta da solo nei casi di bullismo grave o fisico: chiarire sempre che davanti a minacce, violenze o cyberbullismo gli adulti DEVONO intervenire.",
      "Non colpevolizzare mai chi ha avuto una reazione emotiva a una provocazione: la responsabilità dell’aggressione è sempre di chi aggredisce."
    ]
  },
  "u-6-1": {
    unitaId: "u-6-1",
    titoloCapitolo: "Teoria · I Gradi dell’Amicizia, Simpatia, Cotta e Reciprocità Relazionale",
    sottotitoloCapitolo: "Come funzionano i diversi livelli di legame (dal conoscente all’amico stretto, fino alla cotta e alla crush parasociale) e come si coltivano con le uscite e la cura reciproca (DBT-A GIVE).",
    paragrafiTeorici: [
      {
        titolo: "1. La Piramide / Bersaglio dei Gradi di Amicizia (Schede S06, S07 e Manuale SST Passo 10)",
        testo: "Nel pensiero dicotomico («tutto o niente»), molti preadolescenti e adolescenti dividono il mondo sociale in due sole categorie: «Migliore amico a cui dico tutto subito» oppure «Estraneo/Nemico». Nella realtà relazionale (Schede S06 e S07; Manuale SST Passo 10 · Fare e mantenere amicizie), l’amicizia si sviluppa per gradi progressivi basati sul tempo condiviso, sulla fiducia messa alla prova e sulla reciprocità: 1) Sconosciuti; 2) Conoscenti (ci salutiamo); 3) Compagni di scuola/attività (stiamo nello stesso luogo e collaboriamo); 4) Amici di gruppo/uscite (condividiamo interessi e tempo libero); 5) Amici stretti/fidati (c’è confidenza reciproca, lealtà e supporto nei momenti difficili). Voler saltare dal livello 2 al livello 5 in un solo giorno espone al rischio di delusioni o di fidarsi di chi non ha ancora dimostrato affidabilità."
      },
      {
        titolo: "2. Distinguere Amicizia, Simpatia, Innamoramento e «Crush Parasociale» (Giommi & Perrotta)",
        testo: "Con l’ingresso nella pubertà e nell’adolescenza (Giommi & Perrotta, Il gioco, l’amicizia, l’amore, pp. 49-54; Breise, pp. 14-18), il panorama affettivo si arricchisce e talvolta si confonde. È clinicamente prezioso aiutare i ragazzi a distinguere quattro esperienze diverse: 1) Amicizia (anche tra generi diversi, senza che debba per forza esserci un secondo fine romantico); 2) Simpatia/Attrazione («cotta» o «crush»: batticuore, desiderio di farsi notare e conoscere meglio qualcuno); 3) Innamoramento reciproco (quando l’interesse affettivo è ricambiato da entrambi nel tempo); 4) Passione o «Crush Parasociale» (Giommi & Perrotta p. 54: l’ammirazione intensa verso cantanti, streamer, youtuber, atleti o personaggi di anime/videogiochi che noi conosciamo benissimo ma che non ci conoscono nella vita reale)."
      },
      {
        titolo: "3. Mantenere i legami con la Skill DBT-A «GIVE» e organizzare uscite (Schede S09 e S12)",
        testo: "Un’amicizia non si mantiene da sola ma richiede piccoli gesti di reciprocità (DBT-A Interpersonal Effectiveness Handout 5 · GIVE: be Gentle / gentile, act Interested / interessato a ciò che vive l’altro, Validate / valida le sue emozioni, use an Easy manner / atteggiamento disteso). Inoltre, per trasformare un compagno di scuola in un amico (Scheda S09 · Organizzare un’uscita), serve imparare a formulare una proposta concreta in 4 elementi (Cosa + Dove + Quando + Piano B), ricordando che un «No, sabato non posso» è spesso un impedimento logistico e non la fine dell’amicizia."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "La Fiducia si costruisce a Mattoncini (Non tutti sono «Migliori Amici» subito)",
        spiegazioneConduttore: "Spiegare la progressione graduale tra Conoscente, Compagno, Amico di interessi e Amico stretto, insieme ai «Semafori Verdi e Rossi» di una vera amicizia.",
        comeSpiegarloAiRagazzi: "«Se conosco qualcuno da due giorni su un server o in palestra e gli racconto subito tutti i miei segreti privati, sto correndo troppo. La fiducia è come salire di livello in un gioco: prima si condivide un’attività, si vede se l’altro mantiene la parola e ci rispetta (Semaforo Verde), e solo col tempo si passa alle confidenze profonde.»",
        esempioAdolescenti: "Riconoscere un «finto amico» (Semaforo Rosso): qualcuno che è gentile quando siete da soli perché vuole i tuoi appunti o i tuoi giochi, ma ti prende in giro quando arrivano gli altri."
      },
      {
        titolo: "Il Radar dei Legami: Amicizia vs Cotta vs Crush per un Personaggio/Streamer",
        spiegazioneConduttore: "Normalizzare le prime simpatie e chiarire la differenza tra legami reciproci reali e passioni parasociali (Giommi & Perrotta p. 54).",
        comeSpiegarloAiRagazzi: '«In adolescenza è normalissimo avere una "crush" per qualcuno della scuola, così come è normale avere una passione fortissima per uno streamer, una cantante o un personaggio anime (legame parasociale). La differenza importante è la reciprocità: lo streamer o il personaggio ci dà ispirazione, ma con una persona reale l’amicizia o la simpatia si costruiscono solo un passo alla volta da entrambe le parti.»',
        esempioAdolescenti: "Distinguere un compagno/a che è semplicemente gentile con tutti da qualcuno che ricambia davvero il desiderio di uscire insieme."
      },
      {
        titolo: "Come proporre un’uscita (Cosa + Quando + Dove) e l’acrostico GIVE",
        spiegazioneConduttore: "Insegnare la struttura concreta di un invito tra amici (Scheda S09) e le 4 mosse GIVE (Scheda S12) per coltivare l’amicizia.",
        comeSpiegarloAiRagazzi: '«Se dite a un compagno un generico "Un giorno dobbiamo vederci!", non succederà mai nulla perché è troppo vago. Un invito chiaro ha 3 pezzi: Cosa ("Andiamo a prendere una pizza / facciamo due partite online"), Quando ("venerdì pomeriggio") e un’alternativa ("o se non puoi facciamo settimana prossima").»',
        esempioAdolescenti: "Scrivere in chat: «Ehi, sabato pomeriggio vado in fumetteria in centro, ti va di venire? Se sabato sei impegnato possiamo andare un altro giorno!»."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Libro ChatGPT · Schede S06, S07, S09 e S12 + Manuale SST Passo 10",
        concettoChiave: "Mappatura delle relazioni, pianificazione di attività condivise e cura del legame",
        contenutoTeorico: "Fornisce strumenti operativi per classificare la propria rete sociale, verificare i criteri di reciprocità di un’amicizia sana e strutturare passo dopo passo l’organizzazione del tempo libero con i coetanei."
      },
      {
        manuale: "Giommi & Perrotta · Il gioco, l’amicizia, l’amore (pp. 49-54) & T. Breise (pp. 14-18)",
        concettoChiave: "Dall’amicizia tra pari ai primi sentimenti affettivi e passioni adolescenziali",
        contenutoTeorico: "Esplora il passaggio evolutivo dai gruppi di gioco dell’infanzia alle amicizie elettive dell’adolescenza, valorizzando l’amicizia tra maschi e femmine libera da stereotipi e distinguendo infatuazioni a distanza e relazioni reali."
      },
      {
        manuale: "DBT-A Skills Manual (Rathus & Miller) · Interpersonal Effectiveness Handout 5 (GIVE)",
        concettoChiave: "Abilità di mantenimento della relazione (Relationship Effectiveness)",
        contenutoTeorico: "L’acrostico GIVE sintetizza i quattro comportamenti che nutrono un legame nel tempo: Gentilezza (niente attacchi o sarcasmo), Interesse attivo, Validazione del punto di vista altrui e leggerezza (Easy manner)."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non misurare il benessere sociale di un ragazzo dal numero di amici («deve avere una grande compagnia»): anche 1 o 2 amicizie autentiche e sicure sono un fattore protettivo straordinario.",
      "Non ridicolizzare mai le prime cotte o le passioni per personaggi/creator."
    ]
  },
  "u-6-2": {
    unitaId: "u-6-2",
    titoloCapitolo: "Teoria · Problem Solving Relazionale, Assertività (DEAR MAN) e Protocollo «Crash & Repair»",
    sottotitoloCapitolo: "Come fare una richiesta o dire di no con rispetto e come riparare un’amicizia dopo una litigata o un malinteso.",
    paragrafiTeorici: [
      {
        titolo: "1. Perché i conflitti non sono la fine di un’amicizia: il concetto di «Crash & Repair»",
        testo: "Nel pensiero rigido tutto-o-nulla, una discussione o un malinteso con un amico viene spesso vissuto come una rottura definitiva («Abbiamo litigato, quindi non siamo più amici, lo blocco ovunque»). Nella psicologia delle relazioni (e nel Passo 12 del Manuale SST · Chiedere scusa e risolvere i conflitti), la solidità di un’amicizia non dipende dall’assenza di attriti, ma dalla capacità di «Riparazione» (Crash & Repair): anche i migliori amici hanno momenti di scontro o incomprensione (Crash), ma possiedono gli strumenti per parlarsi una volta scesa la rabbia e ricucire il legame (Repair)."
      },
      {
        titolo: "2. I 3 Stili Comunicativi (Passivo, Aggressivo, Assertivo) e la Skill DBT-A «DEAR MAN»",
        testo: "Quando dobbiamo chiedere qualcosa a qualcuno, far rispettare un nostro diritto o dire di no (Life Skills Cap. 2 & Cap. 4 Problem Solving; DBT-A Interpersonal Effectiveness Handout 4 · DEAR MAN), possiamo scivolare nella Passività (subire in silenzio per paura che l’altro si arrabbi, accumulando rancore) o nell’Aggressività (attaccare, accusare con «Tu fai sempre...», pretendere). L’Assertività è la via di mezzo efficace, strutturata nell’acrostico DBT-A DEAR MAN: Describe (Descrivi solo i fatti senza giudizi), Express (Esprimi come ti senti con il Messaggio-Io «Io mi sento...»), Assert (Chiedi chiaramente cosa vorresti o dì un No chiaro), Reinforce (Spiega il vantaggio positivo per l’amicizia), restando Mindful (Concentrato sul punto senza farti trascinare in vecchie liti), Appearing confident (Tono fermo e calmo) e pronto a Negotiate (Negoziare un compromesso)."
      },
      {
        titolo: "3. Anatomia delle Scuse Efficaci vs Le «Scuse Finte»",
        testo: "Saper chiedere scusa quando si è commesso un errore (anche involontario!) è una competenza sociale avanzata che richiede di distinguere l’Intenzione dall’Effetto: «Non volevo ferirti (intenzione), ma vedo che la mia battuta ti ha fatto stare male (effetto), mi dispiace». Al contrario, le «scuse finte» o difensive («Scusa, MA sei tu che sei permaloso!», «Ok scusa, basta che stai zitto») riaccendono immediatamente il conflitto perché negano la responsabilità."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "Il Messaggio-Io vs Il Dito Puntato («Tu fai sempre...»)",
        spiegazioneConduttore: "Mostrare la differenza immediata tra una frase che inizia con un’accusa («Tu...») e una che parte dal fatto e dal proprio vissuto («Quando succede X, io mi sento Y e ti chiedo Z»).",
        comeSpiegarloAiRagazzi: '«Se inizio una frase dicendo "Tu sei un egoista e non mi ascolti mai!", il cervello dell’altro alza subito lo scudo e contrattacca. Se invece uso la formula DEAR MAN ("Quando mi interrompi mentre parlo [Fatto], mi passa la voglia di raccontare [Emozione], mi lasci finire il discorso? [Richiesta]"), l’altro capisce esattamente cosa cambiare senza sentirsi insultato.»',
        esempioAdolescenti: "Chiedere a un amico di non pubblicare una foto in cui sei venuto male o di restituirti un gioco prestato."
      },
      {
        titolo: "Il Protocollo «Crash & Repair» in 4 Mosse",
        spiegazioneConduttore: "Fornire la sequenza operativa per riparare un litigio tra amici (Scheda S14).",
        comeSpiegarloAiRagazzi: "«Quando c’è stato un Crash con un amico: Passo 1 · Raffreddamento (aspetta che il termometro scenda sotto il 3 prima di scrivere o parlare); Passo 2 · Riconosci il tuo pezzo (anche se è solo il 20% o un errore involontario); Passo 3 · Ascolta il suo punto di vista senza interrompere; Passo 4 · fate un Patto per la prossima volta.»",
        esempioAdolescenti: "Ricucire dopo essersi risposti male durante una partita cooperativa andata storta."
      },
      {
        titolo: "Scusa Vera (Intenzione vs Effetto) vs Scusa Boomerang («Scusa MA...»)",
        spiegazioneConduttore: "Chiarire che chiedere scusa per un danno involontario non significa ammettere di essere «cattivi», ma prendersi cura dell’amico.",
        comeSpiegarloAiRagazzi: '«Se camminando vi pisto un piede per sbaglio, non vi dico "Non è colpa mia, non l’ho fatto apposta, arrangiati!", vi dico "Scusa, non ti avevo visto, ti sei fatto male?". Nelle parole vale lo stesso: anche se non volevate offendere, se l’amico ci è rimasto male vale la pena dire "Scusa, non volevo ferirti, la prossima volta sto più attento".»',
        esempioAdolescenti: "Avere rivelato per sbaglio un’informazione che l’amico considerava riservata."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "DBT-A Skills Manual (Rathus & Miller) · Interpersonal Effectiveness Handout 4 (DEAR MAN)",
        concettoChiave: "Ottenere i propri obiettivi relazionali mantenendo il rispetto di sé e dell’altro",
        contenutoTeorico: "DEAR MAN fornisce uno script strutturato passo-passo per formulare richieste difficili, stabilire limiti o risolvere disaccordi senza scivolare nell’evitamento passivo né nell’escalation aggressiva."
      },
      {
        manuale: "Manuale SST · Passo 12 (Chiedere scusa e risolvere i conflitti) & Scheda S14",
        concettoChiave: "Assunzione di responsabilità e problem solving interpersonale",
        contenutoTeorico: "Guida i ragazzi ad analizzare la catena del conflitto (cosa è successo, cosa ha provato ciascuno, quali opzioni di soluzione esistono) e a scegliere la modalità di riparazione più adatta."
      },
      {
        manuale: "Life Skills · Cap. 4 Problem Solving (pp. 22-28) & Cap. 2 Assertività",
        concettoChiave: "Modello in 5 fasi del Problem Solving (Definire -> Brainstorming -> Pro/Contro -> Scelta -> Verifica)",
        contenutoTeorico: "Insegna a trasformare uno scontro interpersonale («Io contro di te») in un problema comune da risolvere insieme («Noi due contro il problema»)."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non obbligare mai due ragazzi a «darsi la mano e chiedersi scusa subito» mentre sono ancora a livello 4 di rabbia: le scuse forzate a caldo sono finte e inefficaci; rispettare sempre prima il Passo 1 (Raffreddamento).",
      "Chiarire che riparare un conflitto non significa dover chiedere scusa quando si è subita una prevaricazione ingiusta."
    ]
  },
  "u-7-1": {
    unitaId: "u-7-1",
    titoloCapitolo: "Teoria · Educazione ai Confini Personali, Bersaglio a 6 Cerchi e Sicurezza Online",
    sottotitoloCapitolo: "Come modulare contatto fisico, confidenze e spazio digitale in base al cerchio relazionale, distinguendo la privacy sana dai segreti tossici.",
    paragrafiTeorici: [
      {
        titolo: "1. Il Modello Visivo dei 6 Cerchi Relazionali (Circles® Curriculum · Champagne & Walker-Hirsch)",
        testo: "Per molti adolescenti neurodivergenti le regole implicite su «chi posso abbracciare», «a chi posso raccontare un fatto privato» o «di chi posso fidarmi online» risultano astratte e scivolose, esponendoli sia al rischio di invadere involontariamente i confini altrui sia, soprattutto, al rischio di vulnerabilità e manipolazione da parte di terzi (people-pleasing o ingenuità sociale). Il modello Circles® rende visibile questa geografia attraverso 6 cerchi concentrici colorati: 1) Cerchio Viola Centrale (Io · il mio corpo e le mie scelte); 2) Cerchio Blu (Famiglia stretta e affetti sicuri); 3) Cerchio Verde (Amici stretti e fidati); 4) Cerchio Giallo (Compagni di classe/squadra e conoscenti abituali); 5) Cerchio Arancione (Professionisti e ruoli specifici: medici, insegnanti, educatori, allenatori); 6) Cerchio Rosso Esterno (Sconosciuti dal vivo e contatti solo online). A ogni colore corrispondono regole diverse per tre dimensioni: Contatto Fisico, Confidenze Verbali e Spazio Digitale."
      },
      {
        titolo: "2. Sovranità Corporea, Segnali di Allarme Interni e «Privacy vs Segreti Tossici» (Pandora Editorial)",
        testo: "Come approfondito nel volume Il mio corpo è solo mio (Pandora Editorial / Daniela Gómez, pp. 21-54) e in Giommi & Perrotta (pp. 61-69), ogni adolescente ha la piena sovranità sul proprio corpo: nessuno (nemmeno un parente, un amico o un adulto) ha il diritto di imporre contatti fisici indesiderati. Sul piano educativo è cruciale insegnare due bussolotti di autoprotezione: 1) Ascoltare i «Segnali di Allarme Interni» (quella sensazione di nodo allo stomaco, rigidità o disagio quando qualcuno fa una richiesta strana: il disagio non va mai ignorato per «educazione»); 2) La differenza netta tra Privacy / Segreti Buoni (es. il regalo a sorpresa per un amico, o il diritto di chiudere la porta del bagno) e Segreti Cattivi / Tossici (qualcosa che fa sentire a disagio, spaventati o confusi e che qualcuno ci chiede di «non dire a nessuno» con ricatti o minacce: i segreti che fanno stare male NON si mantengono mai)."
      },
      {
        titolo: "3. Confini nello Spazio Digitale e Tutela dal Grooming / Ricatto Online",
        testo: "Nel mondo digitale (server Discord, chat dei videogiochi, Instagram, TikTok) un contatto con cui si gioca o si parla tutti i giorni può dare l’illusione psicologica di appartenere al Cerchio Verde (Amici stretti), mentre finché non lo si conosce nella realtà verificata resta nel Cerchio Rosso/Giallo. Regole tassative di sicurezza digitale riguardano il divieto di condividere dati sensibili (indirizzo, scuola, password, foto intime o imbarazzanti) e il riconoscimento immediato di chi chiede di «spostarsi in una chat segreta» o fa pressioni affettive."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "La Mappa dei 6 Cerchi: a ogni colore il suo livello di contatto e di confidenza",
        spiegazioneConduttore: "Mostrare visivamente il Bersaglio a 6 Cerchi spiegando che i comportamenti non sono giusti o sbagliati in assoluto, ma dipendono dal cerchio in cui si trova la persona.",
        comeSpiegarloAiRagazzi: "«Un abbraccio lungo va benissimo nel Cerchio Blu o Verde (se entrambi sono d’accordo), ma è fuori posto nel Cerchio Arancione o Rosso. Allo stesso modo, il mio indirizzo di casa o una mia preoccupazione intima appartengono ai cerchi interni, non a chi ho conosciuto ieri in una lobby online.»",
        esempioAdolescenti: "Distinguere tra un amico di scuola che conosci da tre anni (Cerchio Verde/Giallo) e un utente con un nickname simpatico su Roblox o Discord (Cerchio Rosso)."
      },
      {
        titolo: "Segreti Buoni (Sorprese/Privacy) vs Segreti Tossici (Da rompere subito)",
        spiegazioneConduttore: "Fornire la regola aurea di sicurezza affettiva (Pandora Editorial pp. 31-38): nessun segreto che provoca paura, vergogna o disagio va mantenuto.",
        comeSpiegarloAiRagazzi: '«Come si distingue la privacy sana da un segreto pericoloso? Un segreto buono (come una festa a sorpresa) ha una scadenza e fa stare bene; la privacy (come stare in camera propria) ti fa sentire tranquillo. Se invece qualcuno — coetaneo o adulto — ti chiede di fare o subire qualcosa che ti mette un peso sullo stomaco dicendoti "È il nostro segreto, non dirlo a nessuno o succede un guaio", quella promessa non vale nulla: parlarne subito con un adulto della tua Rete di Sicurezza è la mossa giusta.»',
        esempioAdolescenti: "Qualcuno online o dal vivo che chiede una foto privata promettendo regali nel gioco o minacciando di escluderti dal gruppo."
      },
      {
        titolo: "Il Diritto di dire «No, grazie» anche alle persone a cui vogliamo bene",
        spiegazioneConduttore: "Legittimare l’autonomia sensoriale e corporea anche nei confronti di amici e familiari.",
        comeSpiegarloAiRagazzi: '«Voler bene a un amico o a uno zio non significa dover accettare per forza abbracci, solletico o pacche se in quel momento vi danno fastidio. Potete dire con calma: "Ti voglio bene ma oggi non mi va di essere abbracciato, batti il cinque!".»',
        esempioAdolescenti: "Compagno di classe che si appoggia sempre sulle tue spalle o ti tocca i capelli senza chiedere."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Champagne & Walker-Hirsch · Circles® Curriculum + Schede S06 e S15",
        concettoChiave: "Gerarchia visiva dei confini interpersonali (Tocco, Parole, Fiducia)",
        contenutoTeorico: "Utilizza la codifica cromatica concentrica per insegnare la discriminazione sociale tra intimità, amicizia, conoscenza occasionale, relazione professionale ed estraneità."
      },
      {
        manuale: "Pandora Editorial / Daniela Gómez · Il mio corpo è solo mio (pp. 21-54)",
        concettoChiave: "Autonomia corporea, segnali interni di allarme, segreti sicuri vs insicuri e Rete di Sicurezza",
        contenutoTeorico: "Fornisce un protocollo chiaro di prevenzione degli abusi e delle prevaricazioni basato sul riconoscimento dei segnali fisici di disagio, sulla distinzione tra segreti e sull’identificazione preventiva di 3-5 adulti fidati (Rete di Sicurezza)."
      },
      {
        manuale: "Giommi & Perrotta · Il gioco, l’amicizia, l’amore (pp. 61-69)",
        concettoChiave: "Rispetto reciproco, assertività nei confini e tutela dall’invadenza",
        contenutoTeorico: "Sottolinea che il rispetto dei confini è bidirezionale: così come ho il diritto che gli altri si fermino quando dico «no», ho la responsabilità di fermarmi subito quando un’altra persona segnala disagio."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non insegnare mai la «compiacenza incondizionata verso gli adulti»: chiarire sempre che le regole sul rispetto del corpo valgono verso chiunque, coetanei e adulti.",
      "Evitare toni terroristici sulla rete: dare regole pratiche, chiare e verificabili di igiene digitale."
    ]
  },
  "u-7-2": {
    unitaId: "u-7-2",
    titoloCapitolo: "Teoria · Pubertà, Affettività, Corteggiamento Rispettoso e Consenso (Modello F.R.I.E.S.)",
    sottotitoloCapitolo: "Cambiamenti del corpo e della mente tra 11 e 16 anni, igiene personale, distinzione Pubblico vs Privato, Semaforo del Flirt e legge del Consenso.",
    paragrafiTeorici: [
      {
        titolo: "1. Psicoeducazione ai Cambiamenti della Pubertà e Cura di Sé (Cosa mi succede · Giommi & Perrotta · Breise)",
        testo: "Tra gli 11 e i 16 anni la tempesta ormonale trasforma rapidamente il corpo, la sensibilità sensoriale e il mondo emotivo (Fradero, Cosa mi succede Ragazzi; Giommi & Perrotta pp. 12-35 e 70-84; Breise pp. 18-38; Manuale SST Passo 15). Per gli adolescenti neurodivergenti, questi cambiamenti (scatto di crescita, cambio della voce, comparsa di peli, acne, sudorazione più forte, ciclo mestruale, erezioni spontanee/polluzioni notturne, sbalzi d’umore e prime pulsioni) possono generare disorientamento sensoriale o vergogna se non vengono spiegati con linguaggio scientifico, sereno e privo di tabù. Un pilastro fondamentale per le relazioni tra pari in questa fascia d’età è il collegamento tra pubertà e Igiene Personale Quotidiana (doccia, deodorante, cambio dei vestiti, cura della pelle): spesso un ragazzo viene evitato dai compagni non per il suo carattere, ma perché non si accorge (per abituazione olfattiva) che con gli ormoni adolescenziali il sudore ha cambiato odore."
      },
      {
        titolo: "2. La Regola «Pubblico vs Privato» (Hénault · Caretto)",
        testo: "Nella letteratura clinica sull’educazione socio-sessuale per adolescenti neurodivergenti (Isabelle Hénault; Cristiana Caretto, Erickson), uno dei concetti cardine è la distinzione esplicita tra Spazio Pubblico e Spazio Privato. Alcuni comportamenti, curiosità o bisogni corporei sono perfettamente normali e sani dal punto di vista biologico, ma appartengono esclusivamente allo Spazio Privato (la propria camera da letto o il bagno con la porta chiusa, quando si è da soli). Al contrario, ogni luogo in cui altre persone sono presenti o possono entrare (aula, corridoio, spogliatoio, salotto, autobus, videochiamata) è Spazio Pubblico e richiede abbigliamento, argomenti e comportamenti adeguati."
      },
      {
        titolo: "3. Il Semaforo del Corteggiamento (Flirt) e il Modello F.R.I.E.S. del Consenso",
        testo: "Come capire se a qualcuno fa piacere la nostra compagnia affettiva o se stiamo insistendo troppo? Il Semaforo del Corteggiamento insegna a leggere i segnali di reciprocità: Semaforo Verde (la persona sorride, risponde volentieri ai messaggi, propone a sua volta di vedersi); Semaforo Giallo (risposte brevi o incerte: rallenta e non insistere); Semaforo Rosso (dice «no», «ti vedo solo come amico», non risponde dopo 2 messaggi o si scansa: fermarsi subito con dignità, ricordando che l’insistenza ripetuta non è «romanticismo da film» ma pressione molesta). Infine, ogni gesto affettivo o di contatto si fonda sulla legge internazionale del Consenso F.R.I.E.S. (Planned Parenthood / metafora Tea and Consent): Freely given (Libero, senza pressioni), Reversible (Reversibile: si può cambiare idea in qualsiasi momento), Informed (Consapevole), Enthusiastic (Entusiasta: se non è un «Sì!» convinto, allora è un «No»), Specific (Specifico per quel singolo gesto)."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "Corpo che cambia, Ognuno coi suoi Tempi + Il Superpotere dell’Igiene Personale",
        spiegazioneConduttore: "Rassicurare sul fatto che non esiste un cronometro unico per lo sviluppo puberale e spiegare in modo pratico e non giudicante le routine di igiene adolescenziale.",
        comeSpiegarloAiRagazzi: "«Con la pubertà il corpo cambia motore: si cresce a scatti, cambia la voce e cambiano le ghiandole del sudore. Un dettaglio concreto che nessuno dice chiaramente ma che conta tantissimo a scuola è che il nostro naso si abitua al nostro odore e non lo sente, mentre i compagni di banco lo sentono subito! Doccia, deodorante e maglietta pulita ogni mattina sono il primo biglietto da visita sociale.»",
        esempioAdolescenti: "Mettere un deodorante roll-on o spray nello zaino di educazione fisica per cambiarsi dopo l’ora di palestra."
      },
      {
        titolo: "Pubblico vs Privato e Verifica delle Fonti (Realtà vs Finzione del Web)",
        spiegazioneConduttore: "Chiarire i confini tra spazio pubblico e privato e smontare i miti irrispettosi o irrealistici che i ragazzi trovano sui social o in rete (Giommi & Perrotta pp. 101-111; Breise p. 35).",
        comeSpiegarloAiRagazzi: "«Su internet o nei video estremi si vedono cose fatte da attori per fare visualizzazioni che non c’entrano nulla con l’affetto vero e col rispetto reale tra due persone. E ricordate sempre la bussola Pubblico vs Privato: una cosa è privata solo quando siete nella vostra stanza o in bagno da soli con la porta chiusa.»",
        esempioAdolescenti: "Sapere a quali fonti scientifiche o adulti esperti rivolgersi quando si ha un dubbio sul corpo o sulla salute, invece di credere alle dicerie dei compagni."
      },
      {
        titolo: "Il Semaforo del Flirt (Regola dei 2 Messaggi) e la Legge della Tazza di Tè (F.R.I.E.S.)",
        spiegazioneConduttore: "Spiegare il consenso attraverso la celebre metafora della Tazza di Tè e dare regole comportamentali chiare per gestire un eventuale rifiuto («Due di picche») con maturità.",
        comeSpiegarloAiRagazzi: '«Il consenso è semplice come offrire una tazza di tè: se chiedi "Vuoi il tè?" e l’altro dice "Sì, grazie!", glielo prepari. Se dice "Non lo so / adesso no", NON gli versi il tè in gola! E se ieri ha bevuto il tè con te, non significa che debba berlo per forza anche oggi. Nel corteggiamento vale anche la Regola dei 2 Messaggi: se mandi 2 messaggi e l’altra persona non risponde o dice di no, ci si ferma. Rispettare un "No" con calma fa di voi delle persone sicure e mature.»',
        esempioAdolescenti: "Accettare che una persona che ci piace voglia restare solo amica senza tempestare il suo profilo di messaggi o arrabbiarsi."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Fradero (Cosa mi succede · Ragazzi) & T. Breise (Tutto quello che un ragazzo deve sapere, pp. 14-38)",
        concettoChiave: "Fisiologia della pubertà, igiene corporea, autostima e rispetto delle differenze",
        contenutoTeorico: "Spiega con chiarezza accessibile i cambiamenti anatomici, ormonali ed emotivi tra i 10 e i 16 anni, normalizzando dubbi e insicurezze sul proprio aspetto e promuovendo abitudini concrete di cura del corpo (depurato da qualsiasi stereotipo di genere)."
      },
      {
        manuale: "Giommi & Perrotta · Il gioco, l’amicizia, l’amore (pp. 12-35, 54-84, 101-111)",
        concettoChiave: "Educazione sessuo-affettiva scientifica, salute, prevenzione e domande vere degli adolescenti",
        contenutoTeorico: "Integra la dimensione biologica della crescita e della salute con quella relazionale ed etica: il superamento dei ruoli di genere rigidi, il linguaggio della tenerezza e della comunicazione nella coppia e le risposte scientifiche alle domande più frequenti dei ragazzi."
      },
      {
        manuale: "Manuale SST · Passo 15 (Cambiamenti, affettività e sessualità) + Hénault / Caretto (Erickson)",
        concettoChiave: "Spazio Pubblico vs Privato, lettura dei segnali di interesse e Consenso F.R.I.E.S.",
        contenutoTeorico: "Fornisce coordinate visive e comportamentali esplicite per distinguere contesti pubblici e privati, decodificare il semaforo dell’interesse affettivo e applicare i 5 pilastri del consenso consapevole."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non usare mai metafore vaghe o infantili quando si parla di corpo e confini: i ragazzi neurodivergenti hanno bisogno di termini chiari, scientifici e rispettosi.",
      "Ricordare sempre che per la fascia 11-13 anni il focus primario è su pubertà, igiene, privacy, confini e prime simpatie; per i 14-16 anni si approfondiscono corteggiamento, consenso F.R.I.E.S., sicurezza digitale e salute."
    ]
  },
  "u-8-1": {
    unitaId: "u-8-1",
    titoloCapitolo: "Teoria · Generalizzazione delle Competenze, Prevenzione delle Ricadute e Cassetta degli Attrezzi",
    sottotitoloCapitolo: "Come portare le strategie apprese in Aula 3 nella vita reale di tutti i giorni (scuola, casa, amici) e consolidare l’identità di gruppo (SST Passi 16-17).",
    paragrafiTeorici: [
      {
        titolo: "1. Il Problema della Generalizzazione nei Training di Abilità Sociali",
        testo: "Nella letteratura scientifica sui Social Skills Training (Castaldo et al., Manuale SST Passi 16-17; Laugeson, PEERS®), la sfida principale non è apprendere un’abilità dentro il setting protetto del laboratorio, ma mantenerla e trasferirla (generalizzazione) nei contesti ecologici reali: il corridoio scolastico, il campo sportivo, la famiglia, le chat coi coetanei. Perché avvenga la generalizzazione, l’adolescente non deve memorizzare decine di regole astratte, ma selezionare pochi strumenti personali ad alta efficacia («La Mia Cassetta degli Attrezzi», Scheda S16) che sente davvero suoi e adatti al proprio stile di funzionamento."
      },
      {
        titolo: "2. Piano di Mantenimento e Gestione degli «Inciampi» (Relapse Prevention)",
        testo: "Terminare un percorso di gruppo non significa che da domani non ci saranno più incomprensioni, momenti di batteria scarica o giornate storte. Nella terapia cognitivo-comportamentale, la prevenzione delle ricadute insegna a distinguere un «Inciampo» temporaneo (es. una giornata di sovraccarico in cui ho risposto male o mi sono chiuso) da un «Fallimento totale» («Sono tornato al punto di partenza, non è servito a niente»). Avere una propria Bussola di Emergenza scritta quando si è calmi permette di sapere già chi chiamare e quale strumento usare quando arriva una settimana difficile."
      },
      {
        titolo: "3. Restituzione dei Punti di Forza e Rito di Chiusura (Manuale SST Passi 16-17)",
        testo: "Gli ultimi passi del protocollo SST sono dedicati al bilancio evolutivo del percorso, al ringraziamento reciproco e al saluto finale del gruppo. Ricevere un feedback specifico e autentico dai compagni e dai conduttori («Una cosa in cui ti ho visto crescere in questi mesi è...») consolida il senso di autoefficacia (Bandura) e lascia a ciascun ragazzo una traccia tangibile di appartenenza."
      }
    ],
    concettiDaSpiegareInSeduta: [
      {
        titolo: "Costruire la propria Cassetta degli Attrezzi Personale (Scegli i tuoi 5 strumenti Top)",
        spiegazioneConduttore: "Aiutare ogni ragazzo a passare in rassegna i 7 moduli svolti e scegliere gli strumenti che hanno funzionato meglio per lui.",
        comeSpiegarloAiRagazzi: "«Un artigiano o un gamer non si porta dietro cento attrezzi inutili nello zaino: sceglie i 4 o 5 strumenti leggendari che usa davvero quando serve. Oggi ognuno di voi costruisce il proprio kit personale scegliendo le tecniche dei 7 moduli che vi hanno aiutato di più.»",
        esempioAdolescenti: "Mettere nella propria cassetta: 1) Il Triangolo dello Sguardo Sostenibile; 2) Il Trailer da 30 secondi; 3) Acqua fresca + Respiro 4-6 (TIPP); 4) Il Dado delle 3 Spiegazioni; 5) Il Bersaglio dei 6 Cerchi."
      },
      {
        titolo: "Un Inciampo non azzera i progressi fatti (Effetto Checkpoint)",
        spiegazioneConduttore: "Usare la metafora del Checkpoint nei videogiochi per normalizzare i momenti di stanchezza futuri.",
        comeSpiegarloAiRagazzi: "«Se in una giornata pesante litigate con qualcuno o andate in sovraccarico, non avete perso tutti i livelli guadagnati in questi mesi! Avete sbloccato il Checkpoint: il giorno dopo si riparte dal Checkpoint usando il protocollo Crash & Repair o ricaricando la batteria.»",
        esempioAdolescenti: "Ripartire dopo una settimana di verifiche faticose senza buttarsi giù."
      },
      {
        titolo: "Il Biglietto di Riconoscimento ai Compagni di Viaggio (SST Passi 16-17)",
        spiegazioneConduttore: "Guidare lo scambio di feedback specifici e sinceri tra i membri del gruppo.",
        comeSpiegarloAiRagazzi: "«Prima di salutarci, lasciamo a ciascun compagno del gruppo un riconoscimento vero su una qualità o un passo avanti che abbiamo notato in lui durante le nostre sedute insieme.»",
        esempioAdolescenti: "Scrivere a un compagno: «Mi è piaciuto molto quando nel laboratorio di costruzione hai progettato la torre e ci hai fatto ridere con le tue battute»."
      }
    ],
    approfondimentiDaiManuali: [
      {
        manuale: "Manuale SST · Passi 16 e 17 (Verifica del percorso, Ringraziare e Saluti finali)",
        concettoChiave: "Consolidamento metacognitivo degli apprendimenti e chiusura del processo di gruppo",
        contenutoTeorico: "Accompagna il gruppo a ripercorrere la strada fatta dal primo incontro, valorizzando i progressi individuali e collettivi e strutturando il momento del congedo in modo prevedibile e caloroso."
      },
      {
        manuale: "Libro ChatGPT · Incontro 16 & Scheda S16 (La Mia Cassetta degli Attrezzi)",
        concettoChiave: "Sintesi operativa personalizzata per il trasferimento nei contesti di vita",
        contenutoTeorico: "Trasforma il percorso svolto in un vademecum tascabile compilato dal ragazzo stesso con le proprie strategie preferite per scuola, amicizie, emozioni e confini."
      }
    ],
    erroriCliniciDaEvitare: [
      "Non fare valutazioni generiche («Siete stati tutti bravi»): restituire a ciascun ragazzo un’osservazione concreta e personalizzata sul suo stile unico.",
      "Prevedere che la fine del gruppo possa generare dispiacere: lasciare spazio per concordare eventuali modalità con cui i ragazzi (se lo desiderano reciprocamente) possono restare in contatto."
    ]
  }
};
const ATTIVITA_RAPIDE_PER_UNITA = Object.fromEntries(MATERIALI_RAPIDI.map((r) => [r.unitaId, { ...r, origine: "INTEGRAZIONE_A3" }]));
const PROPOSTE_PER_UNITA = Object.fromEntries([...new Set(PROPOSTE_LABORATORIO.map((p) => p.unitaId))].map((id) => [id, PROPOSTE_LABORATORIO.filter((p) => p.unitaId === id)]));
const INDICE_LABORATORI_MODULO = Object.fromEntries(
  LABORATORI_MODULI.map((lab) => [
    lab.moduloId,
    {
      codice: lab.codice,
      titolo: lab.titolo,
      unitaCoperte: [...new Set(lab.attivita.map((a) => a.unitaId))],
      attivita: lab.attivita.map((a) => ({
        id: a.id,
        unitaId: a.unitaId,
        tab: a.tab,
        titolo: a.titolo,
        durata: a.durata
      }))
    }
  ])
);
export {
  ATTIVITA_RAPIDE_PER_UNITA,
  CAPITOLI_TEORICI_UNITA,
  INDICE_LABORATORI_MODULO,
  PROPOSTE_PER_UNITA
};
