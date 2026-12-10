// Diario clinico, storico dei gruppi, conteggio tag e filtri comuni.
import { dati } from './stato.svelte.js';
import { gruppo, ragazzo, nomeBreve, membriAl, visibileSeduta, visibileNota, tipoGruppo } from './permessi.svelte.js';
import { CATEGORIE_NOTA, presente, titoloSeduta, statoSeduta, partecipante, serieDi, sedutePeriodo } from './sedute.svelte.js';
import { oggi, piu } from './date.js';
import { tagDi, menzioniDi, semplice } from './testo.js';

function voceSeduta(s, perRagazzo) {
  const g = s.tipo === 'gruppo' ? gruppo(s.gruppoId) : null;
  const blocchi = [];
  if (perRagazzo && s.tipo === 'gruppo') {
    const assente = !presente(s, perRagazzo);
    const su = (s.partecipanti || {})[perRagazzo];
    if (assente) blocchi.push({ chiave: 'assente', etichetta: 'Presenza', testo: 'Assente' });
    if (su) blocchi.push({ chiave: 'partecipante', etichetta: 'Su ' + nomeBreve(ragazzo(perRagazzo)), testo: su, principale: true });
    if (s.argomento) blocchi.push({ chiave: 'argomento', etichetta: 'Argomento del gruppo', testo: s.argomento, secondario: true });
    if (s.resoconto) blocchi.push({ chiave: 'resoconto', etichetta: 'Resoconto del gruppo', testo: s.resoconto, secondario: true });
  } else {
    if (s.argomento) blocchi.push({ chiave: 'argomento', etichetta: s.data > oggi() ? 'Da fare' : 'Argomento', testo: s.argomento });
    if (s.resoconto) blocchi.push({ chiave: 'resoconto', etichetta: 'Com\'è andata', testo: s.resoconto, principale: true });
    if (s.tipo === 'gruppo') for (const [rid, t] of Object.entries(s.partecipanti || {})) if (t) blocchi.push({ chiave: 'p:' + rid, etichetta: partecipante(s, rid).breve, testo: t, ragazzo: rid });
    if (s.prossima) blocchi.push({ chiave: 'prossima', etichetta: 'Per la prossima volta', testo: s.prossima });
  }
  const testi = blocchi.map((b) => b.testo).join('\n');
  const eClasse = !!(g && tipoGruppo(g) === 'classe');
  return {
    chiave: s.id, tipo: s.tipo, tipoFiltro: eClasse ? 'classe' : s.tipo, eClasse, data: s.data, ora: s.ora, sedutaId: s.id,
    titolo: titoloSeduta(s), gruppoId: g?.id, ragazzoId: s.ragazzoId,
    stato: statoSeduta(s), blocchi, tags: tagDi(testi), testo: semplice(testi),
    autori: s.autori || {},
  };
}

function voceNota(n) {
  const cat = CATEGORIE_NOTA[n.categoria] || '';
  const eClasse = !!(n.gruppoId && tipoGruppo(gruppo(n.gruppoId)) === 'classe');
  return {
    chiave: n.id, tipo: 'nota', eClasse, data: n.data, ora: '', notaId: n.id, titolo: n.titolo || cat || 'Nota', categoria: cat,
    ragazzoId: n.ragazzoId, gruppoId: n.gruppoId,
    blocchi: [{ chiave: 'testo', etichetta: '', testo: n.testo, principale: true }],
    tags: tagDi(n.testo), testo: cat + ' ' + semplice(n.testo), autori: { testo: n.autore },
  };
}

export function diarioRagazzo(rid) {
  const out = [];
  for (const s of dati.sedute) {
    if (s.annullata || !visibileSeduta(s)) continue;
    if (s.tipo === 'gruppo') {
      const g = gruppo(s.gruppoId);
      const membro = g && membriAl(g, s.data).includes(rid);
      const citato = menzioniDi([s.argomento, s.resoconto, s.prossima].join('\n')).includes(rid);
      // una nota su di lui conta anche se in quella data non era (ancora) nel gruppo
      if ((membro && (s.resoconto || s.presenze?.[rid] === false)) || (s.partecipanti || {})[rid] || citato) out.push(voceSeduta(s, rid));
    } else if (s.ragazzoId === rid && (s.argomento || s.resoconto)) out.push(voceSeduta(s));
  }
  for (const n of dati.note) if (visibileNota(n) && (n.ragazzoId === rid || menzioniDi(n.testo).includes(rid))) out.push(voceNota(n));
  return out.sort((a, b) => (b.data + (b.ora || '')).localeCompare(a.data + (a.ora || '')));
}

export function storicoGruppo(gid) {
  const g = gruppo(gid);
  if (!g) return [];
  const da = serieDi({ gruppoId: gid }).map((x) => x.dal).sort()[0] || piu(oggi(), -365);
  const tutte = sedutePeriodo(da, piu(oggi(), 60)).filter((s) => s.gruppoId === gid);
  return tutte.filter((s) => !s.virtuale || s.data < oggi()).map((s) => voceSeduta(s)).concat(
    dati.note.filter((n) => n.gruppoId === gid).map(voceNota),
  ).sort((a, b) => (b.data + (b.ora || '')).localeCompare(a.data + (a.ora || '')));
}

export function diarioAula() {
  return dati.sedute.filter((s) => !s.annullata && visibileSeduta(s) && (s.argomento || s.resoconto)).map((s) => voceSeduta(s))
    .concat(dati.note.filter(visibileNota).map(voceNota))
    .sort((a, b) => (b.data + (b.ora || '')).localeCompare(a.data + (a.ora || '')));
}

export function conteggioTag(voci) {
  const c = {};
  for (const v of voci) for (const t of v.tags) c[t] = (c[t] || 0) + 1;
  return Object.entries(c).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function tuttiTag() {
  const testi = [];
  for (const s of dati.sedute) testi.push(s.argomento, s.resoconto, s.prossima, ...Object.values(s.partecipanti || {}));
  for (const n of dati.note) testi.push(n.testo);
  for (const x of dati.sospesi) testi.push(x.testo);
  const c = {};
  for (const t of testi) for (const tag of tagDi(t)) c[tag] = (c[tag] || 0) + 1;
  return Object.entries(c).sort((a, b) => b[1] - a[1]).map(([t]) => t);
}

/** Filtri comuni a diario e storico. */
export function filtra(voci, f) {
  const q = (f.testo || '').trim().toLowerCase();
  return voci.filter((v) =>
    (!f.tipi || !f.tipi.length || f.tipi.includes(v.tipoFiltro || v.tipo)) &&
    (!f.tag || !f.tag.length || f.tag.every((t) => v.tags.includes(t))) &&
    (!f.da || v.data >= f.da) && (!f.a || v.data <= f.a) &&
    (!q || (v.titolo + ' ' + v.testo).toLowerCase().includes(q)));
}
