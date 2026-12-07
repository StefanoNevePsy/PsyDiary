// Funzioni pure per stato di seduta A3 (osservazioni V/P/X, risposte alle schede,
// checklist preparatoria, destinatari reali + @gruppo, mescolamento mazzi).
// Nessuna dipendenza Svelte o DOM: testabile in Node.

export const GRUPPO_CONDIVISO = '@gruppo';
const MAX_STORICO_VPX = 40;

export const chiaveScheda = (codice, destinatarioId) =>
  `${codice}::${destinatarioId || GRUPPO_CONDIVISO}`;

export function leggiRisposteScheda(prog, codice, destinatarioId) {
  const chiave = chiaveScheda(codice, destinatarioId);
  return { ...(prog?.schede?.[chiave] || {}) };
}

export function impostaRispostaScheda(prog, codice, destinatarioId, campoId, valore) {
  const base = prog ? { ...prog } : {};
  const schede = { ...(base.schede || {}) };
  const chiave = chiaveScheda(codice, destinatarioId);
  const foglio = { ...(schede[chiave] || {}) };
  if (valore === '' || valore === null || valore === undefined) delete foglio[campoId];
  else foglio[campoId] = String(valore);
  if (Object.keys(foglio).length) schede[chiave] = foglio;
  else delete schede[chiave];
  return { ...base, schede };
}

export function leggiVpx(prog, chiave) {
  const cur = prog?.vpx?.[chiave];
  return {
    v: Number(cur?.v || 0),
    p: Number(cur?.p || 0),
    x: Number(cur?.x || 0),
    storico: Array.isArray(cur?.storico) ? [...cur.storico] : [],
  };
}

export function registraVpx(prog, chiave, tipo) {
  if (!['V', 'P', 'X'].includes(tipo)) return prog || {};
  const base = prog ? { ...prog } : {};
  const vpx = { ...(base.vpx || {}) };
  const cur = leggiVpx(base, chiave);
  const k = tipo.toLowerCase();
  cur[k] += 1;
  cur.storico = [...cur.storico, tipo].slice(-MAX_STORICO_VPX);
  vpx[chiave] = cur;
  return { ...base, vpx };
}

export function annullaUltimoVpx(prog, chiave) {
  const base = prog ? { ...prog } : {};
  const vpx = { ...(base.vpx || {}) };
  const cur = leggiVpx(base, chiave);
  const ultimo = cur.storico.pop();
  if (ultimo) {
    const k = ultimo.toLowerCase();
    cur[k] = Math.max(0, cur[k] - 1);
  }
  vpx[chiave] = cur;
  return { ...base, vpx };
}

export function azzeraVpx(prog, chiave) {
  const base = prog ? { ...prog } : {};
  const vpx = { ...(base.vpx || {}) };
  delete vpx[chiave];
  return { ...base, vpx };
}

export function alternaChecklist(prog, chiave) {
  const base = prog ? { ...prog } : {};
  const checklist = { ...(base.checklist || {}) };
  if (checklist[chiave]) delete checklist[chiave];
  else checklist[chiave] = true;
  return { ...base, checklist };
}

/**
 * Costruisce l'elenco dei destinatari selezionabili per una scheda A4:
 * i membri/alunni reali di PsyDiary (deduplicati), opzionalmente con l'opzione
 * condivisa '@gruppo'.
 */
export function destinatariGruppo(membri = [], nomeGruppo = 'Gruppo', includiCondivisa = true) {
  const visti = new Set();
  const out = [];
  for (const m of membri) {
    if (!m?.id || visti.has(m.id)) continue;
    visti.add(m.id);
    out.push({
      id: m.id,
      nome: m.nome || m.breve || m.id,
      breve: m.breve || m.nome || m.id,
      condiviso: false,
    });
  }
  if (includiCondivisa) {
    out.push({
      id: GRUPPO_CONDIVISO,
      nome: `Lavoro condiviso · ${nomeGruppo}`,
      breve: 'Tutto il gruppo',
      condiviso: true,
    });
  }
  return out;
}

export function mischiaMazzo(lista, rand = Math.random) {
  const arr = [...(lista || [])];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
