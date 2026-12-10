// Gestione accessi, abilitazioni e condivisioni per ambito (pazienti, gruppi, programmi).
import { dati, centro } from '../dati.svelte.js';
import { oggi } from '../date.js';
import {
  sync, ganciSync, statoSync, gestisceRiservati, gestisceGruppi,
  scriviMeta, coda, salvaCoda,
} from './archivio-sync.svelte.js';
import { chiama } from './rete-sync.svelte.js';

// Gli accessi si ricordano sul dispositivo: l'elenco compare subito e si aggiorna appena risponde il custode
export const accessiNoti = () => statoSync.accessiCache;

export async function leggiAccessi() {
  const a = await chiama('accessi.leggi');
  statoSync.accessiCache = a;
  scriviMeta('accessi', a).catch(() => {});
  return a;
}

export async function salvaAccessi(accessi, versioneBase) {
  const a = await chiama('accessi.salva', { accessi, versioneBase });
  statoSync.accessiCache = a;
  scriviMeta('accessi', a).catch(() => {});
  return a;
}

/** La persona è abilitata adesso? (stessa regola del custode: operatore proprietario, o accesso attivo e non scaduto) */
export async function personaAbilitata(email) {
  if (email === sync.io?.email) return true;
  const ok = (a) => {
    if (!a) return false;
    if (email === String(a.proprietario || '').toLowerCase()) return true;
    const u = a.utenti?.[email];
    return !!u && u.attivo !== false && !(u.scadenza && oggi() > u.scadenza);
  };
  if (ok(statoSync.accessiCache)) return true;
  try { await leggiAccessi(); } catch (e) { return false; }
  return ok(statoSync.accessiCache);
}

export const gestisceCondivisioni = gestisceRiservati;
export const gestisceCondivisioniGruppi = gestisceGruppi;
export const gestisceGruppiOperatori = () => (sync.io?.funzioni || []).includes('gruppi-operatori');
export const gestisceCondivisioniProgrammi = () => (sync.io?.funzioni || []).includes('programmi');

async function aggiornaCondivisione({ chiaveCoda, messaggioAttesa, azione, id, scelta, campoCentro, extra }) {
  if (coda.has(chiaveCoda)) await ganciSync.sincronizza();
  if (coda.has(chiaveCoda)) throw new Error(messaggioAttesa);
  const a = await chiama(azione, { id, ...scelta });
  centro[campoCentro] = { ...(centro[campoCentro] || {}), [id]: a };
  await scriviMeta(campoCentro, centro[campoCentro]);
  coda.add(chiaveCoda);
  if (extra) extra();
  await salvaCoda();
  await ganciSync.sincronizza();
  return a;
}

/** Con chi è condiviso un programma della biblioteca (poi viaggia nell'ambito giusto). */
export function condividiProgramma(pid, scelta) {
  return aggiornaCondivisione({
    chiaveCoda: 'programmi|' + pid,
    messaggioAttesa: 'Il programma non è ancora arrivato al custode: riprova quando c\'è rete.',
    azione: 'programma.condivisione',
    id: pid,
    scelta,
    campoCentro: 'programmi',
  });
}

/**
 * Con chi è condiviso un gruppo o una classe. Poi il gruppo e tutto ciò che
 * gli appartiene (sedute, note, ricorrenze, idee) ripartono nell'ambito giusto.
 */
export function condividiGruppo(gid, scelta) {
  return aggiornaCondivisione({
    chiaveCoda: 'gruppi|' + gid,
    messaggioAttesa: 'Il gruppo non è ancora arrivato al custode: riprova quando c\'è rete.',
    azione: 'gruppo.condivisione',
    id: gid,
    scelta,
    campoCentro: 'gruppi',
    extra: () => {
      for (const t of ['sedute', 'note', 'serie', 'sospesi']) {
        for (const o of dati[t]) if (o.gruppoId === gid) coda.add(t + '|' + o.id);
      }
    },
  });
}

/**
 * Con chi è condiviso un paziente: { condivisi: [email], tutti, proprietario? }.
 * Poi nome e foto si spostano nell'ambito giusto (aula se aperto a tutti).
 */
export function condividiPaziente(rid, scelta) {
  return aggiornaCondivisione({
    chiaveCoda: 'ragazzi|' + rid,
    messaggioAttesa: 'Il paziente non è ancora arrivato al custode: riprova quando c\'è rete.',
    azione: 'paziente.condivisione',
    id: rid,
    scelta,
    campoCentro: 'pazienti',
    extra: () => {
      // le note "nel gruppo" su di lui seguono il paziente
      for (const n of dati.note) if (n.ragazzoId === rid && n.categoria === 'gruppo') coda.add('note|' + n.id);
    },
  });
}
