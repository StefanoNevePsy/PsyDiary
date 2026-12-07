// Programmi e protocolli (node tools/test-programmi.mjs)
import { PROMPT_PROGRAMMA } from '../src/lib/prompt-programma.js';
import {
  nuovoProgramma, nuovoModulo, nuovaUnita, assegna, unitaInOrdine, statoUnita,
  prossima, prossimeN, avanzamento, anticipa, aggiornaDa, daAggiornare, pianoDi,
  daTesto, aTesto, sedutaFatta, adatto,
  inizializzaOrdineUnita, spostaUnitaLibera, ripristinaOrdineModuli, copiaOrdine,
  spostaModuloAllaPosizione, spostaUnitaAllaPosizione, spostaUnitaNelModulo, alternaGiaFatta,
} from '../src/lib/programmi.js';
import { CATALOGO_A3_META } from '../src/lib/a3/meta.js';
import { trovaUnitaA3 } from '../src/lib/a3/loader.js';
let n = 0, f = 0;
const ok = (c, m) => { n++; if (!c) { f++; console.log('NO  ' + m); } else console.log('ok  ' + m); };

const doc = `Un percorso di life skills per le medie.

# Problem solving
## Il problema in tre parole
Obiettivi: riconoscere un problema
Durata: 50
- [ ] cerchio iniziale
- [ ] scenette
## Le soluzioni possibili
Brainstorming a gruppi.
# Emozioni
## Il termometro delle emozioni
## La rabbia
# Decision making
## Pro e contro
## Decidere insieme
# Attività libere
## Gioco del gomitolo
Per sciogliere il clima.
## Silent ball`;
const p = daTesto(doc, 'Life skills');
ok(p.nome === 'Life skills' && p.descrizione.startsWith('Un percorso'), 'dal documento: nome e descrizione');
ok(p.moduli.map((m) => m.nome).join('|') === 'Problem solving|Emozioni|Decision making', 'tre moduli');
ok(p.moduli[0].unita.length === 2 && p.moduli[0].unita[0].obiettivi === 'riconoscere un problema' && p.moduli[0].unita[0].durata === 50, 'unità con obiettivi e durata');
ok(p.moduli[0].unita[0].attivita.includes('- [ ] scenette') && !p.moduli[0].unita[0].attivita.startsWith('\n'), 'attività come lista da spuntare');
ok(p.libere.map((l) => l.titolo).join('|') === 'Gioco del gomitolo|Silent ball', 'menù di attività libere');
const p2 = daTesto(aTesto(p), 'Life skills');
ok(JSON.stringify(p2.moduli.map((m) => [m.nome, m.unita.map((u) => [u.titolo, u.obiettivi, u.durata])])) === JSON.stringify(p.moduli.map((m) => [m.nome, m.unita.map((u) => [u.titolo, u.obiettivi, u.durata])])), 'aTesto e daTesto si rileggono');
ok(daTesto('# M\n## Extra (facoltativa)\n## Base').moduli[0].unita.map((u) => u.titolo + ':' + u.facoltativa).join() === 'Extra:true,Base:false', '"(facoltativa)" nel titolo');
const pf = daTesto('# M\n## Extra (facoltativa)'); ok(daTesto(aTesto(pf)).moduli[0].unita[0].facoltativa === true, 'e si rilegge da aTesto');
ok(daTesto('## A\n## B').moduli.length === 1 && daTesto('## A\n## B').moduli[0].unita.length === 2, 'senza moduli: uno solo');
ok(adatto({ destinatari: ['classe'] }, 'classe') && !adatto({ destinatari: ['classe'] }, 'individuale'), 'destinatari');

const as = assegna({ ...p, modificato: 'v1' }, '2026-10-01');
ok(as.moduli !== p.moduli && as.moduli[0].unita[0].id === p.moduli[0].unita[0].id, 'l\'assegnazione è una copia con gli stessi id');
const U = unitaInOrdine(as);
ok(U.length === 6 && U[0].unita.titolo === 'Il problema in tre parole', 'sei unità in ordine');
const sed = (id, data, unita, extra = {}) => ({ id, data, ora: '10:00', tipo: 'gruppo', programma: { assegnazione: as.id, unita }, ...extra });
let sedute = [];
ok(prossima(as, sedute).unita.titolo === 'Il problema in tre parole', 'all\'inizio si propone la prima unità');
sedute.push(sed('s1', '2026-10-01', U[0].unita.id, { resoconto: 'Bene' }));
ok(sedutaFatta(sedute[0]) && statoUnita(as, sedute).get(U[0].unita.id).stato === 'fatta', 'con il resoconto è fatta');
ok(prossima(as, sedute).unita.titolo === 'Le soluzioni possibili', 'si passa alla seconda');
sedute.push(sed('s2', '2026-10-08', U[1].unita.id));
ok(statoUnita(as, sedute).get(U[1].unita.id).stato === 'prevista', 'messa in una seduta futura: prevista');
ok(prossima(as, sedute).unita.titolo === 'Il termometro delle emozioni', 'e per la seduta dopo si propone la successiva');
ok(prossima(as, sedute, 's2').unita.titolo === 'Le soluzioni possibili', 'nella sua seduta stessa resta proposta');
sedute[1] = { ...sedute[1], annullata: true };
ok(prossima(as, sedute).unita.titolo === 'Le soluzioni possibili', 'seduta annullata: l\'unità torna da fare (ritmo per sedute)');
sedute[1] = { ...sed('s2', '2026-10-08', U[1].unita.id, { resoconto: 'fatto altro' }), programma: { assegnazione: as.id, unita: U[1].unita.id, esito: 'non-fatta' } };
ok(!sedutaFatta(sedute[1]) && statoUnita(as, sedute).get(U[1].unita.id).stato === 'da-fare', 'segnata "non fatta" anche con il resoconto: resta da fare');
ok(avanzamento(as, sedute).fatte === 1 && avanzamento(as, sedute).totale === 6, 'avanzamento 1 di 6');
// alla seconda lezione serve subito decision making
const dm = as.moduli.find((m) => m.nome === 'Decision making');
const nuovo = { ...as, moduli: anticipa(as, dm.id, sedute) };
ok(nuovo.moduli.map((m) => m.nome).join('|') === 'Decision making|Problem solving|Emozioni', 'anticipa: decision making diventa il prossimo (problem solving a metà si riprende dopo)');
ok(prossima(nuovo, sedute).unita.titolo === 'Pro e contro', 'e la proposta segue il nuovo ordine');
ok(p.moduli.map((m) => m.nome).join('|') === 'Problem solving|Emozioni|Decision making', 'la biblioteca non cambia');
const salt = { ...as, saltate: [U[1].unita.id] };
ok(prossima(salt, []).unita.titolo === 'Il problema in tre parole' && prossima(salt, [sedute[0]]).unita.titolo === 'Il termometro delle emozioni', 'un\'unità saltata non si propone');
// unità facoltativa
const asf = assegna({ moduli: [{ id: 'm1', nome: 'M', unita: [{ id: 'u1', titolo: 'Fac', facoltativa: true }, { id: 'u2', titolo: 'Obb' }] }] });
ok(prossima(asf, []).unita.titolo === 'Obb' && avanzamento(asf, []).totale === 1, 'le facoltative non si propongono e non contano');
// aggiornamento dalla biblioteca
const pNuovo = JSON.parse(JSON.stringify(p)); pNuovo.modificato = 'v2';
pNuovo.moduli[0].unita[0].titolo = 'Il problema (nuovo titolo)';
pNuovo.moduli.push(nuovoModulo('Comunicazione')); pNuovo.moduli[3].unita.push(nuovaUnita('Ascolto attivo'));
pNuovo.moduli[1].unita.splice(1, 1);
ok(daAggiornare(nuovo, pNuovo) && !daAggiornare(aggiornaDa(nuovo, pNuovo), pNuovo), 'si accorge della versione nuova');
const agg = aggiornaDa(nuovo, pNuovo);
ok(agg.moduli.map((m) => m.nome).join('|') === 'Decision making|Problem solving|Emozioni|Comunicazione', 'aggiornata: resta l\'ordine scelto, il modulo nuovo in fondo');
ok(agg.moduli[1].unita[0].titolo === 'Il problema (nuovo titolo)' && agg.moduli[2].unita.length === 1, 'contenuti nuovi, unità tolte');
ok(statoUnita(agg, sedute).get(U[0].unita.id).stato === 'fatta', 'e quello che era fatto resta fatto');
const piano = pianoDi(as, U[0].unita.id);
ok(piano.startsWith('### Problem solving · Il problema in tre parole') && piano.includes('**Obiettivi:** riconoscere') && piano.includes('- [ ] scenette'), 'il piano della seduta: titolo, obiettivi, attività');
ok(pianoDi(as, as.libere[0].id).includes('Gioco del gomitolo'), 'anche per le attività libere');
ok(nuovoProgramma().moduli.length === 1, 'programma nuovo con un modulo');
// l'esempio del prompt per l'IA si importa davvero
{
  const es = PROMPT_PROGRAMMA.split('ESEMPIO DI OUTPUT')[1].split('DOCUMENTO:')[0];
  const pe = daTesto(es);
  ok(pe.moduli.length === 2 && pe.moduli[0].unita.length === 3 && pe.libere.length === 1, 'l\'esempio del prompt: 2 moduli, 4 unità, 1 attività libera');
  ok(pe.moduli[0].unita[2].facoltativa && pe.moduli[0].unita[0].durata === 60 && pe.descrizione.startsWith('Percorso'), 'con facoltativa, durata e descrizione');
}

// Sequenza libera unità (spezzando i moduli), copia ordine, catalogo A3 leggero e pianoDi A3
{
  const asA3 = assegna(CATALOGO_A3_META, '2026-12-01');
  ok(asA3.catalogo === 'a3' && asA3.programmaId === CATALOGO_A3_META.id, 'assegna A3 conserva catalogo leggero');
  ok(!('sintesiTeorica' in asA3.moduli[0].unita[0]) && !('schede' in asA3.moduli[0].unita[0]), 'assegnazione A3 non copia contenuti statici pesanti');

  // Spezza i moduli portando u-3-1 prima di u-1-2
  let lib = inizializzaOrdineUnita(asA3);
  ok(lib.ordineUnita.length === 17 && lib.ordineUnita[0] === 'u-1-1', 'inizializzaOrdineUnita: 17 unità');
  // Sposta u-3-1 (indice 4: u-1-1, u-1-2, u-2-1, u-2-2, u-3-1) di 3 posizioni indietro -> indice 1
  lib = spostaUnitaLibera(lib, 'u-3-1', -1);
  lib = spostaUnitaLibera(lib, 'u-3-1', -1);
  lib = spostaUnitaLibera(lib, 'u-3-1', -1);
  const ord = unitaInOrdine(lib);
  ok(ord[0].unita.id === 'u-1-1' && ord[1].unita.id === 'u-3-1' && ord[2].unita.id === 'u-1-2', 'sequenza libera spezza i moduli');
  ok(ord[1].modulo.id === 'mod-3' && ord[1].n === 2, 'unità fuori modulo conserva riferimento al suo modulo');

  const sed1 = [{ id: 'sa1', data: '2026-12-01', ora: '15:00', tipo: 'gruppo', programma: { assegnazione: lib.id, unita: 'u-1-1' }, resoconto: 'Fatta' }];
  ok(prossima(lib, sed1).unita.id === 'u-3-1', 'prossima segue ordineUnita');
  ok(prossimeN(lib, sed1, 2).map((x) => x.unita.id).join() === 'u-3-1,u-1-2', 'prossimeN segue ordineUnita');
  ok(avanzamento(lib, sed1).fatte === 1 && avanzamento(lib, sed1).totale === 17, 'avanzamento con ordineUnita');

  // Copia ordine verso un altro gruppo senza ereditare saltate/chiusa
  const libSporco = { ...lib, saltate: ['u-1-2'], chiusa: true };
  const asGruppo2 = assegna(CATALOGO_A3_META, '2026-12-05', { copiaOrdineDa: libSporco });
  ok(asGruppo2.ordineUnita?.slice(0, 3).join() === 'u-1-1,u-3-1,u-1-2', 'copiaOrdine eredita ordineUnita');
  ok(asGruppo2.saltate.length === 0 && !asGruppo2.chiusa, 'copiaOrdine non eredita saltate o chiusa');

  // aggiornaDa conserva ordineUnita e catalogo
  const libAgg = aggiornaDa(lib, CATALOGO_A3_META);
  ok(libAgg.catalogo === 'a3' && libAgg.ordineUnita?.slice(0, 3).join() === 'u-1-1,u-3-1,u-1-2', 'aggiornaDa conserva ordineUnita e catalogo');

  // ripristinaOrdineModuli torna all'ordine per moduli
  const rip = ripristinaOrdineModuli(lib);
  ok(!('ordineUnita' in rip) && unitaInOrdine(rip)[1].unita.id === 'u-1-2', 'ripristinaOrdineModuli rimuove ordineUnita');

  // Helper Drag & Drop a posizione esatta
  const modSpost = spostaModuloAllaPosizione(asA3, 'mod-3', 0);
  ok(modSpost.moduli[0].id === 'mod-3' && modSpost.moduli[1].id === 'mod-1', 'spostaModuloAllaPosizione sposta mod-3 in prima posizione');
  const unNelMod = spostaUnitaNelModulo(asA3, 'mod-3', 'u-3-3', 0);
  ok(unNelMod.moduli[2].unita[0].id === 'u-3-3' && unNelMod.moduli[2].unita[1].id === 'u-3-1', 'spostaUnitaNelModulo riordina nel modulo');
  const unPos = spostaUnitaAllaPosizione(asA3, 'u-4-1', 0);
  ok(unPos.ordineUnita[0] === 'u-4-1' && unPos.ordineUnita[1] === 'u-1-1', 'spostaUnitaAllaPosizione inizializza e sposta u-4-1 in cima');

  // pianoDi arricchito per A3
  const dett = await trovaUnitaA3('u-1-1');
  const pianoA3 = pianoDi(asA3, 'u-1-1', dett.unita);
  ok(pianoA3.includes('**Obiettivi osservabili:**') && pianoA3.includes('**Lavagna SST:**') && pianoA3.includes('**Scaletta 120 min:**') && pianoA3.includes('**Missioni della settimana:**'), 'pianoDi arricchito per A3');

  // giaFatte e fasciaEta / ordineUnita su modello
  let gf = { ...asA3, saltate: ['u-1-1'] };
  gf = alternaGiaFatta(gf, 'u-1-1');
  ok(gf.giaFatte.includes('u-1-1') && !gf.saltate.includes('u-1-1'), 'alternaGiaFatta segna fatta e toglie da saltate');
  ok(statoUnita(gf, []).get('u-1-1').stato === 'fatta' && statoUnita(gf, []).get('u-1-1').giaFatta === true, 'statoUnita riconosce giaFatte');
  ok(prossima(gf, []).unita.id === 'u-1-2' && avanzamento(gf, []).fatte === 1, 'prossima e avanzamento contano giaFatte');
  gf = alternaGiaFatta(gf, 'u-1-1');
  ok(!gf.giaFatte.includes('u-1-1') && statoUnita(gf, []).get('u-1-1').stato === 'da-fare', 'alternaGiaFatta può togliere lo stato');

  const modConFascia = { ...CATALOGO_A3_META, id: 'pmod1113', fasciaEta: '11-13', ordineUnita: ['u-2-1', 'u-1-1'] };
  const asFascia = assegna(modConFascia, '2026-12-07');
  ok(asFascia.fasciaEta === '11-13' && asFascia.ordineUnita[0] === 'u-2-1', 'assegna conserva fasciaEta e ordineUnita dal modello');
}
console.log(`\n${n - f}/${n} superati`);
process.exit(f ? 1 : 0);
