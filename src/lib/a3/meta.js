// Metadati leggeri del Protocollo A3 (sincronizzabili e sempre disponibili senza
// caricare i ~600 KB di contenuti statici fino all'apertura in aula o in vista programma).
export const ID_A3 = 'pa3tice01';

export const CATALOGO_A3_META = {
  id: ID_A3,
  catalogo: 'a3',
  nome: 'Protocollo A3 · Competenze sociali e relazionali (11–16)',
  descrizione:
    'Percorso neurodiversity-affirming per l’Aula 3 (8 moduli, 17 unità operative): teoria per conduttori e ragazzi, lavagna SST, copioni A/B, laboratori interattivi M1–M8, widget tattili, pause sensoriali e schede operative A4.',
  destinatari: ['gruppo', 'classe', 'individuale'],
  moduli: [
    {
      id: 'mod-1',
      codice: 'MODULO 01',
      nome: 'Autoconsapevolezza e Identità Neurodivergente',
      coloreCategoria: '#30747f',
      descrizione:
        'Interessi, valori, Finestra di Johari autodeterminata, Spettro Circolare e Manuale d’Istruzioni del proprio Cervello.',
      immagine: null,
      unita: [
        {
          id: 'u-1-1',
          codice: 'Unità 1.1',
          titolo: 'Caratteristiche personali, interessi, valori e patto di sicurezza',
          obiettivi:
            'Conoscere i propri punti di forza, decidere cosa condividere e costruire regole che proteggano tutti',
          durata: 120,
          facoltativa: false,
        },
        {
          id: 'u-1-2',
          codice: 'Unità 1.2',
          titolo: 'Consapevolezza della diagnosi, Spettro Circolare e Manuale d’Istruzioni del Cervello',
          obiettivi:
            'Capire il proprio sistema operativo neurodivergente, i suoi super-vantaggi e la sua manutenzione',
          durata: 120,
          facoltativa: false,
        },
      ],
    },
    {
      id: 'mod-2',
      codice: 'MODULO 02',
      nome: 'Comunicazione Verbale, Non Verbale e Digitale',
      coloreCategoria: '#b07a20',
      descrizione:
        'Sguardo sostenibile, Mixer di tono e volume, postura/prossemica, doppi sensi, ironia vs sarcasmo e autopsia delle chat.',
      immagine: null,
      unita: [
        {
          id: 'u-2-1',
          codice: 'Unità 2.1',
          titolo: 'Sguardo sostenibile, tono, volume, postura e prossemica',
          obiettivi:
            'Leggere i sottotitoli del corpo altrui e usare un ascolto comodo per il proprio sistema sensoriale',
          durata: 120,
          facoltativa: false,
        },
        {
          id: 'u-2-2',
          codice: 'Unità 2.2',
          titolo: 'Metafore, doppi sensi, ironia, sarcasmo e comunicazione digitale',
          obiettivi: 'Decodificare il linguaggio non letterale e gestire le chat senza ansia da spunte blu',
          durata: 120,
          facoltativa: false,
        },
      ],
    },
    {
      id: 'mod-3',
      codice: 'MODULO 03',
      nome: 'Abilità di Conversazione',
      coloreCategoria: '#488055',
      descrizione:
        'Avviare una conversazione (le 3 Porte SST), entrare in un gruppo, reciprocità coi 3 Mattoncini, Trailer da 30 secondi e chiusura in 4 passi.',
      immagine: null,
      unita: [
        {
          id: 'u-3-1',
          codice: 'Unità 3.1',
          titolo: 'Avviare una conversazione ed entrare in un gruppo',
          obiettivi:
            'Controllare il semaforo del timing, scegliere una delle 3 Porte SST e agganciarsi al vagone',
          durata: 120,
          facoltativa: false,
        },
        {
          id: 'u-3-2',
          codice: 'Unità 3.2',
          titolo: 'Mantenere la conversazione, reciprocità e «Trailer da 30 secondi»',
          obiettivi: 'Costruire lo scambio coi 3 Mattoncini ed evitare sia l’interrogatorio sia il monologo infinito',
          durata: 120,
          facoltativa: false,
        },
        {
          id: 'u-3-3',
          codice: 'Unità 3.3',
          titolo: 'Concludere una conversazione e uscire con garbo',
          obiettivi:
            'Sentirsi liberi di chiudere uno scambio in 4 passi senza restare intrappolati e senza sparire',
          durata: 120,
          facoltativa: false,
        },
      ],
    },
    {
      id: 'mod-4',
      codice: 'MODULO 04',
      nome: 'Competenza Emotiva, Regolazione e Lettura del Contesto',
      coloreCategoria: '#c74a31',
      descrizione:
        'Interocezione, Iceberg dei Sentimenti, espressione SST, protocollo STOP/TIPP, Contabilità Energetica e Teoria della Mente (S03 + THINK).',
      immagine: null,
      unita: [
        {
          id: 'u-4-1',
          codice: 'Unità 4.1',
          titolo: 'Riconoscimento, interocezione, Iceberg dei Sentimenti ed espressione',
          obiettivi:
            'Leggere i sensori del corpo, guardare sotto la punta dell’iceberg ed esprimere emozioni piacevoli e spiacevoli',
          durata: 120,
          facoltativa: false,
        },
        {
          id: 'u-4-2',
          codice: 'Unità 4.2',
          titolo: 'Gestione emotiva, tolleranza della sofferenza (STOP & TIPP) e Contabilità Energetica',
          obiettivi: 'Abbassare l’allerta rossa col corpo e bilanciare Prelievi e Ricariche della batteria',
          durata: 120,
          facoltativa: false,
        },
        {
          id: 'u-4-3',
          codice: 'Unità 4.3',
          titolo: 'Lettura del contesto, Check the Facts, Skill THINK e Teoria della Mente',
          obiettivi:
            'Separare i fatti ripresi dalla telecamera dalle ipotesi e lanciare il Dado delle 3 Spiegazioni',
          durata: 120,
          facoltativa: false,
        },
      ],
    },
    {
      id: 'mod-5',
      codice: 'MODULO 05',
      nome: 'Inclusività, Cooperazione e Stare in Gruppo',
      coloreCategoria: '#834d7e',
      descrizione:
        'Cooperazione a ruoli asimmetrici (stile LeGoff/TTRPG), consenso di gruppo, saper perdere e tutela attiva da bullismo, esclusione e catene social.',
      immagine: null,
      unita: [
        {
          id: 'u-5-1',
          codice: 'Unità 5.1',
          titolo: 'Dinamiche di gruppo, cooperazione a ruoli asimmetrici, competizione e perdere',
          obiettivi:
            'Lavorare in squadra senza caos grazie a ruoli complementari e gestire la frustrazione del gioco',
          durata: 120,
          facoltativa: false,
        },
        {
          id: 'u-5-2',
          codice: 'Unità 5.2',
          titolo: 'Tutela dal bullismo, esclusione, gossip, body shaming e catene social',
          obiettivi:
            'Distinguere scherzo paritario e prevaricazione, attivare la rete di Adulti Sicuri e spezzare la catena',
          durata: 120,
          facoltativa: false,
        },
      ],
    },
    {
      id: 'mod-6',
      codice: 'MODULO 06',
      nome: 'Abilità di Mantenimento delle Relazioni',
      coloreCategoria: '#375587',
      descrizione:
        'Gradi di amicizia, relazioni funzionali vs manipolatorie/di controllo, organizzare uscite (S09) e protocollo Crash & Repair (DEAR MAN, GIVE, FAST).',
      immagine: null,
      unita: [
        {
          id: 'u-6-1',
          codice: 'Unità 6.1',
          titolo: 'Gradi di amicizia, reciprocità e organizzare uscite insieme',
          obiettivi: 'Distinguere conoscenti e amici, riconoscere le relazioni sane e formulare inviti con Piano B',
          durata: 120,
          facoltativa: false,
        },
        {
          id: 'u-6-2',
          codice: 'Unità 6.2',
          titolo: 'Problem solving interpersonale, fare richieste e Protocollo «Crash & Repair» (DEAR MAN · GIVE · FAST)',
          obiettivi:
            'Adottare lo stile assertivo con amici e genitori, fare richieste chiare e riparare i disaccordi senza tagliare i ponti',
          durata: 120,
          facoltativa: false,
        },
      ],
    },
    {
      id: 'mod-7',
      codice: 'MODULO 07',
      nome: 'Affettività, Sessualità, Confini e Consenso',
      coloreCategoria: '#a93279',
      descrizione:
        'Bersaglio a 6 Cerchi (Tatto, Confidenze, Digitale), Privacy vs Segreti Tossici, cambiamenti in pubertà, Pubblico vs Privato, Realtà vs Porno, Corteggiamento SST, Sesso Sicuro e Consenso F.R.I.E.S.',
      immagine: null,
      unita: [
        {
          id: 'u-7-1',
          codice: 'Unità 7.1',
          titolo: 'Confini personali, distanza nelle relazioni e Scudo contro Pressioni e Segreti Tossici',
          obiettivi:
            'Mappare i 6 Cerchi delle relazioni, distinguere Privacy e Segreti Tossici, esercitare il diritto di dire NO e tutelarsi online',
          durata: 120,
          facoltativa: false,
        },
        {
          id: 'u-7-2',
          codice: 'Unità 7.2',
          titolo: 'Cambiamenti in adolescenza, affettività, corteggiamento, Realtà vs Porno e Consenso (F.R.I.E.S.)',
          obiettivi:
            'Conoscere il corpo che cambia senza miti né stereotipi, distinguere Pubblico e Privato, muoversi nel corteggiamento SST, conoscere il sesso sicuro e praticare il consenso SÌ+SÌ',
          durata: 120,
          facoltativa: false,
        },
      ],
    },
    {
      id: 'mod-8',
      codice: 'MODULO 08 · CONCLUSIVO',
      nome: 'La Mia Cassetta degli Attrezzi',
      coloreCategoria: '#0e6655',
      descrizione:
        'Bilancio del percorso, selezione degli strumenti personali a basso costo energetico, Crisis Survival Kit per scuola/casa, piano Cope Ahead ed esportazione.',
      immagine: null,
      unita: [
        {
          id: 'u-8-1',
          codice: 'Unità 8.1',
          titolo: 'La mia Cassetta degli Attrezzi, Kit per Scuola/Casa e Piano Futuro (Cope Ahead)',
          obiettivi: 'Scegliere gli strumenti che funzionano per me, preparare i prossimi passi e salutare il gruppo',
          durata: 120,
          facoltativa: false,
        },
      ],
    },
  ],
  libere: [],
};

export function eCatalogoA3(p) {
  return !!p && (p.id === ID_A3 || p.catalogo === 'a3' || p.programmaId === ID_A3);
}
