// Sedute, appuntamenti ricorrenti (serie), presenze, evidenze e promemoria in sospeso.
import { dati, salva, elimina, nuovoId } from './stato.svelte.js';
import { io, ragazzo, gruppo, nomeBreve, nomeCompleto, membriAl, condiviso, visibileSeduta } from './permessi.svelte.js';
import { oggi, piu, daIso } from './date.js';
import { daFare } from './testo.js';
import { occorrenze, ripetiSpostato } from './serie.js';
import { REALE } from './centro/config.js';

export const TIPI = {
  gruppo: { nome: 'Seduta di gruppo', breve: 'Gruppo' },
  individuale: { nome: 'Seduta individuale', breve: 'Individuale' },
  genitori: { nome: 'Incontro con i genitori', breve: 'Genitori' },
  conoscenza: { nome: 'Colloquio di conoscenza', breve: 'Conoscenza' },
};
/** Etichetta della seduta distinguendo gruppi terapeutici e classi. */
export function etichettaSeduta(s) {
  if (s?.tipo === 'gruppo' && gruppo(s.gruppoId)?.tipo === 'classe') return { nome: 'Incontro di classe', breve: 'Classe' };
  return TIPI[s?.tipo] || { nome: '', breve: '' };
}
export const CATEGORIE_NOTA = { gruppo: 'Nel gruppo', osservazione: 'Osservazione', scuola: 'Scuola', famiglia: 'Famiglia', servizi: 'Servizi', telefonata: 'Telefonata', altro: 'Altro' };

export const soggetto = (s) => (s.tipo === 'gruppo' ? 'g:' + s.gruppoId : s.tipo + ':' + s.ragazzoId);
export const soggettoSerie = (se) => (se.tipo === 'gruppo' ? 'g:' + se.gruppoId : se.tipo + ':' + se.ragazzoId);

const limitaDurata = (val, ripiego = 60) => Math.max(5, Math.min(600, +val || ripiego));

function serieAttiva(se) {
  if (se.tipo === 'gruppo') { const g = gruppo(se.gruppoId); return !!g && !g.archiviato; }
  const r = ragazzo(se.ragazzoId); return !!r && r.stato !== 'concluso';
}

export const serieDi = ({ gruppoId, ragazzoId } = {}) => dati.serie
  .filter((se) => (gruppoId ? se.gruppoId === gruppoId : ragazzoId ? se.ragazzoId === ragazzoId : true))
  .sort((a, b) => (a.dal < b.dal ? -1 : 1));
/** Le serie in corso (non finite prima di oggi) di un gruppo o ragazzo. */
export const serieInCorso = (f) => serieDi(f).filter((se) => !se.al || se.al >= oggi());
export const serie = (id) => dati.serie.find((x) => x.id === id) || null;
/** La serie di una seduta: quella segnata, o quella che cade nello stesso giorno per lo stesso gruppo o ragazzo. */
export function serieDiSeduta(s) {
  if (!s) return null;
  if (s.serieId) return serie(s.serieId);
  const k = soggetto(s);
  return dati.serie.find((se) => soggettoSerie(se) === k && occorrenze(se, s.data, s.data).length) || null;
}

function daSerie(se, d) {
  const base = { id: `v:${se.id}:${d}`, virtuale: true, serieId: se.id, tipo: se.tipo, data: d, ora: se.ora, durata: se.durata || (se.tipo === 'gruppo' ? 90 : 60), argomento: '', resoconto: '', prossima: '', autori: {} };
  if (se.tipo === 'gruppo') return { ...base, gruppoId: se.gruppoId, presenze: {}, partecipanti: {} };
  return { ...base, ragazzoId: se.ragazzoId, ...(se.chi ? { chi: se.chi } : {}) };
}

export function sedutePeriodo(da, a) {
  const out = dati.sedute.filter((s) => s.data >= da && s.data <= a);
  const presenti = new Set(out.map((s) => soggetto(s) + '|' + s.data));
  for (const se of dati.serie) {
    if (!serieAttiva(se)) continue;
    for (const d of occorrenze(se, da, a)) {
      const k = soggettoSerie(se) + '|' + d;
      if (presenti.has(k)) continue;
      presenti.add(k);
      out.push(daSerie(se, d));
    }
  }
  return out.filter((s) => !s.annullata && visibileSeduta(s)).sort((x, y) => (x.data + x.ora).localeCompare(y.data + y.ora));
}

export function seduta(id) {
  const s = dati.sedute.find((x) => x.id === id);
  if (s) return visibileSeduta(s) ? s : null;
  let m = /^v:([a-z0-9]+):(\d{4}-\d{2}-\d{2})$/.exec(id || '');
  let se = null, d = null;
  if (m) { se = serie(m[1]); d = m[2]; }
  else {
    // indirizzi di prima delle serie: v:gruppo:<id>:<data>
    m = /^v:(gruppo|individuale):([a-z0-9]+):(\d{4}-\d{2}-\d{2})$/.exec(id || '');
    if (!m) return null;
    d = m[3];
    se = dati.serie.find((x) => (m[1] === 'gruppo' ? x.gruppoId === m[2] && x.tipo === 'gruppo' : x.ragazzoId === m[2] && x.tipo === 'individuale')) || null;
  }
  if (!se) return null;
  // già salvata? si ritrova con lo stesso indirizzo
  const salvata = dati.sedute.find((x) => soggetto(x) === soggettoSerie(se) && x.data === d && !x.annullata);
  if (salvata) return visibileSeduta(salvata) ? salvata : null;
  if (!occorrenze(se, d, d).length) return null;
  const v = daSerie(se, d);
  return visibileSeduta(v) ? v : null;
}

// ---- gestione delle serie ----
export async function creaSerie(d) {
  const x = { eccezioni: {}, ...d, id: nuovoId('ri') };
  if (!x.volte) delete x.volte;
  if (!x.al) delete x.al;
  return salva('serie', x);
}
/** Cambia orario, giorni, ritmo "da questa data in poi": il passato resta com'era. */
export async function modificaSerieDa(se, da, nuovi) {
  const vecchia = $state.snapshot(se);
  if (da <= vecchia.dal) return salva('serie', { ...vecchia, ...nuovi });
  const ecc = vecchia.eccezioni || {};
  const prima = { ...vecchia, al: piu(da, -1), volte: undefined, eccezioni: Object.fromEntries(Object.entries(ecc).filter(([k]) => k < da)) };
  if (vecchia.volte) {
    // "dopo N volte": la nuova serie fa le volte rimaste
    const fatte = occorrenze({ ...vecchia, eccezioni: null }, vecchia.dal, piu(da, -1)).length;
    nuovi = { volte: Math.max(1, vecchia.volte - fatte), ...nuovi };
  }
  delete prima.volte;
  await salva('serie', prima);
  const ecc2 = Object.fromEntries(Object.entries(ecc).filter(([k]) => k >= da));
  return creaSerie({ ...vecchia, volte: undefined, ...nuovi, dal: da, eccezioni: ecc2 });
}
/** La serie finisce con questa data (compresa). */
export async function terminaSerie(se, al) {
  const s = { ...$state.snapshot(se), al };
  delete s.volte;
  return salva('serie', s);
}
export const eliminaSerie = (se) => elimina('serie', se.id);
/** Una sola data della serie non si fa (o è stata spostata). */
export async function eccezioneSerie(se, data, tipo = 'saltata') {
  const s = $state.snapshot(se);
  return salva('serie', { ...s, eccezioni: { ...(s.eccezioni || {}), [data]: tipo } });
}
export async function togliEccezione(se, data) {
  const s = $state.snapshot(se);
  const e = { ...(s.eccezioni || {}) };
  delete e[data];
  return salva('serie', { ...s, eccezioni: e });
}
/**
 * Sposta questa seduta e tutte le successive della serie: la serie si chiude il giorno prima,
 * e ne riparte una dalla nuova data con lo stesso ritmo (ogni due settimane riparte da lì).
 * Le sedute già salvate prima restano dove sono; quelle successive non ancora scritte scorrono con lo stesso scarto.
 */
export async function spostaSerieDa(s, data, oraNuova, durataNuova) {
  const se = serieDiSeduta(s);
  if (!se) return spostaSeduta(s, data, oraNuova, durataNuova);
  const vecchia = $state.snapshot(se);
  const scarto = Math.round((daIso(data) - daIso(s.data)) / 86400000);
  const durata = limitaDurata(durataNuova, s.durata || vecchia.durata || 60);
  const ora = oraNuova || s.ora || vecchia.ora;
  const ecc = vecchia.eccezioni || {};
  const nuovi = { ripeti: ripetiSpostato(vecchia.ripeti, s.data, data), ora, durata, dal: data, eccezioni: {} };
  if (vecchia.volte) {
    const fatte = occorrenze({ ...vecchia, eccezioni: null }, vecchia.dal, piu(s.data, -1)).length;
    nuovi.volte = Math.max(1, vecchia.volte - fatte);
  }
  if (vecchia.al) nuovi.al = vecchia.al < data ? data : vecchia.al;
  // la parte di prima: finisce il giorno prima della seduta spostata (se c'era qualcosa prima)
  let nuova;
  if (s.data > vecchia.dal) {
    const prima = { ...vecchia, al: piu(s.data, -1), eccezioni: Object.fromEntries(Object.entries(ecc).filter(([k]) => k < s.data)) };
    delete prima.volte;
    await salva('serie', prima);
    nuova = await creaSerie({ ...vecchia, volte: undefined, al: undefined, ...nuovi });
  } else {
    nuova = await salva('serie', { ...vecchia, volte: undefined, al: undefined, ...nuovi });
  }
  // le sedute salvate da qui in poi: quelle ancora da fare scorrono, quelle già scritte restano
  let questa = null;
  const soggettoV = soggettoSerie(vecchia);
  for (const x of [...dati.sedute]) {
    if (x.annullata || soggetto(x) !== soggettoV || x.data < s.data) continue;
    if (x.serieId && x.serieId !== vecchia.id) continue;
    const scritta = x.resoconto || Object.values(x.partecipanti || {}).some(Boolean);
    if (x.id !== s.id && (scritta || x.data <= oggi())) continue;
    const y = await salva('sedute', { ...$state.snapshot(x), data: piu(x.data, scarto), ...(x.id === s.id ? { ora, durata } : {}), serieId: nuova.id });
    if (x.id === s.id) questa = y;
  }
  // la seduta aperta, se era solo sulla carta: ora è la prima della nuova serie
  if (!questa) questa = seduta('v:' + nuova.id + ':' + data) || { ...s, data, ora, durata };
  return questa;
}
/** Sposta una sola seduta (di una serie o no) a un altro giorno o orario. */
export async function spostaSeduta(s, data, oraNuova, durataNuova) {
  const se = serieDiSeduta(s);
  if (se && data !== s.data) await eccezioneSerie(se, s.data, 'spostata');
  const vera = await materializza(s);
  const durata = limitaDurata(durataNuova, vera.durata || 60);
  return salva('sedute', { ...$state.snapshot(vera), data, ora: oraNuova || vera.ora, durata, ...(se ? { serieId: se.id } : {}) });
}

// Prima delle serie la ricorrenza stava dentro il gruppo o il ragazzo: si trasforma una volta
export async function migraRicorrenze() {
  for (const g of [...dati.gruppi]) {
    const r = g.ricorrenza;
    if (!r) continue;
    if (r.giorni && r.giorni.length && !dati.serie.some((x) => x.gruppoId === g.id)) {
      await creaSerie({ tipo: 'gruppo', gruppoId: g.id, ora: r.ora || '15:00', durata: r.durata || 90, ripeti: { come: 'settimane', ogni: r.ogni || 1, giorni: r.giorni }, dal: r.dal || oggi(), ...(r.al ? { al: r.al } : {}) });
    }
    const x = { ...$state.snapshot(g) }; delete x.ricorrenza;
    await salva('gruppi', x, !REALE);
  }
  for (const k of [...dati.ragazzi]) {
    const r = k.ricorrenza;
    if (r === undefined) continue;
    if (r && r.giorni && r.giorni.length && !dati.serie.some((x) => x.ragazzoId === k.id && x.tipo === 'individuale')) {
      await creaSerie({ tipo: 'individuale', ragazzoId: k.id, ora: r.ora || '16:00', durata: r.durata || 60, ripeti: { come: 'settimane', ogni: r.ogni || 1, giorni: r.giorni }, dal: r.dal || oggi(), ...(r.al ? { al: r.al } : {}) });
    }
    const x = { ...$state.snapshot(k) }; delete x.ricorrenza;
    await salva('ragazzi', x, !REALE);
  }
}

/** Una seduta prevista diventa vera alla prima modifica. */
export async function materializza(s) {
  if (!s.virtuale) return s;
  const nuova = { ...$state.snapshot(s), id: nuovoId('s'), virtuale: undefined };
  delete nuova.virtuale;
  return salva('sedute', nuova);
}
export async function aggiornaSeduta(s, modifiche) {
  const vera = await materializza(s);
  const autori = { ...(vera.autori || {}) };
  for (const k of Object.keys(modifiche)) if (['argomento', 'resoconto', 'prossima'].includes(k) && modifiche[k] && !autori[k]) autori[k] = io().nome;
  return salva('sedute', { ...vera, ...modifiche, autori });
}

export function titoloSeduta(s) {
  if (s.tipo === 'gruppo') return gruppo(s.gruppoId)?.nome || 'Gruppo';
  const r = ragazzo(s.ragazzoId);
  return s.tipo === 'genitori' ? `Genitori di ${nomeBreve(r)}` : nomeCompleto(r);
}
/** futura · oggi · da-scrivere (passata senza resoconto) · scritta */
export function statoSeduta(s) {
  const o = oggi();
  // scritta anche se c'è solo una nota su qualcuno del gruppo
  const scritta = !!(s.resoconto && s.resoconto.trim()) || Object.values(s.partecipanti || {}).some((t) => String(t || '').trim());
  if (scritta) return 'scritta';
  if (s.data > o) return 'futura';
  if (s.data === o) return 'oggi';
  return 'da-scrivere';
}
/** La nota in evidenza di un paziente: la più recente scritta in una seduta, finché non la si toglie. */
export function inEvidenza(r) {
  if (!r) return null;
  let migliore = null;
  for (const s of dati.sedute) {
    const t = String((s.evidenza || {})[r.id] || '').trim();
    if (t && (!migliore || s.data > migliore.data || (s.data === migliore.data && (s.ora || '') > (migliore.ora || '')))) migliore = { testo: t, data: s.data, ora: s.ora, sedutaId: s.id };
  }
  if (!migliore || r.evidenzaTolta === migliore.sedutaId + ':' + migliore.testo) return null;
  return migliore;
}
export function partecipantiSeduta(s) {
  if (s.tipo !== 'gruppo') return s.ragazzoId ? [s.ragazzoId] : [];
  const g = gruppo(s.gruppoId);
  if (!g) return Object.keys(s.presenze || {});
  // in una classe ci sono anche gli alunni (non pazienti), con i loro id
  return [...membriAl(g, s.data), ...(g.tipo === 'classe' ? (g.alunni || []).map((a) => a.id) : [])];
}
/** Il nome di chi partecipa a una seduta di gruppo: un paziente o un alunno della classe. */
export function partecipante(s, id) {
  const r = ragazzo(id);
  if (r) return { id, breve: nomeBreve(r), completo: nomeCompleto(r), paziente: true, foto: r.foto };
  const a = (gruppo(s?.gruppoId)?.alunni || []).find((x) => x.id === id);
  return { id, breve: a?.nome || '?', completo: a?.nome || '?', paziente: false, alunno: !!a };
}
export const presente = (s, rid) => (s.presenze && s.presenze[rid] === false ? false : true);

/** Seduta salvata precedente dello stesso gruppo o ragazzo (e tipo). */
export function precedente(s) {
  const k = soggetto(s);
  return dati.sedute.filter((x) => soggetto(x) === k && x.data < s.data && !x.annullata).sort((a, b) => (b.data + b.ora).localeCompare(a.data + a.ora))[0] || null;
}
export function successiva(s) {
  const k = soggetto(s);
  const fine = piu(s.data, 120);
  return sedutePeriodo(piu(s.data, 1), fine).find((x) => soggetto(x) === k) || null;
}
/** Quello che la volta scorsa si è deciso di fare "la prossima volta". */
export function dallaVoltaScorsa(s) {
  const p = precedente(s);
  if (!p) return null;
  const rimasti = daFare(p.argomento).filter((x) => !(s.argomento || '').includes(x));
  let prossima = (p.prossima || '').trim();
  // se è già tutto nel piano, non serve ricordarlo
  const righe = prossima.split('\n').map((x) => x.replace(/^\s*[-*+]\s+(\[[ xX]\]\s+)?/, '').trim()).filter(Boolean);
  if (righe.length && righe.every((x) => (s.argomento || '').includes(x))) prossima = '';
  if (!prossima && !rimasti.length) return null;
  return { seduta: p, prossima, rimasti };
}

// ---- Argomenti in sospeso / promemoria ----
export const sospesiDi = (tipo, id) => (tipo !== 'gruppo' && !condiviso(id) ? [] : dati.sospesi).filter((x) => !x.usatoIn && (tipo === 'gruppo' ? x.gruppoId === id : x.ragazzoId === id));
export async function usaSospeso(sosp, s) {
  const vera = await aggiornaSeduta(s, { argomento: aggiungiVoce(s.argomento, sosp.testo) });
  await salva('sospesi', { ...sosp, usatoIn: vera.id });
  return vera;
}
export function aggiungiVoce(testo, voce) {
  const t = (testo || '').replace(/\s+$/, '');
  return (t ? t + '\n' : '') + '- [ ] ' + voce.trim();
}
