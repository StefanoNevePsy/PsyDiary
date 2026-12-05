// Invio della coda cifrata, ricezione con cursori/impronta, fusione dei conflitti
// e applicazione delle modifiche arrivate in tempo reale dalla corsia veloce.
import * as C from './cifra.js';
import { vociDi, idVociDi, destinazione, unisci } from './voci.js';
import { centro } from '../dati.svelte.js';
import {
  sync, ganciVeloce, ganciSync, eOperatore, statoSync, chiave, aad,
  oggettoLocale, apriVoce, scriviInLocale, voceLocale, tutteLocali,
  scriviVoce, togliVoce, meta, scriviMeta, coda, salvaCoda, inCodaVoce,
  opzVoci, elenchiCompleti,
} from './archivio-sync.svelte.js';
import { ErroreRete, chiama } from './rete-sync.svelte.js';
import { caricaImmagini, ricordaImmagini } from './immagini-sync.js';

/** Applica una voce remota (da sync o live) fondendola con l'eventuale modifica locale in coda. */
async function applicaVoceConCoda(v, l, d, { preservaCreatore = false } = {}) {
  const { tabella, id } = destinazione(v);
  const mia = vociDi(tabella, $state.snapshot(oggettoLocale(tabella, id) || {}), opzVoci).find((x) => x.id === v.id)?.dati;
  if (d && mia) await scriviInLocale(v, unisci(l.base, mia, d, v.aggiornatoDa));
  await scriviVoce({
    id: v.id, tipo: v.tipo, ambito: v.ambito, version: v.version, base: d,
    creatoDa: preservaCreatore ? (v.creatoDa ?? l.creatoDa) : v.creatoDa,
  });
}

export async function invia() {
  if (!coda.size) return false;
  const lotto = [...coda].slice(0, 60);
  const invii = [], prep = {};
  for (const k of lotto) {
    const [tabella, id] = k.split('|');
    const o = oggettoLocale(tabella, id);
    const voci = o ? vociDi(tabella, $state.snapshot(o), opzVoci) : idVociDi(tabella, id).map((vid) => ({ id: vid, eliminato: true }));
    for (const v of voci) {
      if (!v.eliminato && !/^(aula|[rgp]:[a-z0-9]{2,40})$/.test(v.ambito)) { console.warn('voce senza ambito valido', v); continue; }
      const l = await voceLocale(v.id);
      if (v.eliminato) {
        if (!l || !l.version) continue;   // mai arrivata al custode: niente da togliere
        invii.push({ id: v.id, tipo: l.tipo, ambito: l.ambito, versioneBase: l.version, eliminato: true });
        prep[v.id] = { v: { ...l, eliminato: true }, chiaveCoda: k, creatoDa: l.creatoDa };
        continue;
      }
      if (l && l.version && JSON.stringify(l.base) === JSON.stringify(v.dati) && l.ambito === v.ambito) continue;   // niente di nuovo
      await caricaImmagini(v);
      const busta = await C.cifra(chiave(), sync.cfg.kid, v.dati, aad(v.ambito, v.id));
      invii.push({ id: v.id, tipo: v.tipo, ambito: v.ambito, versioneBase: l ? l.version : 0, busta });
      prep[v.id] = { v, chiaveCoda: k, creatoDa: l?.creatoDa };
    }
    coda.delete(k);
  }
  await salvaCoda();
  if (!invii.length) return false;
  const r = await ricevi(invii);
  // conflitti: si unisce e si rimette in coda
  const pubblicabili = [];
  for (const e of r.esiti) {
    const p = prep[e.id];
    if (e.ok) {
      // chi ha creato la voce (serve alle regole della corsia veloce): io se nasce adesso o se il custode mi ha lasciato
      // modificare/togliere una nota di cui sono tirocinante (può solo se è mia); altrimenti quello che già sapevo
      const creatoDa = (e.version === 1 || (sync.io?.ruolo !== 'admin' && (p.v.tipo === 'nota' || p.v.eliminato))) ? sync.io?.email : p.creatoDa;
      if (p.v.eliminato) await togliVoce(e.id);
      else await scriviVoce({ id: e.id, tipo: p.v.tipo, ambito: p.v.ambito, version: e.version, base: p.v.dati, creatoDa });
      if (e.version > 0) {
        const inv = invii.find((x) => x.id === e.id);
        pubblicabili.push({ id: e.id, tipo: p.v.tipo, ambito: p.v.ambito, version: e.version, busta: inv?.busta || null, eliminato: !!p.v.eliminato, creatoDa });
      }
      continue;
    }
    if (e.errore === 'conflitto') {
      const att = e.extra?.attuale;
      const loro = att && !att.eliminato ? await apriVoce(att) : null;
      const l = await voceLocale(e.id);
      if (p.v.eliminato || !loro) {
        // eliminata qui e cambiata là (o il contrario): vince l'eliminazione
        if (att) await scriviVoce({ id: e.id, tipo: att.tipo, ambito: att.ambito, version: att.version, base: loro, creatoDa: att.creatoDa });
        if (!p.v.eliminato && !loro) { await scriviInLocale({ ...p.v, eliminato: true }, null); await togliVoce(e.id); }
        else coda.add(p.chiaveCoda);
        continue;
      }
      const unita = unisci(l?.base ?? null, p.v.dati, loro, att.aggiornatoDa);
      await scriviVoce({ id: e.id, tipo: att.tipo, ambito: att.ambito, version: att.version, base: loro, creatoDa: att.creatoDa });
      await scriviInLocale({ ...p.v, eliminato: false }, unita);
      coda.add(p.chiaveCoda);
    } else if (e.errore === 'chiave-cambiata') {
      coda.add(p.chiaveCoda);
      throw new Error('La chiave dell\'aula è cambiata: rientra per riceverla.');
    } else {
      // vietato o non valido: la modifica non può partire, si torna alla versione del custode
      console.warn('voce rifiutata', e);
      sync.errore = e.messaggio;
      const l = await voceLocale(e.id);
      if (l?.base) await scriviInLocale({ ...l, eliminato: false }, l.base);
    }
  }
  await salvaCoda();
  // corsia veloce: le stesse buste che il custode ha appena accettato, subito anche agli altri dispositivi
  // (senza aspettare: se qualcosa va storto la corsia si spegne da sola e il custode ha già tutto)
  if (pubblicabili.length && ganciVeloce.attiva()) { try { ganciVeloce.pubblica(pubblicabili); } catch (e) { /* solo una corsia in più */ } }
  return true;
}

/**
 * Una chiamata "sync": invia (se c'è) e applica quello che arriva.
 * con io: chiede anche il profilo (avvio in una richiesta sola); se la chiave dell'aula è
 * cambiata non applica niente e restituisce { cambiata: io }, così si riparte dalla preparazione.
 */
export async function ricevi(invii = [], { io = false } = {}) {
  if (!statoSync.cursoriMem) statoSync.cursoriMem = (await meta('cursori')) || {};
  const richiesta = { cursori: statoSync.cursoriMem, invii };
  if (io) richiesta.io = true;
  if (statoSync.improntaNota && elenchiCompleti()) richiesta.impronta = statoSync.improntaNota;
  const r = await chiama('sync', richiesta);
  if (!r || !Array.isArray(r.voci) || !Array.isArray(r.esiti)) throw new ErroreRete('Risposta del custode incompleta: riprovo.');
  if (io) {
    // custode non aggiornato: non manda il profilo, si chiede a parte
    const profilo = r.io || await chiama('io');
    if (!sync.cfg || !profilo.cifratura || profilo.kid !== sync.cfg.kid || profilo.email !== sync.io?.email) return { cambiata: profilo, esiti: [], voci: [] };
    sync.io = profilo; centro.io = profilo;
    if (profilo.cfg) { sync.cfg = profilo.cfg; await scriviMeta('cfg', sync.cfg); }
    await scriviMeta('io', profilo);
  }
  statoSync.ultimaRisposta = { inAttesa: r.inAttesa };
  if (typeof r.inAttesa === 'number' && eOperatore()) sync.inAttesa = r.inAttesa;
  if (r.accesso && sync.io && ['scadenza', 'tuttiRagazzi', 'ragazzi'].some((k) => JSON.stringify(sync.io[k] ?? null) !== JSON.stringify(r.accesso[k] ?? null))) {
    sync.io = { ...sync.io, ...r.accesso };
    centro.io = sync.io;
    await scriviMeta('io', sync.io);
  }
  const inCoda = new Set([...coda].flatMap((k) => { const [t, id] = k.split('|'); return idVociDi(t, id); }));
  const mieInviate = new Set(invii.map((v) => v.id));
  // prima le lapidi, poi le voci vive (una voce che cambia ambito arriva come tutte e due)
  const voci = [...r.voci].sort((a, b) => (b.eliminato ? 1 : 0) - (a.eliminato ? 1 : 0));
  for (const v of voci) {
    if (mieInviate.has(v.id)) {
      // la mia appena salvata, o un conflitto che invia() unisce da sé
      const e = r.esiti.find((x) => x.id === v.id);
      if (!e || !e.ok || e.version >= v.version) continue;
    }
    const l = await voceLocale(v.id);
    if (v.eliminato && l && l.ambito !== v.ambito) continue;   // lapide di un vecchio ambito
    // spostata in un ambito che vedo (es. paziente reso riservato e condiviso
    // con me): arriva la versione nuova, la lapide non deve togliere niente
    if (v.eliminato && v.spostato && r.ambiti.includes(v.spostato)) continue;
    if (l && l.version >= v.version && l.ambito === v.ambito) continue;
    let d = null;
    try { d = await apriVoce(v); } catch (e) { console.warn('voce illeggibile', v.id, e); continue; }
    if (d) ricordaImmagini(v.ambito, d);
    if (v.eliminato && inCoda.has(v.id)) {
      // tolta (o spostata dove non la vedo più) mentre la stavo modificando:
      // la modifica non può più partire, vince la rimozione
      const { tabella, id } = destinazione(v);
      coda.delete(tabella + '|' + id);
      await scriviInLocale(v, null);
      await togliVoce(v.id);
      continue;
    }
    if (inCoda.has(v.id) && l) {
      // modificata qui e là: si unisce, e la versione unita ripartirà
      await applicaVoceConCoda(v, l, d);
      continue;
    }
    await scriviInLocale(v, d);
    if (v.eliminato) await togliVoce(v.id);
    else await scriviVoce({ id: v.id, tipo: v.tipo, ambito: v.ambito, version: v.version, base: d, creatoDa: v.creatoDa });
  }
  // ragazzi non più condivisi: il loro personale lascia questo dispositivo
  // (gli ambiti visibili cambiano solo quando cambia l'impronta: negli altri giri non si controlla)
  if (r.ambiti && !r.uguale) {
    const visibili = new Set(r.ambiti);
    for (const l of await tutteLocali()) {
      if (l.ambito === 'aula' || visibili.has(l.ambito)) continue;
      await scriviInLocale({ ...l, eliminato: true }, null);
      await togliVoce(l.id);
    }
  }
  if (r.ambiti && r.cursori) {
    const nuovi = {};
    for (const a of r.ambiti) nuovi[a] = r.cursori[a];
    statoSync.cursoriMem = nuovi;
    sync.ambiti = Object.keys(nuovi);
    await scriviMeta('cursori', nuovi);
  }
  if (r.pazienti) {
    // i pazienti creati qui e non ancora arrivati al custode restano miei
    const p = { ...r.pazienti };
    for (const [rid, a] of Object.entries(centro.pazienti || {})) if (a.locale && !p[rid] && coda.has('ragazzi|' + rid)) p[rid] = a;
    centro.pazienti = p; centro.pazientiNoti = true;
    await scriviMeta('pazienti', p);
  }
  if (r.programmi) { centro.programmi = { ...r.programmi }; await scriviMeta('programmi', centro.programmi); }
  if (r.gruppi) {
    const g = { ...r.gruppi };
    for (const [gid, a] of Object.entries(centro.gruppi || {})) if (a.locale && !g[gid] && coda.has('gruppi|' + gid)) g[gid] = a;
    centro.gruppi = g;
    await scriviMeta('gruppi', g);
  }
  if (!r.uguale || r.voci.length) await scriviMeta('ambitiImmagini', statoSync.ambitiImmagini);
  if (!r.uguale) {
    // per ultima: se qualcosa sopra non è arrivato in fondo, il prossimo giro riceve tutto di nuovo
    statoSync.improntaNota = typeof r.impronta === 'string' && r.pazienti && r.gruppi && r.programmi ? r.impronta : null;
    await scriviMeta('impronta', statoSync.improntaNota);
  }
  return r;
}

// Per la corsia veloce (veloce.svelte.js)
let codaLive = Promise.resolve();

/**
 * Una voce arrivata in tempo reale (la busta è quella del custode, versione `v.version`): si apre e si applica
 * come quando arriva dal custode, con la stessa fusione. Il custode resta la verifica: al giro dopo la stessa
 * versione risulta già applicata, e se qualcosa è andato storto converge comunque.
 * v = { id, tipo, ambito, version, busta | null, eliminato, aggiornatoDa, creatoDa }
 */
export function applicaLive(v) {
  const lavoro = codaLive.then(async () => {
    if (sync.fase !== 'pronto' || !chiave()) return false;
    if (statoSync.incorso) { try { await statoSync.incorso; } catch (e) { /* il giro ha avuto un problema suo */ } }
    // un ambito che il custode non mi ha ancora detto di vedere: ci pensa il giro di sincronizzazione
    if (v.ambito !== 'aula' && !sync.ambiti.includes(v.ambito)) { ganciSync.sincronizza(); return false; }
    const l = await voceLocale(v.id);
    if (l && l.version >= v.version && l.ambito === v.ambito) return false;
    if (v.eliminato) {
      if (!l || l.ambito !== v.ambito) return false;   // non l'avevo, o nel frattempo è altrove
      const { tabella, id } = destinazione(v);
      if (inCodaVoce(v.id)) { coda.delete(tabella + '|' + id); await salvaCoda(); }   // tolta mentre la modificavo: vince la rimozione
      await scriviInLocale(v, null);
      await togliVoce(v.id);
      return true;
    }
    let d = null;
    try { d = await apriVoce(v); } catch (e) { console.warn('voce illeggibile', v.id, e); return false; }
    if (!d) return false;
    ricordaImmagini(v.ambito, d);
    if (inCodaVoce(v.id) && l) {
      // modificata qui e là: si unisce, e la versione unita ripartirà
      await applicaVoceConCoda(v, l, d, { preservaCreatore: true });
      return true;
    }
    await scriviInLocale(v, d);
    await scriviVoce({ id: v.id, tipo: v.tipo, ambito: v.ambito, version: v.version, base: d, creatoDa: v.creatoDa ?? l?.creatoDa });
    // un paziente, un gruppo o un programma nuovo: chi lo vede, di chi è, con chi è condiviso lo dice il custode
    if (!l && ['ragazzo', 'gruppo', 'programma'].includes(v.tipo)) ganciSync.sincronizza();
    return true;
  });
  codaLive = lavoro.catch(() => {});
  return lavoro.catch((e) => { console.warn('modifica in tempo reale', v.id, e); return false; });
}
