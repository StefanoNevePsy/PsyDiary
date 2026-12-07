import { SCHEDE_VISIVE } from "./schedeVisive.js";
const SCHEDE_ATTIVITA = [
  {
    "moduloId": "mod-1",
    "unitaId": "u-1-1",
    "scheda": {
      "codice": "L1-1-3",
      "titolo": "Il nostro patto d’aula",
      "sottotitolo": "Accordi che rendono più semplice partecipare.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · proposta operativa per il laboratorio collegato.",
      "tracciaCognitiva": [
        "Scelgo",
        "Scrivo o disegno",
        "Condivido se voglio"
      ],
      "campi": [
        {
          "id": "l1_1_3_1",
          "etichetta": "Un accordo che ci aiuta",
          "placeholder": "Puoi scrivere, disegnare sul foglio stampato o passare.",
          "tipo": "textarea"
        },
        {
          "id": "l1_1_3_2",
          "etichetta": "Il nostro segnale di pausa o pass",
          "placeholder": "Puoi scrivere, disegnare sul foglio stampato o passare.",
          "tipo": "textarea"
        },
        {
          "id": "l1_1_3_3",
          "etichetta": "Come rispettiamo una richiesta di stop",
          "placeholder": "Puoi scrivere, disegnare sul foglio stampato o passare.",
          "tipo": "textarea"
        }
      ]
    }
  },
  {
    "moduloId": "mod-1",
    "unitaId": "u-1-2",
    "scheda": {
      "codice": "L1-2-3",
      "titolo": "La mappa dei nostri talenti",
      "sottotitolo": "Contributi diversi, senza classifiche.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · proposta operativa per il laboratorio collegato.",
      "tracciaCognitiva": [
        "Scelgo",
        "Scrivo o disegno",
        "Condivido se voglio"
      ],
      "campi": [
        {
          "id": "l1_2_3_1",
          "etichetta": "Un contributo che scelgo di offrire",
          "placeholder": "Puoi scrivere, disegnare sul foglio stampato o passare.",
          "tipo": "textarea"
        },
        {
          "id": "l1_2_3_2",
          "etichetta": "Un aiuto che mi serve per usarlo",
          "placeholder": "Puoi scrivere, disegnare sul foglio stampato o passare.",
          "tipo": "textarea"
        },
        {
          "id": "l1_2_3_3",
          "etichetta": "Un’idea da costruire insieme",
          "placeholder": "Puoi scrivere, disegnare sul foglio stampato o passare.",
          "tipo": "textarea"
        }
      ]
    }
  },
  {
    "moduloId": "mod-8",
    "unitaId": "u-8-1",
    "scheda": {
      "codice": "L8-1-2",
      "titolo": "Un messaggio che riconosce un gesto",
      "sottotitolo": "Un feedback preciso, libero da confronti.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · proposta operativa per il laboratorio collegato.",
      "tracciaCognitiva": [
        "Scelgo",
        "Scrivo o disegno",
        "Condivido se voglio"
      ],
      "campi": [
        {
          "id": "l8_1_2_1",
          "etichetta": "A chi desidero scrivere (facoltativo)",
          "placeholder": "Puoi scrivere, disegnare sul foglio stampato o passare.",
          "tipo": "textarea"
        },
        {
          "id": "l8_1_2_2",
          "etichetta": "Ho apprezzato quando…",
          "placeholder": "Puoi scrivere, disegnare sul foglio stampato o passare.",
          "tipo": "textarea"
        },
        {
          "id": "l8_1_2_3",
          "etichetta": "Un esempio concreto che voglio ricordare",
          "placeholder": "Puoi scrivere, disegnare sul foglio stampato o passare.",
          "tipo": "textarea"
        }
      ]
    }
  },
  {
    "moduloId": "mod-8",
    "unitaId": "u-8-1",
    "scheda": {
      "codice": "L8-1-3",
      "titolo": "Il mio prossimo passo",
      "sottotitolo": "Tengo ciò che mi aiuta, scelgo come continuare.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · proposta operativa per il laboratorio collegato.",
      "tracciaCognitiva": [
        "Scelgo",
        "Scrivo o disegno",
        "Condivido se voglio"
      ],
      "campi": [
        {
          "id": "l8_1_3_1",
          "etichetta": "Una scoperta che porto con me",
          "placeholder": "Puoi scrivere, disegnare sul foglio stampato o passare.",
          "tipo": "textarea"
        },
        {
          "id": "l8_1_3_2",
          "etichetta": "Uno strumento che voglio conservare",
          "placeholder": "Puoi scrivere, disegnare sul foglio stampato o passare.",
          "tipo": "textarea"
        },
        {
          "id": "l8_1_3_3",
          "etichetta": "Un supporto o un prossimo passo che desidero",
          "placeholder": "Puoi scrivere, disegnare sul foglio stampato o passare.",
          "tipo": "textarea"
        }
      ]
    }
  },
  {
    "moduloId": "mod-3",
    "unitaId": "u-3-3",
    "scheda": {
      "codice": "U33-A",
      "titolo": "Il mio biglietto d’uscita",
      "sottotitolo": "Durante una breve conversazione, scegli una carta per andare via o fare pausa. Puoi mostrare la carta, parlare o osservare il conduttore.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · Laboratorio 3.3, attività 1 · sviluppo operativo del biglietto d’uscita S04.",
      "tracciaCognitiva": [
        "Scelgo la scena",
        "Preparo la frase",
        "Tengo un piano B"
      ],
      "campi": [
        {
          "id": "u33a_scena",
          "etichetta": "La carta che scelgo o la situazione che ho davanti",
          "placeholder": "Indica una carta sopra, oppure scrivi la tua situazione.",
          "tipo": "scelta_multipla"
        },
        {
          "id": "u33a_frase",
          "etichetta": "La mia frase per chiudere",
          "placeholder": "Puoi modificare una delle frasi proposte. Non serve giustificarti a lungo.",
          "tipo": "textarea",
          "opzioni": [
            "Ora devo rientrare, ci sentiamo dopo.",
            "Mi fermo qui con i messaggi. A dopo!",
            "Ho bisogno di un po’ di quiete, faccio una pausa."
          ]
        },
        {
          "id": "u33a_insistenza",
          "etichetta": "Se l’altra persona continua, posso ripetere…",
          "placeholder": "Per esempio: ti ho ascoltato, ma adesso mi fermo. Riprendiamo un’altra volta.",
          "tipo": "textarea"
        },
        {
          "id": "u33a_aiuto",
          "etichetta": "Il mio piano B, se mi blocco",
          "placeholder": "Una scelta che mi faccia sentire a mio agio.",
          "tipo": "scelta_multipla",
          "opzioni": [
            "Uso un messaggio scritto",
            "Mostro il segnale di pausa concordato",
            "Chiedo l’appoggio del conduttore",
            "Osservo la prova e ci ripenso più tardi"
          ]
        }
      ],
      "supportoVisivo": {
        "titolo": "Carte pronte per chiudere una conversazione",
        "consegna": "Parlate di un tema scelto da voi. Quando vuoi chiudere, indica una carta e prova la frase. Le carte si possono ritagliare nella copia stampata.",
        "carte": [
          {
            "icona": "aula",
            "titolo": "Devo rientrare",
            "testo": "Ora torno in aula. Ci sentiamo dopo!",
            "campoId": "u33a_scena",
            "valore": "È il momento di rientrare in aula"
          },
          {
            "icona": "chat",
            "titolo": "Mi scollego",
            "testo": "Per oggi mi fermo con i messaggi. A dopo!",
            "campoId": "u33a_scena",
            "valore": "Voglio scollegarmi dalla chat"
          },
          {
            "icona": "pausa",
            "titolo": "Faccio pausa",
            "testo": "Ho bisogno di un po’ di quiete. Faccio una pausa.",
            "campoId": "u33a_scena",
            "valore": "Ho bisogno di una pausa"
          }
        ]
      }
    }
  },
  {
    "moduloId": "mod-3",
    "unitaId": "u-3-3",
    "scheda": {
      "codice": "U33-B",
      "titolo": "Una conversazione in tre mosse",
      "sottotitolo": "Prendete un oggetto presente nell’aula: un libro, una matita o un gioco. Usatelo per uno scambio breve, poi chiudete la conversazione.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · Laboratorio 3.3, attività 2 · circuito Entra, Scambia, Esci; ripresa di M3-A, S02 e S04.",
      "tracciaCognitiva": [
        "Entro",
        "Scambio",
        "Saluto"
      ],
      "campi": [
        {
          "id": "u33b_entra",
          "etichetta": "Entro: una frase collegata al tema",
          "placeholder": "Per esempio: vi va se mi unisco? Ho provato anch’io quel gioco.",
          "tipo": "textarea"
        },
        {
          "id": "u33b_scambia",
          "etichetta": "Scambio: una cosa da dire o da chiedere",
          "placeholder": "Per esempio: io ho provato questa modalità. Tu quale preferisci?",
          "tipo": "textarea"
        },
        {
          "id": "u33b_esci",
          "etichetta": "Saluto: la mia frase di chiusura",
          "placeholder": "Per esempio: ora torno in classe. Mi ha fatto piacere parlarne, a dopo.",
          "tipo": "textarea"
        },
        {
          "id": "u33b_bilancio",
          "etichetta": "Dopo la prova: una cosa da tenere o da cambiare",
          "placeholder": "Posso anche osservare la scena del conduttore. Non è una prova da superare.",
          "tipo": "textarea"
        }
      ],
      "supportoVisivo": {
        "titolo": "Tre mosse da provare, con un oggetto vero",
        "consegna": "Una persona presenta l’oggetto. L’altra sceglie come entrare, fa uno scambio e saluta. Si può osservare il conduttore anziché parlare.",
        "carte": [
          {
            "icona": "entro",
            "titolo": "1 · Entro",
            "testo": "Posso unirmi? A cosa ti serve questo oggetto?",
            "campoId": "u33b_entra",
            "valore": "Posso unirmi? A cosa ti serve questo oggetto?"
          },
          {
            "icona": "scambio",
            "titolo": "2 · Scambio",
            "testo": "Io lo uso per… Tu come lo usi?",
            "campoId": "u33b_scambia",
            "valore": "Io lo uso per… Tu come lo usi?"
          },
          {
            "icona": "saluto",
            "titolo": "3 · Saluto",
            "testo": "Grazie, ora mi fermo qui. Ci sentiamo dopo!",
            "campoId": "u33b_esci",
            "valore": "Grazie, ora mi fermo qui. Ci sentiamo dopo!"
          }
        ]
      }
    }
  }
];
SCHEDE_ATTIVITA.push(...SCHEDE_VISIVE);
const PROPOSTE_LABORATORIO = [
  {
    "id": "u-1-1-lab-1",
    "moduloId": "mod-1",
    "unitaId": "u-1-1",
    "titoloOriginale": "1 · Costruzione dell’Avatar Sociale (Scheda S01)",
    "descrizioneOriginale": "Ogni ragazzo sceglie un nome/simbolo e compila individualmente interessi, qualità, facilitatori e segnali di stop su S01.",
    "titoloBreve": "Il mio avatar",
    "minuti": "65-78 min",
    "materiali": "Matita, libro, gioco e tre carte del foglio.",
    "stimolo": "Scegli tra gli oggetti sul tavolo o disegna un simbolo che ti rappresenta. Non occorre inventare un personaggio.",
    "passi": [
      "Apri V1-1-1 e prepara i materiali indicati.",
      "Scegli tra gli oggetti sul tavolo o disegna un simbolo che ti rappresenta. Non occorre inventare un personaggio.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V1-1-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-1-1-lab-2",
    "moduloId": "mod-1",
    "unitaId": "u-1-1",
    "titoloOriginale": "2 · Carte di Rivelazione a Scelta Controllata (Scheda M1-A · Life Skills Att. 6.3 & 6.17)",
    "descrizioneOriginale": "In coppia, ciascuno mostra solo 2 campi scelti della propria Area Aperta. Il partner chiede: «Ti va di raccontarmi di più su questo?».",
    "titoloBreve": "Scelgo cosa raccontare",
    "minuti": "78-92 min",
    "materiali": "Carte del foglio e due spazi sul tavolo: condivido / tengo per me.",
    "stimolo": "Leggi le tre carte e distribuiscile tra ciò che diresti al gruppo e ciò che terresti per te. Le scelte possono cambiare.",
    "passi": [
      "Apri V1-1-2 e prepara i materiali indicati.",
      "Leggi le tre carte e distribuiscile tra ciò che diresti al gruppo e ciò che terresti per te. Le scelte possono cambiare.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V1-1-2"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-1-1-lab-3",
    "moduloId": "mod-1",
    "unitaId": "u-1-1",
    "titoloOriginale": "3 · Voto del Patto d’Aula e 3 Micro-Scene di Prova (Libro ChatGPT p. 14)",
    "descrizioneOriginale": "Validazione per consenso delle 5 regole di tutela e prova rapida da 60s del diritto di dire «Su questo passo».",
    "titoloBreve": "Il nostro patto in pratica",
    "minuti": "92-110 min",
    "materiali": "Un oggetto, cartellone e carte pausa / scritto / passo.",
    "stimolo": "Durante un giro su un oggetto scelto, provate le tre carte. Chi ascolta rispetta la richiesta senza chiedere spiegazioni.",
    "passi": [
      "Apri V1-1-3 e prepara i materiali indicati.",
      "Durante un giro su un oggetto scelto, provate le tre carte. Chi ascolta rispetta la richiesta senza chiedere spiegazioni.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V1-1-3"
    ],
    "strumento": "ruoli",
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-1-2-lab-1",
    "moduloId": "mod-1",
    "unitaId": "u-1-2",
    "titoloOriginale": "1 · Compilazione del Character Sheet del Mio Cervello (Scheda M1-B)",
    "descrizioneOriginale": "Mappatura da 1 a 5 degli 8 domini della Ruota del Funzionamento personale.",
    "titoloBreve": "La ruota del mio funzionamento",
    "minuti": "65-85 min",
    "materiali": "Aula attuale, matita e carte dei tre contesti.",
    "stimolo": "Osserva l’aula adesso. Indica un aspetto che ti aiuta o ti affatica, poi scegli una modifica possibile. Non ci sono punteggi da confrontare.",
    "passi": [
      "Apri V1-2-1 e prepara i materiali indicati.",
      "Osserva l’aula adesso. Indica un aspetto che ti aiuta o ti affatica, poi scegli una modifica possibile. Non ci sono punteggi da confrontare.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V1-2-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-1-2-lab-2",
    "moduloId": "mod-1",
    "unitaId": "u-1-2",
    "titoloOriginale": "2 · Bilancio Costi/Benefici e Manuale di Manutenzione (Life Skills Att. 6.11)",
    "descrizioneOriginale": "Individuare il vantaggio e l’incastro di una propria qualità e scrivere le 3 istruzioni di manutenzione.",
    "titoloBreve": "Il mio manuale di manutenzione",
    "minuti": "85-100 min",
    "materiali": "Cinque oggetti, un breve testo e matita.",
    "stimolo": "Svolgi un piccolo compito scelto: leggere tre righe, ordinare cinque oggetti o disegnare. Ripetilo con un supporto scelto da te e confronta.",
    "passi": [
      "Apri V1-2-2 e prepara i materiali indicati.",
      "Svolgi un piccolo compito scelto: leggere tre righe, ordinare cinque oggetti o disegnare. Ripetilo con un supporto scelto da te e confronta.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V1-2-2"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-1-2-lab-3",
    "moduloId": "mod-1",
    "unitaId": "u-1-2",
    "titoloOriginale": "3 · Il Muro delle Unicità del Gruppo (Pontis Att. 7 p. 143)",
    "descrizioneOriginale": "Costruzione collettiva su cartellone dei talenti e delle specificità presenti nell’Aula 3.",
    "titoloBreve": "Il muro dei talenti",
    "minuti": "100-110 min",
    "materiali": "Un foglio grande, matite e materiali già presenti.",
    "stimolo": "Costruite un piccolo cartellone con tre parole scelte dal gruppo. Ciascuno sceglie un contributo osservabile e un eventuale aiuto.",
    "passi": [
      "Apri V1-2-3 e prepara i materiali indicati.",
      "Costruite un piccolo cartellone con tre parole scelte dal gruppo. Ciascuno sceglie un contributo osservabile e un eventuale aiuto.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V1-2-3"
    ],
    "strumento": "ruoli",
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-2-1-lab-1",
    "moduloId": "mod-2",
    "unitaId": "u-2-1",
    "titoloOriginale": "1 · Il Doppiatore del Tono (Scheda M2-A · Kassotaki CNV Cap. 3-4)",
    "descrizioneOriginale": "Pescare una frase neutra («Bel lavoro», «Ci vediamo domani») e doppiarla con 4 carte-tono diverse: il gruppo decodifica il sottotitolo.",
    "titoloBreve": "Una frase, più toni",
    "minuti": "65-85 min",
    "materiali": "Le tre carte come riferimenti e la voce del conduttore.",
    "stimolo": "Il conduttore dice «Ci vediamo domani» in due modi, senza alzare troppo il volume. Indica che cosa hai sentito; puoi chiedere un’altra prova.",
    "passi": [
      "Apri V2-1-1 e prepara i materiali indicati.",
      "Il conduttore dice «Ci vediamo domani» in due modi, senza alzare troppo il volume. Indica che cosa hai sentito; puoi chiedere un’altra prova.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V2-1-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-2-1-lab-2",
    "moduloId": "mod-2",
    "unitaId": "u-2-1",
    "titoloOriginale": "2 · La Bussola dei Piedi e la Bolla del Braccio (Kassotaki CNV Cap. 6-7)",
    "descrizioneOriginale": "Prove fisiche in piedi a coppie per riconoscere il cerchio aperto (a V) vs il corpo che chiede di chiudere.",
    "titoloBreve": "La mia distanza comoda",
    "minuti": "85-100 min",
    "materiali": "Due sedie e spazio libero.",
    "stimolo": "Due sedie partono distanti. Una persona sceglie se spostare la propria sedia; l’altra chiede prima di avvicinarsi. Nessun contatto fisico richiesto.",
    "passi": [
      "Apri V2-1-2 e prepara i materiali indicati.",
      "Due sedie partono distanti. Una persona sceglie se spostare la propria sedia; l’altra chiede prima di avvicinarsi. Nessun contatto fisico richiesto.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V2-1-2"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-2-1-lab-3",
    "moduloId": "mod-2",
    "unitaId": "u-2-1",
    "titoloOriginale": "3 · Scelta della propria Frase di Ascolto Sostenibile",
    "descrizioneOriginale": "Ciascuno appunta su M2-A la propria formula personale per ascoltare senza fatica visiva.",
    "titoloBreve": "Ti ascolto a modo mio",
    "minuti": "100-110 min",
    "materiali": "Un oggetto e carte delle modalità di ascolto.",
    "stimolo": "Ascolta una spiegazione di trenta secondi su un oggetto presente. Scegli come ascoltare, poi restituisci un dettaglio o chiedi di ripetere.",
    "passi": [
      "Apri V2-1-3 e prepara i materiali indicati.",
      "Ascolta una spiegazione di trenta secondi su un oggetto presente. Scegli come ascoltare, poi restituisci un dettaglio o chiedi di ripetere.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V2-1-3"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-2-2-lab-1",
    "moduloId": "mod-2",
    "unitaId": "u-2-2",
    "titoloOriginale": "1 · Quiz di Metafore, Doppi Sensi e Semaforo dell’Umorismo (Pontis pp. 127-134 + Scheda S08)",
    "descrizioneOriginale": "Pescare carte dai repertori di Pontis e da 6 vignette adolescenti: tradurre il senso letterale vs figurato e compilare S08.",
    "titoloBreve": "Letterale o figurato?",
    "minuti": "65-85 min",
    "materiali": "Tre carte-frase ritagliabili e matita.",
    "stimolo": "Abbina ogni frase al suo possibile significato. Il conduttore dà un contesto: le parole da sole possono non bastare.",
    "passi": [
      "Apri V2-2-1 e prepara i materiali indicati.",
      "Abbina ogni frase al suo possibile significato. Il conduttore dà un contesto: le parole da sole possono non bastare.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V2-2-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-2-2-lab-2",
    "moduloId": "mod-2",
    "unitaId": "u-2-2",
    "titoloOriginale": "2 · Autopsia di 3 Chat su Carta (Scheda S05 · Libro ChatGPT p. 32)",
    "descrizioneOriginale": "Analizzare 3 screenshot cartacei fittizi (risposta corta «Ok», ironia senza tono, richiesta di inoltrare foto altrui) e riscrivere il messaggio.",
    "titoloBreve": "Una chat più chiara",
    "minuti": "85-110 min",
    "materiali": "Messaggi di esempio stampati sul foglio.",
    "stimolo": "Leggi questi messaggi di esempio, senza usare chat personali. Scegline uno da chiarire o fermare e scrivi una risposta breve.",
    "passi": [
      "Apri V2-2-2 e prepara i materiali indicati.",
      "Leggi questi messaggi di esempio, senza usare chat personali. Scegline uno da chiarire o fermare e scrivi una risposta breve.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V2-2-2"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-3-1-lab-1",
    "moduloId": "mod-3",
    "unitaId": "u-3-1",
    "titoloOriginale": "1 · Semaforo dei Contesti e Scelta della Porta SST (Scheda M3-A)",
    "descrizioneOriginale": "Valutare 6 scenari scolastici/ricreativi con le palette Verde/Giallo/Rosso e formulare la frase d’apertura con una delle 3 Porte SST.",
    "titoloBreve": "Trovo una porta d’ingresso",
    "minuti": "65-82 min",
    "materiali": "Un libro e una breve consegna reale.",
    "stimolo": "Il conduttore mostra due situazioni: sfoglia un libro disponibile e poi lavora su un compito. Osserva e chiedi se è un buon momento per parlare.",
    "passi": [
      "Apri V3-1-1 e prepara i materiali indicati.",
      "Il conduttore mostra due situazioni: sfoglia un libro disponibile e poi lavora su un compito. Osserva e chiedi se è un buon momento per parlare.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V3-1-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-3-1-lab-2",
    "moduloId": "mod-3",
    "unitaId": "u-3-1",
    "titoloOriginale": "2 · Palestra «Aggancia il Vagone» in Terzetti (SST Abilità 8 p. 25)",
    "descrizioneOriginale": "Due avviano un dialogo su un tema pescato; il terzo ascolta 10 secondi, attende la pausa ed entra sullo stesso tema.",
    "titoloBreve": "Aggancio il tema",
    "minuti": "82-110 min",
    "materiali": "Un oggetto scelto e tre carte di ingresso.",
    "stimolo": "Due persone parlano di un oggetto sul tavolo. La terza sceglie una carta per entrare nel tema; può anche osservare e annotare.",
    "passi": [
      "Apri V3-1-2 e prepara i materiali indicati.",
      "Due persone parlano di un oggetto sul tavolo. La terza sceglie una carta per entrare nel tema; può anche osservare e annotare.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V3-1-2"
    ],
    "strumento": "ruoli",
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-3-2-lab-1",
    "moduloId": "mod-3",
    "unitaId": "u-3-2",
    "titoloOriginale": "1 · La Torre dei Gettoni Blu-Verde-Giallo (Libro ChatGPT p. 18 + Scheda S02)",
    "descrizioneOriginale": "A coppie, costruire una torre fisica di mattoncini/gettoni mettendo un pezzo Blu quando si condivide, Verde quando ci si collega e Giallo quando si fa una domanda.",
    "titoloBreve": "I tre mattoncini della conversazione",
    "minuti": "65-85 min",
    "materiali": "Oggetto reale e tre carte-turno.",
    "stimolo": "Scegliete un gioco o un libro presente. Costruite tre turni usando una carta ciascuno. Chi ascolta può indicare la carta invece di parlare.",
    "passi": [
      "Apri V3-2-1 e prepara i materiali indicati.",
      "Scegliete un gioco o un libro presente. Costruite tre turni usando una carta ciascuno. Chi ascolta può indicare la carta invece di parlare.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V3-2-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-3-2-lab-2",
    "moduloId": "mod-3",
    "unitaId": "u-3-2",
    "titoloOriginale": "2 · Sfida del «Trailer da 30 Secondi» col Timer",
    "descrizioneOriginale": "Raccontare la propria passione in 30 secondi esatti e passare la parola con una domanda-ponte.",
    "titoloBreve": "Un trailer, poi una scelta",
    "minuti": "85-110 min",
    "materiali": "Oggetto, disegno o titolo scritto e timer facoltativo.",
    "stimolo": "Mostra un oggetto, disegno o titolo che conosci. Prepara un trailer di massimo tre idee, poi chiedi se l’altro vuole continuare. Il timer è facoltativo.",
    "passi": [
      "Apri V3-2-2 e prepara i materiali indicati.",
      "Mostra un oggetto, disegno o titolo che conosci. Prepara un trailer di massimo tre idee, poi chiedi se l’altro vuole continuare. Il timer è facoltativo.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V3-2-2"
    ],
    "strumento": "timer",
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-3-3-lab-1",
    "moduloId": "mod-3",
    "unitaId": "u-3-3",
    "titoloOriginale": "1 · Il Mio Biglietto d’Uscita Personale (Scheda S04)",
    "descrizioneOriginale": "Compilare S04 preparando le proprie 3 frasi preferite per chiudere una conversazione a scuola, con i parenti e in chat.",
    "titoloBreve": "Il mio biglietto d’uscita",
    "minuti": "65-85 min",
    "materiali": "Biglietto U33-A e matita; S04 resta il riepilogo generale.",
    "stimolo": "Fate una breve conversazione su un argomento scelto da voi. Sul tavolo ci sono le carte Devo rientrare, Mi scollego e Faccio pausa.",
    "passi": [
      "Indica una delle carte di U33-A, oppure scegli una situazione presente.",
      "Mostra la carta o prova la sua frase durante lo scambio; puoi osservare il conduttore.",
      "Segna sul foglio cosa desideri dire e quale piano B vuoi tenere."
    ],
    "schede": [
      "U33-A"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-3-3-lab-2",
    "moduloId": "mod-3",
    "unitaId": "u-3-3",
    "titoloOriginale": "2 · Circuito Completo «Entra · Scambia · Esci» in 90 Secondi",
    "descrizioneOriginale": "Prova pratica dell’intero Modulo 3: Entrata (3.1) + 2 Scambi coi Mattoncini (3.2) + Chiusura in 4 passi (3.3).",
    "titoloBreve": "Entro, scambio, saluto",
    "minuti": "85-110 min",
    "materiali": "Foglio U33-B, un oggetto dell’aula e due sedie.",
    "stimolo": "Mettete sul tavolo un oggetto dell’aula: un libro, una matita o un gioco. Una persona lo presenta, l’altra entra nello scambio.",
    "passi": [
      "Prendete un oggetto vero e disponete le tre carte di U33-B: Entro, Scambio, Saluto.",
      "Provate uno scambio breve usando le carte; puoi fermarti o osservare.",
      "Segna una frase che hai usato e una cosa da tenere o cambiare."
    ],
    "schede": [
      "U33-B"
    ],
    "strumento": "ruoli",
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-4-1-lab-1",
    "moduloId": "mod-4",
    "unitaId": "u-4-1",
    "titoloOriginale": "1 · Cruscotto Interocettivo e L’Iceberg dei Sentimenti (Scheda M4-A · Life Skills p. 37)",
    "descrizioneOriginale": "Mappare dove si accendono nel corpo Gioia, Rabbia, Paura, Tristezza e Sovraccarico, e compilare il proprio Iceberg sopra/sotto l’acqua.",
    "titoloBreve": "Che cosa noto nel corpo?",
    "minuti": "65-85 min",
    "materiali": "Sagoma semplice da disegnare sul retro e matita.",
    "stimolo": "Fai un controllo di come stai adesso, senza forzare sensazioni o racconti. Puoi segnare una zona, una parola oppure «non so».",
    "passi": [
      "Apri V4-1-1 e prepara i materiali indicati.",
      "Fai un controllo di come stai adesso, senza forzare sensazioni o racconti. Puoi segnare una zona, una parola oppure «non so».",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V4-1-1"
    ],
    "strumento": "batteria",
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-4-1-lab-2",
    "moduloId": "mod-4",
    "unitaId": "u-4-1",
    "titoloOriginale": "2 · Allenamento ai Passi SST 3 e 5 (Esprimere il Piacevole e lo Spiacevole)",
    "descrizioneOriginale": "Prove in coppia su scenari amicali e familiari usando il messaggio in prima persona («Io mi sento... quando...»).",
    "titoloBreve": "Lo dico in prima persona",
    "minuti": "85-110 min",
    "materiali": "Una matita del conduttore.",
    "stimolo": "Con una matita sul tavolo il conduttore mostra due gesti: chiede di prenderla, poi mostra cosa succede se la sposta senza chiedere. Nessun oggetto personale va usato senza permesso.",
    "passi": [
      "Apri V4-1-2 e prepara i materiali indicati.",
      "Con una matita sul tavolo il conduttore mostra due gesti: chiede di prenderla, poi mostra cosa succede se la sposta senza chiedere. Nessun oggetto personale va usato senza permesso.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V4-1-2"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-4-2-lab-1",
    "moduloId": "mod-4",
    "unitaId": "u-4-2",
    "titoloOriginale": "1 · Compilazione del Termometro 0-5 e del Piano Pausa (Scheda S11)",
    "descrizioneOriginale": "Definire i propri segnali precoci di Zona 2-3, cosa aiuta in Zona 4-5 e cosa gli altri NON devono fare durante la pausa.",
    "titoloBreve": "Il mio segnale di pausa",
    "minuti": "65-85 min",
    "materiali": "Piccolo compito scelto e carte stop / pausa / aiuto.",
    "stimolo": "Prima di iniziare scegli un segnale di pausa. Provalo in un compito tranquillo: il conduttore si ferma davvero. Non aumentate rumore o disagio per fare la prova.",
    "passi": [
      "Apri V4-2-1 e prepara i materiali indicati.",
      "Prima di iniziare scegli un segnale di pausa. Provalo in un compito tranquillo: il conduttore si ferma davvero. Non aumentate rumore o disagio per fare la prova.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V4-2-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-4-2-lab-2",
    "moduloId": "mod-4",
    "unitaId": "u-4-2",
    "titoloOriginale": "2 · Bilancio Energetico Prelievi/Ricariche e Kit Tascabile (Scheda M4-B)",
    "descrizioneOriginale": "Calcolare i costi energetici di una giornata tipo e progettare il proprio Crisis Survival Kit per lo zaino (DBT-A Handout 13).",
    "titoloBreve": "Prelievi e ricariche",
    "minuti": "85-110 min",
    "materiali": "Acqua, posto tranquillo o materiale scelto per la pausa.",
    "stimolo": "Indica l’energia che senti adesso. Dopo una piccola pausa scelta da te, controlla di nuovo. Non serve che il numero aumenti.",
    "passi": [
      "Apri V4-2-2 e prepara i materiali indicati.",
      "Indica l’energia che senti adesso. Dopo una piccola pausa scelta da te, controlla di nuovo. Non serve che il numero aumenti.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V4-2-2"
    ],
    "strumento": "batteria",
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-4-3-lab-1",
    "moduloId": "mod-4",
    "unitaId": "u-4-3",
    "titoloOriginale": "1 · Il Detective dei Pensieri e il Dado delle 3 Piste (Scheda S03 + Pontis pp. 160, 164)",
    "descrizioneOriginale": "Analizzare 5 casi ambigui adolescenziali separando i Fatti della telecamera dalle 3 Piste possibili.",
    "titoloBreve": "Un fatto, tre possibilità",
    "minuti": "65-88 min",
    "materiali": "Messaggio di esempio sul foglio, non una chat personale.",
    "stimolo": "Leggi il messaggio «Visualizzato alle 16:02», senza risposta. Metti in due spazi separati ciò che il testo mostra e ciò che è solo possibile.",
    "passi": [
      "Apri V4-3-1 e prepara i materiali indicati.",
      "Leggi il messaggio «Visualizzato alle 16:02», senza risposta. Metti in due spazi separati ciò che il testo mostra e ciò che è solo possibile.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V4-3-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-4-3-lab-2",
    "moduloId": "mod-4",
    "unitaId": "u-4-3",
    "titoloOriginale": "2 · Fumetti a Due Prospettive & Checklist THINK (Scheda M4-C · Pontis pp. 166-167)",
    "descrizioneOriginale": "Riempire le nuvolette di pensiero dei due personaggi nella stessa scena e formulare la domanda di verifica.",
    "titoloBreve": "La stessa scena, due punti di vista",
    "minuti": "88-110 min",
    "materiali": "Un foglio da leggere e due conduttori o volontari.",
    "stimolo": "Il conduttore saluta mentre l’altro legge un foglio e non risponde. Osservate la scena due volte, poi confrontate ciò che ciascuno poteva vedere.",
    "passi": [
      "Apri V4-3-2 e prepara i materiali indicati.",
      "Il conduttore saluta mentre l’altro legge un foglio e non risponde. Osservate la scena due volte, poi confrontate ciò che ciascuno poteva vedere.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V4-3-2"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-5-1-lab-1",
    "moduloId": "mod-5",
    "unitaId": "u-5-1",
    "titoloOriginale": "1 · Firma del Patto di Squadra e Scelta dei Ruoli del Party (Schede S10 e M5-A)",
    "descrizioneOriginale": "Ogni sottogruppo assegna i 4 ruoli complementari e concorda la frase da usare in caso di errore o frustrazione.",
    "titoloBreve": "Scegliamo ruoli e accordi",
    "minuti": "65-80 min",
    "materiali": "Sei fogli oppure dieci pezzi da costruzione.",
    "stimolo": "Con sei fogli o dieci pezzi disponibili costruite un piccolo ponte da tavolo. Distribuite i ruoli e concordate uno stop prima di iniziare.",
    "passi": [
      "Apri V5-1-1 e prepara i materiali indicati.",
      "Con sei fogli o dieci pezzi disponibili costruite un piccolo ponte da tavolo. Distribuite i ruoli e concordate uno stop prima di iniziare.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V5-1-1"
    ],
    "strumento": "ruoli",
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-5-1-lab-2",
    "moduloId": "mod-5",
    "unitaId": "u-5-1",
    "titoloOriginale": "2 · Sfida «Costruzione Asimmetrica & Regola Variabile» (Pontis pp. 84, 87)",
    "descrizioneOriginale": "Due round da 12 minuti di costruzione cooperativa con rotazione dei ruoli e un piccolo imprevisto pre-annunciato da gestire insieme.",
    "titoloBreve": "Cambiamo una sola regola",
    "minuti": "80-110 min",
    "materiali": "La stessa costruzione, due pezzi o fogli in meno.",
    "stimolo": "Riprendete il ponte del foglio precedente. Annunciate prima il cambio: userete due pezzi in meno. Chiunque può chiedere tempo, supporto o stop.",
    "passi": [
      "Apri V5-1-2 e prepara i materiali indicati.",
      "Riprendete il ponte del foglio precedente. Annunciate prima il cambio: userete due pezzi in meno. Chiunque può chiedere tempo, supporto o stop.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V5-1-2"
    ],
    "strumento": "ruoli",
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-5-2-lab-1",
    "moduloId": "mod-5",
    "unitaId": "u-5-2",
    "titoloOriginale": "1 · Mappatura del Piano di Protezione e Doppia Rete Adulta (Scheda S13)",
    "descrizioneOriginale": "Ciascuno compila S13 individuando i segnali di pericolo, la propria frase corta anti-esca e i nomi di Adulto 1 e Adulto 2.",
    "titoloBreve": "Il mio piano di aiuto",
    "minuti": "65-85 min",
    "materiali": "Scena scritta sul foglio e spazio per una rete di aiuto.",
    "stimolo": "Leggi la scena di esempio: «Ogni giorno Alex riceve messaggi offensivi sul gruppo classe». Individua azioni di protezione senza mettere in scena gli insulti.",
    "passi": [
      "Apri V5-2-1 e prepara i materiali indicati.",
      "Leggi la scena di esempio: «Ogni giorno Alex riceve messaggi offensivi sul gruppo classe». Individua azioni di protezione senza mettere in scena gli insulti.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V5-2-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-5-2-lab-2",
    "moduloId": "mod-5",
    "unitaId": "u-5-2",
    "titoloOriginale": "2 · Laboratorio «Spezza la Catena» su 4 Scenari Social (Scheda S14 + Bambine Ribelli pp. 124-131)",
    "descrizioneOriginale": "Analisi di 4 casi (body shaming, rumor/gossip, catena in chat, esclusione intenzionale) e compilazione di S14.",
    "titoloBreve": "Spezza la catena",
    "minuti": "85-110 min",
    "materiali": "Tre messaggi di esempio pronti sul foglio.",
    "stimolo": "Usa solo questi messaggi inventati come materiale da analizzare. Per ciascuno indica: inoltro, mi fermo o chiedo aiuto? Non serve raccontare chat vere.",
    "passi": [
      "Apri V5-2-2 e prepara i materiali indicati.",
      "Usa solo questi messaggi inventati come materiale da analizzare. Per ciascuno indica: inoltro, mi fermo o chiedo aiuto? Non serve raccontare chat vere.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V5-2-2"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-6-1-lab-1",
    "moduloId": "mod-6",
    "unitaId": "u-6-1",
    "titoloOriginale": "1 · Mappa dei Cerchi, Radar Relazioni Sane e Simpatia vs Cotta (Schede S06, S07 e M6-B)",
    "descrizioneOriginale": "Compilare S06, analizzare con S07 4 storie di amicizia e distinguere con M6-B tra Amicizia, Simpatia, Cotta (crush/limerence) e Passione parasociale (Giommi & Perrotta pp. 50-54).",
    "titoloBreve": "Il radar dei legami",
    "minuti": "65-85 min",
    "materiali": "Tre carte-comportamento, tre spazi sul tavolo.",
    "stimolo": "Ordina le carte tra «rispetta il confine», «da chiarire», «non rispetta il confine». Puoi cambiare posizione dopo il confronto.",
    "passi": [
      "Apri V6-1-1 e prepara i materiali indicati.",
      "Ordina le carte tra «rispetta il confine», «da chiarire», «non rispetta il confine». Puoi cambiare posizione dopo il confronto.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V6-1-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-6-1-lab-2",
    "moduloId": "mod-6",
    "unitaId": "u-6-1",
    "titoloOriginale": "2 · Progettazione di un’Uscita Accessibile con Piano B (Scheda S09 + SST p. 21)",
    "descrizioneOriginale": "In coppia, progettare un incontro di 60-90 minuti tenendo conto di budget, trasporto e livello di rumore, e provare la frase d’invito.",
    "titoloBreve": "Un invito con piano B",
    "minuti": "85-110 min",
    "materiali": "Calendario e tre opzioni del foglio.",
    "stimolo": "Scegliete un giorno e un luogo realmente possibili vicino a voi, senza inserire indirizzi privati. Confrontate le tre opzioni prima di formulare l’invito.",
    "passi": [
      "Apri V6-1-2 e prepara i materiali indicati.",
      "Scegliete un giorno e un luogo realmente possibili vicino a voi, senza inserire indirizzi privati. Confrontate le tre opzioni prima di formulare l’invito.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V6-1-2"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-6-2-lab-1",
    "moduloId": "mod-6",
    "unitaId": "u-6-2",
    "titoloOriginale": "1 · Officina DEAR MAN · GIVE · FAST (Scheda M6-A + Scenari SST pp. 17-18 & Casa)",
    "descrizioneOriginale": "Costruire e provare su M6-A una richiesta assertiva o la riparazione di un malinteso con un amico o familiare (es. chiedere ai genitori di bussare prima di entrare in camera/bagno · Breise p. 25; Giommi & Perrotta p. 19).",
    "titoloBreve": "Una richiesta chiara",
    "minuti": "65-85 min",
    "materiali": "Una scatola del conduttore o porta dell’aula.",
    "stimolo": "Con una scatola o una porta dell’aula, provate a chiedere il permesso prima di aprire. Il proprietario può dire sì, no o dopo.",
    "passi": [
      "Apri V6-2-1 e prepara i materiali indicati.",
      "Con una scatola o una porta dell’aula, provate a chiedere il permesso prima di aprire. Il proprietario può dire sì, no o dopo.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V6-2-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-6-2-lab-2",
    "moduloId": "mod-6",
    "unitaId": "u-6-2",
    "titoloOriginale": "2 · Negoziazione e Problem Solving a Coppie (Scheda S12)",
    "descrizioneOriginale": "Risolvere un disaccordo tra due esigenze diverse usando i 4 passaggi di S12 (STOP → Bisogni di entrambi → 3 Opzioni → Accordo di prova).",
    "titoloBreve": "Due bisogni, più soluzioni",
    "minuti": "85-110 min",
    "materiali": "Un gioco, foglio e matite.",
    "stimolo": "Sul tavolo avete un gioco e un foglio per disegnare. Una persona sceglie compagnia, l’altra quiete. Cercate una soluzione senza obbligare nessuno.",
    "passi": [
      "Apri V6-2-2 e prepara i materiali indicati.",
      "Sul tavolo avete un gioco e un foglio per disegnare. Una persona sceglie compagnia, l’altra quiete. Cercate una soluzione senza obbligare nessuno.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V6-2-2"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-7-1-lab-1",
    "moduloId": "mod-7",
    "unitaId": "u-7-1",
    "titoloOriginale": "1 · Mappatura Personale sul Bersaglio a 6 Cerchi (Scheda M7-A)",
    "descrizioneOriginale": "Compilare per ciascuno dei 6 cerchi cosa è consentito per Contatto fisico, Argomenti/Segreti e Spazio digitale.",
    "titoloBreve": "I miei cerchi, le mie scelte",
    "minuti": "65-88 min",
    "materiali": "Carte gioco / saluto / chat e tre spazi.",
    "stimolo": "Distribuisci le tre carte tra «sì», «dipende», «no per me». Non occorre scrivere nomi o informazioni intime. Una risposta può cambiare.",
    "passi": [
      "Apri V7-1-1 e prepara i materiali indicati.",
      "Distribuisci le tre carte tra «sì», «dipende», «no per me». Non occorre scrivere nomi o informazioni intime. Una risposta può cambiare.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V7-1-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-7-1-lab-2",
    "moduloId": "mod-7",
    "unitaId": "u-7-1",
    "titoloOriginale": "2 · Allenamento al «Mio No», Privacy vs Segreti Tossici e Scudo Digitale (Schede S15 e M7-D)",
    "descrizioneOriginale": "Micro-prove su come dire No a richieste invadenti e analisi su M7-D della differenza tra Privacy sana e Segreto Tossico / pressione per foto o scherzi pesanti (Giommi & Perrotta pp. 61-69; Gómez pp. 39-50).",
    "titoloBreve": "Un no che va rispettato",
    "minuti": "88-110 min",
    "materiali": "Tre carte-messaggio di esempio.",
    "stimolo": "Leggi le tre pressioni di esempio. Indica un segnale di allarme e prepara una risposta o una richiesta di aiuto. Non cercate né mostrate immagini personali.",
    "passi": [
      "Apri V7-1-2 e prepara i materiali indicati.",
      "Leggi le tre pressioni di esempio. Indica un segnale di allarme e prepara una risposta o una richiesta di aiuto. Non cercate né mostrate immagini personali.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V7-1-2"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-7-2-lab-1",
    "moduloId": "mod-7",
    "unitaId": "u-7-2",
    "titoloOriginale": "1 · Scatola delle Domande Anonime + Mappa Pubblico/Privato e Vero/Falso Scientifico (Schede M7-B e M7-E)",
    "descrizioneOriginale": "Risposta scientifica e rassicurante dei conduttori ai bigliettini anonimi della scatola, compilazione della matrice Pubblico vs Privato (M7-B) e discussione delle FAQ su corpo, igiene e salute (M7-E · Giommi & Perrotta pp. 101-111; Breise pp. 14-38; Cosa mi succede; Bambine Ribelli).",
    "titoloBreve": "Una domanda senza esporsi",
    "minuti": "65-85 min",
    "materiali": "Domande anonime di esempio, nessuna esperienza personale richiesta.",
    "stimolo": "Ordina le tre domande già scritte: quale richiede un’informazione generale, quale un adulto di fiducia e quale un professionista? Si possono scegliere più aiuti.",
    "passi": [
      "Apri V7-2-1 e prepara i materiali indicati.",
      "Ordina le tre domande già scritte: quale richiede un’informazione generale, quale un adulto di fiducia e quale un professionista? Si possono scegliere più aiuti.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V7-2-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-7-2-lab-2",
    "moduloId": "mod-7",
    "unitaId": "u-7-2",
    "titoloOriginale": "2 · Il Semaforo del Corteggiamento SST 9 e il Quiz del Consenso F.R.I.E.S. (Scheda M7-C)",
    "descrizioneOriginale": "Valutare 6 scenari relazionali distinguendo Cortesia vs Flirt, applicando i 5 Passi SST (Fig. 3.12a/b) e verificando l’equazione SÌ+SÌ / FORSE=NO.",
    "titoloBreve": "Chiedo e rispetto la risposta",
    "minuti": "85-110 min",
    "materiali": "Carte di risposta pronte sul foglio.",
    "stimolo": "Il conduttore legge un invito e le tre risposte. Abbina a ciascuna un passo rispettoso: si prosegue solo con un sì libero e attuale.",
    "passi": [
      "Apri V7-2-2 e prepara i materiali indicati.",
      "Il conduttore legge un invito e le tre risposte. Abbina a ciascuna un passo rispettoso: si prosegue solo con un sì libero e attuale.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V7-2-2"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-8-1-lab-1",
    "moduloId": "mod-8",
    "unitaId": "u-8-1",
    "titoloOriginale": "1 · Confezionamento del Manuale Personale e della Dashboard (Schede S16 e M8-A)",
    "descrizioneOriginale": "Ciascuno seleziona i propri Top 5 Attrezzi del percorso, compila S16 e M8-A e stampa la propria Cassetta degli Attrezzi.",
    "titoloBreve": "Il mio kit da portare fuori",
    "minuti": "65-85 min",
    "materiali": "Schede stampate o strumenti disponibili in aula.",
    "stimolo": "Metti sul tavolo i fogli e gli strumenti già provati. Scegline uno da portare con te e fai una prova di come lo useresti qui, adesso.",
    "passi": [
      "Apri V8-1-1 e prepara i materiali indicati.",
      "Metti sul tavolo i fogli e gli strumenti già provati. Scegline uno da portare con te e fai una prova di come lo useresti qui, adesso.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V8-1-1"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-8-1-lab-2",
    "moduloId": "mod-8",
    "unitaId": "u-8-1",
    "titoloOriginale": "2 · La Cassetta della Posta dei Feedback Specifici (Life Skills Att. 7.1 e 7.18, pp. 16, 21)",
    "descrizioneOriginale": "Scambio libero su cartoncino di messaggi positivi puntuali e autentici su ciò che si è apprezzato di ciascun compagno.",
    "titoloBreve": "Un feedback concreto",
    "minuti": "85-100 min",
    "materiali": "Il materiale costruito oggi e matita.",
    "stimolo": "Ripensa soltanto al lavoro svolto oggi: scegli un gesto che hai visto davvero. Puoi scrivere il feedback, consegnarlo o tenerlo per te.",
    "passi": [
      "Apri V8-1-2 e prepara i materiali indicati.",
      "Ripensa soltanto al lavoro svolto oggi: scegli un gesto che hai visto davvero. Puoi scrivere il feedback, consegnarlo o tenerlo per te.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V8-1-2"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  },
  {
    "id": "u-8-1-lab-3",
    "moduloId": "mod-8",
    "unitaId": "u-8-1",
    "titoloOriginale": "3 · Timbro Finale «Protocollo A3 Completato»",
    "descrizioneOriginale": "Validazione conclusiva e concordanza del follow-up individuale/familiare T1 (Appendici A1-A2).",
    "titoloBreve": "Chiudo, scelgo, riparto",
    "minuti": "100-110 min",
    "materiali": "Fogli o strumenti del percorso, tre spazi sul tavolo.",
    "stimolo": "Sfoglia i materiali che hai usato nel percorso. Metti in tre spazi quelli da tenere, adattare o lasciare. Puoi non mostrare le risposte personali.",
    "passi": [
      "Apri V8-1-3 e prepara i materiali indicati.",
      "Sfoglia i materiali che hai usato nel percorso. Metti in tre spazi quelli da tenere, adattare o lasciare. Puoi non mostrare le risposte personali.",
      "Sul foglio segna solo ciò che vuoi tenere della prova; puoi indicare, scrivere, disegnare o passare."
    ],
    "schede": [
      "V8-1-3"
    ],
    "strumento": null,
    "origine": "INTEGRAZIONE_A3"
  }
];
function trovaPropostaLaboratorio(unitaId, passo) {
  return PROPOSTE_LABORATORIO.find((p) => p.unitaId === unitaId && p.titoloOriginale === passo.titolo && p.descrizioneOriginale === passo.descrizione);
}
function ordinaSchedePerLaboratori(unita) {
  const codici = [...new Set(unita.laboratorio.flatMap((l) => trovaPropostaLaboratorio(unita.id, l)?.schede || []))];
  const posizione = (codice) => codici.includes(codice) ? codici.indexOf(codice) : codici.length;
  return [...unita.schede || []].sort((a, b) => posizione(a.codice) - posizione(b.codice));
}
export {
  PROPOSTE_LABORATORIO,
  SCHEDE_ATTIVITA,
  ordinaSchedePerLaboratori,
  trovaPropostaLaboratorio
};
