// Chiave dell'aula su questo dispositivo, registrazione dispositivi e consegna agli altri dispositivi.
import * as C from './cifra.js';
import { dati, centro } from '../dati.svelte.js';
import {
  TABELLE_SYNC, sync, ganciVeloce, ganciSync, eOperatore,
  chiave, ricaricaChiavi, scriviMeta, coda, salvaCoda,
} from './archivio-sync.svelte.js';
import { chiama } from './rete-sync.svelte.js';

export function nomeDispositivo() {
  const ua = navigator.userAgent || '';
  const so = /Android/.test(ua) ? 'Android' : /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Mac OS X/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : /Linux/.test(ua) ? 'Linux' : '?';
  const br = /Edg\//.test(ua) ? 'Edge' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Browser';
  const tipo = /iPad|Tablet/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua)) ? 'tablet' : /Mobile|iPhone/.test(ua) ? 'telefono' : 'computer';
  return `${br} · ${so} · ${tipo}`;
}

async function accogliChiave(d, r) {
  const busta = sync.cfg && r.chiavi?.[sync.cfg.kid];
  if (!busta) return false;
  // gli operatori la ricevono esportabile (per consegnarla ad altri), gli altri no
  const k = await C.riceviChiave(busta, d.privata, eOperatore());
  await C.ricordaChiave(sync.cfg.kid, k, !eOperatore());
  await ricaricaChiavi();
  try { ganciVeloce.chiaveArrivata(); } catch (e) { /* ok */ }   // la richiesta su Firestore non serve più
  return true;
}

export async function ottieniChiave() {
  const d = await C.dispositivo();
  await chiama('dispositivo.registra', { id: d.id, nome: nomeDispositivo(), pubblica: d.pubblica });
  const r = await chiama('dispositivo.chiave', { id: d.id });
  return accogliChiave(d, r);
}

// Chi aspetta la chiave la chiede spesso, ma solo finché aspetta: i primi 3 minuti ogni 5 secondi
// (c'è qualcuno davanti allo schermo), poi ogni 15 per un quarto d'ora, poi ogni minuto.
// Chi ha la chiave non fa controlli in più: vede quanti la aspettano e può consegnarla subito.
let inizioAttesa = 0, ultimoControllo = 0, controllando = false;
export const aspetta = () => sync.fase === 'attesa' || (sync.fase === 'chiave' && !!sync.cfg);
function intervalloAttesa() {
  const da = Date.now() - inizioAttesa;
  return da < 180000 ? 5000 : da < 1080000 ? 15000 : 60000;
}

/** Una richiesta leggera: la chiave è stata consegnata a questo dispositivo? */
export async function controllaChiave(onErrore) {
  if (controllando || !aspetta() || !sync.online || !sync.cfg) return;
  controllando = true; ultimoControllo = Date.now();
  try {
    const d = await C.dispositivo();
    let r;
    try { r = await chiama('dispositivo.chiave', { id: d.id }, { tentativi: 1 }); }
    catch (e) {
      // dispositivo tolto dagli operatori, o chiave cambiata: si ricomincia dalla preparazione
      if (e?.custode && e.codice === 'non-trovato') { await ganciSync.prepara(); return; }
      throw e;
    }
    if (r.kid && r.kid !== sync.cfg.kid) { await ganciSync.prepara(); return; }
    if (await accogliChiave(d, r)) {
      aggiornaFase();
      if (sync.fase === 'pronto') { sync.errore = null; ganciSync.sincronizza(); }
    }
  } catch (e) { if (!e?.rete) onErrore?.(e); } finally { controllando = false; }
}

export function controllaChiaveSeServe(onErrore) {
  if (Date.now() - ultimoControllo >= intervalloAttesa() - 500) controllaChiave(onErrore);
}

export function aggiornaFase() {
  // senza sapere chi sei non si entra (mai un "ospite" con l'app aperta)
  const prima = sync.fase;
  if (!sync.io || !centro.io) { sync.fase = 'fuori'; return; }
  sync.fase = chiave() ? 'pronto' : eOperatore() ? 'chiave' : 'attesa';
  if (sync.fase !== prima && (sync.fase === 'attesa' || sync.fase === 'chiave')) { inizioAttesa = Date.now(); ultimoControllo = 0; }
}

/** Gli operatori consegnano la chiave ai dispositivi delle persone abilitate che la aspettano. */
export async function consegnaChiavi() {
  const k = chiave();
  if (!k || !k.extractable) return 0;
  const el = await chiama('dispositivi.elenco');
  let n = 0;
  for (const d of el) {
    if (d.abilitato || !d.personaAbilitata) continue;
    try {
      await chiama('dispositivi.abilita', { id: d.id, kid: sync.cfg.kid, chiave: await C.consegnaA(d.pubblica, k), pubblica: d.pubblica });
      d.abilitato = true; d.consegnata = true; n++;
    } catch (e) { console.warn('consegna della chiave', d.id, e); }
  }
  sync.dispositivi = el;
  if (n) sync.consegnata = { n, persone: [...new Set(el.filter((d) => d.consegnata).map((d) => d.email))], id: Date.now() };
  sync.inAttesa = el.filter((d) => !d.abilitato && d.personaAbilitata).length;
  return n;
}

/**
 * A mano, da un operatore: consegna subito la chiave ai dispositivi che la aspettano, senza
 * aspettare il prossimo giro. Restituisce { consegnate, inAttesa }.
 */
export async function consegnaOra() {
  if (!eOperatore()) throw new Error('La chiave la consegnano gli operatori.');
  if (!chiave()?.extractable) throw new Error('Su questo dispositivo la chiave non si può consegnare ad altri: inseriscila una volta con la frase dell\'aula, oppure usa il dispositivo su cui l\'hai creata.');
  sync.consegna = true;
  try {
    const consegnate = await consegnaChiavi();
    return { consegnate, inAttesa: sync.inAttesa };
  } finally { sync.consegna = false; }
}

/** Prima configurazione (operatore): crea la chiave dell'aula. */
export async function creaChiave(frase, preparata) {
  const { cfg, chiave: k } = preparata || await C.nuovaConfigurazione(frase);
  sync.cfg = await chiama('cifratura.imposta', { cifratura: cfg });
  await C.ricordaChiave(sync.cfg.kid, k);
  await C.salvaFrase(frase);
  await scriviMeta('cfg', sync.cfg);
  await ricaricaChiavi();
  sync.io.cifratura = true;
  aggiornaFase();
  // tutto quello che c'è già su questo dispositivo parte verso il custode
  for (const t of TABELLE_SYNC) for (const o of dati[t]) coda.add(t + '|' + o.id);
  await salvaCoda();
  return ganciSync.sincronizza();
}

/** Operatore su un nuovo dispositivo: inserisce la frase invece di aspettare. */
export async function inserisciChiave(frase) {
  if (!sync.cfg) sync.cfg = await chiama('cifratura.leggi');
  const k = await C.apriConFrase(frase, sync.cfg);
  await C.ricordaChiave(sync.cfg.kid, k);
  await C.salvaFrase(frase);
  await ricaricaChiavi();
  aggiornaFase();
  return ganciSync.sincronizza();
}

export const mostraFrase = () => (eOperatore() ? C.frase() : Promise.resolve(null));
export const nuovaFrase = C.generaFrase;
export const preparaChiave = C.nuovaConfigurazione;
export async function elencoDispositivi() { sync.dispositivi = await chiama('dispositivi.elenco'); return sync.dispositivi; }
export async function togliDispositivo(id) { await chiama('dispositivo.togli', { id }); return elencoDispositivi(); }

/** La chiave consegnata da un operatore tramite la corsia veloce: la stessa cosa di ottieniChiave. */
export async function chiaveRicevuta(busta, kid) {
  if (!sync.cfg || sync.cfg.kid !== kid || chiave()) return false;
  const d = await C.dispositivo();
  const k = await C.riceviChiave(busta, d.privata, eOperatore());
  await C.ricordaChiave(sync.cfg.kid, k, !eOperatore());
  await ricaricaChiavi();
  aggiornaFase();
  if (sync.fase === 'pronto') { sync.errore = null; ganciSync.sincronizza(); }
  return true;
}
