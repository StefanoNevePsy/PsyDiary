import { integraSchedeRapide } from "./materialiRapidi.js";
const BLOCCHI_120_MINUTI = [
  {
    id: 0,
    minuti: "00-25 min",
    durataMin: 25,
    etichetta: "1 · Accoglienza & Check-in",
    descrizione: "Check-in energetico/sensoriale (Batteria 0-100%, Meteo) e ripresa Missione senza giudizio."
  },
  {
    id: 1,
    minuti: "25-55 min",
    durataMin: 30,
    etichetta: "2 · Lavagna SST & Modello A/B",
    descrizione: "Spiegazione esplicita su Lavagna Visiva SST (15 min) + Modellamento A/B dei 2 conduttori (15 min)."
  },
  {
    id: 2,
    minuti: "55-65 min",
    durataMin: 10,
    etichetta: "3 · Pausa Strutturata",
    descrizione: "Decompressione sensoriale nello spazio quieto o micro-pratica somatica/mindfulness scelta."
  },
  {
    id: 3,
    minuti: "65-110 min",
    durataMin: 45,
    etichetta: "4 · Laboratorio & Schede",
    descrizione: "Prove esperienziali con scenario anticipato, scelta del ruolo, stop concordato e diritto di passare."
  },
  {
    id: 4,
    minuti: "110-120 min",
    durataMin: 10,
    etichetta: "5 · Debrief & Missione 3 Liv.",
    descrizione: "Valutazione utilità e fatica percepita + scelta libera della missione (Osservare · Con supporto · Autonomia)."
  }
];
const CATALOGO_PAUSE = [
  {
    id: "pausa-quiete",
    titolo: "Decompressione Sensoriale Libera",
    durata: "10 min",
    fonte: "Libro ChatGPT p. 5, 11",
    tipo: "Quiete Sensoriale",
    istruzione: "Luci abbassate, zero richieste verbali, accesso ad acqua, cuffie antirumore, fidget o disegno libero."
  },
  {
    id: "pausa-tipp",
    titolo: "Reset Fisiologico Rapido (Acqua + Paired Relaxation)",
    durata: "4 min",
    fonte: "DBT-A Distress Tolerance Handout 11 (p. 295)",
    tipo: "Somatica / TIPP",
    istruzione: "Sciacqua polsi e viso con acqua fresca, poi stringi forte i pugni e le spalle per 5 secondi ed espira lasciando andare tutta la tensione."
  },
  {
    id: "pausa-onde",
    titolo: "Respiri come Onde del Mare (4s Inspiro · 6s Espiro)",
    durata: "3 min",
    fonte: "Marco Pontis · Mindfulness Att. 1 (p. 169)",
    tipo: "Mindfulness Pontis",
    istruzione: "Ogni respiro in entrata è un’onda che sale per 4 secondi; ogni respiro in uscita è un’onda lenta che scende per 6 secondi."
  },
  {
    id: "pausa-mano",
    titolo: "Mano che Respira & Esplorazione Tattile",
    durata: "3 min",
    fonte: "Marco Pontis · Mindfulness Att. 4 e 8 (pp. 170, 172)",
    tipo: "Mindfulness Pontis",
    istruzione: "Posa una mano sull’addome o osserva le linee della tua mano: chiudi e riapri lentamente le dita notando la differenza tra muscolo teso e morbido."
  },
  {
    id: "pausa-nuvole",
    titolo: "Nuvole di Pensieri / Foglie nel Fiume",
    durata: "4 min",
    fonte: "Marco Pontis · Mindfulness Att. 9 e 10 (pp. 172-173)",
    tipo: "Mindfulness Pontis",
    istruzione: "Immagina i pensieri fastidiosi della giornata come nuvole nel cielo o foglie sull’acqua: osservali scorrere via senza doverci salire sopra."
  }
];
const MODULI_BASE = [
  {
    id: "mod-1",
    numero: "MODULO 01",
    titolo: "Autoconsapevolezza e Identità Neurodivergente",
    coloreCategoria: "#30747f",
    descrizioneBreve: "Interessi, valori, Finestra di Johari autodeterminata, Spettro Circolare e Manuale d’Istruzioni del proprio Cervello.",
    unita: [
      {
        id: "u-1-1",
        codice: "Unità 1.1",
        titolo: "Caratteristiche personali, interessi, valori e patto di sicurezza",
        sottotitolo: "Conoscere i propri punti di forza, decidere cosa condividere e costruire regole che proteggano tutti",
        passiSST: "Incontro 1 SST (Mi presento, Regole, Aspettative · pp. 3-4) + Passo SST 1 / Abilità 1: Il Saluto (pp. 4-6 · Fig. 3.1 p. 28)",
        obiettiviOsservabili: [
          "Indicare almeno un interesse speciale e un valore personale (a voce, per iscritto o con icone).",
          "Distinguere ciò che scelgo di mettere nell’Area Aperta da ciò che tengo nell’Area Privata (Johari ND).",
          "Scegliere una modalità di partecipazione e concordare un segnale personale di pausa/stop."
        ],
        sintesiTeorica: "L’ingresso nel gruppo non deve mai forzare l’esposizione né il camouflaging. Integrando il Cap. 6 di Life Skills (autostima, distorsioni cognitive adolescenziali e Johari Window, pp. 1-4) con l’Incontro 01 di Libro ChatGPT (pp. 13-16) e i capitoli su Unicità, Interessi e Valori di Kassotaki (Interagire Cap. 1-3), aiutiamo i ragazzi a riconoscere che esprimere un bisogno sensoriale o relazionale non è un «difetto», ma un’informazione tecnica preziosa per far funzionare la squadra.",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Riformulazione della Finestra di Johari (Life Skills p. 4) in chiave di autodeterminazione e consenso (nessuno viene «smascherato» col sarcasmo; il quadrante nascosto è un diritto legittimo di privacy) + innesto della bussola ACT DNA-V (Esploratore, Osservatore, Consigliere al servizio dei Valori).",
        fonti: [
          { titolo: "Libro ChatGPT · Incontro 01 & Scheda S01", dettaglio: "pp. 13-16 (Come funzioniamo insieme?)", tipo: "WORKSPACE" },
          { titolo: "Life Skills-typst.pdf · Cap. 6 Autoconsapevolezza", dettaglio: "Teoria pp. 1-4 (Johari Window) + Att. 6.3, 6.10, 6.17 (pp. 6-10)", tipo: "WORKSPACE" },
          { titolo: "Manuale SST-typst.pdf · Incontro 1 & Passo 1 (Il Saluto)", dettaglio: "pp. 3-6 + Appendice Fig. 3.1 (p. 28)", tipo: "WORKSPACE" },
          { titolo: "Kassotaki · Interagire con gli altri", dettaglio: "Cap. 1 Sono unico (p. 17), Cap. 2 Interessi (p. 29), Cap. 3 Valori (p. 42)", tipo: "WORKSPACE" },
          { titolo: "DBT-A Skills Manual · ER Handout 13", dettaglio: "Wise Mind Values and Priorities List (p. 347)", tipo: "WORKSPACE" },
          { titolo: "Modello ACT DNA-V & Johari Neurodiversity-Affirming", dettaglio: "Bussola dei Valori e controllo dei confini di autorivelazione", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 1.1 · PRESENTARSI, FINESTRA DI SCELTA E PATTO DI SICUREZZA",
          riferimentoAppendice: "Manuale SST-typst.pdf · Incontro 1 (pp. 3-4) + Appendice Figura 3.1 La lavagna del saluto (p. 28) + Life Skills p. 4",
          passiChiave: [
            "1. IL SALUTO SOSTENIBILE (SST Passo 1): Oriento il corpo + cenno della mano/capo + «Ciao!» (dice all’altro: «Ti ho visto, riconosco che ci sei»).",
            "2. AREA APERTA vs AREA PRIVATA (Johari ND · Life Skills p. 4): Condivido i miei interessi e bisogni solo al ritmo che scelgo io.",
            "3. I 3 PERMESSI SEMPRE ATTIVI IN AULA 3: Posso parlare, scrivere/disegnare, osservare o dire «Passo».",
            "4. SEGNALE DI PAUSA: Usare il cartoncino Pausa prima di andare in sovraccarico è una mossa da esperti."
          ],
          voceDelGruppo: [
            "«Vorrei conoscere persone simili a me, ma fare il primo passo mi costa fatica.» (SST p. 4)",
            "«Ho paura di dire cose strane o che i miei interessi vengano presi in giro.» (SST p. 4)",
            "«Se mi forzano a parlare davanti a tutti a sorpresa mi blocco.»"
          ]
        },
        modellamentoAB: {
          scenario: "Presentarsi al gruppo indicando una propria passione e un bisogno sensoriale (rumore/pausa).",
          disfunzionale: {
            titolo: "Scena 1 · Risposta intrusiva e invalidante (B decide al posto di A)",
            battute: [
              { ruolo: "Conduttore A", testo: "Ciao, sono Marco. Mi piacciono i giochi strategici, ma dopo venti minuti di voci sovrapposte mi viene mal di testa e ho bisogno di silenzio.", notaRegia: "Guarda il foglio, tono cauto" },
              { ruolo: "Conduttore B", testo: "Ma dai Marco, siamo qui per socializzare! Non puoi isolarti! E guardami negli occhi quando parli! Racconta subito a tutti perché vai in crisi a scuola!", notaRegia: "Tono incalzante, invade lo spazio" },
              { ruolo: "Conduttore A", testo: "Niente, lascia stare...", notaRegia: "Si irrigidisce e chiude le spalle" }
            ],
            analisiGruppo: "B ha forzato l’Area Privata e imposto un comportamento neurotipico: la batteria di A è crollata subito."
          },
          funzionale: {
            titolo: "Scena 2 · Risposta Neurodiversity-Affirming (B valida e offre scelta)",
            battute: [
              { ruolo: "Conduttore A", testo: "Ciao, sono Marco. Mi piacciono molto i giochi strategici, ma quando c’è troppo rumore dopo un po’ ho bisogno di qualche minuto di silenzio." },
              { ruolo: "Conduttore B", testo: "Grazie Marco, è utilissimo saperlo subito. Quando senti che il rumore sale, preferisci alzare il cartoncino Pausa o spostarti cinque minuti nell’angolo quieto?" },
              { ruolo: "Conduttore A", testo: "Il cartoncino Pausa sul banco per me è perfetto, grazie.", notaRegia: "Rilassa le spalle" }
            ],
            analisiGruppo: "Il bisogno espresso da A viene accolto come un’istruzione tecnica utile per organizzare il gruppo."
          }
        },
        laboratorio: [
          {
            minuti: "65-78 min",
            titolo: "1 · Costruzione dell’Avatar Sociale (Scheda S01)",
            descrizione: "Ogni ragazzo sceglie un nome/simbolo e compila individualmente interessi, qualità, facilitatori e segnali di stop su S01.",
            adattamento11_13: "Avatar illustrato con icone, fumetto o oggetto portato nello zaino.",
            adattamento14_16: "Profilo scritto o playlist di 3 brani/interessi rappresentativi e accordi di privacy."
          },
          {
            minuti: "78-92 min",
            titolo: "2 · Carte di Rivelazione a Scelta Controllata (Scheda M1-A · Life Skills Att. 6.3 & 6.17)",
            descrizione: "In coppia, ciascuno mostra solo 2 campi scelti della propria Area Aperta. Il partner chiede: «Ti va di raccontarmi di più su questo?».",
            adattamento11_13: "Scambio guidato da 3 minuti per turno con timer visivo.",
            adattamento14_16: "Riflessione sui 3 Valori personali nelle amicizie (lealtà, sincerità, rispetto dei tempi)."
          },
          {
            minuti: "92-110 min",
            titolo: "3 · Voto del Patto d’Aula e 3 Micro-Scene di Prova (Libro ChatGPT p. 14)",
            descrizione: "Validazione per consenso delle 5 regole di tutela e prova rapida da 60s del diritto di dire «Su questo passo».",
            adattamento11_13: "Simulazione con carte-semaforo sul tavolo.",
            adattamento14_16: "Discussione sulla riservatezza dentro/fuori il gruppo e tutela clinica."
          }
        ],
        missioni: {
          osservare: "Osserva in settimana un momento o un’attività in cui ti sei sentito bene e con la batteria carica.",
          provareConSupporto: "Comunica a una persona sicura (a casa o al centro) una preferenza semplice su come ti piace fare una cosa.",
          sperimentareInSicurezza: "Chiedi un piccolo adattamento pratico in un contesto sicuro e annota effetto e fatica."
        },
        schede: [
          {
            codice: "S01",
            titolo: "Il mio avatar sociale",
            sottotitolo: "Posso condividere soltanto ciò che scelgo. Un bisogno espresso ci aiuta a stare meglio.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 01 (p. 16)",
            tracciaCognitiva: ["NOTO cosa sta succedendo", "SCELGO una opzione utile", "CONTROLLO effetto e fatica"],
            campi: [
              { id: "s01_interessi", etichetta: "Mi interessa / Le mie passioni principali...", placeholder: "Videogiochi, disegno, treni, musica, animali, scienze...", tipo: "textarea" },
              { id: "s01_qualita", etichetta: "Una cosa che so fare o che mi piace di me...", placeholder: "Noto i dettagli, sono leale, so costruire, ho memoria per...", tipo: "textarea" },
              { id: "s01_aiuta", etichetta: "Quando sono con gli altri mi aiuta se...", placeholder: "Parliamo uno alla volta, so prima il programma, posso usare un fidget...", tipo: "textarea" },
              { id: "s01_difficolta", etichetta: "Se sono stanco o in difficoltà tu puoi...", placeholder: "Lasciarmi 5 minuti tranquillo, non farmi 10 domande di fila...", tipo: "textarea" },
              {
                id: "s01_segnale",
                etichetta: "Il mio segnale concordato per fare pausa o passare:",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: ["Mostro il cartoncino Pausa", "Faccio un cenno con la mano", 'Dico "Passo / Pausa"', "Scrivo sul foglio"]
              }
            ]
          },
          {
            codice: "M1-A",
            titolo: "Bussola dei Valori & Finestra di Scelta (Johari ND)",
            sottotitolo: "Decido io cosa mettere in vetrina e cosa custodire nella mia area privata.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "Adattato da Life Skills Cap. 6 (pp. 4, 6, 10) + Kassotaki Interagire Cap. 3 (p. 42) + DBT-A Handout 13 (p. 347)",
            tracciaCognitiva: ["ESPLORO i miei valori", "DECIDO cosa mostrare", "PROTEGGO la mia privacy"],
            campi: [
              {
                id: "m1a_valori",
                etichetta: "I valori che contano di più per me in un rapporto (Kassotaki Cap. 3 / DBT-A):",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  "Sincerità e chiarezza (zero doppi fini)",
                  "Rispetto dei miei tempi e dei miei silenzi",
                  "Condividere passioni comuni",
                  "Lealtà (non parlare male alle spalle)",
                  "Ridere insieme e mai di qualcuno"
                ]
              },
              { id: "m1a_aperta", etichetta: "Quadrante 1 · Area Aperta (Cosa mi fa piacere far sapere al gruppo oggi):", placeholder: "Scrivi 1 o 2 cose che scegli di condividere...", tipo: "textarea" },
              { id: "m1a_privata", etichetta: "Quadrante 3 · Area Privata Protetta (Argomenti su cui preferisco non ricevere domande):", placeholder: 'Puoi scrivere solo il titolo del tema o "Privato"...', tipo: "testo" },
              { id: "m1a_esploratore", etichetta: "Quadrante 4 · Il mio Esploratore DNA-V (Un’abilità o esperienza che mi incuriosisce provare):", placeholder: "Cosa vorrei riuscire a fare più facilmente...", tipo: "textarea" }
            ]
          }
        ]
      },
      {
        id: "u-1-2",
        codice: "Unità 1.2",
        titolo: "Consapevolezza della diagnosi, Spettro Circolare e Manuale d’Istruzioni del Cervello",
        sottotitolo: "Capire il proprio sistema operativo neurodivergente, i suoi super-vantaggi e la sua manutenzione",
        passiSST: "Incontro 1 SST (p. 3-4) + Life Skills Att. 6.11 (Costi e benefici delle qualità, p. 8) & Att. 6.13/6.15 (p. 9)",
        obiettiviOsservabili: [
          "Mappare il proprio funzionamento sugli 8 domini dello Spettro Circolare senza giudizi di valore.",
          "Individuare per una propria caratteristica sia il Beneficio/Punto di forza sia il Costo/Rischio di incastro.",
          "Formulare una frase di autovalidazione e istruzione pratica («Io funziono meglio quando...»)."
        ],
        sintesiTeorica: "Spiegare la diagnosi e la neurodivergenza tra gli 11 e i 16 anni significa superare sia la negazione difensiva sia lo stigma del «difetto». Attraverso la metafora del Sistema Operativo diverso (Linux/macOS in un mondo progettato per Windows), l’equazione di Beardon (Neurodivergenza + Ambiente = Risultato) e l’Attivazione 6.11 di Life Skills (Galleria delle qualità: costi e benefici, p. 8), i ragazzi costruiscono il proprio Manuale di Manutenzione personale.",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Introduzione dello Spettro Circolare a 8 assi (in alternativa alle etichette fuorvianti «alto/basso funzionamento»), del concetto di Monotropismo (tunnel attentivo profondo) e della scheda RPG «Character Sheet del mio Cervello» (M1-B).",
        fonti: [
          { titolo: "Life Skills-typst.pdf · Cap. 6 Att. 6.1, 6.11, 6.13, 6.15", dettaglio: "pp. 5, 8-10 (Galleria delle qualità: costi e benefici; Carta d’identità)", tipo: "WORKSPACE" },
          { titolo: "Marco Pontis · Educazione alle unicità umane", dettaglio: "pp. 135-155 (Att. 7 Muro delle unicità, Att. 19 Libro della diversità)", tipo: "WORKSPACE" },
          { titolo: "DBT-A Skills Manual · WMP Handout 10", dettaglio: "How Can We Validate Ourselves? (Autovalidazione, p. 320)", tipo: "WORKSPACE" },
          { titolo: "Spettro Circolare, Monotropismo & Equazione di Beardon", dettaglio: "Character Sheet a 8 domini e Manuale d’Istruzioni del Sistema Operativo", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 1.2 · SISTEMA OPERATIVO, RUOTA DEL PROFILO E COSTI/BENEFICI",
          riferimentoAppendice: "Life Skills-typst.pdf Att. 6.11 (p. 8) + DBT-A Handout 10 (p. 320) + Spettro Circolare A3",
          passiChiave: [
            "1. EQUAZIONE DI BEARDON: Neurodivergenza + Ambiente Giusto = Benessere · Neurodivergenza + Ambiente Ostile = Sovraccarico.",
            "2. SPETTRO CIRCOLARE (8 Spicchi): Non siamo «poco o tanto» su una riga dritta; abbiamo picchi di forza e sensibilità diverse.",
            "3. COSTI E BENEFICI (Life Skills p. 8): Ogni caratteristica (es. iperfocus, schiettezza) ha un super-vantaggio e un punto da gestire.",
            "4. AUTOVALIDAZIONE (DBT-A p. 320): «Ha senso che il mio cervello funzioni così: posso dare agli altri le istruzioni giuste»."
          ],
          voceDelGruppo: [
            '«Quando mi dicono "ma tu sembri normale" non vedono quanta fatica faccio per reggere sei ore in classe.»',
            "«Se una cosa mi appassiona posso studiarla per quattro ore, se non capisco il senso mi si spegne il cervello.»"
          ]
        },
        modellamentoAB: {
          scenario: "Spiegare a un compagno o insegnante perché si usano le cuffie antirumore o si chiede il programma in anticipo.",
          disfunzionale: {
            titolo: "Scena 1 · Vergogna e Mascheramento forzato fino al crash",
            battute: [
              { ruolo: "Conduttore B", testo: "Perché ti metti i tappi in ricreazione? Non vuoi stare con noi?" },
              { ruolo: "Conduttore A", testo: "No niente, scusa, sono io che sono sbagliato. Li tolgo subito.", notaRegia: "Toglie i tappi ma dopo 5 minuti di rimbombo si irrita e scappa via" }
            ],
            analisiGruppo: "Nascondere un bisogno sensoriale legittimo porta al sovraccarico e fa credere agli altri che ce l’abbiamo con loro."
          },
          funzionale: {
            titolo: "Scena 2 · Uso chiaro del proprio Manuale d’Istruzioni",
            battute: [
              { ruolo: "Conduttore B", testo: "Perché metti i tappi riduttori in corridoio?" },
              { ruolo: "Conduttore A", testo: "Il mio udito prende tutti i rumori insieme come dieci radio accese. Coi tappi abbasso il rimbombo di fondo, così riesco a parlare con te senza fondermi il cervello!" },
              { ruolo: "Conduttore B", testo: "Ah geniale! Allora mettiamoci vicino alla finestra che c’è meno caos." }
            ],
            analisiGruppo: "Una spiegazione pratica di 10 secondi trasforma la «stranezza» in una strategia comprensibile e rispettabile."
          }
        },
        laboratorio: [
          {
            minuti: "65-85 min",
            titolo: "1 · Compilazione del Character Sheet del Mio Cervello (Scheda M1-B)",
            descrizione: "Mappatura da 1 a 5 degli 8 domini della Ruota del Funzionamento personale.",
            adattamento11_13: "Metafora della Scheda Personaggio dei videogiochi / Pokémon / RPG.",
            adattamento14_16: "Confronto tra come funziona la mia ruota quando sono riposato vs quando sono scarico."
          },
          {
            minuti: "85-100 min",
            titolo: "2 · Bilancio Costi/Benefici e Manuale di Manutenzione (Life Skills Att. 6.11)",
            descrizione: "Individuare il vantaggio e l’incastro di una propria qualità e scrivere le 3 istruzioni di manutenzione.",
            adattamento11_13: "Scelta guidata con esempi concreti di scuola e casa.",
            adattamento14_16: "Formulazione di frasi di self-advocacy per professori e coetanei."
          },
          {
            minuti: "100-110 min",
            titolo: "3 · Il Muro delle Unicità del Gruppo (Pontis Att. 7 p. 143)",
            descrizione: "Costruzione collettiva su cartellone dei talenti e delle specificità presenti nell’Aula 3.",
            adattamento11_13: "Post-it illustrati o simbolici.",
            adattamento14_16: "Mappa delle competenze complementari del team."
          }
        ],
        missioni: {
          osservare: "Nota in settimana un momento in cui una caratteristica del tuo cervello (es. memoria, iperfocus, vista per i dettagli) ti ha aiutato.",
          provareConSupporto: "Condividi con una persona di fiducia una riga del tuo Manuale d’Istruzioni (Scheda M1-B).",
          sperimentareInSicurezza: "Usa una tua istruzione di manutenzione preventivamente prima che un ambiente rumoroso ti scarichi la batteria."
        },
        schede: [
          {
            codice: "M1-B",
            titolo: "Character Sheet del Mio Cervello & Manuale d’Istruzioni",
            sottotitolo: "Il mio sistema operativo ha punti di altissima potenza e regole precise di manutenzione.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "Spettro Circolare A3 + Life Skills Att. 6.11/6.13 (pp. 8-9) + Pontis Att. 7 (p. 143) + DBT-A Handout 10 (p. 320)",
            tracciaCognitiva: ["MAPPO i miei 8 domini", "BILANCIO costi e benefici", "SCRIVO le mie istruzioni"],
            campi: [
              { id: "m1b_iperfocus", etichetta: "1 · Potenza Iperfocus / Passioni assorbenti (Monotropismo)", placeholder: "", tipo: "scala_1_5" },
              { id: "m1b_sensori", etichetta: "2 · Sensibilità dei Radar Sensoriali (Suoni, Luci, Odori, Tessuti)", placeholder: "", tipo: "scala_1_5" },
              { id: "m1b_preavviso", etichetta: "3 · Bisogno di Preavviso e Chiarezza (Quanto mi pesano i cambi improvvisi)", placeholder: "", tipo: "scala_1_5" },
              { id: "m1b_stimming", etichetta: "4 · Bisogno di Movimento / Stimming per concentrarmi e regolarmi", placeholder: "", tipo: "scala_1_5" },
              { id: "m1b_beneficio", etichetta: "Una mia caratteristica forte → Quando mi dà un SUPER-VANTAGGIO (Life Skills Att. 6.11):", placeholder: "Es. Noto subito se qualcosa è fuori posto / Sono super sincero...", tipo: "textarea" },
              { id: "m1b_costo", etichetta: "La stessa caratteristica → Quando rischia di INCASTRARMI se non faccio attenzione:", placeholder: "Es. Se cambiano programma vado in blocco / Se dico tutto senza filtro qualcuno si offende...", tipo: "textarea" },
              { id: "m1b_manuale", etichetta: "La mia frase pronta di Istruzione d’Uso («Io funziono meglio quando...»):", placeholder: "Es. Io funziono meglio quando mi dite una cosa alla volta / quando posso tenere le cuffie...", tipo: "textarea" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "mod-2",
    numero: "MODULO 02",
    titolo: "Comunicazione Verbale, Non Verbale e Digitale",
    coloreCategoria: "#b07a20",
    descrizioneBreve: "Sguardo sostenibile, Mixer di tono e volume, postura/prossemica, doppi sensi, ironia vs sarcasmo e autopsia delle chat.",
    unita: [
      {
        id: "u-2-1",
        codice: "Unità 2.1",
        titolo: "Sguardo sostenibile, tono, volume, postura e prossemica",
        sottotitolo: "Leggere i sottotitoli del corpo altrui e usare un ascolto comodo per il proprio sistema sensoriale",
        passiSST: "Passo SST 1 (Aspetti non verbali del saluto, p. 6) + Passo SST 2 / Abilità 2: L’Ascolto (pp. 6-8 · Fig. 3.2 p. 29)",
        obiettiviOsservabili: [
          "Sperimentare una modalità di ascolto sostenibile (Triangolo fronte/naso o dichiarazione esplicita «Ti ascolto mentre...»).",
          "Modulare il volume (1-5) e riconoscere almeno 3 intenzioni diverse dal tono di voce (Doppiatore del Tono).",
          "Leggere la direzione dei piedi e delle spalle per capire se un interlocutore è aperto o sta chiudendo."
        ],
        sintesiTeorica: "Partendo dai capitoli 1, 3, 4, 5, 6, 7 di Kassotaki (La comunicazione non verbale) e dal Passo 2 del Manuale SST (L’Ascolto, pp. 6-8, Fig. 3.2), smontiamo il mito neurotipico per cui «chi non guarda fisso negli occhi non ascolta». Come riporta La voce del gruppo in SST (p. 7), molti ragazzi ascoltano meglio guardando altrove: insegniamo quindi a dichiararlo apertamente o a usare il Triangolo di Sicurezza, e ad allenare l’orecchio al tono vocale e alla bolla prossemica (Regola del Braccio).",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Sostituzione dell’obbligo di contatto oculare con il protocollo «Sguardo Sostenibile & Ascolto Dichiarato» + creazione del laboratorio «Il Doppiatore del Tono» e della Scheda M2-A.",
        fonti: [
          { titolo: "Kassotaki · La comunicazione non verbale", dettaglio: "Cap. 1 Sguardo (p. 17), Cap. 3-4 Tono e Volume (pp. 38-48), Cap. 6-7 Postura e Spazio (pp. 70-80)", tipo: "WORKSPACE" },
          { titolo: "Manuale SST-typst.pdf · Passo 2 / Abilità 2: L’Ascolto", dettaglio: "pp. 6-8 + Appendice Fig. 3.2 La lavagna dell’ascolto (p. 29)", tipo: "WORKSPACE" },
          { titolo: "Life Skills-typst.pdf · Cap. 8 Empatia", dettaglio: "Att. 8.4 Leggere con l’orecchio interiore (p. 27) & Att. 8.10 Capirsi col corpo (p. 29)", tipo: "WORKSPACE" },
          { titolo: "Programmazione Aula.md · Clip Era Glaciale", dettaglio: "Osservazione del non verbale puro senza parlato", tipo: "WORKSPACE" },
          { titolo: "Sguardo Sostenibile & Laboratorio Doppiatore del Tono", dettaglio: "Scheda M2-A (Mixer Vocale e Bussola dei Piedi)", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 2.1 · L’ASCOLTO SOSTENIBILE, IL MIXER DELLA VOCE E LA BOLLA",
          riferimentoAppendice: "Manuale SST-typst.pdf · Appendice Figura 3.2 La lavagna dell’ascolto (p. 29) + Kassotaki CNV Cap. 3, 4, 7",
          passiChiave: [
            "1. PASSI DELL’ASCOLTO SOSTENIBILE (SST Fig. 3.2 Adattata): Oriento il busto + Sguardo sul Triangolo (fronte/naso/spalla) oppure dichiaro «Ti ascolto anche se guardo il foglio».",
            "2. RESTO IN SILENZIO mentre l’altro finisce la frase e faccio un cenno («Mh-mh / Capito») o una domanda.",
            "3. MIXER VOCALE (Kassotaki CNV 3-4): Volume 1-5 calibrato sulla stanza + Tono (stesse parole + tono diverso = messaggio opposto!).",
            "4. REGOLA DEL BRACCIO (~80 cm) & BUSSOLA DEI PIEDI: Se i piedi dell’altro puntano verso la porta, vuole andare via."
          ],
          voceDelGruppo: [
            "«Per capire bene quello che mi dicono devo chiudere gli occhi o guardare per terra, ma gli altri si offendono.» (SST p. 7)",
            "«Quando parlo di una cosa che mi entusiasma non mi accorgo che il mio volume sale a 5.»"
          ]
        },
        modellamentoAB: {
          scenario: "Raccontare un episodio successo a scuola rispettando lo spazio personale e rendendo visibile l’ascolto.",
          disfunzionale: {
            titolo: "Scena 1 · Volume 5 a 20 cm dal viso + Ascolto muto girato di spalle",
            battute: [
              { ruolo: "Conduttore A", testo: "NON CI CREDI COSA È SUCCESSO OGGI IN PALESTRA!!", notaRegia: "Volume 5, a 20 cm dalla faccia di B" },
              { ruolo: "Conduttore B", testo: "...", notaRegia: "Fa due passi indietro, si gira di schiena e fissa il muro senza dire nulla" },
              { ruolo: "Conduttore A", testo: "MA MI STAI IGNORANDO?!", notaRegia: "Lo insegue invadendo ancora la bolla" }
            ],
            analisiGruppo: "A ha invaso la bolla prossemica con volume da stadio; B non ha dato alcun segnale né verbale né corporeo di ascolto."
          },
          funzionale: {
            titolo: "Scena 2 · Distanza di un braccio, Volume 3 e Ascolto Dichiarato",
            battute: [
              { ruolo: "Conduttore A", testo: "Ehi B, oggi in palestra è successa una scena assurda.", notaRegia: "A un braccio di distanza, volume 3" },
              { ruolo: "Conduttore B", testo: "Vai, racconta! Guarda, intanto muovo il tangle e guardo il banco così mi concentro meglio, ma ti ascolto tutto.", notaRegia: "Busto orientato verso A" },
              { ruolo: "Conduttore A", testo: "Grande. Praticamente è entrato un gatto nello spogliatoio..." },
              { ruolo: "Conduttore B", testo: "Ma dai! E come l’avete fatto uscire?", notaRegia: "Annuisce e fa domanda collegata" }
            ],
            analisiGruppo: "Dichiarare il proprio stile di ascolto toglie ogni fraintendimento e permette a entrambi di stare comodi."
          }
        },
        laboratorio: [
          {
            minuti: "65-85 min",
            titolo: "1 · Il Doppiatore del Tono (Scheda M2-A · Kassotaki CNV Cap. 3-4)",
            descrizione: "Pescare una frase neutra («Bel lavoro», «Ci vediamo domani») e doppiarla con 4 carte-tono diverse: il gruppo decodifica il sottotitolo.",
            adattamento11_13: "Gioco del regista e del doppiatore a coppie.",
            adattamento14_16: "Focus sulle sfumature tra tono annoiato, tono di fretta e tono passivo-aggressivo."
          },
          {
            minuti: "85-100 min",
            titolo: "2 · La Bussola dei Piedi e la Bolla del Braccio (Kassotaki CNV Cap. 6-7)",
            descrizione: "Prove fisiche in piedi a coppie per riconoscere il cerchio aperto (a V) vs il corpo che chiede di chiudere.",
            adattamento11_13: "Misurazione concreta con la lunghezza del braccio.",
            adattamento14_16: "Lettura del non verbale nei corridoi scolastici e alle fermate del bus."
          },
          {
            minuti: "100-110 min",
            titolo: "3 · Scelta della propria Frase di Ascolto Sostenibile",
            descrizione: "Ciascuno appunta su M2-A la propria formula personale per ascoltare senza fatica visiva.",
            adattamento11_13: "Scelta tra 4 opzioni illustrate.",
            adattamento14_16: "Personalizzazione per interrogazioni, colloqui coi prof e chiacchiere tra amici."
          }
        ],
        missioni: {
          osservare: "Osserva in settimana (dal vivo o in una serie) la direzione dei piedi e delle spalle di due persone che parlano.",
          provareConSupporto: "Usa una volta la tua modalità di Ascolto Sostenibile (cenno, Triangolo o frase dichiarata) con una persona sicura.",
          sperimentareInSicurezza: "Controlla il cursore del tuo Volume (1-5) quando entri in un luogo silenzioso o quando parli di una tua passione."
        },
        schede: [
          {
            codice: "M2-A",
            titolo: "Mixer Vocale, Sguardo Sostenibile & Bolla Prossemica",
            sottotitolo: "Ascoltare bene non significa fissare negli occhi: significa far arrivare chiaro il segnale di presenza.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "Adattato da Kassotaki CNV Cap. 1, 3, 4, 6, 7 (pp. 17-85) + Manuale SST Passo 2 Fig. 3.2 (p. 29)",
            tracciaCognitiva: ["LEGGGO postura e piedi", "REGOLO tono e volume", "DICHIARO come ascolto"],
            campi: [
              {
                id: "m2a_ascolto",
                etichetta: "La mia strategia preferita di Ascolto Sostenibile:",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  "Guardo il Triangolo di Sicurezza (ponte del naso / sopracciglia / spalla)",
                  'Guardo 2 secondi all’inizio e poi guardo il foglio annuendo ("Mh-mh, capito")',
                  'Dico in anticipo: "Ti ascolto benissimo anche mentre disegno o uso il fidget"'
                ]
              },
              { id: "m2a_volume", etichetta: "In quali situazioni il mio Volume (1-5) sale o scende senza che me ne accorga?", placeholder: "Es. Sale a 4-5 quando parlo di videogiochi / Scende a 1 quando sono in ansia...", tipo: "textarea" },
              { id: "m2a_doppiatore", etichetta: "Laboratorio Doppiatore: cosa cambia se qualcuno dice «Ok, va bene» con tono caldo vs tono secco?", placeholder: "Con tono caldo vuol dire... Con tono secco/sbuffando vuol dire...", tipo: "textarea" },
              { id: "m2a_piedi", etichetta: "Due segnali del corpo che mi fanno capire che l’altro ha fretta o vuole chiudere:", placeholder: "Es. I suoi piedi puntano verso la porta, guarda il telefono/orologio, fa mezzo passo indietro...", tipo: "textarea" }
            ]
          }
        ]
      },
      {
        id: "u-2-2",
        codice: "Unità 2.2",
        titolo: "Metafore, doppi sensi, ironia, sarcasmo e comunicazione digitale",
        sottotitolo: "Decodificare il linguaggio non letterale e gestire le chat senza ansia da spunte blu",
        passiSST: "Libro ChatGPT Incontro 05 (Comunicazione digitale, p. 29) & Incontro 08 (Umorismo, ironia e sarcasmo, p. 41) + Pontis pp. 102-134",
        obiettiviOsservabili: [
          "Distinguere un modo di dire figurato, una battuta ironica (ridere CON) e una frecciatina sarcastica (ridere DI).",
          "Usare la domanda diretta di chiarimento («Lo dici sul serio o stai scherzando?») senza sentirsi in difetto.",
          "Applicare la regola delle chat su tempi di risposta, limite di messaggi consecutivi e consenso prima di inoltrare."
        ],
        sintesiTeorica: "Unendo il ricchissimo capitolo di Marco Pontis su Metafore, doppi sensi e modi di dire (pp. 102-134, con i 3 repertori didattici pronti alle pp. 127-134) con gli Incontri 05 e 08 di Libro ChatGPT (Schede S05 e S08) e le regole web di Bambine Ribelli (p. 128) e Cosa mi succede (p. 51), forniamo ai ragazzi gli strumenti per non restare intrappolati né nei doppi sensi verbali né nei fraintendimenti delle chat scritte.",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Protocollo «Autopsia di una Chat» (gestione delle spunte blu / visualizzato senza risposta, regola anti-flooding max 2 messaggi, richiesta permesso per vocali lunghi).",
        fonti: [
          { titolo: "Libro ChatGPT · Incontro 05 (S05) & Incontro 08 (S08)", dettaglio: "pp. 29-32 (Comunicazione digitale) e pp. 41-44 (Umorismo, ironia e sarcasmo)", tipo: "WORKSPACE" },
          { titolo: "Marco Pontis · Metafore, doppi sensi e modi di dire", dettaglio: "Attività 1-23 (pp. 102-126) + Repertori pronti di metafore, doppi sensi e modi di dire (pp. 127-134)", tipo: "WORKSPACE" },
          { titolo: "Guida per bambine ribelli & Cosa mi succede (Ragazzi)", dettaglio: "Web, istruzioni per l’uso (p. 128) e Sicurezza online (p. 51)", tipo: "WORKSPACE" },
          { titolo: "Protocollo Autopsia di una Chat & Igiene delle Spunte Blu", dettaglio: "Decodifica dei messaggi privi di prosodia vocale", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 2.2 · MODI DI DIRE, IRONIA vs SARCASMO E LEGGI DELLE CHAT",
          riferimentoAppendice: "Libro ChatGPT Incontri 05 e 08 (pp. 29, 41) + Marco Pontis Repertori (pp. 127-134)",
          passiChiave: [
            "1. METAFORA / MODO DI DIRE (Pontis p. 127): Immagine figurata («Cadere dalle nuvole» = Essere sorpreso).",
            "2. IRONIA (Si ride INSIEME) vs SARCASMO (Si ride CONTRO qualcuno per pungerlo).",
            "3. DOMANDA DI CHIAREZZA: Non devo indovinare la mente! Posso sempre chiedere: «Lo dici sul serio o per scherzo?».",
            "4. REGOLE CHAT (S05): Visualizzato ≠ Ti odio · Max 2 messaggi poi aspetto · Mai inoltrare foto/screenshot senza consenso."
          ],
          voceDelGruppo: [
            "«Spesso mi arrabbio perché non capisco se gli altri scherzano o mi prendono in giro.» (SST p. 15)",
            "«Quando vedo le spunte blu e non mi rispondono subito penso di aver fatto qualcosa di grave.»"
          ]
        },
        modellamentoAB: {
          scenario: "Parte 1: Battuta ambigua dopo un piccolo imprevisto · Parte 2: Messaggio visualizzato e non risposto in chat.",
          disfunzionale: {
            titolo: "Scena 1 · Sarcasmo pungente + Tempesta di 10 messaggi in chat",
            battute: [
              { ruolo: "Conduttore A", testo: "Complimenti, che fenomeno! Sai almeno tenere in mano una penna?", notaRegia: "B ha appena fatto cadere l’astuccio; A ride di lui" },
              { ruolo: "Conduttore B", testo: "Non fa ridere.", notaRegia: "Si chiude" },
              { ruolo: "Conduttore A", testo: "Oh ma quanto sei pesante, stavo scherzando! E comunque perché ieri su WhatsApp hai visualizzato alle 17:02 e alle 17:05 ti ho scritto 8 punti interrogativi?!" }
            ],
            analisiGruppo: "Nascondere un’offesa dietro «stavo scherzando» e tempestare di messaggi chi non risponde subito distrugge la sicurezza."
          },
          funzionale: {
            titolo: "Scena 2 · Domanda di chiarimento, Riparazione rapida e Messaggio chiaro",
            battute: [
              { ruolo: "Conduttore A", testo: "Ehi, oggi la gravità tira forte in quest’aula!", notaRegia: "Quando cade l’astuccio" },
              { ruolo: "Conduttore B", testo: "Scusa A, lo dici per prendermi in giro o per battuta?" },
              { ruolo: "Conduttore A", testo: "Era una battuta sulla caduta, ma vedo che ti ha dato fastidio: scusa, mi fermo subito e ti aiuto a raccogliere. Per domani: ti ho scritto un messaggio, rispondimi pure stasera quando finisci basket!" }
            ],
            analisiGruppo: "B ha chiesto chiarimento invece di esplodere; A ha messo l’impatto davanti all’intenzione e ha lasciato tempo in chat."
          }
        },
        laboratorio: [
          {
            minuti: "65-85 min",
            titolo: "1 · Quiz di Metafore, Doppi Sensi e Semaforo dell’Umorismo (Pontis pp. 127-134 + Scheda S08)",
            descrizione: "Pescare carte dai repertori di Pontis e da 6 vignette adolescenti: tradurre il senso letterale vs figurato e compilare S08.",
            adattamento11_13: "Carte illustrate con modi di dire e doppi sensi frequenti a scuola.",
            adattamento14_16: "Analisi di meme, ironia di gruppo e confine tra battuta complice e frecciatina tossica."
          },
          {
            minuti: "85-110 min",
            titolo: "2 · Autopsia di 3 Chat su Carta (Scheda S05 · Libro ChatGPT p. 32)",
            descrizione: "Analizzare 3 screenshot cartacei fittizi (risposta corta «Ok», ironia senza tono, richiesta di inoltrare foto altrui) e riscrivere il messaggio.",
            adattamento11_13: "Regola delle 3 domande prima di premere invio (Destinatario · Consenso · Dati).",
            adattamento14_16: "Gestione dei gruppi classe WhatsApp/Discord, vocali lunghi e ansia da visualizzato."
          }
        ],
        missioni: {
          osservare: "Individua in settimana un modo di dire o una battuta ironica e nota la differenza tra parole letterali e intenzione.",
          provareConSupporto: "Se una frase dal vivo o in chat ti sembra poco chiara, usa la domanda: «Intendi sul serio o per scherzo?».",
          sperimentareInSicurezza: "Prima di inviare un messaggio importante o quando vedi le spunte blu, applica il check S05 e attendi senza mandare solleciti."
        },
        schede: [
          {
            codice: "S08",
            titolo: "Si ride con me? Ironia, sarcasmo e modi di dire",
            sottotitolo: "Non devo ridere per forza per dimostrare che appartengo al gruppo.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 08 (p. 44) + Repertori Marco Pontis (pp. 127-134)",
            tracciaCognitiva: ["NOTO cosa sta succedendo", "SCELGO una opzione utile", "CONTROLLO effetto e fatica"],
            campi: [
              { id: "s08_letterale", etichetta: "Che cosa dice la frase letteralmente (parola per parola)?", placeholder: 'Es. "Che precisione!" / "Hai le mani bucate"...', tipo: "testo" },
              { id: "s08_intenzione", etichetta: "Che cosa potrebbe voler dire davvero in quel contesto?", placeholder: "Significato figurato o ironico...", tipo: "textarea" },
              { id: "s08_impatto", etichetta: "A chi fa piacere e a chi può dare fastidio? (Si ride CON tutti o CONTRO qualcuno?)", placeholder: "Analisi dell’impatto...", tipo: "textarea" },
              {
                id: "s08_risposta",
                etichetta: "Se ho un dubbio o se la battuta non mi piace, posso dire:",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  "«Lo dici sul serio o stai scherzando?»",
                  "«Questa battuta su di me non mi fa ridere, fermiamoci qui.»",
                  "«Era ironia, ma vedo che non ti è piaciuta: scusa, mi fermo.»"
                ]
              }
            ]
          },
          {
            codice: "S05",
            titolo: "Prima di inviare · Autopsia di una chat",
            sottotitolo: "Un messaggio letto (spunte blu) non è una promessa di risposta immediata.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 05 (p. 32) + Bambine Ribelli (p. 128) + Cosa mi succede (p. 51)",
            tracciaCognitiva: ["DESTINATARIO a chi arriva?", "CONSENSO posso condividerlo?", "DATI serve davvero?"],
            campi: [
              { id: "s05_fatti", etichetta: "Che cosa dice davvero il messaggio scritto?", placeholder: "Solo le parole scritte, senza indovinare rabbia...", tipo: "textarea" },
              { id: "s05_manca", etichetta: "Quali informazioni mancano sul tono (perché non vedo il viso e non sento la voce)?", placeholder: "Non so se è di fretta, stanco o tranquillo...", tipo: "textarea" },
              { id: "s05_richiesta", etichetta: "La mia risposta o richiesta chiara (max 2 messaggi, poi aspetto):", placeholder: "Scrivi il tuo messaggio chiaro...", tipo: "textarea" },
              {
                id: "s05_check",
                etichetta: "Controllo di sicurezza prima di premere INVIO:",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  "Ho controllato il destinatario (privato vs gruppo)",
                  "Non sto inoltrando screenshot, foto o segreti altrui senza consenso",
                  "Non sto mandando 10 messaggi di fila per l’ansia delle spunte blu"
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "mod-3",
    numero: "MODULO 03",
    titolo: "Abilità di Conversazione",
    coloreCategoria: "#488055",
    descrizioneBreve: "Avviare una conversazione (le 3 Porte SST), entrare in un gruppo, reciprocità coi 3 Mattoncini, Trailer da 30 secondi e chiusura in 4 passi.",
    unita: [
      {
        id: "u-3-1",
        codice: "Unità 3.1",
        titolo: "Avviare una conversazione ed entrare in un gruppo",
        sottotitolo: "Controllare il semaforo del timing, scegliere una delle 3 Porte SST e agganciarsi al vagone",
        passiSST: "Passo SST 6 / Abilità 4: Iniziare la conversazione (pp. 11-12 · Fig. 3.4 p. 30) + Passo SST 14 / Abilità 8: Inserirsi nelle conversazioni (pp. 24-25 · Fig. 3.10 p. 34)",
        obiettiviOsservabili: [
          "Verificare i segnali di disponibilità (Semaforo Verde vs Rosso) prima di avvicinarsi a una persona o a un gruppo.",
          "Avviare una conversazione a due usando una delle 3 Porte SST (Domanda · Informazione · Commento/Opinione).",
          "Inserirsi in un gruppo ascoltando per 10 secondi il tema in corso e intervenendo sullo stesso argomento."
        ],
        sintesiTeorica: "Come mostrano il Manuale SST (Abilità 4 pp. 11-12 e Abilità 8 pp. 24-25), l’Incontro 04 di Libro ChatGPT (p. 25) e i capitoli 4, 8, 10 di Kassotaki (Interagire con gli altri), avviare o entrare in una conversazione non è un salto nel buio se scomponiamo l’azione in passi osservabili: prima leggo il timing (la persona è libera o è al telefono/di fretta?), poi scelgo una Porta d’ingresso agganciata al contesto condiviso.",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Sintesi operativa nella Scheda M3-A («Il Radar d’Ingresso e le 3 Porte SST») con la metafora ferroviaria «Aggancia il vagone senza far deragliare il treno».",
        fonti: [
          { titolo: "Manuale SST-typst.pdf · Passo 6 (Abilità 4) & Passo 14 (Abilità 8)", dettaglio: "pp. 11-12, 24-25 + Appendice Fig. 3.4 (p. 30) e Fig. 3.10 (p. 34)", tipo: "WORKSPACE" },
          { titolo: "Libro ChatGPT · Incontro 04", dettaglio: "pp. 25-28 (Entrare e uscire dalle conversazioni)", tipo: "WORKSPACE" },
          { titolo: "Kassotaki · Interagire con gli altri & Far parte di un gruppo", dettaglio: "Interagire Cap. 4, 8, 10 (pp. 55, 105, 129) + In Gruppo Cap. 1-2 (pp. 15, 26)", tipo: "WORKSPACE" },
          { titolo: "Scheda M3-A · Radar d’Ingresso e Metafora del Vagone", dettaglio: "Integrazione visuale dei 3 canali SST + PEERS®", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 3.1 · LE 3 PORTE PER INIZIARE E I 3 PASSI PER ENTRARE IN GRUPPO",
          riferimentoAppendice: "Manuale SST-typst.pdf · Appendice Figura 3.4 (p. 30) & Figura 3.10 (p. 34)",
          passiChiave: [
            "1. CONTROLLO IL TIMING (SST p. 13): È libero (Verde) o è al telefono / di fretta / in discorso privato (Rosso → uso il Piano B)?",
            "2. LE 3 PORTE PER INIZIARE A DUE (SST p. 12 · Fig. 3.4): Porta Domanda · Porta Informazione · Porta Opinione/Commento positivo.",
            "3. INSERIRSI IN UN GRUPPO (SST pp. 24-25): 1) Ascolto 10s il tema → 2) Aspetto una pausa → 3) Faccio una domanda/commento sullo STESSO tema."
          ],
          voceDelGruppo: [
            "«In gruppo cerco di agganciarmi all’argomento per trovare un terreno agibile.» (SST p. 13)",
            "«Non intervengo mai al momento giusto nelle conversazioni oppure cambio discorso di colpo.» (SST p. 26)"
          ]
        },
        modellamentoAB: {
          scenario: "Due compagni stanno parlando della gita scolastica o di una serie TV; A vuole entrare nella conversazione.",
          disfunzionale: {
            titolo: "Scena 1 · Entrata a gamba tesa cambiando argomento a metà frase",
            battute: [
              { ruolo: "Conduttore B", testo: "Secondo me l’ultimo episodio di Stranger Things è stato..." },
              { ruolo: "Conduttore A", testo: "OH MA SAPETE QUANTE SPECIE DI SQUALI ESISTONO NEL PACIFICO?!", notaRegia: "Si mette in mezzo interrompendo B" },
              { ruolo: "Conduttore B", testo: "Eh? Stavamo parlando d’altro...", notaRegia: "Perplesso" }
            ],
            analisiGruppo: "Interrompere e dirottare subito il discorso sul proprio tema fa sentire gli altri non ascoltati."
          },
          funzionale: {
            titolo: "Scena 2 · Ascolto 10 secondi, Pausa e Aggancio al vagone (SST Abilità 8)",
            battute: [
              { ruolo: "Conduttore B", testo: "Secondo me l’ultimo episodio di Stranger Things è stato pazzesco." },
              { ruolo: "Conduttore A", testo: "Ciao! Scusate, posso unirmi? Anch’io l’ho visto ieri sera, la scena finale mi ha lasciato a bocca aperta!", notaRegia: "Aspetta la pausa dopo essersi avvicinato a un braccio" },
              { ruolo: "Conduttore B", testo: "Vero?! Secondo te cosa succede nella prossima stagione?" }
            ],
            analisiGruppo: "Ascoltare per 10 secondi permette di capire a quale vagone agganciarsi."
          }
        },
        laboratorio: [
          {
            minuti: "65-82 min",
            titolo: "1 · Semaforo dei Contesti e Scelta della Porta SST (Scheda M3-A)",
            descrizione: "Valutare 6 scenari scolastici/ricreativi con le palette Verde/Giallo/Rosso e formulare la frase d’apertura con una delle 3 Porte SST.",
            adattamento11_13: "Scenari in cortile, mensa e attività sportiva.",
            adattamento14_16: "Scenari in corridoio superiori, fumetteria, Discord e feste."
          },
          {
            minuti: "82-110 min",
            titolo: "2 · Palestra «Aggancia il Vagone» in Terzetti (SST Abilità 8 p. 25)",
            descrizione: "Due avviano un dialogo su un tema pescato; il terzo ascolta 10 secondi, attende la pausa ed entra sullo stesso tema.",
            adattamento11_13: "Chi non vuole recitare fa il «Segnalatore di Pausa» alzando il cartellino verde.",
            adattamento14_16: "Rotazione rapida dei ruoli con temi anche lontani dal proprio interesse primario."
          }
        ],
        missioni: {
          osservare: "Osserva in settimana come un coetaneo avvia una chiacchierata o entra in un gruppetto: quale delle 3 Porte ha usato?",
          provareConSupporto: "Avvia un breve scambio con una persona sicura usando una Porta a scelta (Domanda, Informazione o Commento positivo).",
          sperimentareInSicurezza: "Inserisciti in una conversazione tra pari ascoltando prima il tema per 10 secondi e agganciandoti allo stesso argomento."
        },
        schede: [
          {
            codice: "M3-A",
            titolo: "Radar d’Ingresso & Le 3 Porte di Avvio (SST 4 & 8)",
            sottotitolo: "Prima guardo il semaforo del contesto, poi scelgo la porta giusta per entrare.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "Adattato da Manuale SST Passi 6 e 14 (pp. 11-12, 24-25 · Fig. 3.4 e 3.10) + Kassotaki Interagire Cap. 4, 8, 10",
            tracciaCognitiva: ["CONTROLLO il semaforo", "ASCOLTO 10 secondi", "AGGANCIO il vagone"],
            campi: [
              {
                id: "m3a_porta",
                etichetta: "Quale delle 3 Porte SST mi viene più naturale usare per iniziare a parlare con qualcuno?",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  'Porta 1 · Domanda sul contesto ("Sai che pagina c’era per oggi?")',
                  'Porta 2 · Informazione utile ("Hanno detto che oggi cambiamo aula")',
                  'Porta 3 · Commento positivo o opinione ("Bellissimo quel portachiavi di...")'
                ]
              },
              { id: "m3a_frase", etichetta: "La mia frase pronta di apertura per questa settimana:", placeholder: "Scrivi la frase che vuoi tenere pronta...", tipo: "textarea" },
              { id: "m3a_vagone", etichetta: "I 3 passi per entrare in un gruppo senza cambiare subito discorso (SST p. 24):", placeholder: "1. Ascolto il tema · 2. Aspetto una pausa · 3. Dico qualcosa sullo stesso tema...", tipo: "textarea" },
              { id: "m3a_pianob", etichetta: "Se vedo che il semaforo è ROSSO (sono occupati o parlano in privato), il mio Piano B è:", placeholder: "Es. Vado a prendere l’acqua, leggo il mio fumetto, parlo con un altro compagno...", tipo: "textarea" }
            ]
          }
        ]
      },
      {
        id: "u-3-2",
        codice: "Unità 3.2",
        titolo: "Mantenere la conversazione, reciprocità e «Trailer da 30 secondi»",
        sottotitolo: "Costruire lo scambio coi 3 Mattoncini ed evitare sia l’interrogatorio sia il monologo infinito",
        passiSST: "Passo SST 7 / Abilità 4: Mantenere viva la conversazione (pp. 12-14 · Fig. 3.4 p. 30)",
        obiettiviOsservabili: [
          "Alternare in uno scambio di 3 minuti i 3 Mattoncini della reciprocità (Condivido · Mi collego · Chiedo).",
          "Presentare una propria passione usando la tecnica del «Trailer da 30 secondi» prima di verificare l’interesse altrui.",
          "Individuare almeno un punto o interesse in comune con il partner di conversazione (Kassotaki Cap. 7)."
        ],
        sintesiTeorica: "Mantenere viva una conversazione è come costruire una torre a due mani (Libro ChatGPT Incontro 02, pp. 17-20; Manuale SST p. 12). Se faccio solo domande chiuse diventa un interrogatorio; se parlo solo io per 10 minuti del mio interesse speciale senza pause diventa una conferenza. Con i Gettoni a 3 Colori e la regola del Trailer da 30 secondi valorizziamo le passioni profonde dei ragazzi insegnando a verificare se l’interlocutore «compra il biglietto».",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Tecnica neurodiversity-affirming del «Trailer Cinematografico da 30 Secondi» (invece di vietare l’info-dumping, insegniamo a lanciare un’anteprima appassionante di 30s e leggere se l’altro fa domande per vedere il film completo).",
        fonti: [
          { titolo: "Libro ChatGPT · Incontro 02 & Scheda S02", dettaglio: "pp. 17-20 (Conversare è uno scambio)", tipo: "WORKSPACE" },
          { titolo: "Manuale SST-typst.pdf · Passo 7 (Mantenere la conversazione)", dettaglio: "pp. 12-14 + Appendice Fig. 3.4 (p. 30)", tipo: "WORKSPACE" },
          { titolo: "Kassotaki · Interagire con gli altri", dettaglio: "Cap. 6 Conoscersi meglio (p. 80) & Cap. 7 Abbiamo qualcosa in comune (p. 92)", tipo: "WORKSPACE" },
          { titolo: "Marco Pontis · Comunicazione Sociale", dettaglio: "Att. 4 L’intervista (p. 73) & Att. 10 Carte della conversazione (p. 79)", tipo: "WORKSPACE" },
          { titolo: "Regola del Trailer da 30 Secondi & Gettoni a 3 Colori", dettaglio: "Gestione positiva del monotropismo nello scambio", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 3.2 · I 3 MATTONCINI DELLO SCAMBIO E IL TRAILER DA 30 SECONDI",
          riferimentoAppendice: "Manuale SST-typst.pdf · Appendice Figura 3.4 (p. 30) + Libro ChatGPT Scheda S02 (p. 20)",
          passiChiave: [
            "1. I 3 MATTONCINI (S02): [BLU: Condivido qualcosa di me] + [VERDE: Mi collego/commento] + [GIALLO: Faccio una domanda collegata].",
            "2. NIENTE INTERROGATORIO: Non metto mai 3 mattoncini Gialli di fila senza raccontare nulla di me.",
            "3. IL TRAILER DA 30 SECONDI: Racconto la mia passione in 30 secondi → Mi fermo → Se l’altro fa domande (compra il biglietto) continuo, altrimenti cerco un ponte comune!"
          ],
          voceDelGruppo: [
            "«Se l’argomento mi prende, rischio di non fermarmi più e di enfatizzare troppo i miei interessi.» (SST p. 13)",
            "«A volte non realizzo chi debba mantenere viva la conversazione: io o l’altro?» (SST p. 13)"
          ]
        },
        modellamentoAB: {
          scenario: "Chiacchierare con un compagno delle proprie passioni del tempo libero.",
          disfunzionale: {
            titolo: "Scena 1 · Monologo di 3 minuti senza pause (Film integrale forzato)",
            battute: [
              { ruolo: "Conduttore A", testo: "Ieri ho riorganizzato tutte le 450 carte del mio mazzo: allora la prima carta ha 180 punti attacco ma richiede due energie fuoco, la seconda invece è uscita nell’espansione del 2021...", notaRegia: "Parla velocissimo senza mai guardare se B segue" },
              { ruolo: "Conduttore B", testo: "Ah... io veramente non ci gioco...", notaRegia: "Cerca di inserirsi ma A non si ferma" },
              { ruolo: "Conduttore A", testo: "...aspetta che ti dico le altre 40 carte!!" }
            ],
            analisiGruppo: "A ha proiettato il film da 3 ore senza controllare se B aveva il biglietto."
          },
          funzionale: {
            titolo: "Scena 2 · Trailer da 30 secondi + Passaggio di palla coi 3 Mattoncini",
            battute: [
              { ruolo: "Conduttore A", testo: "Nel weekend ho sistemato il mio mazzo da torneo: il bello è che devi calcolare le mosse tre turni prima come negli scacchi! Tu giochi a qualche gioco di carte o preferisci i videogiochi?", notaRegia: "Mattoncino Blu (Trailer 20s) + Mattoncino Giallo (Domanda)" },
              { ruolo: "Conduttore B", testo: "Le carte le conosco poco, però mi piacciono tantissimo gli strategici al PC!", notaRegia: "Mattoncino Verde + Blu" },
              { ruolo: "Conduttore A", testo: "Ah grande! Allora abbiamo in comune i giochi di strategia! Qual è il tuo preferito?", notaRegia: "Ponte sul terreno comune (Kassotaki Cap. 7)" }
            ],
            analisiGruppo: "Col Trailer da 30 secondi e la domanda finale, A e B hanno trovato subito il ponte comune («strategia»)."
          }
        },
        laboratorio: [
          {
            minuti: "65-85 min",
            titolo: "1 · La Torre dei Gettoni Blu-Verde-Giallo (Libro ChatGPT p. 18 + Scheda S02)",
            descrizione: "A coppie, costruire una torre fisica di mattoncini/gettoni mettendo un pezzo Blu quando si condivide, Verde quando ci si collega e Giallo quando si fa una domanda.",
            adattamento11_13: "Obiettivo: torre da 6 pezzi equilibrata in 3 minuti.",
            adattamento14_16: "Obiettivo: scoprire 2 cose non ovvie che la coppia ha in comune (Kassotaki Cap. 7)."
          },
          {
            minuti: "85-110 min",
            titolo: "2 · Sfida del «Trailer da 30 Secondi» col Timer",
            descrizione: "Raccontare la propria passione in 30 secondi esatti e passare la parola con una domanda-ponte.",
            adattamento11_13: "Uso del timer visivo della WebApp con segnale morbido a 25 secondi.",
            adattamento14_16: "Allenamento a leggere i 3 segnali che l’interlocutore ha comprato (o non ha comprato) il biglietto."
          }
        ],
        missioni: {
          osservare: "Ascolta una conversazione tra due persone e nota come alternano informazioni su di sé, commenti e domande.",
          provareConSupporto: "In uno scambio con una persona sicura, usa almeno un Mattoncino Verde (commento collegato) e uno Giallo (domanda collegata).",
          sperimentareInSicurezza: "Lancia il tuo Trailer da 30 secondi su un tuo interesse e verifica se l’altro fa domande per saperne di più."
        },
        schede: [
          {
            codice: "S02",
            titolo: "Costruire una conversazione · I 3 Mattoncini e il Trailer",
            sottotitolo: "Non devo fare un interrogatorio: posso condividere un mio Trailer e collegarmi a ciò che dice l’altro.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 02 (p. 20) + Manuale SST Passo 7 Fig. 3.4 (p. 30)",
            tracciaCognitiva: ["CONDIVIDO una informazione", "MI COLLEGO domanda o commento", "SCELGO continuare o finire"],
            campi: [
              { id: "s02_condivido", etichetta: "[Mattoncino BLU] · Una cosa che posso condividere (il mio Trailer da 30 secondi)...", placeholder: "2-3 frasi chiare su cosa mi piace o cosa ho fatto...", tipo: "textarea" },
              { id: "s02_domanda", etichetta: "[Mattoncino GIALLO] · Una domanda collegata per passare la palla all’altro...", placeholder: 'Es. "E tu invece...?" / "Tu l’hai mai provato?"', tipo: "testo" },
              { id: "s02_commento", etichetta: "[Mattoncino VERDE] · Un commento o collegamento a quello che mi risponde...", placeholder: 'Es. "Ah anch’io!" / "Che forte, non lo sapevo!"', tipo: "testo" },
              { id: "s02_cambiare", etichetta: "Se vedo che l’argomento si sta spegnendo, un modo per cambiare tema o finire è...", placeholder: "Frase ponte...", tipo: "testo" }
            ]
          }
        ]
      },
      {
        id: "u-3-3",
        codice: "Unità 3.3",
        titolo: "Concludere una conversazione e uscire con garbo",
        sottotitolo: "Sentirsi liberi di chiudere uno scambio in 4 passi senza restare intrappolati e senza sparire",
        passiSST: "Passo SST 8 / Abilità 4: Concludere la conversazione (pp. 13-14 · Fig. 3.4 p. 30)",
        obiettiviOsservabili: [
          "Riconoscere che si ha sempre il diritto di chiudere una conversazione quando il tempo o la batteria finiscono.",
          "Eseguire la sequenza SST in 4 passi (1. Attendo pausa · 2. Segnale non verbale · 3. Frase conclusiva · 4. Saluto).",
          "Usare una frase chiara di chiusura anche nelle chat prima di staccare il telefono."
        ],
        sintesiTeorica: "Come evidenzia Manuale SST-typst.pdf (p. 13), molte persone evitano persino di iniziare a parlare con gli altri perché temono di «restare intrappolate» senza sapere come chiudere, finendo poi per mettersi le cuffie e girarsi di scatto. Padroneggiare i 4 passi SST di conclusione restituisce ai ragazzi controllo e serenità.",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Estensione dei 4 passi SST di chiusura anche alle conversazioni digitali/vocali Discord per prevenire i malintesi da sparizione improvvisa.",
        fonti: [
          { titolo: "Manuale SST-typst.pdf · Passo 8: Concludere la conversazione", dettaglio: "pp. 13-14 + Appendice Fig. 3.4 (p. 30)", tipo: "WORKSPACE" },
          { titolo: "Libro ChatGPT · Incontro 04 & Scheda S04", dettaglio: "pp. 25-28 (Posso entrare? Posso uscire?)", tipo: "WORKSPACE" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 3.3 · I 4 PASSI PER CONCLUDERE UNA CONVERSAZIONE (SST PASSO 8)",
          riferimentoAppendice: "Manuale SST-typst.pdf · Passo 8 (p. 13) + Appendice Figura 3.4 (p. 30) + Scheda S04",
          passiChiave: [
            "1. PAUSA: Valuto il momento giusto attendendo una breve pausa nel discorso dell’altro.",
            "2. SEGNALE VISIVO ANTICIPATORIO: Guardo l’orologio, chiudo il quaderno, metto lo zaino in spalla o faccio mezzo passo.",
            "3. FRASE CONCLUSIVA CORTESE: «Mi ha fatto piacere parlare, ora devo andare in classe / vado a prendermi 5 minuti di pausa».",
            "4. SALUTO: «Ci vediamo dopo / Ciao!»."
          ],
          voceDelGruppo: [
            "«Se non riesco a concludere la conversazione, metto le cuffie e mi giro.» (SST p. 13)",
            "«Alcuni credono che io sia sempre disponibile a fare conversazione ma non è così.» (SST p. 13)"
          ]
        },
        modellamentoAB: {
          scenario: "L’intervallo sta finendo e A ha bisogno di 3 minuti di silenzio al proprio banco prima che inizi la lezione.",
          disfunzionale: {
            titolo: "Scena 1 · Sparizione improvvisa a metà frase (Cuffie e via)",
            battute: [
              { ruolo: "Conduttore B", testo: "...e quindi sabato pomeriggio mio cugino mi porta a vedere..." },
              { ruolo: "Conduttore A", testo: "...", notaRegia: "Senza dire una parola infila le cuffie, gira le spalle e se ne va lasciando B a metà frase" },
              { ruolo: "Conduttore B", testo: "Ma... che gli ho fatto?" }
            ],
            analisiGruppo: "Andarsene senza segnale né frase conclusiva fa pensare all’altro che siamo arrabbiati con lui."
          },
          funzionale: {
            titolo: "Scena 2 · Uscita morbida in 4 Passi SST",
            battute: [
              { ruolo: "Conduttore B", testo: "...e quindi sabato pomeriggio mio cugino mi porta a vedere la mostra." },
              { ruolo: "Conduttore A", testo: "Bello! Senti, ora vado due minuti al banco a riposarmi prima che suoni la campanella. Me lo racconti dopo all’uscita, ciao!", notaRegia: "Aspetta il punto [1], guarda l’orologio e prende l’astuccio [2], dice la frase [3] e saluta [4]" },
              { ruolo: "Conduttore B", testo: "Vai tranquillo, a dopo!" }
            ],
            analisiGruppo: "Con 10 secondi e i 4 passi SST, A ha protetto la sua batteria e ha mantenuto ottima l’amicizia con B."
          }
        },
        laboratorio: [
          {
            minuti: "65-85 min",
            titolo: "1 · Il Mio Biglietto d’Uscita Personale (Scheda S04)",
            descrizione: "Compilare S04 preparando le proprie 3 frasi preferite per chiudere una conversazione a scuola, con i parenti e in chat.",
            adattamento11_13: "Frasi brevi e segnali visivi semplici (zaino, orologio, bottiglietta).",
            adattamento14_16: "Gestione di interlocutori molto prolissi o invadenti e uscita da chiamate vocali/server."
          },
          {
            minuti: "85-110 min",
            titolo: "2 · Circuito Completo «Entra · Scambia · Esci» in 90 Secondi",
            descrizione: "Prova pratica dell’intero Modulo 3: Entrata (3.1) + 2 Scambi coi Mattoncini (3.2) + Chiusura in 4 passi (3.3).",
            adattamento11_13: "Stazioni di gioco guidate dai conduttori.",
            adattamento14_16: "Simulazione realistica di intervallo scolastico o incontro in centro."
          }
        ],
        missioni: {
          osservare: "Nota in settimana quali gesti fanno le persone 5 secondi prima di salutarsi e chiudere una chiacchierata.",
          provareConSupporto: "Usa una frase chiara di chiusura in chat («Ora stacco, a domani!») prima di chiudere l’app.",
          sperimentareInSicurezza: "Concludi una conversazione dal vivo usando i 4 Passi SST quando senti che vuoi cambiare attività o fare pausa."
        },
        schede: [
          {
            codice: "S04",
            titolo: "Posso entrare? Posso uscire? · I 4 Passi di Chiusura",
            sottotitolo: "Posso scegliere con chi stare e per quanto tempo.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 04 (p. 28) + Manuale SST Passo 8 (p. 13)",
            tracciaCognitiva: ["NOTO cosa sta succedendo", "SCELGO una opzione utile", "CONTROLLO effetto e fatica"],
            campi: [
              { id: "s04_contesto", etichetta: "Il tema o il contesto che noto...", placeholder: "Di cosa stanno parlando / se il momento è adatto...", tipo: "testo" },
              { id: "s04_entrare", etichetta: "Per entrare nella conversazione posso dire...", placeholder: "Frase agganciata al tema...", tipo: "testo" },
              { id: "s04_pianob", etichetta: "Se non è il momento giusto, il mio Piano B è...", placeholder: "Cosa faccio in alternativa...", tipo: "testo" },
              { id: "s04_uscire", etichetta: "Per uscire o fare una pausa con garbo (Segnale visivo + Frase SST Passo 8) posso dire...", placeholder: 'Es. Guardo l’ora + "Mi ha fatto piacere parlare, ora vado a prendermi 5 minuti di pausa, a dopo!"', tipo: "textarea" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "mod-4",
    numero: "MODULO 04",
    titolo: "Competenza Emotiva, Regolazione e Lettura del Contesto",
    coloreCategoria: "#c74a31",
    descrizioneBreve: "Interocezione, Iceberg dei Sentimenti, espressione SST, protocollo STOP/TIPP, Contabilità Energetica e Teoria della Mente (S03 + THINK).",
    unita: [
      {
        id: "u-4-1",
        codice: "Unità 4.1",
        titolo: "Riconoscimento, interocezione, Iceberg dei Sentimenti ed espressione",
        sottotitolo: "Leggere i sensori del corpo, guardare sotto la punta dell’iceberg ed esprimere emozioni piacevoli e spiacevoli",
        passiSST: "Passi SST 3, 4, 5, 9, 11, 13: Gioia e Sentimenti piacevoli (pp. 8-11 · Fig. 3.3), Rabbia e Sentimenti spiacevoli (pp. 14-16 · Fig. 3.5), Paura (pp. 18-19 · Fig. 3.7), Tristezza (pp. 22-23 · Fig. 3.9)",
        obiettiviOsservabili: [
          "Individuare sulla Mappa Termica Corporea almeno 2 segnali fisici precoci di attivazione emotiva o sensoriale.",
          "Distinguere sull’Iceberg dei Sentimenti (Life Skills p. 37) cosa mostro in superficie da cosa provo sotto l’acqua.",
          "Usare i passi SST (Abilità 3 e 5) per esprimere in prima persona un sentimento piacevole o un fastidio a una persona fidata."
        ],
        sintesiTeorica: "Integrando le 4 Emozioni e le Abilità correlate 3 e 5 del Manuale SST (pp. 8-23, Lavagne Fig. 3.3, 3.5, 3.7, 3.9), la teoria e i Livelli 1-2 di Kassotaki (Riconoscere ed Esprimere le Emozioni V2), il Modello delle Emozioni DBT-A (Handout 5, p. 337) e la splendida Attività 9.3 «L’Iceberg dei Sentimenti» di Life Skills-typst.pdf (p. 37), aiutiamo i ragazzi a decodificare i messaggi del corpo prima che diventino travolgenti e a comunicarli in base al grado di confidenza.",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Mappa Termica Interocettiva per supportare i profili con alessitimia o ipo-interocezione (partire da temperatura, tensione muscolare, battito e sensori acustici) integrata nella Scheda M4-A.",
        fonti: [
          { titolo: "Manuale SST-typst.pdf · Emozioni 1-4 & Abilità 3 e 5", dettaglio: "Gioia (p. 8), Rabbia (p. 14), Paura (p. 18), Tristezza (p. 22) + Lavagne Fig. 3.3, 3.5, 3.7, 3.9 (pp. 29-33)", tipo: "WORKSPACE" },
          { titolo: "Life Skills-typst.pdf · Cap. 9 Gestione delle emozioni", dettaglio: "Teoria (pp. 30-36) + Attività 9.3 e Tabella 9.2 L’Iceberg dei Sentimenti (p. 37)", tipo: "WORKSPACE" },
          { titolo: "Kassotaki · Riconoscere ed Esprimere le Emozioni V2", dettaglio: "Teoria 4 fasi (pp. 4-15) + Livello 1 Riconoscere & Livello 2 Esprimere", tipo: "WORKSPACE" },
          { titolo: "DBT-A Skills Manual · Emotion Regulation Handouts 4-7", dettaglio: "What Good Are Emotions? & A Model of Emotions (pp. 336-339)", tipo: "WORKSPACE" },
          { titolo: "Mappa Termica Interocettiva (Scheda M4-A)", dettaglio: "Decodifica somatica per profili con alessitimia", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 4.1 · INTEROCEZIONE, ICEBERG DEI SENTIMENTI ED ESPRESSIONE SST",
          riferimentoAppendice: "Manuale SST-typst.pdf · Appendice Figure 3.3, 3.5, 3.7, 3.9 (pp. 29-33) + Life Skills Tab. 9.2 (p. 37)",
          passiChiave: [
            "1. TUTTE LE EMOZIONI HANNO UNA FUNZIONE (SST p. 14 · DBT-A p. 336): La rabbia segnala un confine toccato; la paura segnala un rischio; la tristezza chiede rallentamento; la gioia segnala ciò che ci fa stare bene.",
            "2. L’ICEBERG DEI SENTIMENTI (Life Skills p. 37): Sopra l’acqua si vede rabbia o chiusura («Non mi importa!»); sotto l’acqua spesso c’è imbarazzo, delusione, paura di sbagliare o stanchezza sensoriale.",
            "3. ESPRIMERE SENTIMENTI PIACEVOLI E SPIACEVOLI (SST Abilità 3 e 5, pp. 10, 15): 1) Scelgo la persona fidata e il momento → 2) Parlo in PRIMA PERSONA («Io mi sono sentito X quando...») → 3) Dico cosa mi aiuterebbe."
          ],
          voceDelGruppo: [
            "«È difficile comprendere un sentimento come la rabbia quando tutti ti dicono che è sbagliato provarla.» (SST p. 15)",
            "«Tendo a silenziare le emozioni finché non perdo il controllo tutto insieme.» (SST p. 15)"
          ]
        },
        modellamentoAB: {
          scenario: "Un amico ha fatto una battuta davanti agli altri su una cosa che A gli aveva confidato; A ci è rimasto male.",
          disfunzionale: {
            titolo: "Scena 1 · Agire solo la punta dell’Iceberg (Urlo o silenzio punitivo)",
            battute: [
              { ruolo: "Conduttore A", testo: "SEI UN TRADITORE SCHIFOSO, NON RIVOLGERMI MAI PIÙ LA PAROLA!!", notaRegia: "Esplode davanti a tutti senza spiegare cosa l’ha ferito" }
            ],
            analisiGruppo: "Mostrando solo l’esplosione sopra il pelo dell’acqua, l’altro si difende o contrattacca senza capire la ferita sottostante."
          },
          funzionale: {
            titolo: "Scena 2 · Guardare sotto l’Iceberg ed esprimere in prima persona (SST Abilità 5)",
            battute: [
              { ruolo: "Conduttore A", testo: "Senti B, ti parlo un attimo da soli [Passo 1]. Quando prima hai raccontato quella cosa che ti avevo detto in privato, mi sono sentito in imbarazzo e ferito [Iceberg + Passo 2]. La prossima volta le cose che ci diciamo tra noi puoi tenerle riservate? [Passo 3]" },
              { ruolo: "Conduttore B", testo: "Cavolo A, scusami davvero, non avevo capito che fosse riservata. Non lo faccio più." }
            ],
            analisiGruppo: "A ha scelto il momento privato, ha nominato il sentimento sotto l’iceberg (imbarazzo/ferita) e ha fatto una richiesta chiara."
          }
        },
        laboratorio: [
          {
            minuti: "65-85 min",
            titolo: "1 · Cruscotto Interocettivo e L’Iceberg dei Sentimenti (Scheda M4-A · Life Skills p. 37)",
            descrizione: "Mappare dove si accendono nel corpo Gioia, Rabbia, Paura, Tristezza e Sovraccarico, e compilare il proprio Iceberg sopra/sotto l’acqua.",
            adattamento11_13: "Uso di colori termici (rosso, blu, giallo, verde) sulla sagoma e sull’iceberg.",
            adattamento14_16: "Riflessione sulla differenza tra stanchezza sensoriale e rabbia relazionale."
          },
          {
            minuti: "85-110 min",
            titolo: "2 · Allenamento ai Passi SST 3 e 5 (Esprimere il Piacevole e lo Spiacevole)",
            descrizione: "Prove in coppia su scenari amicali e familiari usando il messaggio in prima persona («Io mi sento... quando...»).",
            adattamento11_13: "Scenari con compagni di classe e fratelli/genitori.",
            adattamento14_16: "Distinzione tra cosa esprimere a un amico fidato vs cosa non esporre a un estraneo (SST p. 15, 18)."
          }
        ],
        missioni: {
          osservare: "Fai una volta in settimana una scansione di 5 secondi del tuo corpo e chiediti: «Cosa si vede sulla punta del mio Iceberg e cosa c’è sotto?».",
          provareConSupporto: "Esprimi a una persona sicura un sentimento piacevole (SST Abilità 3: «Mi è piaciuto quando abbiamo...»).",
          sperimentareInSicurezza: "Comunica un piccolo fastidio in prima persona (SST Abilità 5) quando il termometro è ancora a 2-3."
        },
        schede: [
          {
            codice: "M4-A",
            titolo: "Mappa Interocettiva, Iceberg dei Sentimenti & Passi SST",
            sottotitolo: "Il mio corpo mi avvisa prima della mente: imparo a leggere i miei sensori e ciò che sta sotto l’acqua.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "Manuale SST Emozioni 1-4 & Abilità 3/5 (pp. 8-23 · Fig. 3.3-3.9) + Life Skills Att. 9.3 Tab. 9.2 (p. 37) + Kassotaki Emozioni V2",
            tracciaCognitiva: ["ASCOLTO i sensori del corpo", "GUARDO sotto l’iceberg", "PARLO in prima persona"],
            campi: [
              { id: "m4a_corpo", etichetta: "I primi segnali fisici nel mio corpo quando sto salendo di giri (Interocezione):", placeholder: "Es. Calore su collo/faccia, mascella stretta, pancia chiusa, suoni che danno fastidio...", tipo: "textarea" },
              { id: "m4a_sopra", etichetta: "Punta dell’Iceberg · Cosa vedono gli altri da fuori quando sono sotto pressione (Life Skills p. 37):", placeholder: 'Es. Rispondo male, metto il cappuccio, dico "Non me ne frega niente", sto zitto...', tipo: "textarea" },
              { id: "m4a_sotto", etichetta: "Sotto l’acqua · Cosa provo davvero là sotto (delusione, imbarazzo, paura, stanchezza sensoriale):", placeholder: "Cosa c’è sotto la punta dell’iceberg...", tipo: "textarea" },
              { id: "m4a_formula", etichetta: "La mia frase in Prima Persona (SST Abilità 3 e 5 · «Quando succede X, io mi sento Y, ti chiedo Z»):", placeholder: "Scrivi una frase per dire cosa ti fa piacere o cosa ti dà fastidio...", tipo: "textarea" }
            ]
          }
        ]
      },
      {
        id: "u-4-2",
        codice: "Unità 4.2",
        titolo: "Gestione emotiva, tolleranza della sofferenza (STOP & TIPP) e Contabilità Energetica",
        sottotitolo: "Abbassare l’allerta rossa col corpo e bilanciare Prelievi e Ricariche della batteria",
        passiSST: "Libro ChatGPT Incontro 11 (Scheda S11 Termometro e piano pausa, p. 56) + DBT-A Handouts 5, 11, 13, 16 (pp. 286-298, 350)",
        obiettiviOsservabili: [
          "Compilare le 3 fasce del proprio Termometro (0-1 · 2-3 · 4-5) e il Piano Pausa concordato su S11.",
          "Sperimentare almeno 2 manovre corporee rapide DBT-A (TIPP e Self-Soothe 6 Sensi) per scendere dalla Zona 4-5.",
          "Costruire il bilancio giornaliero di Prelievi (-) e Ricariche (+) della propria Batteria Sensoriale (M4-B)."
        ],
        sintesiTeorica: "In Zona 4-5 non si discute e non si fanno prediche: si protegge la sicurezza e si abbassa l’attivazione fisiologica con il Piano Pausa (Libro ChatGPT Incontro 11, S11 p. 56) e le skill di sopravvivenza alla crisi della DBT-A (STOP, TIPP Handout 11 p. 295, Self-Soothe 6 Senses Handout 5 p. 286). In Zona 0-3 si previene il crollo curando la base fisica (DBT-A PLEASE Handout 16 p. 350; Cosa mi succede pp. 43-46) e la Contabilità Energetica (Energy Accounting di Maja Toudal).",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Integrazione dell’Energy Accounting (Maja Toudal / Attwood) con le skill DBT-A TIPP, PLEASE e Crisis Survival Kit nella Scheda M4-B.",
        fonti: [
          { titolo: "Libro ChatGPT · Incontro 11 & Scheda S11", dettaglio: "pp. 53-56 (Emozioni e regolazione · Il mio termometro e il piano pausa)", tipo: "WORKSPACE" },
          { titolo: "DBT-A Skills Manual · Distress Tolerance Handouts 5, 11, 13 & ER Handout 16", dettaglio: "Self-Soothe 6 Senses (p. 286), TIPP Skills (p. 295), Crisis Kit (p. 298), PLEASE (p. 350)", tipo: "WORKSPACE" },
          { titolo: "Cosa mi succede (Ragazzi)-OCR.pdf", dettaglio: "Cibo, movimento, sonno e riduzione dello stress (pp. 41-46)", tipo: "WORKSPACE" },
          { titolo: "Kassotaki · Emozioni V2 Livello 3", dettaglio: "Gestire le emozioni (pp. 175-225)", tipo: "WORKSPACE" },
          { titolo: "Energy Accounting (Maja Toudal) · Scheda M4-B", dettaglio: "Contabilità di Prelievi e Ricariche energetiche/sensoriali", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 4.2 · TERMOMETRO 0-5, EMERGENZA STOP/TIPP E CONTABILITÀ ENERGETICA",
          riferimentoAppendice: "Libro ChatGPT Scheda S11 (p. 56) + DBT-A Handouts 11, 13, 16 (pp. 295-298, 350)",
          passiChiave: [
            "1. LE 3 ZONE (S11): 0-1 Sostenibile · 2-3 Cresce la fatica (intervengo qui!) · 4-5 Sovraccarico (attivo Piano Pausa, zero discussioni).",
            "2. MANOVRE D’EMERGENZA «STOP» & «TIPP» (DBT-A p. 295): Temperatura fresca (acqua su polsi/viso) · Intenso movimento breve · Paced breathing (Inspiro 4s / Espiro 6s) · Paired relaxation (Stringo 5s e rilascio).",
            "3. CONTABILITÀ DELLA BATTERIA (M4-B): Ogni Prelievo (- rumore, verifica, imprevisto, poco sonno PLEASE) richiede un Deposito (+ silenzio, interesse speciale, fidget)."
          ],
          voceDelGruppo: [
            "«Cerco di dissipare la rabbia con respiri profondi, ma quando sono già al massimo non riesco a parlare.» (SST p. 15)",
            "«Se gli adulti mi fanno dieci domande mentre sono in sovraccarico peggiorano tutto.»"
          ]
        },
        modellamentoAB: {
          scenario: "Durante un’attività rumorosa A sente che il termometro sta salendo da 3 verso 4.",
          disfunzionale: {
            titolo: "Scena 1 · Stringere i denti fino al meltdown/esplosione",
            battute: [
              { ruolo: "Conduttore A", testo: "BASTA! FATE TUTTI SILENZIO, NON CE LA FACCIO PIÙ!!", notaRegia: "Urla buttando a terra il quaderno perché ha ignorato i segnali di Zona 3" }
            ],
            analisiGruppo: "Aspettare di arrivare a 5 toglie ogni margine di scelta."
          },
          funzionale: {
            titolo: "Scena 2 · Intercettare la Zona 3 + Segnale Pausa S11 + T di TIPP",
            battute: [
              { ruolo: "Conduttore A", testo: "B, ho il termometro a 3 e mezzo per il rumore. Mostro il cartoncino Pausa e vado tre minuti a sciacquarmi i polsi con l’acqua fresca [TIPP]. Torno subito.", notaRegia: "Mostra il cartoncino concordato" },
              { ruolo: "Conduttore B", testo: "Ottimo A, vai pure tranquillo. Intanto noi abbassiamo il volume." }
            ],
            analisiGruppo: "Chiedere una pausa in Zona 3 è una mossa ad altissima competenza."
          }
        },
        laboratorio: [
          {
            minuti: "65-85 min",
            titolo: "1 · Compilazione del Termometro 0-5 e del Piano Pausa (Scheda S11)",
            descrizione: "Definire i propri segnali precoci di Zona 2-3, cosa aiuta in Zona 4-5 e cosa gli altri NON devono fare durante la pausa.",
            adattamento11_13: "Termometro visivo a 3 colori con icone.",
            adattamento14_16: "Accordo scritto utilizzabile anche con i docenti a scuola."
          },
          {
            minuti: "85-110 min",
            titolo: "2 · Bilancio Energetico Prelievi/Ricariche e Kit Tascabile (Scheda M4-B)",
            descrizione: "Calcolare i costi energetici di una giornata tipo e progettare il proprio Crisis Survival Kit per lo zaino (DBT-A Handout 13).",
            adattamento11_13: "Batteria da 100 punti con gettoni Prelievo e Ricarica.",
            adattamento14_16: "Pianificazione settimanale dei tempi di recupero post-scuola e igiene del sonno (PLEASE)."
          }
        ],
        missioni: {
          osservare: "Monitora per due giorni a che ora la tua batteria scende in Zona 2-3 e quali sono i tuoi maggiori Prelievi.",
          provareConSupporto: "Sperimenta una tecnica TIPP (acqua fresca sui polsi, respiro 4-6 o stringi-e-rilascia) quando senti salire la tensione.",
          sperimentareInSicurezza: "Inserisci preventivamente 20 minuti di Ricarica (Deposito +) nel pomeriggio di una giornata scolastica pesante."
        },
        schede: [
          {
            codice: "S11",
            titolo: "Il mio termometro e il piano pausa",
            sottotitolo: "Una pausa chiesta in tempo è una scelta competente.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 11 (p. 56)",
            tracciaCognitiva: ["0-1 Sostenibile", "2-3 Cresce la fatica", "4-5 Serve sostegno"],
            campi: [
              { id: "s11_z01", etichetta: "Zona 0-1 (Sostenibile) · Come mi accorgo che sto bene e cosa mi mantiene qui:", placeholder: "Segnali di calma e condizioni utili...", tipo: "textarea" },
              { id: "s11_z23", etichetta: "Zona 2-3 (Cresce la fatica) · I miei primi segnali d’allarme e cosa posso fare subito:", placeholder: "Primi segnali nel corpo + prima mossa (cuffie, bere, fidget)...", tipo: "textarea" },
              { id: "s11_z45", etichetta: "Zona 4-5 (Serve sostegno) · Cosa mi aiuta e cosa gli altri NON devono fare (es. non toccarmi, zero domande):", placeholder: "Istruzioni chiare di emergenza...", tipo: "textarea" },
              { id: "s11_piano", etichetta: "Il mio segnale, il luogo sicuro e l’adulto di riferimento per la pausa:", placeholder: "Segnale + Luogo + Adulto...", tipo: "testo" }
            ]
          },
          {
            codice: "M4-B",
            titolo: "Protocollo STOP/TIPP & Contabilità Energetica (Batteria)",
            sottotitolo: "Abbasso la temperatura col corpo in emergenza e bilancio prelievi e ricariche ogni giorno.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "DBT-A Handouts 5, 11, 13, 16 (pp. 286-298, 350) + Energy Accounting di Maja Toudal + Cosa mi succede (pp. 41-46)",
            tracciaCognitiva: ["STOP congelo l’impulso", "TIPP regolo il corpo", "BILANCIO la batteria"],
            campi: [
              {
                id: "m4b_tipp",
                etichetta: "Le manovre corporee rapide TIPP & 6 Sensi che funzionano meglio per me (DBT-A p. 286, 295):",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  "T · Acqua fredda su polsi e viso / borraccia fresca",
                  "I · Camminata veloce o fare le scale per 2 minuti",
                  "P · Respiro 4-6 (Inspiro 4 secondi, espiro lentamente 6 secondi)",
                  "P · Stringo forte pugni e spalle sotto il banco per 5s e poi rilascio tutto",
                  "6 Sensi · Cuffie antirumore, cappuccio della felpa o oggetto tattile"
                ]
              },
              { id: "m4b_prelievi", etichetta: "I miei 3 principali PRELIEVI di batteria (-) in una giornata tipo:", placeholder: "Es. Ore di rumore (-30%), cambio improvviso (-20%), fame/poco sonno (-25%)...", tipo: "textarea" },
              { id: "m4b_depositi", etichetta: "I miei 3 migliori DEPOSITI di ricarica (+) per tornare sopra il 60%:", placeholder: "Es. 30 min sul mio interesse speciale (+40%), silenzio in camera (+30%), musica (+20%)...", tipo: "textarea" }
            ]
          }
        ]
      },
      {
        id: "u-4-3",
        codice: "Unità 4.3",
        titolo: "Lettura del contesto, Check the Facts, Skill THINK e Teoria della Mente",
        sottotitolo: "Separare i fatti ripresi dalla telecamera dalle ipotesi e lanciare il Dado delle 3 Spiegazioni",
        passiSST: "Libro ChatGPT Incontro 03 (Scheda S03 Tre piste possibili, p. 24) + DBT-A Handouts 19 & 13 (Check the Facts p. 357 & THINK p. 377) + Pontis pp. 156-167",
        obiettiviOsservabili: [
          "Separare in un episodio sociale il FATTO osservabile dalla prima IPOTESI automatica.",
          "Generare almeno 3 spiegazioni diverse (Pista A · Pista B contestuale · Pista C interna all’altro) prima di reagire.",
          "Formulare una domanda tranquilla di verifica (K di THINK) invece di accusare o chiudersi."
        ],
        sintesiTeorica: "Quando un comportamento altrui è ambiguo (un saluto mancato, una risata in lontananza, un ritardo), il cervello sotto stress salta subito all’attribuzione ostile («Ce l’ha con me»). Unendo l’Incontro 03 di Libro ChatGPT (Scheda S03, pp. 21-24), gli esercizi di Marco Pontis su Pensieri e intenzioni degli altri (Detective dei pensieri, Gioco delle ipotesi, Fumetti a due prospettive, pp. 156-167) e le skill DBT-A Check the Facts (Handout 19, p. 357) e THINK (Optional Handout 13, p. 377), alleniamo la flessibilità prospettica senza pretendere di «indovinare la mente».",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Strumento ludico-clinico «Il Dado delle 3 Spiegazioni» abbinato ai Fumetti a Due Prospettive e alla skill THINK nella Scheda M4-C.",
        fonti: [
          { titolo: "Libro ChatGPT · Incontro 03 & Scheda S03", dettaglio: "pp. 21-24 (Leggere la situazione, senza leggere la mente · Tre piste possibili)", tipo: "WORKSPACE" },
          { titolo: "DBT-A Skills Manual · ER Handout 19 & IE Handout 13", dettaglio: "Check the Facts (p. 357) & THINK Skills (pp. 377-378)", tipo: "WORKSPACE" },
          { titolo: "Marco Pontis · Pensieri e intenzioni degli altri & ToM", dettaglio: "pp. 36-68 e pp. 156-167 (Detective dei pensieri, Gioco delle ipotesi, Fumetti dei pensieri)", tipo: "WORKSPACE" },
          { titolo: "Il Dado delle 3 Spiegazioni (Scheda M4-C)", dettaglio: "Integrazione operativa di S03 + THINK + Fumetto a 2 prospettive", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 4.3 · TELECAMERA DEI FATTI, DADO DELLE 3 PISTE E SKILL T.H.I.N.K.",
          riferimentoAppendice: "Libro ChatGPT Scheda S03 (p. 24) + DBT-A Handouts 19 e 13 (pp. 357, 377) + Pontis (pp. 160-167)",
          passiChiave: [
            "1. TELECAMERA (FATTI) vs FILM NELLA TESTA (IPOTESI): «Non mi ha salutato» è un fatto; «Mi odia» è un’ipotesi non verificata.",
            "2. LE 3 PISTE POSSIBILI (S03 + Pontis p. 164): Pista A (Allarme) · Pista B (Contesto: cuffie, fretta, vista) · Pista C (Giornata storta dell’altro).",
            "3. SKILL T.H.I.N.K. (DBT-A p. 377): Think (Fermati) · Have empathy · Interpretations (Trova 3 piste) · Notice (Nota che la rabbia scende) · Kindness (Fai una domanda gentile di verifica)."
          ],
          voceDelGruppo: [
            "«Se qualcuno cambia tono o non mi saluta penso subito di aver sbagliato qualcosa io.»",
            "«È difficile prevedere cosa pensano gli altri quando diamo importanza a cose diverse.» (SST p. 13)"
          ]
        },
        modellamentoAB: {
          scenario: "Un compagno passa davanti ad A in corridoio senza rispondere al suo «Ciao».",
          disfunzionale: {
            titolo: "Scena 1 · Prendere la Pista A come verità assoluta e contrattaccare",
            battute: [
              { ruolo: "Conduttore A", testo: "Hai visto?! L’ho salutato e mi ha snobbato! Ora gli scrivo che è un falso e lo blocco!", notaRegia: "Salta direttamente dal fatto all’accusa" }
            ],
            analisiGruppo: "Scambiare la prima ipotesi d’allarme per un fatto certo crea litigi inutili."
          },
          funzionale: {
            titolo: "Scena 2 · Check the Facts + 3 Piste + Domanda di verifica (THINK)",
            battute: [
              { ruolo: "Conduttore A", testo: "Aspetta, faccio il Detective dei Pensieri: il fatto è che non ha risposto. Pista A: ce l’ha con me. Pista B: aveva gli auricolari sotto il cappuccio. Pista C: stava ripassando agitato per l’interrogazione della prima ora." },
              { ruolo: "Conduttore B", testo: "Come puoi verificare senza attaccarlo?" },
              { ruolo: "Conduttore A", testo: "Alla ricreazione gli dico: «Ehi, stamattina in corridoio ti ho salutato ma forse avevi le cuffie, com’è andata l’interrogazione?»" }
            ],
            analisiGruppo: "Trovare le Piste B e C abbassa subito l’ansia e permette di verificare con tranquillità."
          }
        },
        laboratorio: [
          {
            minuti: "65-88 min",
            titolo: "1 · Il Detective dei Pensieri e il Dado delle 3 Piste (Scheda S03 + Pontis pp. 160, 164)",
            descrizione: "Analizzare 5 casi ambigui adolescenziali separando i Fatti della telecamera dalle 3 Piste possibili.",
            adattamento11_13: "Lancio fisico di un dado colorato per generare Pista A, Pista B e Pista C.",
            adattamento14_16: "Applicazione a situazioni di gruppo, chat e appuntamenti disdetti."
          },
          {
            minuti: "88-110 min",
            titolo: "2 · Fumetti a Due Prospettive & Checklist THINK (Scheda M4-C · Pontis pp. 166-167)",
            descrizione: "Riempire le nuvolette di pensiero dei due personaggi nella stessa scena e formulare la domanda di verifica.",
            adattamento11_13: "Fumetto disegnato a due colonne.",
            adattamento14_16: "Valutazione di quanto scende l’intensità emotiva (1-5) passando dalla Pista A alla Pista B/C."
          }
        ],
        missioni: {
          osservare: "Quando un comportamento altrui ti infastidisce in settimana, chiediti: «Cosa ha ripreso la telecamera (Fatto) e qual è il mio film (Ipotesi)?».",
          provareConSupporto: "Costruisci con un adulto o amico sicuro una Pista B e una Pista C per un episodio che ti aveva lasciato in dubbio.",
          sperimentareInSicurezza: "Usa una domanda gentile di verifica (K di THINK) prima di trarre conclusioni su un amico."
        },
        schede: [
          {
            codice: "S03",
            titolo: "Tre piste possibili · Fatti, ipotesi e verifica",
            sottotitolo: "Leggere la situazione senza dover leggere la mente.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 03 (p. 24)",
            tracciaCognitiva: ["FATTI cosa osservo", "IPOTESI A, B, C", "VERIFICA chiedo o osservo"],
            campi: [
              { id: "s03_fatti", etichetta: "FATTI: che cosa posso osservare (come una telecamera)?", placeholder: "Descrivi solo ciò che si è visto o sentito...", tipo: "textarea" },
              { id: "s03_ipotesia", etichetta: "IPOTESI A (La prima spiegazione automatica / d’allarme):", placeholder: "Cosa ho pensato subito...", tipo: "testo" },
              { id: "s03_ipotesib", etichetta: "IPOTESI B e C (Spiegazioni legate al contesto, alla vista o alla giornata dell’altro):", placeholder: "Almeno 2 spiegazioni alternative non ostili...", tipo: "textarea" },
              { id: "s03_verifica", etichetta: "VERIFICA e SCELTA: quale informazione mi manca? Chiedo, aspetto o cerco aiuto?", placeholder: "Domanda tranquilla di verifica...", tipo: "textarea" }
            ]
          },
          {
            codice: "M4-C",
            titolo: "Skill T.H.I.N.K. & Fumetto a Due Prospettive",
            sottotitolo: "Nella stessa scena due teste possono avere due nuvolette di pensiero completamente diverse.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "DBT-A Handouts 19 & 13 (pp. 357, 377) + Marco Pontis Att. 3, 7, 9, 10 (pp. 160-167)",
            tracciaCognitiva: ["CHECK THE FACTS", "DUE NUVOLETTE", "DOMANDA GENTILE"],
            campi: [
              { id: "m4c_nuvola1", etichetta: "Nuvoletta di Pensiero MIA in quel momento:", placeholder: "Cosa stavo pensando io...", tipo: "testo" },
              { id: "m4c_nuvola2", etichetta: "3 Possibili Nuvolette di Pensiero nella testa DELL’ALTRO (Pontis p. 166):", placeholder: "1) ... 2) ... 3) ...", tipo: "textarea" },
              { id: "m4c_notice", etichetta: "N di THINK (Notice): di quanto scende la mia rabbia/ansia (da 5 a...) se considero le Nuvolette 2 e 3?", placeholder: "Es. Scende da 4 a 2...", tipo: "testo" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "mod-5",
    numero: "MODULO 05",
    titolo: "Inclusività, Cooperazione e Stare in Gruppo",
    coloreCategoria: "#834d7e",
    descrizioneBreve: "Cooperazione a ruoli asimmetrici (stile LeGoff/TTRPG), consenso di gruppo, saper perdere e tutela attiva da bullismo, esclusione e catene social.",
    unita: [
      {
        id: "u-5-1",
        codice: "Unità 5.1",
        titolo: "Dinamiche di gruppo, cooperazione a ruoli asimmetrici, competizione e perdere",
        sottotitolo: "Lavorare in squadra senza caos grazie a ruoli complementari e gestire la frustrazione del gioco",
        passiSST: "Libro ChatGPT Incontro 10 (Scheda S10 Il nostro patto di squadra, p. 52) + Kassotaki In Gruppo Cap. 4, 6, 7 + Pontis pp. 80-90",
        obiettiviOsservabili: [
          "Scegliere e mantenere un ruolo specifico e complementare all’interno del piccolo gruppo (Architetto, Magazziniere, Costruttore, Custode).",
          "Usare il voto di consenso a 3 livelli (Pollice su · Pollice laterale · Proposta di modifica) per decidere senza blocchi.",
          "Utilizzare una frase o pausa di tenuta dopo un errore di squadra o una sconfitta."
        ],
        sintesiTeorica: "Il lavoro di gruppo libero genera spesso sovraccarico sensoriale ed esecutivo. Unendo l’Incontro 10 di Libro ChatGPT (Cooperare, competere e perdere, S10 pp. 49-52), i capitoli su Collaborazione, Consenso e Diversità di Kassotaki (Far parte di un gruppo Cap. 4, 6, 7) e i giochi sulle funzioni esecutive di Marco Pontis (Torre di mattoncini e Regole cambianti, pp. 84-89) con la divisione a ruoli asimmetrici (LeGoff / Party TTRPG), rendiamo il gruppo prevedibile e accessibile.",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Strutturazione del «Party Cooperativo a 4 Ruoli Asimmetrici» (stile LEGO®-Based Therapy di LeGoff e giochi cooperativi da tavolo) nella Scheda M5-A.",
        fonti: [
          { titolo: "Libro ChatGPT · Incontro 10 & Scheda S10", dettaglio: "pp. 49-52 (Cooperare, competere e perdere · Il nostro patto di squadra)", tipo: "WORKSPACE" },
          { titolo: "Kassotaki · Far parte di un gruppo", dettaglio: "Cap. 4 Collaborare (p. 59), Cap. 6 Decisioni sul consenso (p. 92), Cap. 7 Accettare la diversità (p. 105)", tipo: "WORKSPACE" },
          { titolo: "Marco Pontis · Funzioni esecutive e socialità", dettaglio: "pp. 80-90 (Att. 4 Torre di mattoncini, Att. 7 Gioco delle regole cambianti)", tipo: "WORKSPACE" },
          { titolo: "Life Skills-typst.pdf · Cap. 7", dettaglio: "Att. 7.5 Discussione di gruppo & Att. 7.10 Percezione di sé nel gruppo (pp. 17-19)", tipo: "WORKSPACE" },
          { titolo: "Party Cooperativo a Ruoli Asimmetrici (LeGoff / TTRPG)", dettaglio: "Scheda M5-A per abbattere il caos esecutivo nei lavori di gruppo", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 5.1 · IL PARTY A RUOLI COMPLEMENTARI, IL CONSENSO E IL SAPER PERDERE",
          riferimentoAppendice: "Libro ChatGPT Scheda S10 (p. 52) + Kassotaki In Gruppo Cap. 6 (p. 92) + Pontis (pp. 84-87)",
          passiChiave: [
            "1. RUOLI CHIARI = ZERO CAOS (M5-A): Architetto (legge il piano) · Magazziniere (trova i pezzi) · Costruttore (assembla) · Custode del Tempo/Clima.",
            "2. DECIDERE PER CONSENSO (Kassotaki p. 92): Pollice Su (Mi piace) · Pollice Laterale (Ci sto per questo turno) · Pollice Giù + Proposta alternativa.",
            "3. GESTIRE SCONFITTA ED ERRORE (S10): È normale restarci male se si perde; la mossa pro è dire «Bella partita / Riproviamo» o fare 2 minuti di pausa senza insultare il compagno."
          ],
          voceDelGruppo: [
            "«Nei lavori di gruppo a scuola o faccio tutto io da solo o mi metto in un angolo perché urlano tutti.»",
            "«Quando qualcuno cambia una regola o sbaglia una mossa faccio fatica a non esplodere.»"
          ]
        },
        modellamentoAB: {
          scenario: "Costruire un progetto in coppia a tempo; a metà lavoro un pezzo viene montato al contrario.",
          disfunzionale: {
            titolo: "Scena 1 · Strappare il materiale di mano e colpevolizzare il compagno",
            battute: [
              { ruolo: "Conduttore A", testo: "Dammi qua che non capisci niente! Ecco, hai sbagliato il pezzo, abbiamo perso per colpa tua! Io mollo tutto!", notaRegia: "Strappa i pezzi di mano a B" }
            ],
            analisiGruppo: "L’assenza di ruoli e l’attacco personale sull’errore bloccano il gruppo."
          },
          funzionale: {
            titolo: "Scena 2 · Ruoli divisi (Architetto/Costruttore) e riparazione dopo l’errore",
            battute: [
              { ruolo: "Conduttore A", testo: "Io faccio l’Architetto e leggo la scheda, tu fai il Costruttore, ti va?" },
              { ruolo: "Conduttore B", testo: "Ops, ho montato il ponte al contrario, scusa!" },
              { ruolo: "Conduttore A", testo: "Tranquillo, capita! Abbiamo ancora tre minuti: sganciamo solo quel blocco e giriamolo di 90 gradi." }
            ],
            analisiGruppo: "Avere ruoli distinti e trattare l’errore come un dato tecnico mantiene il gruppo calmo ed efficace."
          }
        },
        laboratorio: [
          {
            minuti: "65-80 min",
            titolo: "1 · Firma del Patto di Squadra e Scelta dei Ruoli del Party (Schede S10 e M5-A)",
            descrizione: "Ogni sottogruppo assegna i 4 ruoli complementari e concorda la frase da usare in caso di errore o frustrazione.",
            adattamento11_13: "Badge/carte ruolo da tenere sul banco.",
            adattamento14_16: "Applicazione anche a progetti scolastici, laboratori o raid cooperativi online."
          },
          {
            minuti: "80-110 min",
            titolo: "2 · Sfida «Costruzione Asimmetrica & Regola Variabile» (Pontis pp. 84, 87)",
            descrizione: "Due round da 12 minuti di costruzione cooperativa con rotazione dei ruoli e un piccolo imprevisto pre-annunciato da gestire insieme.",
            adattamento11_13: "Costruzione con mattoncini, tangram o carte.",
            adattamento14_16: "Problem solving di gruppo con vincoli di risorse e negoziazione col voto del pollice."
          }
        ],
        missioni: {
          osservare: "Osserva in settimana durante uno sport, un gioco o un lavoro di classe cosa aiuta un gruppo a ripartire dopo un errore.",
          provareConSupporto: "In un’attività a due o in piccolo gruppo, proponi di dividere chiaramente i ruoli prima di iniziare.",
          sperimentareInSicurezza: "Quando perdi una partita o un compagno sbaglia, usa la frase concordata su S10 o prenditi 2 minuti di pausa."
        },
        schede: [
          {
            codice: "S10",
            titolo: "Il nostro patto di squadra",
            sottotitolo: "Posso chiedere una regola più chiara, un ruolo preciso o una pausa.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 10 (p. 52)",
            tracciaCognitiva: ["NOTO cosa sta succedendo", "SCELGO una opzione utile", "CONTROLLO effetto e fatica"],
            campi: [
              { id: "s10_obiettivo", etichetta: "Il nostro obiettivo e le regole chiare di oggi...", placeholder: "Cosa dobbiamo realizzare e con quali regole...", tipo: "textarea" },
              { id: "s10_ruolo", etichetta: "Il ruolo specifico che scelgo nella squadra...", placeholder: "Architetto / Magazziniere / Costruttore / Custode / Osservatore...", tipo: "testo" },
              { id: "s10_agito", etichetta: "Se non capisco un passaggio o sento che mi sto agitando posso dire...", placeholder: 'Es. "Aspettate un secondo, rileggiamo il passo" / "Faccio 2 minuti di pausa"...', tipo: "testo" },
              { id: "s10_errore", etichetta: "Dopo un errore mio o di un compagno possiamo...", placeholder: 'Riparare il pezzo senza insultarci / dire "Capita, riproviamo"...', tipo: "textarea" }
            ]
          },
          {
            codice: "M5-A",
            titolo: "Il Party Cooperativo a Ruoli Asimmetrici",
            sottotitolo: "In una squadra forte non tutti fanno la stessa cosa: ognuno porta il suo ruolo.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "Ispirato a LeGoff LEGO®-Based Therapy + Kassotaki In Gruppo Cap. 4, 6 (pp. 59, 92) + Pontis (pp. 84-89)",
            tracciaCognitiva: ["ASSEGNO i 4 ruoli", "USO il voto col pollice", "GESTISCO il cambio regola"],
            campi: [
              {
                id: "m5a_ruoli",
                etichetta: "Quale ruolo del Party ho sperimentato oggi?",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  "1 · Architetto / Stratega (legge il progetto e spiega un passo alla volta)",
                  "2 · Magazziniere / Ricercatore (seleziona e passa i pezzi/materiali)",
                  "3 · Costruttore / Disegnatore (assembla fisicamente o realizza lo schema)",
                  "4 · Custode del Tempo e del Clima (controlla il timer, il volume e propone il voto)"
                ]
              },
              { id: "m5a_consenso", etichetta: "Quando non eravamo d’accordo, come abbiamo usato il Voto di Consenso (Pollice Su / Laterale / Modifica)?", placeholder: "Descrivi l’accordo trovato...", tipo: "textarea" }
            ]
          }
        ]
      },
      {
        id: "u-5-2",
        codice: "Unità 5.2",
        titolo: "Tutela dal bullismo, esclusione, gossip, body shaming e catene social",
        sottotitolo: "Distinguere scherzo paritario e prevaricazione, attivare la rete di Adulti Sicuri e spezzare la catena",
        passiSST: "Libro ChatGPT Incontro 13 (Scheda S13, p. 64) & Incontro 14 (Scheda S14, p. 68) + Bambine Ribelli (pp. 122-131) + Cosa mi succede (pp. 49-54)",
        obiettiviOsservabili: [
          "Distinguere uno scherzo paritario da una presa in giro / prevaricazione / body shaming usando 3 criteri oggettivi.",
          "Individuare sulla Scheda S13 una risposta breve neutra per le provocazioni singole e 2 Adulti Sicuri per le situazioni ripetute.",
          "Applicare la procedura «Spezza la Catena» (S14 + Bambine Ribelli p. 127) davanti a gossip, meme offensivi o cyberbullismo."
        ],
        sintesiTeorica: "Integrando gli Incontri 13 e 14 di Libro ChatGPT (pp. 61-68) con il capitolo «Help, ho bisogno di aiuto!» di Guida per bambine ribelli (Cyberbullismo, Body shaming, Spezza la catena!, pp. 122-131) e Cosa mi succede (Ragazzi) (pp. 49-54), stabiliamo una regola clinica ed etica fondamentale: il bullismo non è mai colpa di chi lo subisce, non va affrontato «da soli facendo a botte col bullo», e chi assiste in una chat ha il potere di spezzare la catena non inoltrando e avvisando gli adulti.",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Protocollo a Doppia Rete Adulta (Adulto 1 + Adulto 2 di backup se il primo minimizza) e tecnica di de-escalation verbale «Risposta Corta Annoiata (Fogging)» per togliere rinforzo alle provocazioni singole.",
        fonti: [
          { titolo: "Libro ChatGPT · Incontro 13 (S13) & Incontro 14 (S14)", dettaglio: "pp. 61-68 (Presa in giro, bullismo ed esclusione; Gossip, reputazione e cyberbullismo)", tipo: "WORKSPACE" },
          { titolo: "Guida per bambine ribelli · Help, ho bisogno di aiuto!", dettaglio: "pp. 122-131 (Ad alta visibilità, Cyberbullismo, Body shaming, Spezza la catena!)", tipo: "WORKSPACE" },
          { titolo: "Cosa mi succede (Ragazzi)-OCR.pdf", dettaglio: "pp. 49-54 (Filtri social, Sicurezza online, Pressione del gruppo, Bullismo)", tipo: "WORKSPACE" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 5.2 · SCHERZO vs BULLISMO, PIANO DI AIUTO (S13) E SPEZZA LA CATENA (S14)",
          riferimentoAppendice: "Libro ChatGPT Schede S13 e S14 (pp. 64, 68) + Guida per bambine ribelli (pp. 124-131)",
          passiChiave: [
            "1. SCHERZO PARITARIO vs PREVARICAZIONE: Nello scherzo ridiamo entrambi e se dico «Basta» finisce subito. Nel bullismo/body shaming ride solo chi colpisce e se dico «Basta» continuano.",
            "2. DIFESA BREVE E RETE ADULTA (S13): Su battuta singola → risposta corta annoiata («Ok, come vuoi») e mi sposto. Su fatto ripetuto o grave → vado da Adulto Sicuro 1 (e se non basta, da Adulto Sicuro 2).",
            "3. SPEZZA LA CATENA! (Bambine Ribelli p. 127 · S14): Zero like, zero inoltro, esco dalla chat-branco, conservo le prove per l’adulto e mando un messaggio privato di supporto alla vittima."
          ],
          voceDelGruppo: [
            "«A volte qualcuno fa finta di essere mio amico solo per farmi fare cose stupide e poi ridere di me.»",
            "«Se esco da una chat dove prendono in giro qualcuno ho paura che mi chiamino guastafeste.» (Bambine Ribelli p. 127)"
          ]
        },
        modellamentoAB: {
          scenario: "Un compagno fa una battuta provocatoria in corridoio; poi in una chat di gruppo viene postata una foto presa in giro.",
          disfunzionale: {
            titolo: "Scena 1 · Cadere nell’esca del provocatore + Inoltrare il meme in chat per ridere col branco",
            battute: [
              { ruolo: "Conduttore B", testo: "Ma come ti sei vestito oggi? Sembri uscito da un cartone animato!" },
              { ruolo: "Conduttore A", testo: "STAI ZITTO STUPIDO, TI SPACCO LA FACCIA!!", notaRegia: "Reazione esplosiva: i compagni attorno filmano o ridono e il prof punisce A!" }
            ],
            analisiGruppo: "Chi provoca cerca lo spettacolo: esplodere gli regala esattamente ciò che vuole e mette nei guai noi."
          },
          funzionale: {
            titolo: "Scena 2 · Risposta corta annoiata (Fogging) + Spezzare la catena e attivare l’Adulto Sicuro",
            battute: [
              { ruolo: "Conduttore B", testo: "Ma come ti sei vestito oggi? Sembri uscito da un cartone animato!" },
              { ruolo: "Conduttore A", testo: "Ok, a me piace così. Ciao.", notaRegia: "Tono calmo e annoiato, prosegue verso la zona presidiata dal docente" },
              { ruolo: "Conduttore B", testo: "Ehi, guarda sul gruppo WhatsApp che meme hanno fatto su Luca, inoltralo!" },
              { ruolo: "Conduttore A", testo: "No, non mi fa ridere e non lo giro. Anzi, scrivo a Luca in privato e avviso il prof referente." }
            ],
            analisiGruppo: "A ha tolto ossigeno alla provocazione e ha spezzato la catena digitale senza mettersi in pericolo."
          }
        },
        laboratorio: [
          {
            minuti: "65-85 min",
            titolo: "1 · Mappatura del Piano di Protezione e Doppia Rete Adulta (Scheda S13)",
            descrizione: "Ciascuno compila S13 individuando i segnali di pericolo, la propria frase corta anti-esca e i nomi di Adulto 1 e Adulto 2.",
            adattamento11_13: "Scelta della frase breve e preparazione di un biglietto già scritto per chiedere aiuto a un docente.",
            adattamento14_16: "Distinzione tra «amici veri» e «amici opportunisti/manipolatori» che istigano in gruppo."
          },
          {
            minuti: "85-110 min",
            titolo: "2 · Laboratorio «Spezza la Catena» su 4 Scenari Social (Scheda S14 + Bambine Ribelli pp. 124-131)",
            descrizione: "Analisi di 4 casi (body shaming, rumor/gossip, catena in chat, esclusione intenzionale) e compilazione di S14.",
            adattamento11_13: "Regole d’oro dei gruppi WhatsApp di classe.",
            adattamento14_16: "Tutela delle prove (account, data, screenshot per l’adulto) e supporto privato al compagno colpito."
          }
        ],
        missioni: {
          osservare: "Individua in una storia, film o serie un personaggio che ha spezzato la catena invece di seguire il branco.",
          provareConSupporto: "Condividi con il tuo Adulto Sicuro 1 o 2 il piano che hai scritto sulla Scheda S13.",
          sperimentareInSicurezza: "Applica la regola «Zero like, zero inoltro» se sui social o in chat compare un contenuto che deride qualcuno."
        },
        schede: [
          {
            codice: "S13",
            titolo: "Se mi fanno male · Il piano di aiuto",
            sottotitolo: "Non è colpa mia. Posso chiedere aiuto anche se non so come chiamare quello che succede.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 13 (p. 64)",
            tracciaCognitiva: ["MI PROTEGGO posso fermarmi", "CERCO AIUTO adulto sicuro", "RICONTROLLO se non basta, riprovo"],
            campi: [
              { id: "s13_segnali", etichetta: "Segnali che mi fanno capire che non è uno scherzo e devo chiedere aiuto...", placeholder: "Continuano dopo il mio stop, sono in tanti contro uno, toccano le mie cose o il mio corpo...", tipo: "textarea" },
              { id: "s13_mossa", etichetta: "Una prima mossa sicura (Frase corta neutra + dove mi sposto)...", placeholder: 'Es. Dico "Ok, come vuoi" e vado vicino all’aula professori...', tipo: "textarea" },
              { id: "s13_adulti", etichetta: "Adulto 1 e Adulto 2 e come li raggiungo (a voce o mostrando un messaggio scritto)...", placeholder: "Adulto 1 (Scuola): ... · Adulto 2 (Casa/TICE): ...", tipo: "textarea" },
              { id: "s13_prossimo", etichetta: "Se il primo adulto è distratto o minimizza, il mio prossimo passo sicuro è...", placeholder: "Vado subito dall’Adulto 2 e mostro questa scheda...", tipo: "testo" }
            ]
          },
          {
            codice: "S14",
            titolo: "Fermare la diffusione, cercare aiuto · Spezza la catena",
            sottotitolo: "Fermare la diffusione di un rumor o di una presa in giro è già un modo concreto di aiutare.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 14 (p. 68) + Guida per bambine ribelli (p. 127)",
            tracciaCognitiva: ["MI PROTEGGO posso fermarmi", "CERCO AIUTO adulto sicuro", "RICONTROLLO se non basta, riprovo"],
            campi: [
              { id: "s14_distinguo", etichetta: "Che cosa è un fatto verificato, un’ipotesi/gossip o una cosa privata altrui?", placeholder: "Distinguere prima di credere a ciò che gira...", tipo: "textarea" },
              { id: "s14_noninoltro", etichetta: "Che cosa NON inoltro, NON commento e NON rilancio mai (Spezza la catena!)?", placeholder: "Foto private, prese in giro, body shaming, catene...", tipo: "textarea" },
              { id: "s14_sostegno", etichetta: "Come posso sostenere chi è preso di mira senza mettermi in pericolo?", placeholder: 'Es. Scrivere in privato "Mi dispiace per quello che hanno scritto, vuoi che andiamo dal prof?"', tipo: "textarea" },
              { id: "s14_riferisco", etichetta: "A quale adulto riferisco account, data e fatti?", placeholder: "Nome dell’adulto di riferimento...", tipo: "testo" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "mod-6",
    numero: "MODULO 06",
    titolo: "Abilità di Mantenimento delle Relazioni",
    coloreCategoria: "#375587",
    descrizioneBreve: "Gradi di amicizia, relazioni funzionali vs manipolatorie/di controllo, organizzare uscite (S09) e protocollo Crash & Repair (DEAR MAN, GIVE, FAST).",
    unita: [
      {
        id: "u-6-1",
        codice: "Unità 6.1",
        titolo: "Gradi di amicizia, reciprocità e organizzare uscite insieme",
        sottotitolo: "Distinguere conoscenti e amici, riconoscere le relazioni sane e formulare inviti con Piano B",
        passiSST: "Passo SST 12 / Abilità 7: L’Amicizia · Trovare interessi comuni, Fare complimenti, Organizzare un appuntamento (pp. 19-22 · Fig. 3.8 p. 32 e Fig. 3.12b p. 37)",
        obiettiviOsservabili: [
          "Distinguere su S06 i comportamenti da conoscente, compagno e amico fidato.",
          "Riconoscere su S07 la differenza tra una relazione funzionale reciproca e una relazione manipolatoria, simbiotica o di controllo (Life Skills p. 14).",
          "Formulare un invito completo su S09 (Attività + Giorno/Ora/Durata + Libertà di dire no + Piano B)."
        ],
        sintesiTeorica: "Unendo i 3 sotto-passi dell’Abilità 7 del Manuale SST (Trovare interessi comuni, Fare complimenti, Organizzare un appuntamento, pp. 19-22), gli Incontri 06, 07 e 09 di Libro ChatGPT (Schede S06, S07, S09) e la fondamentale scheda teorica del Cap. 7 di Life Skills-typst.pdf (Relazioni funzionali vs manipolatorie, di invasione/simbiosi e di controllo, p. 14), offriamo ai ragazzi criteri concreti per scegliere di chi fidarsi e per organizzare incontri nel tempo libero senza ansia da imprevisto.",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Inserimento dell’orario di FINE prevista nell’invito («dalle 16:00 alle 17:15») e del Piano B a basso impatto sensoriale, indispensabili per ridurre l’ansia anticipatoria negli adolescenti neurodivergenti.",
        fonti: [
          { titolo: "Manuale SST-typst.pdf · Passo 12 / Abilità 7: L’Amicizia", dettaglio: "pp. 19-22 + Appendice Fig. 3.8 (p. 32) e Fig. 3.12b (p. 37)", tipo: "WORKSPACE" },
          { titolo: "Libro ChatGPT · Incontri 06 (S06), 07 (S07) e 09 (S09)", dettaglio: "pp. 33-40 e pp. 45-48 (Mappa relazioni, Reciprocità, Organizzare uscite)", tipo: "WORKSPACE" },
          { titolo: "Giommi & Perrotta · Il gioco, l’amicizia, l’amore", dettaglio: "pp. 49-54 (Stare bene insieme, L’amicizia e l’amore, Le simpatie, Le cotte e le passioni per personaggi/influencer)", tipo: "WORKSPACE" },
          { titolo: "Life Skills-typst.pdf · Cap. 7 Relazioni interpersonali", dettaglio: "pp. 11-14 (Relazioni funzionali vs manipolatorie, di invasione/simbiosi e di controllo) + Att. 7.4, 7.7, 7.11", tipo: "WORKSPACE" },
          { titolo: "Kassotaki · Far parte di un gruppo & Cosa mi succede", dettaglio: "In Gruppo Cap. 10 Veri amici (p. 143) + Cosa mi succede Amicizia (pp. 53-54)", tipo: "WORKSPACE" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 6.1 · GRADI DI AMICIZIA (S06), SIMPATIA vs COTTA (M6-B) E INVITO IN 4 PASSI (S09)",
          riferimentoAppendice: "Manuale SST-typst.pdf · Appendice Figura 3.8 (p. 32) + Giommi & Perrotta (pp. 50-54) + Life Skills Cap. 7 (p. 14) + Schede S06, S07, S09, M6-B",
          passiChiave: [
            "1. CONOSCENTE vs COMPAGNO vs AMICO vs SIMPATIA/COTTA (S06 + Giommi & Perrotta pp. 50-54): La fiducia si costruisce nel tempo osservando i comportamenti reali. Una «cotta» (o l’ammirazione per uno streamer/influencer) è un’emozione intensa nella mia testa, ma diventa una relazione solo se c’è conoscenza e reciprocità reale.",
            "2. RELAZIONE FUNZIONALE vs DISFUNZIONALE (Life Skills p. 14 · S07): Funzionale = Reciprocità e libertà di dire no · Manipolatoria = «Se sei mio amico devi...» · Controllo/Simbiosi = Gelosia e divieto di avere altri amici.",
            "3. ORGANIZZARE UN APPUNTAMENTO (SST p. 21 + S09): 1) Attività comune → 2) Luogo, giorno e DURATA (inizio/fine) → 3) Libertà esplicita di dire no → 4) Piano B se c’è troppo rumore o piove."
          ],
          voceDelGruppo: [
            "«Spesso confondo una semplice conoscenza con un’amicizia e ci rimango malissimo quando mi dicono di no.» (SST p. 19)",
            "«Proporre qualcosa da fare insieme è difficile: e se poi mi stanco dopo un’ora e non so come tornare a casa?»"
          ]
        },
        modellamentoAB: {
          scenario: "Proporre a un compagno con cui si condividono gli stessi gusti di vedersi sabato pomeriggio.",
          disfunzionale: {
            titolo: "Scena 1 · Invito vago oppure pressione manipolatoria sul rifiuto",
            battute: [
              { ruolo: "Conduttore A", testo: "Sabato vieni a casa mia tutto il pomeriggio! Se dici di no vuol dire che non sei un vero amico!" },
              { ruolo: "Conduttore B", testo: "Ma sabato ho il compleanno di mia nonna..." },
              { ruolo: "Conduttore A", testo: "Ecco, trovi sempre scuse!" }
            ],
            analisiGruppo: "Usare il senso di colpa («se sei mio amico devi...») trasforma un invito in una trappola manipolatoria (Life Skills p. 14)."
          },
          funzionale: {
            titolo: "Scena 2 · Invito chiaro con durata definita, libertà di dire no e Piano B (SST + S09)",
            battute: [
              { ruolo: "Conduttore A", testo: "Ciao B! Visto che a tutti e due piacciono i fumetti, sabato dalle 16:00 alle 17:15 pensavo di fare un giro in fumetteria e prendere una cioccolata. Ti va? Se sabato non puoi o sei stanco dimmelo tranquillamente!" },
              { ruolo: "Conduttore B", testo: "Sabato non riesco perché sono da mia nonna, ma domenica alle 16 per me sarebbe top!" },
              { ruolo: "Conduttore A", testo: "Andata per domenica dalle 16 alle 17:15! E se c’è troppa fila dentro, andiamo al parchetto lì accanto." }
            ],
            analisiGruppo: "Sapere in anticipo cosa si fa, a che ora inizia e a che ora finisce rende l’uscita leggera e sicura per entrambi."
          }
        },
        laboratorio: [
          {
            minuti: "65-85 min",
            titolo: "1 · Mappa dei Cerchi, Radar Relazioni Sane e Simpatia vs Cotta (Schede S06, S07 e M6-B)",
            descrizione: "Compilare S06, analizzare con S07 4 storie di amicizia e distinguere con M6-B tra Amicizia, Simpatia, Cotta (crush/limerence) e Passione parasociale (Giommi & Perrotta pp. 50-54).",
            adattamento11_13: "Focus su prestiti, giochi condivisi, rispetto dei turni e prime simpatie.",
            adattamento14_16: "Focus su esclusività possessiva, cotte non ricambiate (limerence), legami parasociali con creator/influencer e pressione sociale."
          },
          {
            minuti: "85-110 min",
            titolo: "2 · Progettazione di un’Uscita Accessibile con Piano B (Scheda S09 + SST p. 21)",
            descrizione: "In coppia, progettare un incontro di 60-90 minuti tenendo conto di budget, trasporto e livello di rumore, e provare la frase d’invito.",
            adattamento11_13: "Pomeriggio di gioco/merenda con genitori informati.",
            adattamento14_16: "Uscita autonoma in centro, cinema, parco o sessione online con orario definito."
          }
        ],
        missioni: {
          osservare: "Nota in settimana un gesto che ti fa sentire rispettato e libero in un’amicizia (Scheda S07).",
          provareConSupporto: "Fai un complimento sincero o proponi un breve momento condiviso (15-30 min) a un compagno o amico.",
          sperimentareInSicurezza: "Formula un invito completo usando i 4 punti della Scheda S09 (Attività + Giorno/Durata + Libertà di dire no + Piano B)."
        },
        schede: [
          {
            codice: "S06",
            titolo: "La mia mappa delle relazioni",
            sottotitolo: "La vicinanza non toglie mai il mio diritto a dire no. La fiducia si basa sui comportamenti.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 06 (p. 36)",
            tracciaCognitiva: ["IO al centro", "Persone fidate & Amici", "Compagni & Conoscenti"],
            campi: [
              { id: "s06_cerchi", etichetta: "Chi o quali personaggi metto nei vari cerchi (Persone fidate · Amici · Compagni · Conoscenti)?", placeholder: "Puoi usare nomi, iniziali o ruoli...", tipo: "textarea" },
              { id: "s06_fiducia", etichetta: "Quali comportamenti concreti costruiscono la mia fiducia nel tempo?", placeholder: "Mantiene i segreti, non mi prende in giro, accetta i miei no...", tipo: "textarea" },
              { id: "s06_privato", etichetta: "Quale informazione personale tengo solo per me o per le persone più fidate?", placeholder: "Temi privati...", tipo: "testo" },
              { id: "s06_dubbio", etichetta: "Se ho un dubbio su una relazione posso parlarne con...", placeholder: "Adulto o persona di riferimento...", tipo: "testo" }
            ]
          },
          {
            codice: "S07",
            titolo: "Dare e ricevere · Reciprocità vs Manipolazione",
            sottotitolo: "In una relazione funzionale entrambi possono scegliere liberamente (Life Skills p. 14).",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 07 (p. 40) + Life Skills Cap. 7 (p. 14)",
            tracciaCognitiva: ["NOTO cosa sta succedendo", "SCELGO una opzione utile", "CONTROLLO effetto e fatica"],
            campi: [
              { id: "s07_nutre", etichetta: "Un gesto che nutre una relazione sana (Reciprocità)...", placeholder: "Ascoltarsi a vicenda, alternare le scelte, rispettare le pause...", tipo: "textarea" },
              { id: "s07_contesto", etichetta: "Una cosa che dipende dal contesto e non è cattiveria (es. oggi è stanco o ha da studiare)...", placeholder: "Distinguere un imprevisto da un tradimento...", tipo: "textarea" },
              { id: "s07_danneggia", etichetta: "Un comportamento che mi danneggia (Manipolazione «Se sei mio amico devi...» o Controllo · Life Skills p. 14)...", placeholder: "Campanelli d’allarme...", tipo: "textarea" },
              { id: "s07_bisogno", etichetta: "Il bisogno o il confine che vorrei comunicare...", placeholder: "Cosa voglio chiarire...", tipo: "testo" }
            ]
          },
          {
            codice: "S09",
            titolo: "Un invito che lascia scelta",
            sottotitolo: "Un buon invito indica attività, durata e contiene sempre la possibilità di dire no.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 09 (p. 48) + Manuale SST Passo 12 (p. 21)",
            tracciaCognitiva: ["NOTO cosa sta succedendo", "SCELGO una opzione utile", "CONTROLLO effetto e fatica"],
            campi: [
              { id: "s09_cosa", etichetta: "Attività, luogo, giorno e durata (da che ora a che ora?)...", placeholder: "Es. Sabato dalle 16:00 alle 17:15 in fumetteria / al parco...", tipo: "textarea" },
              { id: "s09_fatica", etichetta: "Che cosa serve per partecipare senza troppa fatica sensoriale o organizzativa?", placeholder: "Posto tranquillo, sapere come torno a casa, budget chiaro...", tipo: "textarea" },
              { id: "s09_frase", etichetta: "La frase completa del mio invito (inclusa la libertà di dire no)...", placeholder: "«Ti va di... dalle... alle...? Se non puoi o sei stanco nessun problema!»", tipo: "textarea" },
              { id: "s09_pianob", etichetta: "Se cambia qualcosa o c’è troppo rumore, il nostro Piano B è...", placeholder: "Alternativa tranquilla concordata...", tipo: "testo" }
            ]
          },
          {
            codice: "M6-B",
            titolo: "Amicizia, Simpatia, Cotta o Crush Parasociale? Il Radar dei Legami",
            sottotitolo: "Distinguere un’emozione intensa nella mia testa dalla reciprocità costruita nel tempo.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "Giommi & Perrotta · Il gioco, l’amicizia, l’amore (pp. 49-54) + Manuale SST Passo 12 (pp. 19-21)",
            tracciaCognitiva: ["OSSERVO da quanto ci conosciamo", "DISTINGUO simpatia, cotta e amicizia", "VERIFICO la reciprocità"],
            campi: [
              {
                id: "m6b_bussola",
                etichetta: "1 · I 4 tipi di attrazione e legame (Giommi & Perrotta pp. 50-54): quale sto osservando?",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  "Simpatia iniziale: ci troviamo bene a parlare di un tema comune, ma ci conosciamo ancora poco",
                  "Amicizia reciproca: ci cerchiamo a vicenda, ci fidiamo e rispettiamo i nostri spazi e i nostri no",
                  "Cotta / Crush (Limerence): penso sempre a quella persona e ho il batticuore, ma devo verificare se ci conosciamo davvero e se è ricambiato",
                  "Passione per un Creator / Personaggio (Legame parasociale): ammiro uno youtuber/streamer/personaggio, ma ricordo che non mi conosce personalmente"
                ]
              },
              { id: "m6b_fatti", etichetta: "2 · Check di realtà sulla reciprocità: quali fatti concreti mostrano che la conoscenza è reciproca?", placeholder: "Es. Parliamo anche a scuola? Mi cerca anche lui/lei o scrivo solo io? Rispetta i miei tempi?", tipo: "textarea" },
              { id: "m6b_passo", etichetta: "3 · Qual è il passo giusto e proporzionato al livello attuale del nostro legame?", placeholder: "Es. Se è una simpatia iniziale, propongo una chiacchierata su un interesse comune invece di dichiarazioni improvvise...", tipo: "textarea" }
            ]
          }
        ]
      },
      {
        id: "u-6-2",
        codice: "Unità 6.2",
        titolo: "Problem solving interpersonale, fare richieste e Protocollo «Crash & Repair» (DEAR MAN · GIVE · FAST)",
        sottotitolo: "Adottare lo stile assertivo con amici e genitori, fare richieste chiare e riparare i disaccordi senza tagliare i ponti",
        passiSST: "Passo SST 10 / Abilità 6: Fare richieste e dire no (pp. 16-18 · Fig. 3.6 p. 31-32) + Libro ChatGPT Incontro 12 (S12, p. 60) + DBT-A Handouts 1-9 (pp. 365-373) + Giommi & Perrotta (pp. 18-21) + T. Breise (pp. 25, 42)",
        obiettiviOsservabili: [
          "Distinguere lo Stile Assertivo da quello Passivo e Aggressivo (Life Skills Tabella 7.1, p. 16).",
          "Costruire una richiesta assertiva (anche verso i genitori per negoziare privacy e autonomia, es. bussare alla porta · Breise p. 25) usando SST Abilità 6 e DBT-A DEAR MAN + GIVE + FAST.",
          "Applicare in coppia i 4 passaggi di problem solving della Scheda S12 per trovare un compromesso praticabile."
        ],
        sintesiTeorica: "Un disaccordo tra amici o in famiglia non significa che il legame sia rotto. Unendo il Passo 10 del Manuale SST (Abilità 6: Fare richieste, pp. 16-18, Fig. 3.6), la Tabella 7.1 degli Stili Relazionali di Life Skills-typst.pdf (Passivo, Aggressivo, Assertivo, pp. 15-16), l’Incontro 12 di Libro ChatGPT (Scheda S12, p. 60), la triade d’oro dell’Efficacia Interpersonale DBT-A (DEAR MAN, GIVE, FAST, pp. 365-373) e i capitoli sul rapporto con i genitori in pubertà di Giommi & Perrotta (pp. 18-21) e T. Breise (pp. 25, 42-43), forniamo ai ragazzi un protocollo completo di negoziazione e riparazione («Crash & Repair»).",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Protocollo «Crash & Repair» e Scheda M6-A che fonde i 3 passi SST del Fare Richieste con DEAR MAN, GIVE e FAST per prevenire sia il people-pleasing passivo sia il taglio netto impulsivo (splitting).",
        fonti: [
          { titolo: "Manuale SST-typst.pdf · Passo 10 / Abilità 6: Fare richieste", dettaglio: "pp. 16-18 + Appendice Fig. 3.6 La lavagna del fare richieste (p. 32)", tipo: "WORKSPACE" },
          { titolo: "DBT-A Skills Manual · Interpersonal Effectiveness Handouts 1-9", dettaglio: "Priorities (p. 365), GIVE (p. 367), DEAR MAN (p. 369), FAST (p. 371)", tipo: "WORKSPACE" },
          { titolo: "Giommi & Perrotta (pp. 18-21) & T. Breise (pp. 25, 42-43)", dettaglio: "Il rapporto con i genitori in pubertà, bisogno di privacy/segreti sani e chiedere di bussare alla porta", tipo: "WORKSPACE" },
          { titolo: "Life Skills-typst.pdf · Cap. 7 Tabella 7.1", dettaglio: "pp. 13-16 (Elementi dello stile Assertivo, Passivo e Aggressivo)", tipo: "WORKSPACE" },
          { titolo: "Libro ChatGPT · Incontro 12 & Scheda S12", dettaglio: "pp. 57-60 (Disaccordo e problem solving · STOP: scegliere una soluzione)", tipo: "WORKSPACE" },
          { titolo: "Protocollo Crash & Repair (Scheda M6-A)", dettaglio: "Riparazione strutturata dei conflitti amicali", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 6.2 · STILE ASSERTIVO, FARE RICHIESTE (SST 6) E TRIADE DBT-A (DEAR MAN · GIVE · FAST)",
          riferimentoAppendice: "Manuale SST-typst.pdf · Appendice Figura 3.6 (p. 32) + Life Skills Tab. 7.1 (p. 16) + DBT-A (pp. 367-371)",
          passiChiave: [
            "1. PASSIVO (Cedo e accumulo rabbia) vs AGGRESSIVO (Urlo/Blocco) vs ASSERTIVO (Rispetto me stesso E rispetto te · Life Skills p. 16).",
            "2. FARE RICHIESTE (SST Abilità 6 + DEAR MAN): D (Descrivo il fatto) · E (Esprimo come mi sento) · A (Affermo la richiesta gentile: «Mi piacerebbe se...») · R/N (Rinforzo il vantaggio e Negozio un compromesso, anche in famiglia per la mia privacy · Breise p. 25).",
            "3. GIVE (Gentile, Interessato, Valido l’altro, Tono morbido) + FAST (Corretto, NON chiedo scusa di avere un bisogno legittimo, Fedele ai miei valori, Sincero)."
          ],
          voceDelGruppo: [
            "«Se dici sempre sì, gli altri si approfittano di te; ma se dico di no mi sento in colpa e ho paura di perdere l’amicizia.» (SST p. 17)",
            "«Io non faccio mai richieste, preferisco sbrigarmela da solo o sparire.» (SST p. 17)"
          ]
        },
        modellamentoAB: {
          scenario: "Due amici devono scegliere cosa fare insieme, ma uno propone sempre posti troppo rumorosi e affollati.",
          disfunzionale: {
            titolo: "Scena 1 · Stile Passivo («Va bene tutto» e poi sparisce) vs Stile Aggressivo",
            battute: [
              { ruolo: "Conduttore B", testo: "Andiamo anche oggi pomeriggio al centro commerciale nell’ora di punta!" },
              { ruolo: "Conduttore A", testo: "Sì, sì, come vuoi tu, scusa se ti faccio perdere tempo...", notaRegia: "Stile Passivo: poi all’ultimo minuto A inventa una scusa e non esce più" }
            ],
            analisiGruppo: 'Dire di sì quando per noi è insostenibile ("magari vediamo", SST p. 17) rovina la fiducia più di un no sincero.'
          },
          funzionale: {
            titolo: "Scena 2 · Stile Assertivo con DEAR MAN + GIVE + FAST (Schede M6-A e S12)",
            battute: [
              { ruolo: "Conduttore B", testo: "Andiamo al centro commerciale alle cinque?" },
              { ruolo: "Conduttore A", testo: "Mi fa super piacere vederci oggi [GIVE]! Però il sabato alle cinque al centro commerciale c’è un rimbombo fortissimo [D] e dopo mezz’ora mi viene mal di testa e non riesco a parlare [E]. Ti andrebbe se andassimo nella fumetteria in via Roma o al parco e poi prendiamo i panini da portare via [A + N]? Così stiamo insieme due ore tranquilli senza caos [R]!" },
              { ruolo: "Conduttore B", testo: "Ci sta! Andiamo in via Roma allora!" }
            ],
            analisiGruppo: "A non si è scusato di avere una sensibilità acustica (FAST), ha validato l’amicizia (GIVE) e ha proposto una soluzione chiara (DEAR MAN)."
          }
        },
        laboratorio: [
          {
            minuti: "65-85 min",
            titolo: "1 · Officina DEAR MAN · GIVE · FAST (Scheda M6-A + Scenari SST pp. 17-18 & Casa)",
            descrizione: "Costruire e provare su M6-A una richiesta assertiva o la riparazione di un malinteso con un amico o familiare (es. chiedere ai genitori di bussare prima di entrare in camera/bagno · Breise p. 25; Giommi & Perrotta p. 19).",
            adattamento11_13: "Formula guidata in 4 blocchi (Fatto → Come mi sento → Cosa chiedo → Compromesso).",
            adattamento14_16: "Bilanciamento tra priorità dell’Obiettivo, della Relazione (GIVE) e del Rispetto di sé (FAST) con pari e genitori."
          },
          {
            minuti: "85-110 min",
            titolo: "2 · Negoziazione e Problem Solving a Coppie (Scheda S12)",
            descrizione: "Risolvere un disaccordo tra due esigenze diverse usando i 4 passaggi di S12 (STOP → Bisogni di entrambi → 3 Opzioni → Accordo di prova).",
            adattamento11_13: "Scenari su scelta del gioco, divisione materiali o cambio programma.",
            adattamento14_16: "Riparazione dopo un litigio in chat o negoziazione di orari e spazi di autonomia a casa."
          }
        ],
        missioni: {
          osservare: "Riconosci in settimana un esempio di stile Passivo, uno Aggressivo e uno Assertivo (Life Skills Tab. 7.1).",
          provareConSupporto: "Fai una richiesta chiara e gentile a una persona sicura usando i 3 Passi SST (Abilità 6).",
          sperimentareInSicurezza: "Usa la struttura DEAR MAN (M6-A) o la Scheda S12 per proporre un compromesso in un piccolo disaccordo."
        },
        schede: [
          {
            codice: "S12",
            titolo: "STOP · Scegliere una soluzione insieme",
            sottotitolo: "Un accordo funziona davvero solo se rispetta i confini di tutti.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 12 (p. 60)",
            tracciaCognitiva: ["STOP sicurezza e pausa", "OPZIONI bisogni e alternative", "PROVA accordo e controllo"],
            campi: [
              { id: "s12_stop", etichetta: "STOP: sono al sicuro e abbastanza calmo (Zona 0-2) per parlare, o serve prima una pausa?", placeholder: "Verifica del termometro...", tipo: "testo" },
              { id: "s12_bisogni", etichetta: "Problema e bisogni: che cosa serve a me e che cosa serve all’altro?", placeholder: "Il mio bisogno: ... · Il bisogno dell’altro: ...", tipo: "textarea" },
              { id: "s12_alternative", etichetta: "Alternative e conseguenze (almeno 2-3 opzioni possibili)...", placeholder: "Opzione 1: ... · Opzione 2: ... · Opzione 3 (compromesso): ...", tipo: "textarea" },
              { id: "s12_prova", etichetta: "Prova: quale accordo scegliamo di provare e quando controlliamo se ha funzionato?", placeholder: "Il nostro patto pratico...", tipo: "textarea" }
            ]
          },
          {
            codice: "M6-A",
            titolo: "Protocollo Crash & Repair · DEAR MAN, GIVE & FAST",
            sottotitolo: "Chiedo ciò di cui ho bisogno con chiarezza, proteggendo sia l’amicizia sia la mia dignità.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "DBT-A Interpersonal Effectiveness Handouts 3, 5, 7 (pp. 367-371) + Manuale SST Passo 10 Fig. 3.6 (p. 32) + Life Skills Tab. 7.1 (p. 16)",
            tracciaCognitiva: ["DEAR MAN chiedo chiaro", "GIVE curo il legame", "FAST rispetto me stesso"],
            campi: [
              { id: "m6a_describe", etichetta: 'D · Descrivo il fatto (senza accusare con "Tu sei sempre..."):', placeholder: "«Quando succede che...»", tipo: "testo" },
              { id: "m6a_express", etichetta: "E · Esprimo come mi sento io:", placeholder: "«...io mi sento / vado in fatica perché...»", tipo: "testo" },
              { id: "m6a_assert", etichetta: "A · Affermo la mia richiesta specifica (SST Passo 10):", placeholder: "«...perciò ti chiedo se puoi / mi piacerebbe che...»", tipo: "testo" },
              { id: "m6a_reinforce", etichetta: "R + N · Rinforzo il vantaggio per entrambi e propongo un compromesso (Negotiate):", placeholder: "«...così stiamo bene tutti e due! Oppure possiamo fare...»", tipo: "textarea" },
              {
                id: "m6a_check",
                etichetta: "Check Stile Assertivo (GIVE & FAST):",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  "GIVE · Ho usato un tono gentile e ho ascoltato anche il punto di vista dell’altro",
                  "FAST · Non mi sono scusato per il fatto di avere un bisogno legittimo",
                  'FAST · Non ho detto un "sì" finto che non posso mantenere'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "mod-7",
    numero: "MODULO 07",
    titolo: "Affettività, Sessualità, Confini e Consenso",
    coloreCategoria: "#a93279",
    descrizioneBreve: "Bersaglio a 6 Cerchi (Tatto, Confidenze, Digitale), Privacy vs Segreti Tossici, cambiamenti in pubertà (ragazze e ragazzi), Pubblico vs Privato, Realtà vs Porno, Corteggiamento SST, Sesso Sicuro e Consenso F.R.I.E.S.",
    unita: [
      {
        id: "u-7-1",
        codice: "Unità 7.1",
        titolo: "Confini personali, distanza nelle relazioni e Scudo contro Pressioni e Segreti Tossici",
        sottotitolo: "Mappare i 6 Cerchi delle relazioni, distinguere Privacy e Segreti Tossici, esercitare il diritto di dire NO e tutelarsi online",
        passiSST: "Libro ChatGPT Incontro 15 (Scheda S15, p. 72) & Incontro 06 (S06) + Kassotaki CNV Cap. 7-8 (pp. 80-94) + Cosa mi succede (p. 34) + Pandora/D. Gómez (pp. 12-54) + Giommi & Perrotta (pp. 61-69)",
        obiettiviOsservabili: [
          "Compilare il Bersaglio a 6 Cerchi (M7-A) distinguendo i permessi di Contatto fisico, Confidenze verbali e Spazio digitale per ogni cerchio.",
          "Formulare un «No» fermo e sereno (anche verso amici o parenti, es. «Preferisco salutarti con la mano», Cosa mi succede p. 34) e rispondere al «No» altrui fermandosi subito.",
          "Distinguere tra Privacy/Segreto Buono e Segreto Tossico/Manipolatorio, sapendo che il blocco da paura (freezing) non è mai consenso né colpa (Pandora/Gómez pp. 39-42; Giommi & Perrotta pp. 61-69)."
        ],
        sintesiTeorica: "Unendo l’Incontro 15 di Libro ChatGPT (Scheda S15, pp. 69-72), i capitoli su Spazio personale e Uso del tatto di Kassotaki (CNV Cap. 7-8, pp. 80-94), le indicazioni del Manuale SST sugli argomenti privati (p. 25), «Cosa mi succede (Ragazzi)» (p. 34), i principi di prevenzione primaria di Daniela Gómez («Il mio corpo è solo mio», pp. 12-54: consenso anche nelle visite mediche, distinzione tra segreti sani e segreti che fanno stare male, rimozione del senso di colpa se sul momento ci si blocca in freezing, allerta profili falsi online) e le pagine di Giommi & Perrotta su scherzi pesanti e sexting (pp. 61-69), costruiamo con il modello Circles® una mappa a 6 Cerchi che protegge sia dall’invadenza fisica/digitale sia dalla manipolazione.",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Adattamento 11-16 anni del Circles® Curriculum (Scheda M7-A) + Scheda M7-D («Privacy vs Segreti Tossici, Scudo Anti-Pressione e Sicurezza Online»).",
        fonti: [
          { titolo: "Libro ChatGPT · Incontro 15 (S15) & Incontro 06 (S06)", dettaglio: "pp. 69-72 (Confini, pressione e assertività · Il mio no e il no degli altri)", tipo: "WORKSPACE" },
          { titolo: "Kassotaki · La comunicazione non verbale", dettaglio: "Cap. 7 Spazio personale (p. 80) & Cap. 8 L’uso del tatto (p. 91)", tipo: "WORKSPACE" },
          { titolo: "Pandora Editorial / D. Gómez · Il mio corpo è solo mio", dettaglio: "pp. 12-54 (Confini corporei, permesso medico p. 25, Segreti tossici pp. 39-40, derecolpevolizzazione del freezing p. 41, rischi online p. 50)", tipo: "WORKSPACE" },
          { titolo: "Giommi & Perrotta · Il gioco, l’amicizia, l’amore", dettaglio: "pp. 61-69 (Rispetto del corpo, scherzi pesanti tra coetanei, pressione sul sexting e leggi di tutela)", tipo: "WORKSPACE" },
          { titolo: "Cosa mi succede (Ragazzi)-OCR.pdf", dettaglio: 'p. 34 (Il diritto di dire "NO" anche al bacio dei parenti: "Preferisco salutarti con la mano") e pp. 51-52', tipo: "WORKSPACE" },
          { titolo: "Manuale SST-typst.pdf · Passo 14 (Abilità 8)", dettaglio: "p. 25 (Confidenze e temi intimi/sessuali da non esporre in contesti non intimi)", tipo: "WORKSPACE" },
          { titolo: "DBT-A Skills Manual · IE Handouts 10-11", dettaglio: 'Factors to Consider in Asking or Saying "No" (pp. 374-375)', tipo: "WORKSPACE" },
          { titolo: "Bersaglio a 6 Cerchi & Scudo Segreti/Web (Schede M7-A e M7-D)", dettaglio: "Geometria visiva di Tatto, Parole, Spazio Digitale e Prevenzione Manipolazione", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 7.1 · IL BERSAGLIO A 6 CERCHI, IL DIRITTO AL NO E LO SCUDO CONTRO SEGRETI TOSSICI",
          riferimentoAppendice: "Libro ChatGPT Scheda S15 (p. 72) + Cosa mi succede (p. 34) + Pandora/Gómez (pp. 25-50) + Giommi & Perrotta (pp. 61-69)",
          passiChiave: [
            "1. I 6 CERCHI (M7-A): 1) IO (Proprietario del mio corpo) → 2) Intimi/Famiglia fidata → 3) Amici stretti → 4) Compagni → 5) Adulti di ruolo/Medici (che chiedono sempre il permesso e spiegano cosa fanno · Gómez p. 25) → 6) Estranei online/offline.",
            "2. IL MIO NO E IL TUO NO (S15 + Cosa mi succede p. 34): La vicinanza non cancella mai il diritto di dire «No / Preferisco salutarti con la mano». E se sul momento mi blocco per la paura (freezing) e non riesco a dire No, NON è mai colpa mia (Gómez p. 41).",
            "3. PRIVACY vs SEGRETO TOSSICO (M7-D · Gómez pp. 39-40 + Giommi p. 69): La Privacy protegge i miei pensieri e mi fa stare bene; un Segreto Tossico («Non dirlo a nessuno altrimenti succede un guaio» o la richiesta di inviare foto intime) serve a chi prevarica e va sempre condiviso con un adulto fidato."
          ],
          voceDelGruppo: [
            "«Mi fanno paura le persone invadenti, le vivo come un attacco al mio spazio.» (SST p. 19)",
            "«A volte quando qualcuno insiste o fa uno scherzo pesante mi blocco e non mi escono le parole.»"
          ]
        },
        modellamentoAB: {
          scenario: "Un compagno insiste per leggere le chat sul telefono di A o per abbracciarlo quando A non se la sente.",
          disfunzionale: {
            titolo: "Scena 1 · Cedere per pressione («Se sei mio amico me lo fai fare») o insistere dopo un No",
            battute: [
              { ruolo: "Conduttore B", testo: "Dai, fammi leggere con chi stai scrivendo! Se non me lo fai vedere non sei mio amico!" },
              { ruolo: "Conduttore A", testo: "Uff... va bene, tieni, ma non mandare niente...", notaRegia: "Cede violando un proprio confine per paura del giudizio" }
            ],
            analisiGruppo: "Un vero amico non chiede mai di violare un tuo confine per dimostrare amicizia (S15)."
          },
          funzionale: {
            titolo: "Scena 2 · Confine fermo e gentile + Accettazione immediata del No",
            battute: [
              { ruolo: "Conduttore B", testo: "Dai, fammi leggere le tue chat private!" },
              { ruolo: "Conduttore A", testo: "No B, le chat sono nel mio Cerchio 1 privato e le tengo per me. Se vuoi giochiamo una partita insieme!" },
              { ruolo: "Conduttore B", testo: "Ok chiaro, scusa! Giochiamo pure. Ehi, posso darti il cinque?" },
              { ruolo: "Conduttore A", testo: "Il cinque volentieri!" }
            ],
            analisiGruppo: "A ha protetto il confine senza aggredire e B ha rispettato subito il No chiedendo il permesso per il gesto successivo."
          }
        },
        laboratorio: [
          {
            minuti: "65-88 min",
            titolo: "1 · Mappatura Personale sul Bersaglio a 6 Cerchi (Scheda M7-A)",
            descrizione: "Compilare per ciascuno dei 6 cerchi cosa è consentito per Contatto fisico, Argomenti/Segreti e Spazio digitale.",
            adattamento11_13: "Bersaglio visivo a colori con esempi concreti di scuola, parenti, visite mediche e giochi online.",
            adattamento14_16: "Approfondimento sulla differenza tra Cerchio 3 (Amici), Cerchio 4 (Compagni) e contatti solo online (Cerchio 6)."
          },
          {
            minuti: "88-110 min",
            titolo: "2 · Allenamento al «Mio No», Privacy vs Segreti Tossici e Scudo Digitale (Schede S15 e M7-D)",
            descrizione: "Micro-prove su come dire No a richieste invadenti e analisi su M7-D della differenza tra Privacy sana e Segreto Tossico / pressione per foto o scherzi pesanti (Giommi & Perrotta pp. 61-69; Gómez pp. 39-50).",
            adattamento11_13: "Prove con carte-situazione graduata e individuazione dei 2 adulti sicuri fuori e dentro casa.",
            adattamento14_16: "Gestione della pressione del gruppo (alcol/vape/scherzi pesanti/sexting, Cosa mi succede p. 52; Giommi & Perrotta p. 69)."
          }
        ],
        missioni: {
          osservare: "Osserva in settimana come cambiano i saluti e gli argomenti tra persone del Cerchio 3 (Amici) e del Cerchio 5 (Professori/Medici/Negozianti).",
          provareConSupporto: "Esprimi con calma a una persona fidata un tuo confine di spazio o di modalità di saluto.",
          sperimentareInSicurezza: "Quando qualcuno ti dice «No» o rifiuta una proposta in settimana, rispondi «Ok, tranquillo!» al primo colpo senza insistere."
        },
        schede: [
          {
            codice: "S15",
            titolo: "Il mio no e il no degli altri",
            sottotitolo: "Posso cambiare idea. Non devo dimostrare amicizia violando un confine.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 15 (p. 72)",
            tracciaCognitiva: ["MI PROTEGGO posso fermarmi", "CERCO AIUTO adulto sicuro", "RICONTROLLO se non basta, riprovo"],
            campi: [
              { id: "s15_confine", etichetta: "Un confine personale (fisico, emotivo o digitale) che voglio far rispettare...", placeholder: "Es. Non voglio essere abbracciato a sorpresa / Il mio telefono resta privato...", tipo: "textarea" },
              { id: "s15_miono", etichetta: "La frase per dire il mio NO o chiedere tempo...", placeholder: 'Es. "No grazie, questo non mi va" / "Preferisco salutarti con la mano" / "Ci penso"...', tipo: "textarea" },
              { id: "s15_tuono", etichetta: "Quando ricevo un NO da un’altra persona posso dire e fare...", placeholder: 'Mi fermo subito e dico: "Ok, nessun problema, grazie di avermelo detto"...', tipo: "textarea" },
              { id: "s15_pressione", etichetta: "Se mi sento sotto pressione o qualcuno insiste dopo il mio no, cerco aiuto da...", placeholder: "Adulto sicuro di riferimento...", tipo: "testo" }
            ]
          },
          {
            codice: "M7-A",
            titolo: "Il Bersaglio a 6 Cerchi · Contatto, Confidenze e Digitale",
            sottotitolo: "A ogni distanza relazionale corrispondono permessi diversi per il corpo, le parole e il web.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "Circles® Curriculum + Kassotaki CNV Cap. 7-8 (pp. 80-94) + Manuale SST (p. 25) + Cosa mi succede (pp. 34, 51)",
            tracciaCognitiva: ["CERCHIO 1-6 chi sei?", "TATTO cosa mi va?", "PAROLE E WEB cosa condivido?"],
            campi: [
              { id: "m7a_tatto", etichetta: "1 · Contatto Fisico: cosa mi va con gli Amici (Cerchio 3) vs con i Compagni/Conoscenti (Cerchio 4-5)?", placeholder: "Es. Cerchio 3: batti cinque o abbraccio se chiesto · Cerchio 4-5: solo saluto a voce o mano...", tipo: "textarea" },
              { id: "m7a_parole", etichetta: "2 · Confidenze Verbali (SST p. 25): quali temi tengo solo per il Cerchio 1-2-3 e NON racconto in classe/gruppo?", placeholder: "Cose intime, problemi familiari, cotte, dati privati...", tipo: "textarea" },
              { id: "m7a_digitale", etichetta: "3 · Spazio Digitale (Cosa mi succede p. 51): quali regole applico al Cerchio 6 (Sconosciuti online)?", placeholder: "Mai dare nome completo, scuola, indirizzo, numero o foto private...", tipo: "textarea" }
            ]
          },
          {
            codice: "M7-D",
            titolo: "Privacy vs Segreti Tossici, Scudo Anti-Pressione e Sicurezza Online",
            sottotitolo: "La privacy mi protegge; un segreto imposto con paura o ricatto non va mai mantenuto.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "Pandora Editorial / D. Gómez (pp. 21-50, 54) + Giommi & Perrotta (pp. 61-69)",
            tracciaCognitiva: ["DISTINGUO privacy e segreto tossico", "RICORDO il blocco non è consenso", "ATTIVO la mia rete di adulti sicuri"],
            campi: [
              {
                id: "m7d_regole_scudo",
                etichetta: "1 · I 4 Pilastri di Tutela Personale e Digitale (Gómez pp. 21-50; Giommi & Perrotta pp. 61-69):",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  "Privacy vs Segreto Tossico: un segreto buono (es. un regalo o il mio diario) mi fa stare sereno; un segreto che mi mette ansia, vergogna o minaccia («Non dirlo a nessuno!») va sempre detto a un adulto fidato",
                  "Il blocco (Freezing) non è consenso: se qualcuno fa uno scherzo pesante o invade il mio corpo e sul momento mi blocco senza riuscire a dire NO, NON è mai colpa mia (Gómez p. 41)",
                  'Scudo Foto e Sexting (Giommi p. 69): nessuno (nemmeno un fidanzato/a o amico stretto) ha diritto di chiedermi foto intime come "prova di fiducia"',
                  "Allerta Online (Gómez p. 50): diffido di profili online che fanno regali/complimenti eccessivi, chiedono di spostarsi in chat segrete o di non parlarne ai genitori"
                ]
              },
              { id: "m7d_risposta_pressione", etichetta: '2 · Cosa faccio e cosa dico se qualcuno in gruppo o in chat insiste con uno "scherzo pesante" o chiede una foto privata?', placeholder: "Es. Chiudo la chat / faccio screenshot di prova / mi allontano senza giustificarmi e avviso...", tipo: "textarea" },
              { id: "m7d_adulti_sicuri", etichetta: "3 · I miei 2 Adulti di Fiducia (uno in famiglia e uno fuori casa: scuola/TICE/sport · Gómez p. 49) a cui posso parlare senza paura:", placeholder: "1) In famiglia: ... · 2) Fuori casa: ...", tipo: "testo" }
            ]
          }
        ]
      },
      {
        id: "u-7-2",
        codice: "Unità 7.2",
        titolo: "Cambiamenti in adolescenza, affettività, corteggiamento, Realtà vs Porno e Consenso (F.R.I.E.S.)",
        sottotitolo: "Conoscere il corpo che cambia senza miti né stereotipi, distinguere Pubblico e Privato, muoversi nel corteggiamento SST, conoscere il sesso sicuro e praticare il consenso SÌ+SÌ",
        passiSST: "Passo SST 15 / Abilità 9: Il Corteggiamento (pp. 26-28 · Fig. 3.12a/b pp. 36-37) + Cosa mi succede (pp. 6-52) + Bambine Ribelli (pp. 15-106, 128) + Giommi & Perrotta (pp. 10-35, 54-84, 101-111) + T. Breise (pp. 10-38)",
        obiettiviOsservabili: [
          "Distinguere con chiarezza luoghi, comportamenti, argomenti e contenuti digitali Pubblici vs Privati e curare la routine quotidiana di igiene sensoriale (Scheda M7-B · Breise pp. 30-34; Cosa mi succede p. 47).",
          "Smontare i falsi miti sulla pubertà, sulla pornografia online e sui ruoli di genere, conoscendo le basi della salute sessuale e l’abilità di «Imparare a chiedere» a medici/consultori (Scheda M7-E · Giommi & Perrotta pp. 12-35, 70-84, 101-111).",
          "Applicare le 4 Domande Preliminari e i 5 Passi SST del Corteggiamento (Abilità 9, p. 27) e la regola del Consenso SÌ+SÌ / FORSE=NO / F.R.I.E.S. (Scheda M7-C)."
        ],
        sintesiTeorica: 'Questa unità integra in modo paritario e neurodiversity-affirming cinque fonti complementari: 1) «Cosa mi succede (Ragazzi)» (pubertà maschile e femminile, erezioni involontarie p. 20, sogni bagnati p. 19, identità e orientamento pp. 21-31, porno vs realtà pp. 39-40, igiene p. 47); 2) «Guida per bambine ribelli» (pubertà femminile, ciclo, dialogo testa/corpo p. 100, matematica del consenso SÌ+SÌ e FORSE=NO pp. 101-102, sexting p. 128); 3) «Il gioco, l’amicizia, l’amore» di Giommi & Perrotta (superamento degli stereotipi di ruolo pp. 12-15, paure maschili e femminili sulla crescita e sulla "prima volta" pp. 23-35, orientamento come variante naturale OMS e disforia di genere pp. 54-67, contraccezione, prevenzione IST e "Imparare a chiedere" pp. 70-84, domande frequenti dei ragazzi pp. 101-111); 4) «Tutto quello che un ragazzo deve sapere 10-13 anni» di T. Breise (ritmi individuali di sviluppo p. 22, muta vocale p. 15, igiene quotidiana dalla testa ai piedi pp. 30-34, sport/diario per scaricare la tensione pp. 37-43, depurato dagli stereotipi di genere); 5) l’Abilità 9 del Manuale SST (Il Corteggiamento, pp. 26-28, Fig. 3.12a/b).',
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Schede M7-B (Matrice Pubblico vs Privato & Igiene Sensoriale), M7-C (Semaforo del Flirt, 5 Passi SST & Consenso F.R.I.E.S.) e M7-E (Le Domande dei Ragazzi · Miti del Corpo, Salute e Saper Chiedere).",
        fonti: [
          { titolo: "Cosa mi succede (Ragazzi)-OCR.pdf", dettaglio: "Corpo, voce, erezioni/polluzioni e privacy (pp. 6-20), Genere e orientamento (pp. 21-31), Consenso (p. 34), Porno vs Realtà (pp. 39-40), Igiene (pp. 47-50)", tipo: "WORKSPACE" },
          { titolo: "Guida per bambine ribelli. Alla scoperta del corpo che cambia", dettaglio: "Pubertà e ciclo (pp. 15-74), Primo amore e testa/corpo (pp. 89-100), Consenso SÌ+SÌ / FORSE=NO (pp. 101-102), Sexting e reato diffusione foto (p. 128)", tipo: "WORKSPACE" },
          { titolo: "Giommi & Perrotta · Il gioco, l’amicizia, l’amore", dettaglio: "Ruoli senza stereotipi (pp. 12-15), Paure pubertà e prima volta (pp. 23-35, 57-60), Orientamento e DIG (pp. 54-67), Contraccezione, IST e Imparare a chiedere (pp. 70-84), Domande dei ragazzi (pp. 101-111)", tipo: "WORKSPACE" },
          { titolo: "T. Breise · Tutto quello che un ragazzo deve sapere (10-13 anni)", dettaglio: "Ritmi individuali di sviluppo e muta vocale (pp. 14-22), Igiene personale quotidiana e acne (pp. 30-34), Movimento e diario per gestire gli sbalzi emotivi (pp. 37-43)", tipo: "WORKSPACE" },
          { titolo: "Manuale SST-typst.pdf · Passo 15 / Abilità 9: Il Corteggiamento", dettaglio: "pp. 26-28 + Appendice Fig. 3.12a e 3.12b La lavagna del corteggiamento (pp. 36-37)", tipo: "WORKSPACE" },
          { titolo: "Life Skills-typst.pdf · Att. 6.5 & Cap. 7", dettaglio: "I cambiamenti nell’adolescenza (p. 7) & Relazioni di controllo/gelosia (p. 14)", tipo: "WORKSPACE" },
          { titolo: "Hénault / Caretto + Modello F.R.I.E.S. (Schede M7-B, M7-C, M7-E)", dettaglio: "Distinzione Pubblico/Privato, Semaforo del Flirt, Consenso esplicito e FAQ scientifiche", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 7.2 · PUBBLICO vs PRIVATO, CORPO SENZA MITI, CORTEGGIAMENTO (SST 9) E CONSENSO SÌ+SÌ",
          riferimentoAppendice: "Manuale SST-typst.pdf · Appendice Figure 3.12a e 3.12b (pp. 36-37) + Bambine Ribelli (p. 102) + Cosa mi succede (pp. 18, 34, 40, 47) + Giommi & Perrotta (pp. 23-35, 70-84) + Breise (pp. 22, 30-34)",
          passiChiave: [
            "1. OGNI CORPO HA IL SUO RITMO & CURA PRIVATA (Breise pp. 22, 30-34 + Cosa mi succede pp. 18, 47): Non esiste un’età uguale per tutti per scatto di crescita, muta della voce o ciclo. Nudità, autoerotismo e igiene intima avvengono sempre in PRIVATO (porta chiusa). Con gli ormoni il sudore cambia: lavarsi ogni giorno e cambiare maglietta/intimo fa stare bene sé e gli altri.",
            "2. ZERO STEREOTIPI, PORNO ≠ REALTÀ & SAPER CHIEDERE (Giommi & Perrotta pp. 12-15, 25, 70-84 + Cosa mi succede p. 40): Sensibilità ed emozioni appartengono a tutti i generi. I video porno sono finzione scenica e le paure sul confronto fisico sono infondate. Per salute, contraccezione e prevenzione IST si chiede a medici e consultori giovanni (anche in forma gratuita e riservata).",
            "3. CORTEGGIAMENTO IN 5 PASSI (SST Abilità 9, p. 27 · Fig. 3.12a): 1) Verifico se lo/la conosco, è libero/a e affidabile → 2) Propongo un’attività semplice → 3) Ascolto la risposta → 4) Se è SÌ decidiamo giorno/ora/luogo → 5) Se è NO o «Restiamo amici», ringrazio per la sincerità e MI FERMO SUBITO.",
            "4. MATEMATICA DEL CONSENSO (Bambine Ribelli p. 102 + F.R.I.E.S.): SÌ + SÌ = SÌ · SÌ + NO = NO · FORSE / SILENZIO = NO! Chiedere a parole chiare («Posso darti un bacio / tenerti la mano?») evita ogni fraintendimento, e si può sempre cambiare idea."
          ],
          voceDelGruppo: [
            "«Il rischio è di fraintendere: non so se dopo un appuntamento posso dare un bacio o se siamo solo amici.» (SST p. 28)",
            "«A volte rischio di essere troppo esplicito o mi innamoro di persone fuori portata.» (SST p. 28)",
            "«Non capisco perché nel corteggiamento le persone dicono una cosa e ne intendono un’altra!» (SST p. 28)"
          ]
        },
        modellamentoAB: {
          scenario: "Chiedere di uscire a una persona che ci piace (SST Abilità 9) e gestire con rispetto sia la risposta positiva (chiedendo il consenso per il contatto) sia un eventuale rifiuto.",
          disfunzionale: {
            titolo: "Scena 1 · Insistenza dopo un rifiuto o contatto fisico senza chiedere il permesso",
            battute: [
              { ruolo: "Conduttore A", testo: "Devi uscire con me sabato! Ti ho già mandato 20 messaggi!" },
              { ruolo: "Conduttore B", testo: "Scusa A, ma ti vedo solo come un amico, non mi va di uscire in coppia." },
              { ruolo: "Conduttore A", testo: "Non me ne importa niente, io sabato ti aspetto sotto casa tua finché non dici di sì!" }
            ],
            analisiGruppo: "Non accettare un No nel corteggiamento spaventa l’altra persona e viola la sua libertà (SST p. 27)."
          },
          funzionale: {
            titolo: "Scena 2 · I 5 Passi SST del Corteggiamento + Rispetto del No / Consenso Esplicito",
            battute: [
              { ruolo: "Conduttore A", testo: "Ciao B! Nelle ultime settimane mi sono trovato benissimo a parlare di musica con te [Passo 1]. Ti andrebbe venerdì dopo scuola di andare a prendere un gelato insieme [Passo 2]?" },
              { ruolo: "Conduttore B", testo: "Veramente A mi trovo bene anch’io, ma come amici, non per un appuntamento." },
              { ruolo: "Conduttore A", testo: "Ok B, grazie di essere stata sincera con me! Allora restiamo amici tranquillamente, ci vediamo domani in classe [Passo 5 SST]." },
              { ruolo: "Conduttore B", testo: "(Versione alternativa se entrambi sono d’accordo a fine uscita): È stato un bel pomeriggio! Posso tenerti per mano / darti un bacio sulla guancia?", notaRegia: "Domanda esplicita SÌ+SÌ" }
            ],
            analisiGruppo: "Chiedere con semplicità e accettare con dignità qualsiasi risposta rende sicuri e rispettati entrambi."
          }
        },
        laboratorio: [
          {
            minuti: "65-85 min",
            titolo: "1 · Scatola delle Domande Anonime + Mappa Pubblico/Privato e Vero/Falso Scientifico (Schede M7-B e M7-E)",
            descrizione: "Risposta scientifica e rassicurante dei conduttori ai bigliettini anonimi della scatola, compilazione della matrice Pubblico vs Privato (M7-B) e discussione delle FAQ su corpo, igiene e salute (M7-E · Giommi & Perrotta pp. 101-111; Breise pp. 14-38; Cosa mi succede; Bambine Ribelli).",
            adattamento11_13: "Focus su ritmi individuali della pubertà, muta vocale, routine doccia/deodorante/cambio (Breise pp. 30-34), spazio privato a porta chiusa e sicurezza social.",
            adattamento14_16: "Focus su dialogo testa/corpo, falsi miti del porno online, rispetto di orientamento e identità (Giommi pp. 54-67), basi di contraccezione/prevenzione IST e utilizzo dei consultori giovani (Giommi pp. 70-84)."
          },
          {
            minuti: "85-110 min",
            titolo: "2 · Il Semaforo del Corteggiamento SST 9 e il Quiz del Consenso F.R.I.E.S. (Scheda M7-C)",
            descrizione: "Valutare 6 scenari relazionali distinguendo Cortesia vs Flirt, applicando i 5 Passi SST (Fig. 3.12a/b) e verificando l’equazione SÌ+SÌ / FORSE=NO.",
            adattamento11_13: "Gestione delle prime cotte, rispetto della privacy altrui e diritto di dire no.",
            adattamento14_16: "Simulazione di invito a un appuntamento, conclusione e richiesta di consenso esplicito per ogni passo fisico."
          }
        ],
        missioni: {
          osservare: "Osserva in un film, serie o anime una scena romantica: i personaggi hanno rispettato il consenso (SÌ+SÌ) e il diritto di dire No, o hanno usato comportamenti da film che nella realtà sarebbero invadenti?",
          provareConSupporto: "Cura in settimana un’abitudine quotidiana di benessere corporeo e igiene sensoriale scelta dalla Scheda M7-B / M7-E.",
          sperimentareInSicurezza: "Pratica la regola del Consenso Esplicito nelle interazioni quotidiane («Posso farti vedere questo? / Ti va se...?») e rispetta ogni «Forse» come un «No»."
        },
        schede: [
          {
            codice: "M7-B",
            titolo: "Cambiamenti in Adolescenza, Pubblico vs Privato & Tutela Digitale",
            sottotitolo: "Conoscere come cambia il corpo e distinguere ciò che è pubblico da ciò che è privato ci rende liberi e sicuri.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "Cosa mi succede (Ragazzi) (pp. 6-20, 39-50) + Guida per bambine ribelli (pp. 15-74, 128) + T. Breise (pp. 30-34) + Manuale SST (p. 25)",
            tracciaCognitiva: ["CONOSCO il corpo che cambia", "DISTINGUO pubblico e privato", "MI PROTEGGO sul web"],
            campi: [
              { id: "m7b_pubblico", etichetta: "Cosa appartiene allo spazio PUBBLICO (Scuola, bus, gruppo) vs PRIVATO (Camera mia o bagno con porta chiusa · Cosa mi succede p. 18)?", placeholder: "Luoghi, gesti, abbigliamento e argomenti...", tipo: "textarea" },
              { id: "m7b_igiene", etichetta: "La mia routine personale di benessere e igiene sensoriale in pubertà (Cosa mi succede pp. 43-50; T. Breise pp. 30-34):", placeholder: "Doccia quotidiana (specialmente dopo lo sport), detergente viso delicato, deodorante adatto alla mia sensibilità olfattiva, cambio giornaliero di maglietta e intimo...", tipo: "textarea" },
              {
                id: "m7b_verofalso",
                etichetta: "3 Regole di Realtà e Tutela che ricordo sempre:",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  "I video porno online sono finzione recitata per la telecamera e NON mostrano come funzionano davvero l’affetto e il consenso (Cosa mi succede p. 40)",
                  'Se un compagno mostra video per adulti o foto intime sul telefono, ho il diritto di dire "Non voglio vederlo" e allontanarmi',
                  "Diffondere foto intime senza consenso è un reato: chi lo subisce non ha alcuna colpa e deve chiedere subito aiuto a un adulto fidato (Bambine Ribelli p. 128)"
                ]
              }
            ]
          },
          {
            codice: "M7-C",
            titolo: "Corteggiamento (SST 9) & Matematica del Consenso F.R.I.E.S.",
            sottotitolo: "SÌ + SÌ = SÌ · SÌ + NO = NO · FORSE / SILENZIO = NO. Nel dubbio, chiedo sempre a parole chiare!",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "Manuale SST Passo 15 / Abilità 9 Fig. 3.12a-b (pp. 26-27, 36-37) + Guida per bambine ribelli (pp. 100-102) + Cosa mi succede (pp. 32-35)",
            tracciaCognitiva: ["VERIFICO le 4 domande SST", "PROPONGO senza pressione", "CHIEDO il consenso SÌ+SÌ"],
            campi: [
              {
                id: "m7c_domande_sst",
                etichetta: "Le 4 Domande Preliminari prima di chiedere un appuntamento (Manuale SST p. 27 · Fig. 3.12a):",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  "1 · Quanto conosco davvero questa persona? (Abbiamo già parlato e scherzato?)",
                  "2 · È disponibile/libera e di un’età compatibile con la mia?",
                  "3 · È una persona affidabile e rispettosa con cui mi sento al sicuro?",
                  "4 · Abbiamo interessi in comune e manda segnali verdi reciproci?"
                ]
              },
              { id: "m7c_passi_sst", etichetta: 'Se chiedo di uscire e la persona risponde "No" o "Preferisco restare amici", il Passo 5 SST dice che io faccio:', placeholder: 'Ringrazio per la sincerità ("Ok, grazie di avermelo detto!"), rispetto la sua decisione e MI FERMO senza insistere...', tipo: "textarea" },
              { id: "m7c_rifiutare", etichetta: "Se qualcuno fa un approccio che non desidero (SST p. 27), i miei 3 passi sono:", placeholder: '1) Dico con tono fermo "No, non mi va" · 2) Se è un amico spiego il motivo · 3) Se insiste mi allontano e chiedo aiuto...', tipo: "textarea" },
              { id: "m7c_fries", etichetta: "Perché nella regola F.R.I.E.S. e di Bambine Ribelli (p. 102) un «FORSE» o il silenzio valgono sempre come un «NO»?", placeholder: "Perché il consenso deve essere libero, entusiasta (SÌ+SÌ), specifico e sempre reversibile...", tipo: "textarea" }
            ]
          },
          {
            codice: "M7-E",
            titolo: "Le Domande dei Ragazzi · Corpo, Miti, Salute e Saper Chiedere",
            sottotitolo: "Risposte scientifiche senza vergogna né stereotipi per stare bene nel proprio corpo.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "Giommi & Perrotta · Il gioco, l’amicizia, l’amore (pp. 12-35, 54-84, 101-111) + T. Breise (pp. 14-38, 43)",
            tracciaCognitiva: ["SMONTO i falsi miti", "RISPETTO i miei tempi", "CHIEDO a fonti sicure"],
            campi: [
              {
                id: "m7e_verita_scientifiche",
                etichetta: "1 · Bussola Scientifica contro l’ansia da confronto (Giommi & Perrotta pp. 12-35, 54-60, 101-111; Breise pp. 14-24):",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  "Ritmi unici: non esiste un’età identica per tutti per crescita, muta della voce, barba, seno o prima mestruazione/eiaculazione (Breise p. 22; Giommi p. 23)",
                  "Zero stereotipi di genere: provare paura, tenerezza, vergogna o commozione è normale e sano per qualsiasi ragazzo o ragazza (Giommi p. 12; Breise p. 24)",
                  "Salute e rispetto: nella vicinanza affettiva e sessuale contano la fiducia, la comunicazione e il rispetto reciproco, mai le prestazioni da film (Giommi pp. 25, 57-60)",
                  "Protezione e sesso sicuro (14-16a): il preservativo è l’unico metodo che protegge contemporaneamente sia dalle gravidanze indesiderate sia dalle Infezioni Sessualmente Trasmesse (IST · Giommi pp. 74, 79-84)"
                ]
              },
              { id: "m7e_valvola_sfogo", etichetta: "2 · Quando gli sbalzi ormonali o i cambiamenti mi fanno sentire confuso o irritabile, cosa mi aiuta a scaricare la tensione in modo sano (Breise pp. 37-38, 43)?", placeholder: "Es. Fare movimento/sport, scrivere su un diario privato solo mio, ascoltare musica in cuffia, fare una doccia calda...", tipo: "textarea" },
              { id: "m7e_saper_chiedere", etichetta: "3 · «Imparare a chiedere» (Giommi p. 71; Breise p. 7): se ho un dubbio sul corpo, sull’affettività o sulla salute, a quali fonti/professionisti sicuri posso rivolgermi invece di cercare risposte a caso online?", placeholder: "Es. Medico di fiducia, Spazio Giovani / Consultorio familiare gratuito e riservato, psicologo/educatore TICE, genitore...", tipo: "textarea" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "mod-8",
    numero: "MODULO 08 · CONCLUSIVO",
    titolo: "La Mia Cassetta degli Attrezzi",
    coloreCategoria: "#0e6655",
    descrizioneBreve: "Bilancio del percorso, selezione degli strumenti personali a basso costo energetico, Crisis Survival Kit per scuola/casa, piano Cope Ahead ed esportazione Dashboard.",
    unita: [
      {
        id: "u-8-1",
        codice: "Unità 8.1",
        titolo: "La mia Cassetta degli Attrezzi, Kit per Scuola/Casa e Piano Futuro (Cope Ahead)",
        sottotitolo: "Scegliere gli strumenti che funzionano per me, preparare i prossimi passi e salutare il gruppo",
        passiSST: "Passi SST 16-17: Consolidamento e Lavagne riassuntive (Appendice Fig. 3.11 e 3.12b pp. 35, 37) + Libro ChatGPT Incontro 16 (S16, p. 76) + DBT-A Handouts 13 & 15",
        obiettiviOsservabili: [
          "Selezionare i propri 5 attrezzi preferiti tra i 7 Moduli valutandone efficacia e sostenibilità energetica.",
          "Compilare il proprio Manuale Personale (S16) e la Dashboard Cassetta degli Attrezzi (M8-A) con il piano Cope Ahead.",
          "Scambiare un feedback positivo specifico e autentico attraverso la Cassetta della Posta del gruppo (Life Skills Att. 7.1 e 7.18)."
        ],
        sintesiTeorica: "L’incontro conclusivo consolida l’autodeterminazione del ragazzo (Libro ChatGPT Incontro 16, pp. 73-76; Manuale SST Lavagne riassuntive pp. 35, 37; DBT-A Handout 13 Crisis Survival Kit p. 298 e Handout 15 Building Mastery and Coping Ahead p. 349). Il successo del percorso non è «sembrare neurotipici», ma avere nello zaino gli strumenti scelti da sé per comunicare, regolare la propria batteria, coltivare amicizie reciproche e proteggere i propri confini.",
        notaIntegrazioneA3: "[INTEGRAZIONE CLINICA A3]: Dashboard personale esportabile (M8-A) sincronizzata con tutti i moduli della WebApp «Taccuino A3».",
        fonti: [
          { titolo: "Libro ChatGPT · Incontro 16 (S16) & Appendici A1-A2", dettaglio: "pp. 73-80 (La mia cassetta degli attrezzi · Il mio manuale personale)", tipo: "WORKSPACE" },
          { titolo: "Manuale SST-typst.pdf · Appendice Figure 3.11 e 3.12b", dettaglio: "pp. 35, 37 (Lavagne riassuntive delle abilità sociali, amicali e di corteggiamento)", tipo: "WORKSPACE" },
          { titolo: "DBT-A Skills Manual · DT Handout 13 & ER Handout 15", dettaglio: "Create Your Crisis Survival Kit (p. 298) & Building Mastery and Coping Ahead (p. 349)", tipo: "WORKSPACE" },
          { titolo: "Life Skills-typst.pdf · Att. 6.15, 7.1 e 7.18", dettaglio: "Competenze e ricompense (p. 9), Il feedback positivo (p. 16), Cassetta della posta (p. 21)", tipo: "WORKSPACE" },
          { titolo: "Dashboard Personale Esportabile (Scheda M8-A)", dettaglio: "Sintesi interattiva e stampabile della Cassetta degli Attrezzi A3", tipo: "INTEGRAZIONE_A3" }
        ],
        lavagnaSST: {
          titolo: "LAVAGNA 8.1 · LA MIA CASSETTA DEGLI ATTREZZI (S16) E IL PIANO COPE AHEAD (M8-A)",
          riferimentoAppendice: "Libro ChatGPT Scheda S16 (p. 76) + Manuale SST Appendice Fig. 3.11/3.12b (pp. 35, 37) + DBT-A (pp. 298, 349)",
          passiChiave: [
            "1. BILANCIO PERSONALE (S16): Tengo nella mia cassetta gli strumenti che mi aiutano davvero senza prosciugarmi la batteria.",
            "2. IL MIO KIT TASCABILE PER SCUOLA E CASA (DBT-A Handout 13, p. 298): 1 Oggetto sensoriale + 1 Mossa TIPP + 1 Frase per chiedere pausa/dire no + 2 Adulti sicuri.",
            "3. PIANO COPE AHEAD (DBT-A Handout 15, p. 349): Immagino una situazione futura impegnativa e preparo già oggi il mio Piano A e il mio Piano B."
          ],
          voceDelGruppo: [
            "«Ora so che posso chiedere una pausa o dire di no prima di arrivare a scoppiare.»",
            "«In questo gruppo non ho dovuto fingere di essere qualcun altro.»"
          ]
        },
        modellamentoAB: {
          scenario: "Ripensare a un momento di fatica della settimana e preparare il piano Cope Ahead per i prossimi mesi.",
          disfunzionale: {
            titolo: "Scena 1 · Pensiero Tutto-o-Nulla («Ho sbagliato una volta quindi non so fare niente»)",
            battute: [
              { ruolo: "Conduttore A", testo: "Giovedì ho discusso con un compagno: ecco, non sono cambiato per niente, ho buttato via tutti gli incontri!" }
            ],
            analisiGruppo: "Il pensiero dicotomico (Life Skills p. 4) cancella tutti i progressi fatti."
          },
          funzionale: {
            titolo: "Scena 2 · Riconoscere i progressi reali e preparare il prossimo passo (S16 + Cope Ahead)",
            battute: [
              { ruolo: "Conduttore A", testo: "Giovedì ero scarico e ho discusso, però invece di bloccarlo ovunque ho aspettato di scendere a Zona 2 e il giorno dopo abbiamo usato S12 per chiarirci! Per l’inizio del prossimo anno mi tengo pronte le schede M1-B e S11." },
              { ruolo: "Conduttore B", testo: "Grande A! Questo significa avere una vera Cassetta degli Attrezzi." }
            ],
            analisiGruppo: "La competenza non è non avere mai intoppi, ma sapere quale attrezzo tirare fuori per riparare."
          }
        },
        laboratorio: [
          {
            minuti: "65-85 min",
            titolo: "1 · Confezionamento del Manuale Personale e della Dashboard (Schede S16 e M8-A)",
            descrizione: "Ciascuno seleziona i propri Top 5 Attrezzi del percorso, compila S16 e M8-A e stampa la propria Cassetta degli Attrezzi.",
            adattamento11_13: "Kit illustrato da portare nello zaino o tenere nella propria stanza.",
            adattamento14_16: "Piano Cope Ahead per esami, cambio scuola, uscite estive e gestione autonoma."
          },
          {
            minuti: "85-100 min",
            titolo: "2 · La Cassetta della Posta dei Feedback Specifici (Life Skills Att. 7.1 e 7.18, pp. 16, 21)",
            descrizione: "Scambio libero su cartoncino di messaggi positivi puntuali e autentici su ciò che si è apprezzato di ciascun compagno.",
            adattamento11_13: "Cartoncini guidati con inizio frase («Ho apprezzato quando tu...»).",
            adattamento14_16: "Lettera/busta personale da portare a casa insieme alla Dashboard."
          },
          {
            minuti: "100-110 min",
            titolo: "3 · Timbro Finale «Protocollo A3 Completato»",
            descrizione: "Validazione conclusiva e concordanza del follow-up individuale/familiare T1 (Appendici A1-A2).",
            adattamento11_13: "Timbro vermiglio sulla propria cartellina Taccuino.",
            adattamento14_16: "Esportazione digitale/cartacea del proprio profilo."
          }
        ],
        missioni: {
          osservare: "Tieni a portata di mano la tua Scheda S16/M8-A e nota quale attrezzo ti torna più utile nelle prossime due settimane.",
          provareConSupporto: "Mostra alle tue persone fidate (casa/scuola) i tuoi 5 Attrezzi scelti e il tuo Piano Pausa.",
          sperimentareInSicurezza: "Usa il tuo piano Cope Ahead (M8-A) nella prossima situazione nuova che affronterai."
        },
        schede: [
          {
            codice: "S16",
            titolo: "Il mio manuale personale",
            sottotitolo: "Scelgo gli strumenti che mi aiutano a vivere meglio le mie relazioni.",
            origine: "WORKSPACE",
            fonteDettaglio: "Libro ChatGPT.pdf · Incontro 16 (p. 76)",
            tracciaCognitiva: ["NOTO cosa sta succedendo", "SCELGO una opzione utile", "CONTROLLO effetto e fatica"],
            campi: [
              { id: "s16_bene", etichetta: "Cose sociali e personali che mi vengono già bene...", placeholder: "I miei punti di forza riconosciuti...", tipo: "textarea" },
              { id: "s16_difficili", etichetta: "Situazioni che trovo ancora difficili o faticose...", placeholder: "Dove devo proteggere la mia batteria...", tipo: "textarea" },
              { id: "s16_strategie", etichetta: "Strategie e adattamenti più utili per me scelti in questo percorso...", placeholder: "I miei attrezzi preferiti...", tipo: "textarea" },
              { id: "s16_persone", etichetta: "Le mie persone sicure e il mio prossimo piccolo passo...", placeholder: "Chi posso chiamare e cosa proverò...", tipo: "textarea" }
            ]
          },
          {
            codice: "M8-A",
            titolo: "Dashboard Cassetta degli Attrezzi, Crisis Kit & Piano Cope Ahead",
            sottotitolo: "Il mio equipaggiamento scelto dai 7 Moduli per la scuola, la casa e il tempo libero.",
            origine: "INTEGRAZIONE_A3",
            fonteDettaglio: "DBT-A Handout 13 Crisis Kit (p. 298) & Handout 15 Cope Ahead (p. 349) + Life Skills Att. 6.15/7.1 + Manuale SST Fig. 3.11/3.12b",
            tracciaCognitiva: ["SCELGO i miei 5 attrezzi", "PREPARO il kit zaino", "PIANIFICO Cope Ahead"],
            campi: [
              {
                id: "m8a_top5",
                etichetta: "I miei Attrezzi Preferiti che porto nello zaino dai 7 Moduli:",
                placeholder: "",
                tipo: "scelta_multipla",
                opzioni: [
                  "Mod. 1 · Manuale d’Istruzioni del mio Cervello & Finestra di Scelta (S01 / M1-B)",
                  "Mod. 2 · Ascolto Sostenibile, Mixer Voce & Autopsia della Chat (M2-A / S05 / S08)",
                  "Mod. 3 · Le 3 Porte d’Avvio, Trailer da 30 Secondi & Chiusura in 4 Passi (M3-A / S02 / S04)",
                  "Mod. 4 · Termometro 0-5, STOP/TIPP, Batteria & Tre Piste THINK (S11 / M4-B / S03)",
                  "Mod. 5 · Ruoli del Party, Piano Anti-Bullismo & Spezza la Catena (S10 / S13 / S14)",
                  "Mod. 6 · Gradi di Amicizia, Invito con Piano B & Richiesta DEAR MAN (S06 / S09 / M6-A)",
                  "Mod. 7 · Bersaglio a 6 Cerchi, Il Mio NO & Consenso SÌ+SÌ / F.R.I.E.S. (S15 / M7-A / M7-C)"
                ]
              },
              { id: "m8a_kit", etichetta: "Il mio Crisis Survival Kit Tascabile per la scuola (DBT-A Handout 13, p. 298):", placeholder: "Oggetto sensoriale + Mossa TIPP + Frase di Pausa + Adulto sicuro...", tipo: "textarea" },
              { id: "m8a_copeahead", etichetta: "Piano «Cope Ahead» per una situazione futura (DBT-A Handout 15, p. 349):", placeholder: "Situazione futura + Quale Piano A e quale Piano B userò...", tipo: "textarea" }
            ]
          }
        ]
      }
    ]
  }
];
const MODULI_PROTOCOLLO_A3 = integraSchedeRapide(MODULI_BASE);
export {
  BLOCCHI_120_MINUTI,
  CATALOGO_PAUSE,
  MODULI_PROTOCOLLO_A3
};
