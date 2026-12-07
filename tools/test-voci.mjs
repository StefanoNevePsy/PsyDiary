// Test di voci.js: ambiti, divisione dei ragazzi, unione dei conflitti.
import { vociDi, applica, unisci, ambitoDi, immaginiDi, idVociDi, destinazione } from '../src/lib/centro/voci.js';
let n = 0, f = 0;
const ok = (c, m) => { n++; if (!c) f++; console.log((c ? 'ok  ' : 'NO  ') + m); };

const luca = { id: 'rluca01', nome: 'Luca', cognome: 'M', diagnosi: 'DSA', genitori: [{ nome: 'Paola' }], foto: 'i123' };
const [pub, sch] = vociDi('ragazzi', luca);
ok(pub.ambito === 'aula' && pub.dati.nome === 'Luca' && !('diagnosi' in pub.dati) && pub.dati.foto === 'i123', 'nel pubblico solo nome, foto, classe…');
ok(sch.ambito === 'r:rluca01' && sch.dati.diagnosi === 'DSA' && !('nome' in sch.dati), 'l\'anagrafica va nell\'ambito del ragazzo');
ok(JSON.stringify(applica(sch, applica(pub, null, pub.dati), sch.dati)) === JSON.stringify({ ...sch.dati, ...pub.dati, id: 'rluca01' }), 'ricomposto uguale all\'originale');
ok(JSON.stringify(applica({ tipo: 'scheda', eliminato: true }, luca, null)) === JSON.stringify({ id: 'rluca01', nome: 'Luca', cognome: 'M', foto: 'i123' }), 'scheda revocata: restano solo nome e foto');
ok(ambitoDi('sedute', { tipo: 'gruppo', gruppoId: 'g1' }) === 'aula' && ambitoDi('sedute', { tipo: 'individuale', ragazzoId: 'r1' }) === 'r:r1', 'sedute: gruppo in aula, individuali nel ragazzo');
ok(ambitoDi('note', { ragazzoId: 'r1', categoria: 'gruppo' }) === 'aula' && ambitoDi('note', { ragazzoId: 'r1', categoria: 'scuola' }) === 'r:r1', 'note: "nel gruppo" in aula, le altre nel ragazzo');
ok(ambitoDi('sospesi', { ragazzoId: 'r1' }) === 'r:r1' && ambitoDi('sospesi', { gruppoId: 'g' }) === 'aula', 'idee in sospeso');
ok(idVociDi('ragazzi', 'r1').join() === 'r1,r1sc' && destinazione({ tipo: 'scheda', id: 'r1sc' }).id === 'r1', 'id delle voci del ragazzo');
ok(vociDi('persone', { id: 'x' }).length === 0, 'le persone non viaggiano come voci');
ok(ambitoDi('serie', { tipo: 'gruppo', gruppoId: 'g' }) === 'aula' && ambitoDi('serie', { tipo: 'genitori', ragazzoId: 'r1' }) === 'r:r1', 'serie: di gruppo in aula, del ragazzo nel suo ambito');

const base = { resoconto: 'Inizio.', presenze: { a: false }, argomento: 'x' };
ok(unisci(base, { ...base, argomento: 'mio' }, { ...base, resoconto: 'Inizio. Loro.' }).argomento === 'mio', 'campi diversi: tutti e due');
ok(unisci(base, { ...base, argomento: 'mio' }, { ...base, resoconto: 'Inizio. Loro.' }).resoconto === 'Inizio. Loro.', '…anche il loro');
const u = unisci(base, { ...base, resoconto: 'Inizio. Mio.' }, { ...base, resoconto: 'Inizio. Loro.' });
ok(u.resoconto.includes('Mio.') && u.resoconto.includes('Loro.'), 'stesso testo cambiato da due: non si perde niente');
const u2 = unisci({ t: 'A' }, { t: 'B completamente' }, { t: 'C diverso' }, 'Elena');
ok(u2.t.includes('B completamente') && u2.t.includes('C diverso') && u2.t.includes('Elena'), 'riscritture diverse: tutte e due, con chi');
ok(JSON.stringify(unisci(base, { ...base, presenze: { a: false, b: false } }, { ...base, presenze: {} }).presenze) === JSON.stringify({ b: false }), 'presenze unite campo per campo');
ok(immaginiDi({ foto: 'i111', testo: 'x ![](img:i2222) y', copertina: 'i333' }).sort().join() === 'i111,i2222,i333', 'immagini citate');
// la mia aggiunta e' gia' dentro la loro (l'altro ha unito prima, o la mia risposta si era persa)
const b3 = { t: 'Resoconto.' };
ok(unisci(b3, { t: 'Resoconto.\nStefano.' }, { t: 'Resoconto.\nElena.\nStefano.' }).t === 'Resoconto.\nElena.\nStefano.', 'aggiunte gia\' unite dall\'altra parte: non si ripetono');
ok(unisci(b3, { t: 'Resoconto.\nElena.\nStefano.' }, { t: 'Resoconto.\nStefano.' }).t === 'Resoconto.\nElena.\nStefano.', '…in tutte e due le direzioni');
ok(unisci(b3, { t: 'Resoconto.\nStefano.' }, { t: 'Resoconto.\nStefano.\nElena.' }).t === 'Resoconto.\nStefano.\nElena.', '…anche nell\'ordine inverso');
ok(unisci(b3, { t: 'Resoconto.\nStefano.\nMarco.' }, { t: 'Resoconto.\nElena.\nStefano.' }).t === 'Resoconto.\nStefano.\nMarco.\nElena.', 'aggiunte in parte comuni: le comuni una volta sola');
// allegati aggiunti o tolti su due dispositivi
const al = (id, nome) => ({ id, nome, tipo: 'image/png' });
const ub = { allegati: [al('a1', 'uno')] };
const uu = unisci(ub, { allegati: [al('a1', 'uno'), al('a2', 'mio')] }, { allegati: [al('a1', 'uno'), al('a3', 'loro')] });
ok(uu.allegati.map((x) => x.id).join() === 'a1,a2,a3', 'allegati aggiunti da due persone: ci sono tutti');
ok(unisci(ub, { allegati: [al('a1', 'uno'), al('a2', 'mio')] }, { allegati: [] }).allegati.map((x) => x.id).join() === 'a2', 'tolto dall\'altra parte: sparisce, il mio resta');
ok(immaginiDi({ allegati: [al('a1x', 'g')] }).includes('a1x'), 'gli allegati viaggiano come le immagini');
// pazienti riservati: anche nome e foto nel loro ambito
{
  const p = { id: 'rpriv1', nome: 'Ada', cognome: 'B', diagnosi: 'x', etichette: ['esterno'], accesso: { proprietario: 'io' } };
  const [pub, sch] = vociDi('ragazzi', p, { riservato: () => true });
  ok(pub.ambito === 'r:rpriv1' && pub.dati.nome === 'Ada' && sch.ambito === 'r:rpriv1', 'riservato: nome e scheda nell\'ambito del paziente');
  ok(vociDi('ragazzi', p)[0].ambito === 'aula', 'di tutta l\'aula: il nome resta nell\'aula');
  ok(!('accesso' in pub.dati) && !('accesso' in sch.dati), 'la condivisione del prototipo non viaggia');
  ok(sch.dati.etichette?.[0] === 'esterno' && !('etichette' in pub.dati), 'le etichette stanno nella scheda');
}
// gruppi e classi riservati: il gruppo e tutto ciò che è suo in "g:<id>"
{
  const opz = { gruppoRiservato: (gid) => gid === 'gcla', riservato: (rid) => rid === 'rpriv' };
  ok(ambitoDi('gruppi', { id: 'gcla' }, opz) === 'g:gcla' && ambitoDi('gruppi', { id: 'gaula' }, opz) === 'aula', 'il gruppo riservato nel suo ambito, gli altri nell\'aula');
  ok(ambitoDi('sedute', { tipo: 'gruppo', gruppoId: 'gcla' }, opz) === 'g:gcla', 'le sue sedute');
  ok(ambitoDi('note', { gruppoId: 'gcla', categoria: 'osservazione' }, opz) === 'g:gcla', 'le sue note');
  ok(ambitoDi('serie', { tipo: 'gruppo', gruppoId: 'gcla' }, opz) === 'g:gcla' && ambitoDi('sospesi', { gruppoId: 'gcla' }, opz) === 'g:gcla', 'ricorrenze e idee in sospeso');
  ok(ambitoDi('sedute', { tipo: 'gruppo', gruppoId: 'gaula' }, opz) === 'aula', 'un gruppo di tutta l\'aula resta com\'era');
  ok(ambitoDi('note', { ragazzoId: 'rpriv', categoria: 'gruppo' }, opz) === 'r:rpriv', '"nel gruppo" su un paziente riservato: resta con lui');
  ok(ambitoDi('note', { ragazzoId: 'raula', categoria: 'gruppo' }, opz) === 'aula', '"nel gruppo" su un paziente dell\'aula: nell\'aula');
  ok(!('accesso' in vociDi('gruppi', { id: 'gcla', accesso: { proprietario: 'io' } }, opz)[0].dati), 'la condivisione del prototipo non viaggia');
}
// sedute con schede A4 e V/P/X: ambito del gruppo/ragazzo e fusione a tre vie per chiave
{
  const opz = { gruppoRiservato: (gid) => gid === 'gpriv' };
  const sAula = { id: 'sa1', tipo: 'gruppo', gruppoId: 'gaula', programma: { assegnazione: 'as1', unita: 'u-1-1', vpx: { 'u-1-1': { v: 1, p: 0, x: 0, storico: ['V'] } }, schede: { 'S01::r1': { c1: 'A' } } } };
  const sPriv = { ...sAula, id: 'sp1', gruppoId: 'gpriv' };
  const sInd = { id: 'si1', tipo: 'individuale', ragazzoId: 'rpriv', programma: sAula.programma };
  ok(ambitoDi('sedute', sAula, opz) === 'aula', 'seduta A3 gruppo aperto: ambito aula');
  ok(ambitoDi('sedute', sPriv, opz) === 'g:gpriv', 'seduta A3 gruppo riservato: ambito g:<id>');
  ok(ambitoDi('sedute', sInd, opz) === 'r:rpriv', 'seduta A3 individuale: ambito r:<id>');

  const baseSed = {
    id: 'sa1',
    programma: {
      assegnazione: 'as1',
      unita: 'u-1-1',
      vpx: { 'u-1-1': { v: 1, p: 0, x: 0, storico: ['V'] } },
      schede: { 'S01::r1': { c1: 'Base' } },
      checklist: { 'u-1-1::mat-schede': true },
    },
  };
  const miaSed = {
    ...baseSed,
    programma: {
      ...baseSed.programma,
      schede: { 'S01::r1': { c1: 'Base', c2: 'Mio' }, 'S01::@gruppo': { c1: 'Patto' } },
    },
  };
  const loroSed = {
    ...baseSed,
    programma: {
      ...baseSed.programma,
      vpx: { ...baseSed.programma.vpx, 'u-1-2': { v: 2, p: 1, x: 0, storico: ['V', 'V', 'P'] } },
      schede: { 'S01::r1': { c1: 'Base' }, 'S01::r2': { c1: 'Loro' } },
    },
  };
  const fusa = unisci(baseSed, miaSed, loroSed);
  ok(fusa.programma.schede['S01::r1'].c2 === 'Mio' && fusa.programma.schede['S01::@gruppo'].c1 === 'Patto', 'fusione A3 conserva schede locali e @gruppo');
  ok(fusa.programma.schede['S01::r2'].c1 === 'Loro' && fusa.programma.vpx['u-1-2'].v === 2, 'fusione A3 conserva schede e V/P/X di altri partecipanti/unità');
}
console.log(`\n${n - f}/${n} superati`);
process.exit(f ? 1 : 0);
