// Stato reattivo di base dell'app e persistenza su IndexedDB.
import * as A from './archivio.js';
import { REALE } from './centro/config.js';
import { leggiStileSalvato, applicaStileDom, applicaTemaDom } from './stili.js';

export const dati = $state({ pronto: false, ragazzi: [], gruppi: [], sedute: [], note: [], sospesi: [], persone: [], serie: [], programmi: [] });

// Chi usa l'app. Nel prototipo si può cambiare da Impostazioni per provare i ruoli.
export const PERSONE_INIZIALI = [
  { id: 'stefano', nome: 'Stefano', ruolo: 'admin' },
  { id: 'elena', nome: 'Elena', ruolo: 'admin' },
  { id: 'giulia', nome: 'Giulia', ruolo: 'tirocinante', ragazzi: ['rluca01', 'rsara02', 'romar03'] },
  { id: 'marco', nome: 'Marco', ruolo: 'tirocinante', ragazzi: [] },
];
export const OSPITE = { id: '?', nome: '?', ruolo: 'tirocinante', ragazzi: [] };

export const sessione = $state({ utenteId: 'stefano', tema: 'auto', stile: leggiStileSalvato() });

// Con il custode, chi sei lo dice lui (sync.svelte.js scrive qui)
// pazienti: rid → { proprietario, condivisi, tutti, mio, daPrima?, locale? } dei
// pazienti di cui questo account vede la scheda (null: custode che non li gestisce)
// gruppi: lo stesso per gruppi e classi (senza voce: di tutta l'aula, come prima)
// pazientiNoti: il custode ha già detto quali pazienti vede questo account
export const centro = $state({ io: null, pazienti: null, gruppi: null, programmi: null, pazientiNoti: false });

/** Chiamato a ogni modifica fatta da qui (non a quelle arrivate dal custode). */
export const ganci = { alCambio: null };

export function cambiaUtente(id) {
  sessione.utenteId = id;
  try { localStorage.setItem('psy:utente', id); } catch (e) { /* niente */ }
}

export function impostaStile(s) {
  sessione.stile = s;
  applicaStileDom(s);
}

export function impostaTema(t) {
  sessione.tema = t;
  applicaTemaDom(t);
}

export function nuovoId(p) {
  const a = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let s = '';
  const r = crypto.getRandomValues(new Uint8Array(10));
  for (const x of r) s += a[x % a.length];
  return p + s;
}

const ora = () => new Date().toISOString();

/** Carica le tabelle da IndexedDB (e in demo genera i dati iniziali se l'archivio è vuoto). */
export async function caricaBase(primaDiPronto) {
  const [ragazzi, gruppi, sedute, note, sospesi, persone, serie, programmi] = await Promise.all(A.TABELLE.map((t) => A.tutti(t)));
  if (REALE) {
    Object.assign(dati, { ragazzi, gruppi, sedute, note, sospesi, persone: [], serie, programmi });
  } else if (!ragazzi.length && !gruppi.length) {
    const { creaDemo } = await import('./demo.js');
    const d = creaDemo();
    d.serie = d.serie || [];
    await A.mettiTutto(Object.fromEntries(A.TABELLE.map((t) => [t, d[t]])));
    try {
      // copertine dei gruppi e un disegno in una seduta, generati sul momento
      const { creaImmaginiDemo } = await import('./demo-immagini.js');
      const im = await creaImmaginiDemo();
      for (const g of d.gruppi) if (im[g.id]) g.copertina = im[g.id];
      const rabbia = d.sedute.find((x) => x.id === 'sgmart3');
      if (rabbia) rabbia.resoconto += `\n\n![Il termometro disegnato alla lavagna](img:${im.termometro})`;
      await A.mettiTutto({ gruppi: d.gruppi, sedute: d.sedute });
    } catch (e) { console.warn('Immagini di prova non create', e); }
    Object.assign(dati, d);
  } else {
    Object.assign(dati, { ragazzi, gruppi, sedute, note, sospesi, persone, serie, programmi });
  }
  if (primaDiPronto) await primaDiPronto();
  if (!REALE && !dati.persone.length) {
    await A.mettiTutto({ persone: PERSONE_INIZIALI });
    dati.persone = structuredClone(PERSONE_INIZIALI);
  }
  try {
    // (prima ci finiva anche l'account Google, in JSON: non è una persona della demo)
    const u = localStorage.getItem('psy:utente'); if (u && !u.startsWith('{')) sessione.utenteId = u;
    const t = localStorage.getItem('psy:tema'); if (t) sessione.tema = t;
  } catch (e) { /* niente */ }
}

/** Salva (crea o aggiorna) un oggetto e lo restituisce così come sta nello stato. */
export async function salva(tabella, oggetto, remoto = false) {
  const elenco = dati[tabella];
  const o = remoto ? { ...oggetto } : { ...oggetto, modificato: ora() };
  if (!o.creato) o.creato = o.modificato || ora();
  const i = elenco.findIndex((x) => x.id === o.id);
  if (i >= 0) elenco[i] = o; else elenco.push(o);
  await A.metti(tabella, $state.snapshot(o));
  if (!remoto) ganci.alCambio?.(tabella, o.id);
  return elenco[i >= 0 ? i : elenco.length - 1];
}

export async function elimina(tabella, id, remoto = false) {
  const i = dati[tabella].findIndex((x) => x.id === id);
  if (i >= 0) dati[tabella].splice(i, 1);
  await A.togli(tabella, id);
  if (!remoto) ganci.alCambio?.(tabella, id, true);
}
