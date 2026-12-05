// Stato reattivo condiviso della sincronizzazione, memoria IndexedDB «psydiary-sync»,
// coda locale delle modifiche, portachiavi in memoria e regole sugli ambiti.
import * as C from './cifra.js';
import { REALE } from './config.js';
import { idVociDi, destinazione, applica } from './voci.js';
import { dati, salva, elimina, centro } from '../dati.svelte.js';

export const TABELLE_SYNC = ['ragazzi', 'gruppi', 'sedute', 'note', 'sospesi', 'serie', 'programmi'];

export const sync = $state({
  fase: REALE ? 'fuori' : 'spento', errore: null, negato: null, lavoro: false,
  inCoda: 0, ultima: null, online: typeof navigator === 'undefined' ? true : navigator.onLine,
  io: null, cfg: null, dispositivi: [],
  // dispositivi di persone abilitate che aspettano la chiave (lo sanno solo gli operatori)
  inAttesa: 0, consegna: false,
  // l'ultima consegna fatta da sola (n dispositivi, di chi): l'operatore la vede per qualche secondo
  consegnata: null,
  // gli ambiti che il custode dice che vedo (anche «aula»): la corsia veloce ascolta quelli
  ambiti: [],
});

// La corsia veloce (veloce.svelte.js) si aggancia qui: sync non sa niente di Firestore, sa solo a chi dire
// «ho salvato queste voci» e «la chiave è arrivata». Senza corsia (o spenta) restano funzioni che non fanno niente.
// `manuale`: l'operatore ha scelto di consegnare la chiave solo con un tocco (dopo aver controllato il codice di verifica):
// allora il giro di sincronizzazione non la consegna da solo (il tasto «Consegna la chiave» resta).
export const ganciVeloce = { attiva: () => false, manuale: () => false, pubblica: () => {}, chiaveArrivata: () => {} };

// Ganci interni verso l'orchestratore (sync.svelte.js) per evitare dipendenze circolari fra sottomoduli.
export const ganciSync = { sincronizza: () => Promise.resolve(), prepara: () => Promise.resolve(), programma: () => {} };

export const eOperatore = () => sync.io?.ruolo === 'admin';

export const statoSync = {
  chiavi: {},            // kid → CryptoKey
  cursoriMem: null,
  improntaNota: null,
  ambitiImmagini: {},
  caricate: new Set(),
  accessiCache: null,
  ultimaRisposta: {},
  incorso: null,
};

export const chiave = () => (sync.cfg ? statoSync.chiavi[sync.cfg.kid] || null : null);
export const chiavePerKid = (kid) => statoSync.chiavi[kid] || null;
export async function ricaricaChiavi() { statoSync.chiavi = await C.portachiavi(); }

export const aad = (ambito, id) => 'psy:' + ambito + ':' + id;
export const oggettoLocale = (tabella, id) => dati[tabella].find((x) => x.id === id) || null;

export async function apriVoce(r) {
  if (r.eliminato || !r.busta) return null;
  const k = chiavePerKid(r.busta.kid);
  if (!k) throw new Error('Manca la chiave per aprire una voce.');
  return C.decifra(k, r.busta, aad(r.ambito, r.id));
}

/** Scrive in locale l'effetto di una voce (senza rimetterla in coda). */
export async function scriviInLocale(voce, d) {
  const { tabella, id } = destinazione(voce);
  const attuale = oggettoLocale(tabella, id);
  const nuovo = applica(voce, attuale ? $state.snapshot(attuale) : null, d);
  if (nuovo) await salva(tabella, nuovo, true);
  else if (attuale) await elimina(tabella, id, true);
}

// ---------------------------------------------------------------------------
// Memoria della sincronizzazione (IndexedDB a parte)
//   voci: id → { id, tipo, ambito, version, base }   base = ultima copia comune
//   meta: coda, cursori, io, cfg, caricate (immagini), ambitiImmagini
// La connessione si apre una volta sola: aprirla a ogni lettura (per ogni voce) costava
// decine di millisecondi, su un telefono molto di più.
let connessione = null;
function apri() {
  if (connessione) return connessione;
  connessione = new Promise((ok, ko) => {
    const r = indexedDB.open('psydiary-sync', 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('voci'); r.result.createObjectStore('meta'); };
    r.onerror = () => { connessione = null; ko(r.error); };
    r.onsuccess = () => {
      const d = r.result;
      d.onclose = () => { connessione = null; };
      d.onversionchange = () => { d.close(); connessione = null; };
      ok(d);
    };
  });
  return connessione;
}

export async function op(store, modo, fn) {
  for (let tentativo = 0; ; tentativo++) {
    const d = await apri();
    try {
      return await new Promise((ok, ko) => {
        const t = d.transaction(store, modo), req = fn(t.objectStore(store));
        t.oncomplete = () => ok(req && req.result);
        t.onerror = () => ko(t.error);
        t.onabort = () => ko(t.error || new Error('operazione annullata'));
      });
    } catch (e) {
      // connessione chiusa dal browser: si riapre una volta
      if (tentativo === 0 && (e?.name === 'InvalidStateError' || e?.name === 'TransactionInactiveError')) { connessione = null; continue; }
      throw e;
    }
  }
}

export const voceLocale = (id) => op('voci', 'readonly', (s) => s.get(id));
export const tutteLocali = () => op('voci', 'readonly', (s) => s.getAll()).then((v) => v || []);
export const scriviVoce = (v) => op('voci', 'readwrite', (s) => s.put(v, v.id));
export const togliVoce = (id) => op('voci', 'readwrite', (s) => s.delete(id));
export const meta = (k) => op('meta', 'readonly', (s) => s.get(k));
export const scriviMeta = (k, v) => op('meta', 'readwrite', (s) => s.put($state.snapshot(v) ?? v, k));
export async function svuotaStoreSync() {
  await op('voci', 'readwrite', (s) => s.clear());
  await op('meta', 'readwrite', (s) => s.clear());
}

// coda: "tabella|id" degli oggetti cambiati qui e non ancora inviati
export const coda = new Set();
export async function salvaCoda() { sync.inCoda = coda.size; await scriviMeta('coda', [...coda]); }
export const inCodaVoce = (id) => [...coda].some((k) => { const [t, i] = k.split('|'); return idVociDi(t, i).includes(id); });

// Pazienti riservati (se il custode li gestisce): nome e foto restano nel loro
// ambito, a meno che il paziente non sia aperto a tutta l'aula
export const gestisceRiservati = () => (sync.io?.funzioni || []).includes('riservati');
export function riservato(rid) {
  if (!gestisceRiservati()) return false;
  // riservato solo se lo dice il custode, o se l'ho appena creato io (voce
  // "locale"): un paziente che vedo nell'aula senza scheda è di tutta l'aula
  const a = centro.pazienti?.[rid];
  return !!a && !a.tutti;
}
// Gruppi e classi riservati: solo quelli che il custode conosce come tali (o
// appena creati qui); i gruppi di prima restano nell'aula
export const gestisceGruppi = () => (sync.io?.funzioni || []).includes('gruppi-riservati');
export function gruppoRiservato(gid) {
  if (!gestisceGruppi()) return false;
  const a = centro.gruppi?.[gid];
  return !!a && !a.tutti;
}
// Programmi riservati: di serie i programmi sono di tutta l'aula
export function programmaRiservato(pid) {
  if (!(sync.io?.funzioni || []).includes('programmi')) return false;
  const a = centro.programmi?.[pid];
  return !!a && !a.tutti;
}
export const opzVoci = { riservato, gruppoRiservato, programmaRiservato };
export const elenchiCompleti = () => !!(centro.pazienti && centro.gruppi && centro.programmi);

export function resetMemoriaSync() {
  coda.clear();
  statoSync.chiavi = {};
  statoSync.accessiCache = null;
  statoSync.cursoriMem = null;
  statoSync.improntaNota = null;
  statoSync.ambitiImmagini = {};
  statoSync.caricate.clear();
  statoSync.ultimaRisposta = {};
  sync.inAttesa = 0;
  sync.io = null;
  centro.io = null;
  centro.pazienti = null;
  centro.gruppi = null;
  centro.programmi = null;
  centro.pazientiNoti = false;
  sync.cfg = null;
  sync.inCoda = 0;
  sync.ambiti = [];
}
