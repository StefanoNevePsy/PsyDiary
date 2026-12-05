// Chiamate al custode (Apps Script), gestione errori/reinvii e misure di velocità.
import { CONFIG } from './config.js';
import * as Auth from './accesso.js';
import { inviaAlCustode } from './trasporto.js';
import {
  tipoDi, aggiungi as aggiungiMisura, leggi as leggiMisure, CHIAVE_MISURE,
  aggiungiFasi, leggiFasi, pulisciFasi, CHIAVE_FASI,
} from './misure.js';
import { sync, statoSync, meta, elenchiCompleti } from './archivio-sync.svelte.js';

// Tempi di risposta del custode (ultime misure, anche tra una sessione e l'altra): servono al riquadro
// «Velocità del custode» in Impostazioni. Solo una comodità: se il browser non le tiene, si ricomincia.
const salvate = () => { try { return leggiMisure(localStorage.getItem(CHIAVE_MISURE) || ''); } catch { return []; } };
const salvateFasi = () => { try { return leggiFasi(localStorage.getItem(CHIAVE_FASI) || ''); } catch { return []; } };

// `fasi`: dove è andato il tempo dentro il custode negli ultimi salvataggi (il custode le manda in ogni risposta)
export const velocita = $state({ misure: salvate(), fasi: salvateFasi(), misurando: false, passo: 0, ultima: [], errore: null });
const orologio = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

function registraMisura(azione, d, totale, ms, fasi) {
  const tipo = tipoDi(azione, d), t = Date.now();
  velocita.misure = aggiungiMisura(velocita.misure, { t, tipo, totale, ms });
  try { localStorage.setItem(CHIAVE_MISURE, JSON.stringify(velocita.misure)); } catch { /* solo una comodità */ }
  const f = pulisciFasi(fasi);
  if (f && tipo === 'salvataggio') {
    velocita.fasi = aggiungiFasi(velocita.fasi, { t, tipo, totale, ms, fasi: f });
    try { localStorage.setItem(CHIAVE_FASI, JSON.stringify(velocita.fasi)); } catch { /* solo una comodità */ }
  }
}

export function cancellaMisure() {
  velocita.misure = []; velocita.ultima = []; velocita.fasi = [];
  try { localStorage.removeItem(CHIAVE_MISURE); localStorage.removeItem(CHIAVE_FASI); } catch { /* niente */ }
}

// Chiamate al custode
export class ErroreRete extends Error { constructor(m) { super(m); this.rete = true; } }
export class ErroreCustode extends Error { constructor(c, m, x) { super(m || c); this.codice = c; this.extra = x || null; this.custode = true; } }

// Apps Script ogni tanto perde la risposta (404 "unable to open the file"),
// risponde con una pagina d'errore o è occupato: si riprova da soli. Ogni
// chiamata ha un identificativo che resta uguale nei tentativi: se l'azione
// era già fatta il custode restituisce la risposta di allora.
const ripetibile = (e) => e?.rete || (e?.custode && (e.codice === 'occupato' || e.codice === 'interno'));
const ATTESE = [1500, 4000, 9000, 15000];
export const attendi = (ms) => new Promise((ok) => setTimeout(ok, ms));

export function nuovoRid() {
  const b = crypto.getRandomValues(new Uint8Array(12));
  return [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
}

export async function chiama(azione, d, { tentativi = 4 } = {}) {
  const rid = nuovoRid();
  for (let n = 1; ; n++) {
    try { return await chiamaUnaVolta(azione, d, rid); }
    catch (e) {
      if (!ripetibile(e) || n >= tentativi || (typeof navigator !== 'undefined' && navigator.onLine === false)) throw e;
      const base = ATTESE[Math.min(n - 1, ATTESE.length - 1)];
      await attendi(base + Math.random() * base * 0.3);
    }
  }
}

Auth.usaCreaSessione((azione, t) => chiamaUnaVolta(azione, {}, Math.random().toString(16).slice(2).padEnd(24, '0').slice(0, 24), t));

export async function chiamaUnaVolta(azione, d, rid, tokenFisso) {
  const token = tokenFisso || await Auth.prendiToken();
  // Apps Script chiude ogni esecuzione dopo 6 minuti: oltre non arriva più niente
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 330000);
  let r, testo;
  const inizio = orologio();
  try {
    // text/plain evita la richiesta preliminare CORS, che Apps Script non gestisce
    // se si perde solo la consegna della risposta, trasporto.js la richiede senza rifare il POST
    r = await inviaAlCustode(CONFIG.custodeUrl, { v: 1, token, azione, rid, dati: d || {} },
      { fetchImpl: (u, o) => fetch(u, { ...o, signal: ctrl.signal }) });
    testo = r.ok ? await r.text() : '';
  } catch (e) {
    throw new ErroreRete(e?.name === 'AbortError' ? 'Il custode non ha risposto in tempo.' : 'Nessuna connessione con il custode.');
  } finally { clearTimeout(timer); }
  if (!r.ok) throw new ErroreRete('Il custode non risponde (HTTP ' + r.status + ').');
  let j;
  try { j = JSON.parse(testo); } catch (e) { throw new ErroreRete('Risposta del custode non leggibile.'); }
  if (!j || typeof j !== 'object') throw new ErroreRete('Risposta del custode non leggibile.');
  // la risposta di «sono attivo» (GET) non è una misura; una risposta vera sì, anche se dice di no
  const misura = 'dati' in j || j.ok === false ? { totale: orologio() - inizio, ms: typeof j.ms === 'number' ? j.ms : null } : null;
  if (misura) registraMisura(azione, d, misura.totale, misura.ms, j.fasi);
  if (!j.ok) {
    if (j.errore === 'non-autenticato') {
      if (Auth.scartaSessione(token)) throw new ErroreRete('Sessione scaduta: riprovo con l\'accesso Google.');
      Auth.invalida(); throw new Auth.ErroreAccesso(j.messaggio);
    }
    throw new ErroreCustode(j.errore, j.messaggio, j.extra);
  }
  // la risposta di "sono attivo" (GET): la richiesta non è arrivata, si riprova
  if (!('dati' in j)) throw new ErroreRete('Il custode non ha ricevuto la richiesta: riprovo.');
  return j.dati;
}

/**
 * «Misura ora»: tre controlli «c'è qualcosa di nuovo?» uno dopo l'altro, come quelli che l'app fa da sola ma
 * senza applicare niente (le novità, se ci sono, arrivano al prossimo giro vero). Ognuno lascia la sua misura.
 */
export async function misuraOra(volte = 3) {
  if (velocita.misurando || sync.fase !== 'pronto' || !sync.online) return;
  velocita.misurando = true; velocita.errore = null; velocita.ultima = []; velocita.passo = 0;
  try {
    if (!statoSync.cursoriMem) statoSync.cursoriMem = (await meta('cursori')) || {};
    for (let i = 0; i < volte; i++) {
      velocita.passo = i + 1;
      const prima = velocita.misure.length ? velocita.misure[velocita.misure.length - 1] : null;
      const richiesta = { cursori: statoSync.cursoriMem };
      if (statoSync.improntaNota && elenchiCompleti()) richiesta.impronta = statoSync.improntaNota;
      await chiamaUnaVolta('sync', richiesta, nuovoRid());
      const ultima = velocita.misure[velocita.misure.length - 1];
      if (ultima && ultima !== prima) velocita.ultima = [...velocita.ultima, ultima];
    }
  } catch (e) { velocita.errore = e?.message || String(e); }
  finally { velocita.misurando = false; velocita.passo = 0; }
}
