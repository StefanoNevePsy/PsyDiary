/**
 * Sincronizzazione con il custode (Google Apps Script + Drive).
 *
 * Punto di ingresso pubblico e orchestratore del ciclo di sincronizzazione:
 * coordina i sottomoduli (archivio/coda, rete/misure, immagini, trasferimento/fusione,
 * chiave/dispositivi, accessi/condivisioni, esportazione completa) mantenendo invariate
 * tutte le esportazioni verso l'UI e la corsia veloce.
 *
 * Fasi: spento (nessun custode configurato: prototipo) · fuori (serve
 * l'accesso) · chiave (operatore: va creata o inserita la chiave dell'aula) ·
 * attesa (questo dispositivo aspetta che un operatore gli consegni la chiave)
 * · pronto.
 */
import { REALE } from './config.js';
import * as Auth from './accesso.js';
import * as C from './cifra.js';
import { TABELLA_DI, idVociDi } from './voci.js';
import { dati, elimina, centro, ganci } from '../dati.svelte.js';
import { oggi } from '../date.js';
import { impostaRecupero } from '../immagini.js';
import {
  TABELLE_SYNC, sync, ganciVeloce, ganciSync, eOperatore, statoSync,
  chiave, ricaricaChiavi, voceLocale, meta, scriviMeta, svuotaStoreSync,
  coda, salvaCoda, resetMemoriaSync,
} from './archivio-sync.svelte.js';
import { velocita, cancellaMisure, attendi, chiama, misuraOra } from './rete-sync.svelte.js';
import { recuperaImmagine } from './immagini-sync.js';
import { invia, ricevi, applicaLive } from './trasferimento-sync.svelte.js';
import {
  nomeDispositivo, ottieniChiave, aspetta, controllaChiave, controllaChiaveSeServe,
  aggiornaFase, consegnaChiavi, consegnaOra, creaChiave, inserisciChiave,
  mostraFrase, nuovaFrase, preparaChiave, elencoDispositivi, togliDispositivo, chiaveRicevuta,
} from './chiave-sync.svelte.js';
import {
  accessiNoti, leggiAccessi, salvaAccessi, personaAbilitata,
  gestisceCondivisioni, gestisceCondivisioniGruppi, gestisceGruppiOperatori, gestisceCondivisioniProgrammi,
  condividiProgramma, condividiGruppo, condividiPaziente,
} from './accessi-sync.svelte.js';
import {
  puoEsportareTutto, leggiEsportazioni, fraseCanonica, verificaFrase, raccogliTutto,
} from './esporta-sync.js';

let timer = null, ultimaConsegna = 0, ultimoGiro = 0, primoSegno = 0;
// Dopo una modifica si aspetta un attimo (altre ne possono seguire e partono insieme), ma
// scrivendo di continuo si parte comunque entro pochi secondi.
const ATTESA_MASSIMA = 6000;
const INTERVALLO_GIRO = 30000;
const INTERVALLO_VERIFICA = 300000;   // con la corsia veloce attiva

function programma(ms) {
  clearTimeout(timer);
  if (!primoSegno) primoSegno = Date.now();
  timer = setTimeout(() => sincronizza(), Math.max(0, Math.min(ms, ATTESA_MASSIMA - (Date.now() - primoSegno))));
}

function segna(tabella, id) {
  if (!idVociDi(tabella, id).length) return;
  coda.add(tabella + '|' + id);
  salvaCoda();
  programma(ganciVeloce.attiva() ? 700 : 1000);   // con la corsia veloce gli altri vedono la modifica appena il custode l'ha accettata
}

/** avvio: una richiesta sola per profilo e novità. Se la chiave è cambiata si riparte da prepara(). */
let avvioRapido = false;
export function sincronizza() {
  if (sync.fase !== 'pronto' || !sync.online) return Promise.resolve();
  if (statoSync.incorso) return statoSync.incorso.then(() => (coda.size ? sincronizza() : null));
  sync.lavoro = true;
  clearTimeout(timer); primoSegno = 0;
  const conIo = avvioRapido; avvioRapido = false;
  statoSync.incorso = (async () => {
    let rifare = null;
    try {
      // l'invio è già una "sync": riceve anche le novità, non serve chiederle di nuovo
      let ricevuto = false;
      if (conIo) {
        const r = await ricevi([], { io: true });
        if (r.cambiata) { rifare = r.cambiata; return; }
        ricevuto = true;
      }
      for (let giro = 0; giro < 4 && coda.size; giro++) { if (await invia()) ricevuto = true; }
      if (!ricevuto) await ricevi();
      if (coda.size) await invia();
      // l'elenco dei dispositivi solo se il custode dice che qualcuno aspetta la chiave
      // (i custodi vecchi non lo dicono: allora ogni 10 minuti)
      if (eOperatore() && !ganciVeloce.manuale() && (statoSync.ultimaRisposta.inAttesa > 0 || (statoSync.ultimaRisposta.inAttesa === undefined && Date.now() - ultimaConsegna > 600000))) {
        ultimaConsegna = Date.now();
        await consegnaChiavi();
      }
      sync.ultima = new Date().toISOString();
      ultimoGiro = Date.now();
      sync.errore = null;
    } catch (e) { gestisciErrore(e); } finally { sync.lavoro = false; statoSync.incorso = null; }
    // la chiave dell'aula è cambiata (o l'accesso): si riparte dalla preparazione completa
    if (rifare) await prepara(rifare).catch(gestisciErrore);
  })();
  return statoSync.incorso;
}

const NEGATI = ['non-autorizzato', 'disattivato', 'scaduto'];
function gestisciErrore(e) {
  console.warn('sincronizzazione', e);
  if (e?.accesso) { sync.fase = 'fuori'; sync.errore = e.message; }
  else if (e?.custode && NEGATI.includes(e.codice)) {
    sync.negato = e.message; sync.fase = 'fuori';
    confermaNegato(e.codice);
  } else sync.errore = e?.message || String(e);
}

// Una risposta "non abilitato" non basta per cancellare i dati dell'aula da
// questo dispositivo: si richiede al custode chi sei e si cancella solo se lo
// conferma. Se invece risponde normalmente (era un intoppo) si riparte.
let verifica = null, pulizia = null;
function confermaNegato(codice) {
  if (verifica) return verifica;
  verifica = (async () => {
    await attendi(2500);
    let ancora = false;
    try { await chiama('io'); } catch (e) { ancora = e?.custode && NEGATI.includes(e.codice); if (!ancora) throw e; }
    if (ancora) {
      pulizia = cancellaDatiAula().finally(() => { pulizia = null; });
      await pulizia;
      sync.fase = 'fuori';
    } else await prepara();
  })().catch((e) => console.warn('verifica dell\'accesso', codice, e)).finally(() => { verifica = null; });
  return verifica;
}

// Accesso a tempo: passata la data, i dati dell'aula lasciano il dispositivo
// anche senza rete (il custode intanto ha già revocato la chiave)
async function controllaScadenza() {
  const sc = sync.io?.scadenza;
  if (!sc || oggi() <= sc || pulizia) return false;
  pulizia = cancellaDatiAula().finally(() => { pulizia = null; });
  await pulizia;
  sync.fase = 'fuori';
  sync.negato = 'Il tuo accesso è scaduto il ' + sc.split('-').reverse().join('/') + ': i dati dell\'aula sono stati tolti da questo dispositivo.';
  return true;
}

/** Accesso tolto: niente dati dell'aula su questo dispositivo. */
async function cancellaDatiAula() {
  for (const t of TABELLE_SYNC) for (const o of [...dati[t]]) await elimina(t, o.id, true);
  await svuotaStoreSync();
  await C.dimenticaTutto();
  resetMemoriaSync();
}

async function prepara(profilo = null) {
  // se è in corso la cancellazione dei dati (accesso tolto) si aspetta che
  // finisca, così non svuota il profilo appena ricaricato
  if (pulizia) await pulizia.catch(() => {});
  // Già dentro e con la chiave su questo dispositivo (di norma a ogni avvio): una richiesta sola
  // porta profilo e novità. Se la chiave è cambiata o l'accesso no, si riparte da qui per intero.
  if (!profilo && sync.fase === 'pronto' && chiave() && sync.io && sync.cfg) { avvioRapido = true; return sincronizza(); }
  sync.io = profilo || await chiama('io');
  centro.io = sync.io;
  await scriviMeta('io', sync.io);
  // i custodi aggiornati la mandano insieme a "io": una chiamata in meno all'accesso
  sync.cfg = !sync.io.cifratura ? null : sync.io.cfg !== undefined ? sync.io.cfg : await chiama('cifratura.leggi');
  await scriviMeta('cfg', sync.cfg);
  await ricaricaChiavi();
  sync.negato = null; sync.errore = null;
  aggiornaFase();
  if (sync.cfg && !chiave()) { await ottieniChiave(); aggiornaFase(); }
  if (sync.fase === 'pronto') sincronizza();
}

ganciSync.sincronizza = sincronizza;
ganciSync.prepara = prepara;
ganciSync.programma = programma;

export async function avvia() {
  if (!REALE) return;
  ganci.alCambio = segna;
  impostaRecupero(recuperaImmagine);
  coda.clear();
  for (const x of (await meta('coda')) || []) coda.add(x);
  sync.inCoda = coda.size;
  statoSync.caricate.clear();
  for (const x of (await meta('caricate')) || []) statoSync.caricate.add(x);
  statoSync.improntaNota = (await meta('impronta')) || null;
  statoSync.ambitiImmagini = (await meta('ambitiImmagini')) || {};
  sync.ambiti = Object.keys((await meta('cursori')) || {});
  const u = Auth.inizia();
  Auth.alCambio(async (nuovo) => {
    if (!nuovo) return;
    if (sync.fase === 'fuori' || (sync.io && sync.io.email !== nuovo.email)) {
      try { await prepara(); } catch (e) { gestisciErrore(e); }
    }
  });
  const aperta = () => document.visibilityState === 'visible';
  window.addEventListener('online', () => { sync.online = true; sincronizza(); controllaChiave(gestisciErrore); });
  window.addEventListener('offline', () => { sync.online = false; });
  document.addEventListener('visibilitychange', () => { if (aperta()) { sincronizza(); controllaChiave(gestisciErrore); } });
  // Un solo battito ogni 5 secondi, poi ognuno decide se serve: la sincronizzazione ogni mezzo
  // minuto (un giro «niente di nuovo» costa una richiesta di poche righe), chi aspetta la chiave
  // con il ritmo di intervalloAttesa(), la scadenza dell'accesso ogni minuto.
  let ultimaScadenza = 0;
  setInterval(() => {
    if (Date.now() - ultimaScadenza >= 60000) { ultimaScadenza = Date.now(); controllaScadenza(); }
    if (!aperta()) return;
    if (aspetta()) { controllaChiaveSeServe(gestisciErrore); return; }
    // con la corsia veloce le modifiche arrivano da sole: il custode si controlla ogni 5 minuti, come verifica
    if (sync.fase === 'pronto' && Date.now() - ultimoGiro >= (ganciVeloce.attiva() ? INTERVALLO_VERIFICA : INTERVALLO_GIRO) - 500) sincronizza();
  }, 5000);
  if (!u) { sync.fase = 'fuori'; return; }
  // senza rete si lavora con quanto già noto: profilo e chiave ricordati
  sync.io = await meta('io');
  sync.cfg = await meta('cfg');
  centro.pazienti = (await meta('pazienti')) || null;
  centro.pazientiNoti = !!centro.pazienti;
  centro.gruppi = (await meta('gruppi')) || null;
  centro.programmi = (await meta('programmi')) || null;
  statoSync.accessiCache = (await meta('accessi')) || null;
  await ricaricaChiavi();
  if (sync.io && sync.io.email === u.email) { centro.io = sync.io; aggiornaFase(); } else sync.fase = 'fuori';
  await controllaScadenza();
  try { await prepara(); } catch (e) { gestisciErrore(e); }
}

export const riprova = () => prepara().catch(gestisciErrore);

export const veloceInterno = {
  contesto: () => ({
    email: sync.io?.email ?? null, io: $state.snapshot(sync.io), pronto: sync.fase === 'pronto', fase: sync.fase, ambiti: [...sync.ambiti],
    eOperatore: eOperatore(), chiaveEsportabile: !!chiave()?.extractable, kid: sync.cfg?.kid ?? null, cfgChiave: !!sync.cfg,
  }),
  dispositivo: () => C.dispositivo(),
  nomeDispositivo,
  versioneLocale: async (id) => { const l = await voceLocale(id); return { version: l?.version || 0, ambito: l?.ambito || null }; },
  applica: applicaLive,
  chiaveRicevuta,
  cifraChiaveA: (pubblica) => C.consegnaA(pubblica, chiave()),
  // il custode resta allineato: chi ha ricevuto la chiave, da chi, quando
  abilitaSuCustode: ({ id, kid, busta, pubblica }) => chiama('dispositivi.abilita', { id, kid, chiave: busta, pubblica }, { tentativi: 1 }),
  personaAbilitata,
  // un giro con il custode DOPO quello eventualmente in corso (quello poteva essere partito prima del cambiamento)
  riallinea: async () => { if (statoSync.incorso) { try { await statoSync.incorso; } catch (e) { /* ok */ } } return sincronizza(); },
};

export const accessoDev = Auth.accessoDev;
export const pulsanteGoogle = Auth.pulsante;

export async function esci(cancella) {
  if (cancella) await cancellaDatiAula();
  await scriviMeta('io', null);
  Auth.esci();
  sync.io = null; centro.io = null; sync.fase = 'fuori';
}

export {
  sync, ganciVeloce, eOperatore,
} from './archivio-sync.svelte.js';
export { velocita, cancellaMisure, misuraOra } from './rete-sync.svelte.js';
export { applicaLive } from './trasferimento-sync.svelte.js';
export {
  consegnaOra, creaChiave, inserisciChiave, mostraFrase, nuovaFrase, preparaChiave,
  elencoDispositivi, togliDispositivo,
} from './chiave-sync.svelte.js';
export {
  accessiNoti, leggiAccessi, salvaAccessi, gestisceCondivisioni, gestisceCondivisioniGruppi,
  gestisceGruppiOperatori, gestisceCondivisioniProgrammi, condividiProgramma, condividiGruppo, condividiPaziente,
} from './accessi-sync.svelte.js';
export {
  puoEsportareTutto, leggiEsportazioni, fraseCanonica, verificaFrase, raccogliTutto,
} from './esporta-sync.js';
export { TABELLA_DI };
