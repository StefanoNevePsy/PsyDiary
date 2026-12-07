// Test sui dati, sul loader lazy e sulle funzioni pure A3 (node tools/test-a3.mjs)
import { ID_A3, CATALOGO_A3_META, eCatalogoA3 } from '../src/lib/a3/meta.js';
import { caricaCatalogoA3, caricaLaboratoriA3, trovaUnitaA3 } from '../src/lib/a3/loader.js';
import {
  GRUPPO_CONDIVISO, chiaveScheda, leggiRisposteScheda, impostaRispostaScheda,
  leggiVpx, registraVpx, annullaUltimoVpx, azzeraVpx, alternaChecklist, destinatariGruppo, mischiaMazzo,
} from '../src/lib/a3/sessione.js';
import { escHtml, generaHtmlSchedeA4, generaHtmlLaboratorioA4 } from '../src/lib/a3/stampa.js';
import { leggiArchivioA3, creaModelloA3DaProfilo, applicaProfiloA3SuAssegnazione } from '../src/lib/a3/importa.js';
import { unitaInOrdine, statoUnita, prossima } from '../src/lib/programmi.js';

let n = 0, f = 0;
const ok = (c, m) => { n++; if (!c) { f++; console.log('NO  ' + m); } else console.log('ok  ' + m); };

ok(/^[a-z0-9]{2,40}$/.test(ID_A3), 'ID_A3 valido per il custode');
ok(eCatalogoA3(CATALOGO_A3_META) && eCatalogoA3({ programmaId: ID_A3 }) && !eCatalogoA3({ id: 'p123' }), 'riconoscimento catalogo A3');
ok(CATALOGO_A3_META.moduli.length === 8, 'meta ha 8 moduli');
ok(CATALOGO_A3_META.moduli.reduce((k, m) => k + m.unita.length, 0) === 17, 'meta ha 17 unità');

const cat = await caricaCatalogoA3();
const lab = await caricaLaboratoriA3();
ok(cat.moduli.length === 8 && cat.blocchi.length === 5 && cat.pause.length === 5, 'catalogo caricato: 8 moduli, 5 blocchi, 5 pause');
ok(cat.proposteLaboratorio.length === 38, '38 proposte di laboratorio');
ok(Object.keys(cat.capitoliTeorici).length === 17, '17 capitoli teorici');
ok(lab.moduli.length === 8, '8 laboratori di modulo');

// Corrispondenza 1:1 degli ID tra meta e protocolData
const metaModIds = CATALOGO_A3_META.moduli.map((m) => m.id).join('|');
const fullModIds = cat.moduli.map((m) => m.id).join('|');
ok(metaModIds === fullModIds, 'ID moduli meta === protocolData');

const metaUnIds = CATALOGO_A3_META.moduli.flatMap((m) => m.unita.map((u) => u.id)).join('|');
const fullUnIds = cat.moduli.flatMap((m) => m.unita.map((u) => u.id)).join('|');
ok(metaUnIds === fullUnIds, 'ID unità meta === protocolData');

// Tutti i 7 tipi di attività e tutti i 6 strumenti nei laboratori
const tipi = new Set(lab.moduli.flatMap((m) => m.attivita.map((a) => a.tipo)));
const strumenti = new Set(lab.moduli.flatMap((m) => m.attivita.map((a) => a.strumento).filter(Boolean)));
ok(['scelta', 'confronto', 'ordina_due', 'tessere_costruttore', 'cerchi_bersaglio', 'dado_piste', 'strumento'].every((t) => tipi.has(t)), 'tutti i 7 tipi di attività presenti');
ok(['spettro_profilo', 'mixer_voce', 'trailer_gettoni', 'batteria_energia', 'party_ruoli', 'cassetta_builder'].every((s) => strumenti.has(s)), 'tutti i 6 widget tattili presenti');

const u22 = await trovaUnitaA3('u-2-2');
ok(!!u22 && u22.modulo.id === 'mod-2' && !!u22.teoria && !!u22.laboratorioModulo, 'trovaUnitaA3 risolve unità, teoria e laboratorio');

// Sessione pura: schede, V/P/X, checklist, destinatari
let prog = { assegnazione: 'as1', unita: 'u-1-1' };
prog = impostaRispostaScheda(prog, 'S01', 'r1', 'c1', 'Minecraft');
ok(chiaveScheda('S01', 'r1') === 'S01::r1' && leggiRisposteScheda(prog, 'S01', 'r1').c1 === 'Minecraft', 'risposte schede per partecipante reale');
prog = impostaRispostaScheda(prog, 'S01', GRUPPO_CONDIVISO, 'c1', 'Patto d\'aula');
ok(leggiRisposteScheda(prog, 'S01', GRUPPO_CONDIVISO).c1 === 'Patto d\'aula' && leggiRisposteScheda(prog, 'S01', 'r1').c1 === 'Minecraft', 'risposte condivise @gruppo separate dal singolo');
prog = impostaRispostaScheda(prog, 'S01', 'r1', 'c1', '');
ok(!leggiRisposteScheda(prog, 'S01', 'r1').c1 && !prog.schede['S01::r1'], 'rimozione campo vuoto pulisce la mappa');

prog = registraVpx(prog, 'u-1-1', 'V');
prog = registraVpx(prog, 'u-1-1', 'P');
prog = registraVpx(prog, 'u-1-1', 'X');
ok(leggiVpx(prog, 'u-1-1').v === 1 && leggiVpx(prog, 'u-1-1').p === 1 && leggiVpx(prog, 'u-1-1').x === 1, 'conteggio V/P/X');
prog = annullaUltimoVpx(prog, 'u-1-1');
ok(leggiVpx(prog, 'u-1-1').x === 0 && leggiVpx(prog, 'u-1-1').storico.length === 2, 'annulla ultimo V/P/X');
prog = azzeraVpx(prog, 'u-1-1');
ok(leggiVpx(prog, 'u-1-1').v === 0 && leggiVpx(prog, 'u-1-1').p === 0, 'azzera V/P/X');

prog = alternaChecklist(prog, 'mat-1');
ok(prog.checklist['mat-1'] === true, 'checklist attivata');
prog = alternaChecklist(prog, 'mat-1');
ok(!prog.checklist['mat-1'], 'checklist disattivata');

const dests = destinatariGruppo([{ id: 'r1', nome: 'Luca M.' }, { id: 'r1', nome: 'Luca M.' }, { id: 'r2', nome: 'Sara B.' }], 'Gruppo A');
ok(dests.length === 3 && dests[2].id === '@gruppo', 'destinatari reali deduplicati + @gruppo');
ok(mischiaMazzo([1, 2, 3, 4], () => 0).length === 4, 'mischiaMazzo mantiene la lunghezza');

// Escaping HTML stampa A4
ok(escHtml('<script>alert("x")</script>') === '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;', 'escaping HTML rigoroso');
const scheda = u22.unita.schede[0];
const htmlScheda = generaHtmlSchedeA4({ scheda, gruppoNome: '<Gruppo>', data: '2026-12-06', destinatari: [{ id: 'r1', nome: 'Luca <test>' }], rispostePerDestinatario: { r1: { [scheda.campi[0].id]: '<b>ciao</b>' } }, vuota: false });
ok(htmlScheda.includes('&lt;Gruppo&gt;') && htmlScheda.includes('&lt;b&gt;ciao&lt;/b&gt;') && !htmlScheda.includes('<b>ciao</b>'), 'generaHtmlSchedeA4 escapa gruppo e risposte');
const htmlLab = generaHtmlLaboratorioA4({ lab: u22.laboratorioModulo, mostraImmagini: true });
ok(htmlLab.includes('<!doctype html>') && htmlLab.includes('print-cards'), 'generaHtmlLaboratorioA4 valido');

// Importatore Archivio_Protocollo_A3.json (modelli per fascia + gruppi reali)
const fintoJson = JSON.stringify({
  state: {
    gruppi: [
      {
        id: 'mod-11-13',
        nome: 'Standard Medie',
        fascia: '11-13',
        ordineModuliIds: ['mod-2', 'mod-1'],
        ordineUnitaIds: [],
        statoUnita: {},
        partecipanti: [{ id: 'p1', nome: 'Nome da ignorare' }],
      },
      {
        id: 'grp-reale-1',
        nome: 'Gruppo Martedì',
        fascia: '14-16',
        ordineModuliIds: ['mod-1', 'mod-2', 'mod-3'],
        ordineUnitaIds: ['u-1-1', 'u-3-1', 'u-1-2'],
        statoUnita: { 'u-1-1': 'completata', 'u-3-1': 'opzionale', 'u-1-2': 'in_corso' },
      },
    ],
  },
});
const profili = leggiArchivioA3(fintoJson);
ok(profili.length === 2, 'leggiArchivioA3 estrae i 2 profili anche dentro { state }');
ok(!profili[0].usaSequenzaLibera && profili[0].ordineModuliIds[0] === 'mod-2', 'profilo 1 conserva ordine moduli senza sequenza libera');
ok(profili[1].usaSequenzaLibera && profili[1].ordineUnitaIds[1] === 'u-3-1', 'profilo 2 rileva sequenza libera che spezza i moduli');
ok(profili[1].giaFatte.join() === 'u-1-1' && profili[1].inCorso.join() === 'u-1-2' && profili[1].saltate.join() === 'u-3-1', 'stati completata/in_corso/opzionale mappati in giaFatte/inCorso/saltate');

const modello = creaModelloA3DaProfilo(profili[0]);
ok(/^[a-z0-9]{2,40}$/.test(modello.id) && modello.catalogo === 'a3' && modello.fasciaEta === '11-13' && modello.moduli[0].id === 'mod-2', 'creaModelloA3DaProfilo genera modello leggero valido');

const asImportata = applicaProfiloA3SuAssegnazione(null, profili[1], '2026-12-07');
ok(asImportata.fasciaEta === '14-16' && unitaInOrdine(asImportata)[1].unita.id === 'u-3-1', 'applicaProfiloA3SuAssegnazione imposta sequenza libera e fascia');
ok(statoUnita(asImportata, []).get('u-1-1').stato === 'fatta' && statoUnita(asImportata, []).get('u-1-2').stato === 'in-corso' && prossima(asImportata, []).unita.id === 'u-1-2', 'applicaProfiloA3SuAssegnazione imposta giaFatte/inCorso/saltate e calcola prossima giusta');

console.log(`\n${n - f}/${n} superati`);
process.exit(f ? 1 : 0);
