// Permessi, ruoli, visibilità per ambito e anagrafiche di base (pazienti, gruppi, programmi).
import { dati, sessione, centro, OSPITE, salva, nuovoId } from './stato.svelte.js';
import { REALE } from './centro/config.js';
import { ID_A3, CATALOGO_A3_META } from './a3/meta.js';

/** La persona che sta usando l'app (sempre aggiornata con i permessi). */
export function io() {
  if (REALE) {
    const c = centro.io;
    return c ? { id: c.email, email: c.email, nome: c.nome, ruolo: c.ruolo, ragazzi: c.ragazzi || [], tuttiRagazzi: !!c.tuttiRagazzi } : OSPITE;
  }
  return dati.persone.find((p) => p.id === sessione.utenteId) || dati.persone[0] || OSPITE;
}

export const eAdmin = () => io().ruolo === 'admin';
/** Tirocinanti: scrivono note, ma non gestiscono ragazzi, gruppi, anagrafiche. */
export const puoGestire = () => eAdmin();
/** Un testo si modifica se è vuoto, se l'ho scritto io, o se sono admin. */
export function puoModificare(autore, testo) {
  return eAdmin() || !testo || !autore || autore === io().nome;
}

export const ragazzo = (id) => dati.ragazzi.find((r) => r.id === id) || null;
export const gruppo = (id) => dati.gruppi.find((g) => g.id === id) || null;
export const programma = (id) => dati.programmi.find((p) => p.id === id) || (id === ID_A3 ? CATALOGO_A3_META : null);

export const nomeBreve = (r) => (r ? `${r.nome} ${r.cognome ? r.cognome[0] + '.' : ''}`.trim() : '?');
export const nomeCompleto = (r) => (r ? `${r.nome} ${r.cognome || ''}`.trim() : '?');
export function mappaNomi() {
  const m = {};
  for (const r of dati.ragazzi) m[r.id] = nomeBreve(r);
  return m;
}
/** Membri del gruppo in una certa data (chi è entrato dopo o uscito prima non c'è). */
export function membriAl(g, data) {
  return (g.membri || []).filter((m) => (!m.dal || m.dal <= data) && (!m.al || m.al >= data)).map((m) => m.ragazzoId);
}

/**
 * Ragazzi condivisi: chi è admin li vede tutti; un tirocinante vede tutto dei
 * ragazzi condivisi con lui, degli altri solo quello che succede nei gruppi.
 */
export function condiviso(rid) {
  if (REALE) {
    if (centro.pazienti?.[rid]) return true;
    return !centro.pazientiNoti && (eAdmin() || io().tuttiRagazzi || (io().ragazzi || []).includes(rid));
  }
  // prototipo: la condivisione sta nel ragazzo stesso
  const a = ragazzo(rid)?.accesso;
  const assegnato = !eAdmin() && (io().ragazzi || []).includes(rid);
  if (!a) return eAdmin() || assegnato;
  return a.proprietario === io().id || (a.condivisi || []).includes(io().id) || (a.tutti && eAdmin()) || assegnato;
}

/**
 * Con chi è condiviso un paziente: { proprietario, condivisi, tutti, mio, daPrima }.
 * daPrima: paziente di prima dei riservati (di tutta l'aula, nessun titolare).
 */
export function accessoDi(rid) {
  if (REALE) return centro.pazienti?.[rid] || null;
  const a = ragazzo(rid)?.accesso;
  if (!a) return { tutti: true, daPrima: true, condivisi: [] };
  return { ...a, condivisi: a.condivisi || [], mio: a.proprietario === io().id };
}

function risolviAccesso(a) {
  if (!a) return { tutti: true, daPrima: true, condivisi: [] };
  if (REALE) return a;
  return { ...a, condivisi: a.condivisi || [], mio: a.proprietario === io().id };
}
function nascostoConAccesso(o) {
  if (REALE || !o?.accesso) return false;
  const a = o.accesso;
  return !(a.tutti || (a.operatori && eAdmin()) || a.proprietario === io().id || (a.condivisi || []).includes(io().id));
}

/** Gruppi e classi: chi li vede. Senza registro sono di tutta l'aula. */
export const accessoGruppo = (gid) => risolviAccesso(REALE ? centro.gruppi?.[gid] : gruppo(gid)?.accesso);
/** Prototipo: un gruppo riservato di altri non c'è (col custode non arriva proprio). */
export const nascostoGruppo = (g) => nascostoConAccesso(g);
export const gruppiVisibili = () => dati.gruppi.filter((g) => !nascostoGruppo(g));
export const gruppiTerapeutici = () => gruppiVisibili().filter((g) => tipoGruppo(g) === 'terapeutico');
export const classiVisibili = () => gruppiVisibili().filter((g) => tipoGruppo(g) === 'classe');
export const hrefGruppo = (g) => (tipoGruppo(g) === 'classe' ? '#/classe/' : '#/gruppo/') + g.id;

/** Chi vede un programma della biblioteca. Senza registro: tutta l'aula (di serie). */
export const accessoProgramma = (pid) => risolviAccesso(REALE ? centro.programmi?.[pid] : programma(pid)?.accesso);
export const nascostoProgramma = (p) => nascostoConAccesso(p);
export const programmiVisibili = () => dati.programmi.filter((p) => !nascostoProgramma(p)).sort((a, b) => String(a.nome).localeCompare(String(b.nome), 'it'));

export const TIPI_GRUPPO = { terapeutico: { nome: 'Gruppo terapeutico', breve: 'gruppo', nuovo: 'Nuovo gruppo' }, classe: { nome: 'Classe', breve: 'classe', nuovo: 'Nuova classe' } };
export const tipoGruppo = (g) => (g?.tipo === 'classe' ? 'classe' : 'terapeutico');

/** Un gruppo o una classe nuovi sono di chi li crea, come i pazienti. */
export async function creaGruppo(campi) {
  const id = nuovoId('g');
  const g = { id, ...campi };
  if (REALE) {
    if (centro.gruppi) centro.gruppi[id] = { proprietario: io().email, condivisi: [], tutti: false, operatori: false, mio: true, locale: true };
    else centro.gruppi = { [id]: { proprietario: io().email, condivisi: [], tutti: false, operatori: false, mio: true, locale: true } };
  } else g.accesso = { proprietario: io().id, condivisi: [], tutti: false, operatori: false };
  return salva('gruppi', g);
}

/** Un paziente nuovo è di chi lo crea: lo vede solo lui finché non lo condivide. */
export async function creaPaziente(campi) {
  const id = nuovoId('r');
  const r = { id, ...campi };
  if (REALE) centro.pazienti = { ...(centro.pazienti || {}), [id]: { proprietario: io().email, condivisi: [], tutti: false, mio: true, locale: true } };
  else r.accesso = { proprietario: io().id, condivisi: [], tutti: false };
  return salva('ragazzi', r);
}

/** Prototipo: un paziente riservato di altri non compare (col custode non arriva proprio). */
export const nascosto = (r) => !REALE && !!r?.accesso && !condiviso(r.id);
export const TIPI_PERSONALI = ['individuale', 'genitori', 'conoscenza'];
export const visibileSeduta = (s) => !s || (s.tipo === 'gruppo' ? !nascostoGruppo(gruppo(s.gruppoId)) : condiviso(s.ragazzoId));
// le note "nel gruppo" su un ragazzo si vedono (e si scrivono) anche senza condivisione
export const visibileNota = (n) => (n.gruppoId ? !nascostoGruppo(gruppo(n.gruppoId)) : !n.ragazzoId || n.categoria === 'gruppo' || condiviso(n.ragazzoId));

export const gruppiDi = (rid) => gruppiVisibili().filter((g) => (g.membri || []).some((m) => m.ragazzoId === rid && !m.al));
export const ragazziAttivi = () => dati.ragazzi.filter((r) => r.stato !== 'concluso' && !nascosto(r)).sort((a, b) => nomeCompleto(a).localeCompare(nomeCompleto(b), 'it'));
export const ragazziCondivisi = () => ragazziAttivi().filter((r) => condiviso(r.id));
export const ragazziVisibili = () => ragazziAttivi();
