// Importazione pura e locale dal file Archivio_Protocollo_A3.json di Taccuino A3.
// Estrae i profili (modelli per fascia d'età e gruppi reali) con ordine moduli,
// sequenza libera ordineUnitaIds e stato unità (completata / opzionale), ignorando
// intenzionalmente eventuali elenchi di partecipanti fittizi o orari separati.
import { CATALOGO_A3_META } from './meta.js';
import { assegna, copiaOrdine, nuovoProgramma } from '../programmi.js';

const FASCE_VALIDE = new Set(['tutte', '11-13', '14-16']);

function moduliLeggeriDaMeta() {
  return CATALOGO_A3_META.moduli.map((m) => ({
    id: m.id,
    codice: m.codice,
    nome: m.nome,
    coloreCategoria: m.coloreCategoria,
    immagine: null,
    unita: (m.unita || []).map((u) => ({
      id: u.id,
      codice: u.codice,
      titolo: u.titolo,
      obiettivi: u.obiettivi,
      durata: u.durata ?? 120,
      facoltativa: false,
    })),
  }));
}

function mappaCatalogo() {
  const modMap = new Map(CATALOGO_A3_META.moduli.map((m) => [m.id, m]));
  const unitaSet = new Set(CATALOGO_A3_META.moduli.flatMap((m) => m.unita.map((u) => u.id)));
  const ordineModuliStd = CATALOGO_A3_META.moduli.map((m) => m.id);
  const ordineUnitaStd = CATALOGO_A3_META.moduli.flatMap((m) => m.unita.map((u) => u.id));
  return { modMap, unitaSet, ordineModuliStd, ordineUnitaStd };
}

function normalizzaOrdineModuli(rawIds, { modMap, ordineModuliStd }) {
  const validi = [];
  const visti = new Set();
  for (const id of Array.isArray(rawIds) ? rawIds : []) {
    if (modMap.has(id) && !visti.has(id)) { validi.push(id); visti.add(id); }
  }
  for (const id of ordineModuliStd) if (!visti.has(id)) validi.push(id);
  return validi;
}

function normalizzaOrdineUnita(rawIds, ordineModuliIds, { modMap, unitaSet }) {
  const daModuli = ordineModuliIds.flatMap((mid) => (modMap.get(mid)?.unita || []).map((u) => u.id));
  if (!Array.isArray(rawIds) || !rawIds.length) return daModuli;
  const validi = [];
  const visti = new Set();
  for (const id of rawIds) {
    if (unitaSet.has(id) && !visti.has(id)) { validi.push(id); visti.add(id); }
  }
  for (const id of daModuli) if (!visti.has(id)) validi.push(id);
  return validi;
}

/**
 * Analizza il contenuto JSON di Archivio_Protocollo_A3.json (supportando i vari
 * involucri di Zustand/Drive: { gruppi }, { state: { gruppi } }, ecc.).
 */
export function leggiArchivioA3(input) {
  let obj = input;
  if (typeof input === 'string') {
    try { obj = JSON.parse(input); } catch (_e) { throw new Error('Il file selezionato non è un JSON valido.'); }
  }
  if (!obj || typeof obj !== 'object') throw new Error('Struttura del file non riconosciuta.');
  const rawGruppi = obj.gruppi || obj.state?.gruppi || obj.stato?.gruppi || obj.dati?.gruppi;
  if (!Array.isArray(rawGruppi)) throw new Error('Nel file non è presente l’elenco gruppi di Taccuino A3.');

  const cat = mappaCatalogo();
  return rawGruppi
    .filter((g) => g && typeof g === 'object')
    .map((g, idx) => {
      const ordineModuliIds = normalizzaOrdineModuli(g.ordineModuliIds, cat);
      const ordineUnitaIds = normalizzaOrdineUnita(g.ordineUnitaIds, ordineModuliIds, cat);
      const ordineDaModuli = ordineModuliIds.flatMap((mid) => (cat.modMap.get(mid)?.unita || []).map((u) => u.id));
      const usaSequenzaLibera =
        Array.isArray(g.ordineUnitaIds) &&
        g.ordineUnitaIds.length > 0 &&
        ordineUnitaIds.join(',') !== ordineDaModuli.join(',');

      const stato = g.statoUnita && typeof g.statoUnita === 'object' ? g.statoUnita : {};
      const giaFatte = [];
      const inCorso = [];
      const saltate = [];
      for (const uid of ordineUnitaIds) {
        if (stato[uid] === 'completata') giaFatte.push(uid);
        else if (stato[uid] === 'in_corso') inCorso.push(uid);
        else if (stato[uid] === 'opzionale') saltate.push(uid);
      }
      const fattaSet = new Set(giaFatte);
      const saltataSet = new Set(saltate);
      const prossimaId = inCorso[0] || ordineUnitaIds.find((uid) => !fattaSet.has(uid) && !saltataSet.has(uid)) || null;

      return {
        id: String(g.id || `a3-${idx + 1}`),
        nome: String(g.nome || `Gruppo A3 ${idx + 1}`).trim(),
        fascia: FASCE_VALIDE.has(g.fascia) ? g.fascia : 'tutte',
        ordineModuliIds,
        ordineUnitaIds,
        usaSequenzaLibera,
        giaFatte,
        inCorso,
        saltate,
        prossimaId,
      };
    });
}

function ordinaModuliDaIds(ordineModuliIds) {
  const mappa = new Map(moduliLeggeriDaMeta().map((m) => [m.id, m]));
  return ordineModuliIds.map((id) => mappa.get(id)).filter(Boolean);
}

/**
 * Crea un modello riutilizzabile in biblioteca (`dati.programmi`) da un profilo A3
 * (es. i due programmi standard per fascia 11–13 e 14–16), mantenendo leggero il payload.
 */
export function creaModelloA3DaProfilo(profilo, nomePersonalizzato = '') {
  const fasciaTit = profilo.fascia && profilo.fascia !== 'tutte' ? ` (${profilo.fascia} anni)` : '';
  const nome = (nomePersonalizzato || `${profilo.nome || 'Protocollo A3'}${fasciaTit}`).trim();
  const moduli = ordinaModuliDaIds(profilo.ordineModuliIds);
  const p = nuovoProgramma({
    nome,
    catalogo: 'a3',
    fasciaEta: profilo.fascia || 'tutte',
    descrizione: `Modello importato da Taccuino A3 (${profilo.fascia === 'tutte' ? 'tutte le età' : profilo.fascia + ' anni'}).`,
    destinatari: ['gruppo', 'classe', 'individuale'],
    moduli,
    libere: [],
  });
  if (profilo.usaSequenzaLibera) {
    p.ordineUnita = [...profilo.ordineUnitaIds];
  }
  return p;
}

/**
 * Crea o aggiorna l'assegnazione A3 di un gruppo reale di PsyDiary applicando
 * l'ordine moduli/unità e (facoltativamente) le unità già completate/saltate.
 */
export function applicaProfiloA3SuAssegnazione(esistente, profilo, dal, { importaAvanzamento = true, programmaId = CATALOGO_A3_META.id } = {}) {
  const sorgente = {
    moduli: ordinaModuliDaIds(profilo.ordineModuliIds),
    ...(profilo.usaSequenzaLibera ? { ordineUnita: [...profilo.ordineUnitaIds] } : {}),
  };
  let base = esistente
    ? copiaOrdine({ ...esistente }, sorgente)
    : assegna({ ...CATALOGO_A3_META, id: programmaId, fasciaEta: profilo.fascia || 'tutte' }, dal, { copiaOrdineDa: sorgente });

  if (profilo.fascia && profilo.fascia !== 'tutte') {
    base = { ...base, fasciaEta: profilo.fascia };
  }
  if (importaAvanzamento) {
    base = {
      ...base,
      giaFatte: [...profilo.giaFatte],
      inCorso: [...(profilo.inCorso || [])],
      saltate: [...profilo.saltate],
    };
  }
  return base;
}
