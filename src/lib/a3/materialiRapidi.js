import { SCHEDE_ATTIVITA } from "./materialiPerAttivita.js";
const MATERIALI_RAPIDI = [
  {
    "moduloId": "mod-1",
    "unitaId": "u-1-1",
    "codice": "R1",
    "titolo": "Le mie istruzioni in tre righe",
    "consegna": "Scegli cosa condividere e cosa ti aiuta.",
    "durata": "5–8 min",
    "passi": [
      "Scegli due cose che ti aiutano a stare nel gruppo.",
      "Completa le tre frasi della scheda R1.",
      "Se vuoi, condividi solo una frase. Puoi passare."
    ],
    "scheda": {
      "codice": "R1",
      "titolo": "Le mie istruzioni in tre righe",
      "sottotitolo": "Scegli cosa condividere e cosa ti aiuta.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · Materiale operativo breve del Modulo 1.",
      "tracciaCognitiva": [
        "Scelgo",
        "Provo",
        "Decido cosa tenere"
      ],
      "campi": [
        {
          "id": "r1_1",
          "etichetta": "Una cosa che mi piace",
          "placeholder": "Musica, gaming, animali, sport…",
          "tipo": "textarea"
        },
        {
          "id": "r1_2",
          "etichetta": "Una cosa che mi aiuta",
          "placeholder": "Più tempo, una pausa, una consegna scritta…",
          "tipo": "textarea"
        },
        {
          "id": "r1_3",
          "etichetta": "Un confine che vorrei fosse rispettato",
          "placeholder": "Puoi anche scrivere: preferisco non dirlo.",
          "tipo": "textarea"
        }
      ]
    }
  },
  {
    "moduloId": "mod-2",
    "unitaId": "u-2-1",
    "codice": "R2",
    "titolo": "La stessa frase, due modi",
    "consegna": "Prova a rendere più chiaro un messaggio.",
    "durata": "5–8 min",
    "passi": [
      "Il conduttore legge: «Adesso preferisco stare un po’ per conto mio».",
      "Osserva tono e distanza: quale versione ti risulta più chiara?",
      "Sulla scheda R2 scrivi o scegli un modo sostenibile per te."
    ],
    "scheda": {
      "codice": "R2",
      "titolo": "La stessa frase, due modi",
      "sottotitolo": "Prova a rendere più chiaro un messaggio.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · Materiale operativo breve del Modulo 2.",
      "tracciaCognitiva": [
        "Scelgo",
        "Provo",
        "Decido cosa tenere"
      ],
      "campi": [
        {
          "id": "r2_1",
          "etichetta": "La frase che voglio dire",
          "placeholder": "Una richiesta, un saluto o un confine.",
          "tipo": "textarea"
        },
        {
          "id": "r2_2",
          "etichetta": "Come posso renderla più chiara",
          "placeholder": "Tono, parole, messaggio scritto, distanza…",
          "tipo": "textarea"
        },
        {
          "id": "r2_3",
          "etichetta": "Come controllo se ci siamo capiti",
          "placeholder": "Posso chiedere: come ti è arrivato?",
          "tipo": "textarea"
        }
      ]
    }
  },
  {
    "moduloId": "mod-3",
    "unitaId": "u-3-1",
    "codice": "R3",
    "titolo": "Il trailer della mia passione",
    "consegna": "Racconta l’essenziale e lascia una scelta all’altro.",
    "durata": "5–8 min",
    "passi": [
      "Scegli un argomento che ti piace.",
      "Se ti va, usa il timer da 30 secondi per una prima presentazione.",
      "Poi chiedi se l’altro vuole saperne di più. Annota la tua frase su R3."
    ],
    "scheda": {
      "codice": "R3",
      "titolo": "Il trailer della mia passione",
      "sottotitolo": "Racconta l’essenziale e lascia una scelta all’altro.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · Materiale operativo breve del Modulo 3.",
      "tracciaCognitiva": [
        "Scelgo",
        "Provo",
        "Decido cosa tenere"
      ],
      "campi": [
        {
          "id": "r3_1",
          "etichetta": "La mia passione in una frase",
          "placeholder": "Parlo di…",
          "tipo": "textarea"
        },
        {
          "id": "r3_2",
          "etichetta": "Due cose che vorrei raccontare",
          "placeholder": "Scelgo io cosa tenere per dopo.",
          "tipo": "textarea"
        },
        {
          "id": "r3_3",
          "etichetta": "Una domanda per lasciare la scelta",
          "placeholder": "Ti va se ti racconto di più?",
          "tipo": "textarea"
        }
      ]
    }
  },
  {
    "moduloId": "mod-4",
    "unitaId": "u-4-1",
    "codice": "R4",
    "titolo": "La mia batteria, adesso",
    "consegna": "Nota l’energia disponibile e scegli un aiuto.",
    "durata": "5–8 min",
    "passi": [
      "Scegli un valore sulla batteria senza confrontarlo con gli altri.",
      "Nota una cosa che consuma energia e una che la restituisce.",
      "Sulla scheda R4 scegli una piccola azione, oppure passa."
    ],
    "scheda": {
      "codice": "R4",
      "titolo": "La mia batteria, adesso",
      "sottotitolo": "Nota l’energia disponibile e scegli un aiuto.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · Materiale operativo breve del Modulo 4.",
      "tracciaCognitiva": [
        "Scelgo",
        "Provo",
        "Decido cosa tenere"
      ],
      "campi": [
        {
          "id": "r4_1",
          "etichetta": "La mia energia oggi",
          "placeholder": "Un numero, una parola o un disegno.",
          "tipo": "textarea"
        },
        {
          "id": "r4_2",
          "etichetta": "Una cosa che mi scarica / una che mi ricarica",
          "placeholder": "Posso indicare solo ciò che desidero condividere.",
          "tipo": "textarea"
        },
        {
          "id": "r4_3",
          "etichetta": "Di cosa ho bisogno adesso",
          "placeholder": "Pausa, acqua, meno rumore, aiuto…",
          "tipo": "textarea"
        }
      ]
    }
  },
  {
    "moduloId": "mod-5",
    "unitaId": "u-5-1",
    "codice": "R5",
    "titolo": "Una missione, ruoli diversi",
    "consegna": "Collabora con un ruolo che puoi scegliere.",
    "durata": "5–8 min",
    "passi": [
      "Scegliete un compito concreto: organizzare cinque oggetti o costruire una piccola struttura.",
      "Ognuno sceglie un ruolo; osservare e passare sono possibilità valide.",
      "Dopo una prova, usate R5 per cambiare un solo accordo."
    ],
    "scheda": {
      "codice": "R5",
      "titolo": "Una missione, ruoli diversi",
      "sottotitolo": "Collabora con un ruolo che puoi scegliere.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · Materiale operativo breve del Modulo 5.",
      "tracciaCognitiva": [
        "Scelgo",
        "Provo",
        "Decido cosa tenere"
      ],
      "campi": [
        {
          "id": "r5_1",
          "etichetta": "Il compito e il ruolo che scelgo",
          "placeholder": "Propongo, costruisco, cerco i materiali, osservo…",
          "tipo": "textarea"
        },
        {
          "id": "r5_2",
          "etichetta": "Un accordo che ci aiuta",
          "placeholder": "Tempi, turni, segnale di stop…",
          "tipo": "textarea"
        },
        {
          "id": "r5_3",
          "etichetta": "Una cosa da cambiare al prossimo giro",
          "placeholder": "Una richiesta concreta, senza attribuire colpe.",
          "tipo": "textarea"
        }
      ]
    }
  },
  {
    "moduloId": "mod-6",
    "unitaId": "u-6-1",
    "codice": "R6",
    "titolo": "Ripartiamo da una frase",
    "consegna": "Trasforma un disaccordo in una richiesta concreta.",
    "durata": "5–8 min",
    "passi": [
      "Usate una scena inventata: due persone vogliono usare lo stesso materiale.",
      "Ciascuno può scrivere, leggere o affidare la propria frase a un conduttore.",
      "Con R6 provate una richiesta; l’altra persona può anche dire no."
    ],
    "scheda": {
      "codice": "R6",
      "titolo": "Ripartiamo da una frase",
      "sottotitolo": "Trasforma un disaccordo in una richiesta concreta.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · Materiale operativo breve del Modulo 6.",
      "tracciaCognitiva": [
        "Scelgo",
        "Provo",
        "Decido cosa tenere"
      ],
      "campi": [
        {
          "id": "r6_1",
          "etichetta": "Che cosa è successo, in breve",
          "placeholder": "Descrivo un fatto, senza etichette sulla persona.",
          "tipo": "textarea"
        },
        {
          "id": "r6_2",
          "etichetta": "Di che cosa ho bisogno",
          "placeholder": "Tempo, chiarezza, spazio, un turno…",
          "tipo": "textarea"
        },
        {
          "id": "r6_3",
          "etichetta": "Una proposta che lascia una scelta",
          "placeholder": "Possiamo…? Se non ti va, cerchiamo un’altra soluzione.",
          "tipo": "textarea"
        }
      ]
    }
  },
  {
    "moduloId": "mod-7",
    "unitaId": "u-7-1",
    "codice": "R7",
    "titolo": "Chiedo, ascolto, rispetto",
    "consegna": "Un permesso vale per quella scelta e può cambiare.",
    "durata": "5–8 min",
    "passi": [
      "Scena inventata: vorresti pubblicare una foto in cui compare un amico.",
      "Scrivi su R7 come chiedere e come rispondere a un no o a un ripensamento.",
      "Non servono foto reali o racconti personali. Puoi osservare o passare."
    ],
    "scheda": {
      "codice": "R7",
      "titolo": "Chiedo, ascolto, rispetto",
      "sottotitolo": "Un permesso vale per quella scelta e può cambiare.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · Materiale operativo breve del Modulo 7.",
      "tracciaCognitiva": [
        "Scelgo",
        "Provo",
        "Decido cosa tenere"
      ],
      "campi": [
        {
          "id": "r7_1",
          "etichetta": "Come chiedo il permesso",
          "placeholder": "Ti va che condivida questa foto con…?",
          "tipo": "textarea"
        },
        {
          "id": "r7_2",
          "etichetta": "Come rispetto un no o un dubbio",
          "placeholder": "Mi fermo. Non serve convincere.",
          "tipo": "textarea"
        },
        {
          "id": "r7_3",
          "etichetta": "Che cosa faccio se cambia idea",
          "placeholder": "Mi fermo e verifico che cosa posso fare.",
          "tipo": "textarea"
        }
      ]
    }
  },
  {
    "moduloId": "mod-8",
    "unitaId": "u-8-1",
    "codice": "R8",
    "titolo": "Il mio piano tascabile",
    "consegna": "Scegli un aiuto da portare fuori dall’aula.",
    "durata": "5–8 min",
    "passi": [
      "Pensa a una situazione quotidiana, anche inventata.",
      "Scegli un solo strumento già provato e un possibile supporto.",
      "Conserva R8 come promemoria; sperimentarlo resta una scelta."
    ],
    "scheda": {
      "codice": "R8",
      "titolo": "Il mio piano tascabile",
      "sottotitolo": "Scegli un aiuto da portare fuori dall’aula.",
      "origine": "INTEGRAZIONE_A3",
      "fonteDettaglio": "Integrazione clinica A3 · Materiale operativo breve del Modulo 8.",
      "tracciaCognitiva": [
        "Scelgo",
        "Provo",
        "Decido cosa tenere"
      ],
      "campi": [
        {
          "id": "r8_1",
          "etichetta": "Quando potrebbe servirmi",
          "placeholder": "Scuola, casa, chat, tempo libero…",
          "tipo": "textarea"
        },
        {
          "id": "r8_2",
          "etichetta": "Una cosa concreta che posso provare",
          "placeholder": "Una frase, una pausa, una domanda…",
          "tipo": "textarea"
        },
        {
          "id": "r8_3",
          "etichetta": "Chi o che cosa può aiutarmi",
          "placeholder": "Un adulto fidato, un messaggio scritto, un posto tranquillo…",
          "tipo": "textarea"
        }
      ]
    }
  }
];
function integraSchedeRapide(moduli) {
  return moduli.map((m) => ({ ...m, unita: m.unita.map((u) => {
    const nuove = [...MATERIALI_RAPIDI, ...SCHEDE_ATTIVITA.map((r) => ({ ...r, codice: r.scheda.codice }))].filter((r) => r.moduloId === m.id && r.unitaId === u.id && !(u.schede || []).some((s) => s.codice === r.codice));
    const aggiornate = (u.schede || []).map((s) => {
      const base = SCHEDE_ATTIVITA.find((r) => r.moduloId === m.id && r.unitaId === u.id && r.scheda.codice === s.codice)?.scheda;
      return !s.supportoVisivo && base?.supportoVisivo && s.titolo === base.titolo && base.supportoVisivo.carte.every((c) => !c.campoId || s.campi.some((f) => f.id === c.campoId)) ? { ...s, supportoVisivo: base.supportoVisivo } : s;
    });
    return nuove.length || aggiornate.some((s, i) => s !== u.schede[i]) ? { ...u, schede: [...aggiornate, ...nuove.map((r) => r.scheda)] } : u;
  }) }));
}
export {
  MATERIALI_RAPIDI,
  integraSchedeRapide
};
