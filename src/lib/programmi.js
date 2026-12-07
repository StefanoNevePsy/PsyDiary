// Programmi e protocolli di intervento. Funzioni pure (testate in
// tools/test-programmi.mjs): niente stato dell'app, niente rete.
//
// Programma (biblioteca):
//   { id, nome, descrizione, destinatari: ['gruppo','classe','individuale'],
//     moduli: [{ id, nome, immagine, unita: [{ id, titolo, obiettivi, attivita, durata, facoltativa }] }],
//     libere: [{ id, titolo, attivita, durata }] }          ← menù di attività libere
// Assegnazione (dentro il gruppo, la classe o il paziente, in .programmi):
//   { id, programmaId, catalogo?, nome, dal, versione, moduli, libere,
//     ordineUnita?: [idUnità], inCorso?: [idUnità], giaFatte?: [idUnità], saltate: [idUnità], chiusa }
//   È una COPIA del programma: l'ordine dei moduli e delle unità si cambia qui,
//   per quel gruppo, senza toccare la biblioteca né gli altri. Se è presente
//   ordineUnita, le unità possono essere riordinate liberamente anche spezzando i moduli.
// Seduta collegata: seduta.programma = { assegnazione, unita, libera?, esito?, vpx?, schede?, checklist?, noteA3? }
//   esito: 'fatta' | 'in-corso' | 'non-fatta' (scelto a mano); senza esito è fatta quando
//   ha il resoconto.
// Il ritmo è per sedute: la prossima unità è la prima non ancora fatta né già
// prevista in un'altra seduta; un annullamento non consuma niente.

const id = (p) => p + Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => (b % 36).toString(36)).join('');
export const nuovoId = id;

export const DESTINATARI = { gruppo: 'Gruppi terapeutici', classe: 'Classi', individuale: 'Individuale' };

export function nuovoProgramma(campi = {}) {
  return { id: id('p'), nome: 'Nuovo programma', descrizione: '', destinatari: ['gruppo', 'classe'], moduli: [nuovoModulo()], libere: [], ...campi };
}
export const nuovoModulo = (nome = '') => ({ id: id('m'), nome, immagine: null, unita: [] });
export const nuovaUnita = (titolo = '') => ({ id: id('u'), titolo, obiettivi: '', attivita: '', durata: null, facoltativa: false });
export const nuovaLibera = (titolo = '') => ({ id: id('l'), titolo, attivita: '', durata: null });

/** Il programma adatto a un soggetto? tipo: 'gruppo' | 'classe' | 'individuale' */
export const adatto = (p, tipo) => !p.destinatari?.length || p.destinatari.includes(tipo);

// ---------------------------------------------------------------------------
// Assegnazione
const copia = (x) => JSON.parse(JSON.stringify(x));
const moduloLeggero = (m) => ({
  id: m.id,
  ...(m.codice ? { codice: m.codice } : {}),
  nome: m.nome,
  ...(m.coloreCategoria ? { coloreCategoria: m.coloreCategoria } : {}),
  immagine: m.immagine || null,
  unita: (m.unita || []).map((u) => ({
    id: u.id,
    ...(u.codice ? { codice: u.codice } : {}),
    titolo: u.titolo,
    ...(u.obiettivi ? { obiettivi: u.obiettivi } : {}),
    durata: u.durata ?? null,
    facoltativa: !!u.facoltativa,
  })),
});

export function assegna(p, dal, opz = {}) {
  const moduli = p.catalogo ? (p.moduli || []).map(moduloLeggero) : copia(p.moduli || []);
  const as = {
    id: id('as'),
    programmaId: p.id,
    ...(p.catalogo ? { catalogo: p.catalogo } : {}),
    ...(p.fasciaEta ? { fasciaEta: p.fasciaEta } : {}),
    nome: p.nome,
    dal: dal || null,
    versione: p.modificato || null,
    moduli,
    libere: copia(p.libere || []),
    ...(Array.isArray(p.ordineUnita) && p.ordineUnita.length ? { ordineUnita: [...p.ordineUnita] } : {}),
    saltate: [],
    chiusa: false,
  };
  return opz.copiaOrdineDa ? copiaOrdine(as, opz.copiaOrdineDa) : as;
}

/**
 * Copia l'ordine di moduli, unità e (se presente) la sequenza libera ordineUnita
 * da un'altra assegnazione dello stesso programma, senza copiare saltate/chiusa/stati.
 */
export function copiaOrdine(dest, sorgente) {
  if (!sorgente) return dest;
  const modDest = new Map((dest.moduli || []).map((m) => [m.id, m]));
  const moduli = [];
  for (const ms of sorgente.moduli || []) {
    const md = modDest.get(ms.id);
    if (!md) continue;
    modDest.delete(ms.id);
    const unDest = new Map((md.unita || []).map((u) => [u.id, u]));
    const unita = [];
    for (const us of ms.unita || []) {
      const ud = unDest.get(us.id);
      if (ud) { unita.push(ud); unDest.delete(us.id); }
    }
    for (const ud of unDest.values()) unita.push(ud);
    moduli.push({ ...md, unita });
  }
  for (const md of modDest.values()) moduli.push(md);

  const tuttiIds = new Set(moduli.flatMap((m) => (m.unita || []).map((u) => u.id)));
  if (Array.isArray(sorgente.ordineUnita) && sorgente.ordineUnita.length) {
    const ordineUnita = [];
    const visti = new Set();
    for (const uid of sorgente.ordineUnita) {
      if (tuttiIds.has(uid) && !visti.has(uid)) { ordineUnita.push(uid); visti.add(uid); }
    }
    for (const uid of tuttiIds) if (!visti.has(uid)) ordineUnita.push(uid);
    return { ...dest, moduli, ordineUnita };
  }
  const { ordineUnita: _rimosso, ...resto } = dest;
  return { ...resto, moduli };
}

/** Le unità nell'ordine dell'assegnazione: [{ modulo, unita, n }] (n da 1). */
export function unitaInOrdine(as) {
  const naturali = [];
  const perId = new Map();
  for (const m of as.moduli || []) {
    for (const u of m.unita || []) {
      const item = { modulo: m, unita: u };
      naturali.push(item);
      perId.set(u.id, item);
    }
  }
  if (!Array.isArray(as.ordineUnita) || !as.ordineUnita.length) {
    return naturali.map((x, i) => ({ ...x, n: i + 1 }));
  }
  const out = [];
  const visti = new Set();
  for (const uid of as.ordineUnita) {
    const item = perId.get(uid);
    if (item && !visti.has(uid)) {
      visti.add(uid);
      out.push({ ...item, n: out.length + 1 });
    }
  }
  for (const item of naturali) {
    if (!visti.has(item.unita.id)) {
      visti.add(item.unita.id);
      out.push({ ...item, n: out.length + 1 });
    }
  }
  return out;
}

/** Attiva (o riallinea) la sequenza libera delle unità per l'assegnazione. */
export function inizializzaOrdineUnita(as) {
  return { ...as, ordineUnita: unitaInOrdine(as).map((x) => x.unita.id) };
}

/** Sposta un'unità nella sequenza libera (anche scavalcando i confini di modulo). */
export function spostaUnitaLibera(as, uid, verso) {
  const base = Array.isArray(as.ordineUnita) && as.ordineUnita.length ? as.ordineUnita : unitaInOrdine(as).map((x) => x.unita.id);
  const lista = [...base];
  const i = lista.indexOf(uid);
  if (i < 0) return as;
  const next = sposta(lista, i, verso);
  return { ...as, ordineUnita: next };
}

/** Sposta un elemento di una lista da indice `da` a indice `a` (clamped). */
function spostaIndice(lista, da, a) {
  if (!Array.isArray(lista) || da < 0 || da >= lista.length) return lista;
  const dest = Math.max(0, Math.min(lista.length - 1, a));
  if (da === dest) return lista;
  const copiaLista = [...lista];
  const [elem] = copiaLista.splice(da, 1);
  copiaLista.splice(dest, 0, elem);
  return copiaLista;
}

/** Sposta il modulo `idModulo` alla posizione `nuovoIndice` in `as.moduli`. */
export function spostaModuloAllaPosizione(as, idModulo, nuovoIndice) {
  const lista = as.moduli || [];
  const i = lista.findIndex((m) => m.id === idModulo);
  if (i < 0) return as;
  return { ...as, moduli: spostaIndice(lista, i, nuovoIndice) };
}

/** Sposta l'unità `uid` alla posizione `nuovoIndice` nella sequenza libera `ordineUnita`. */
export function spostaUnitaAllaPosizione(as, uid, nuovoIndice) {
  const base = Array.isArray(as.ordineUnita) && as.ordineUnita.length ? as.ordineUnita : unitaInOrdine(as).map((x) => x.unita.id);
  const i = base.indexOf(uid);
  if (i < 0) return as;
  return { ...as, ordineUnita: spostaIndice(base, i, nuovoIndice) };
}

/** Sposta l'unità `uid` alla posizione `nuovoIndice` dentro il modulo `idModulo`. */
export function spostaUnitaNelModulo(as, idModulo, uid, nuovoIndice) {
  const moduli = (as.moduli || []).map((m) => {
    if (m.id !== idModulo) return m;
    const unita = m.unita || [];
    const i = unita.findIndex((u) => u.id === uid);
    if (i < 0) return m;
    return { ...m, unita: spostaIndice(unita, i, nuovoIndice) };
  });
  return { ...as, moduli };
}

/** Torna all'ordine raggruppato per moduli rimuovendo la sequenza libera. */
export function ripristinaOrdineModuli(as) {
  const { ordineUnita: _rimosso, ...resto } = as;
  return resto;
}
const scritto = (t) => !!(t && String(t).replace(/[\s#>*_\-[\]x]/gi, '').length);
/** La seduta conta come "fatta" per la sua unità? */
export function sedutaFatta(s) {
  if (!s?.programma || s.annullata) return false;
  if (s.programma.esito === 'fatta') return true;
  if (s.programma.esito === 'non-fatta' || s.programma.esito === 'in-corso') return false;
  return scritto(s.resoconto);
}
/**
 * Lo stato di ogni unità: Map(idUnità → { stato, sedute, fatte, previste, inCorsoSedute, giaFatta, inCorsoManuale }).
 * stato: 'fatta' | 'in-corso' | 'prevista' (in una seduta, non ancora fatta) | 'saltata' | 'da-fare'
 */
export function statoUnita(as, sedute) {
  const mie = (sedute || []).filter((s) => s.programma?.assegnazione === as.id && !s.programma.libera && !s.annullata);
  const giaFatteSet = new Set(as.giaFatte || []);
  const inCorsoSet = new Set(as.inCorso || []);
  const out = new Map();
  for (const { unita } of unitaInOrdine(as)) {
    const sue = mie.filter((s) => s.programma.unita === unita.id).sort((a, b) => (a.data + (a.ora || '')).localeCompare(b.data + (b.ora || '')));
    const fatte = sue.filter(sedutaFatta);
    const giaFatta = !fatte.length && giaFatteSet.has(unita.id);
    const inCorsoSedute = sue.filter((s) => s.programma.esito === 'in-corso');
    const inCorsoManuale = inCorsoSet.has(unita.id);
    const previste = sue.filter((s) => !sedutaFatta(s) && s.programma.esito !== 'non-fatta' && s.programma.esito !== 'in-corso');
    const stato = fatte.length || giaFatta
      ? 'fatta'
      : (inCorsoManuale || inCorsoSedute.length)
        ? 'in-corso'
        : previste.length
          ? 'prevista'
          : (as.saltate || []).includes(unita.id)
            ? 'saltata'
            : 'da-fare';
    out.set(unita.id, { stato, sedute: sue, fatte, previste, inCorsoSedute, giaFatta, inCorsoManuale });
  }
  return out;
}

/** Segna o toglie un'unità come già completata prima dell'uso di PsyDiary (rimuovendola da saltate e inCorso). */
export function alternaGiaFatta(as, uid) {
  const cur = new Set(as.giaFatte || []);
  if (cur.has(uid)) {
    cur.delete(uid);
    return { ...as, giaFatte: [...cur] };
  }
  cur.add(uid);
  return {
    ...as,
    giaFatte: [...cur],
    inCorso: (as.inCorso || []).filter((k) => k !== uid),
    saltate: (as.saltate || []).filter((k) => k !== uid),
  };
}

/** Segna o toglie manualmente un'unità come "in corso" (può valere per più unità contemporaneamente). */
export function alternaInCorso(as, uid) {
  const cur = new Set(as.inCorso || []);
  if (cur.has(uid)) {
    cur.delete(uid);
    return { ...as, inCorso: [...cur] };
  }
  cur.add(uid);
  return {
    ...as,
    inCorso: [...cur],
    giaFatte: (as.giaFatte || []).filter((k) => k !== uid),
    saltate: (as.saltate || []).filter((k) => k !== uid),
  };
}
/**
 * La prossima unità da proporre in una seduta (o null a programma finito).
 * Preferisce un'unità attualmente "in-corso" non già prevista in un'altra seduta;
 * altrimenti la prima unità non facoltativa "da-fare".
 * Non conta la seduta stessa (per poter proporre di nuovo dopo "Togli"/"Annulla").
 */
export function prossima(as, sedute, sedutaId = null) {
  const altre = (sedute || []).filter((s) => s.id !== sedutaId);
  const st = statoUnita(as, altre);
  const ordinate = unitaInOrdine(as);
  return (
    ordinate.find(({ unita }) => !unita.facoltativa && st.get(unita.id).stato === 'in-corso' && !st.get(unita.id).previste.length) ||
    ordinate.find(({ unita }) => !unita.facoltativa && st.get(unita.id).stato === 'da-fare') ||
    null
  );
}
/** Le prossime n unità da fare, in ordine (prima quelle già "in-corso" senza seduta futura prevista, poi "da-fare"). */
export function prossimeN(as, sedute, n) {
  const st = statoUnita(as, sedute);
  const ordinate = unitaInOrdine(as).filter(({ unita }) => !unita.facoltativa);
  const inCorso = ordinate.filter(({ unita }) => st.get(unita.id).stato === 'in-corso' && !st.get(unita.id).previste.length);
  const daFare = ordinate.filter(({ unita }) => st.get(unita.id).stato === 'da-fare');
  return [...inCorso, ...daFare].slice(0, n);
}
export function avanzamento(as, sedute) {
  const st = statoUnita(as, sedute);
  const tutte = unitaInOrdine(as).filter(({ unita }) => !unita.facoltativa);
  return {
    fatte: tutte.filter(({ unita }) => st.get(unita.id).stato === 'fatta').length,
    inCorso: tutte.filter(({ unita }) => st.get(unita.id).stato === 'in-corso').length,
    totale: tutte.length,
  };
}
export function percorsoConcluso(as, sedute, soggettoArchiviato = false) {
  const av = avanzamento(as, sedute);
  return Boolean(as?.chiusa || soggettoArchiviato || (av.totale > 0 && av.fatte >= av.totale));
}
export function trova(as, uid) {
  for (const m of as.moduli || []) for (const u of m.unita || []) if (u.id === uid) return { modulo: m, unita: u };
  const l = (as.libere || []).find((x) => x.id === uid);
  return l ? { modulo: null, unita: l, libera: true } : null;
}

/** Sposta un modulo (o un'unità dentro il suo modulo) di una posizione. */
export function sposta(lista, i, verso) {
  const j = i + verso;
  if (j < 0 || j >= lista.length) return lista;
  const l = [...lista];
  [l[i], l[j]] = [l[j], l[i]];
  return l;
}
/**
 * "Anticipa": il modulo diventa il prossimo da fare, cioè va subito prima del
 * primo modulo non ancora concluso (anche se a metà: si riprende dopo).
 */
export function anticipa(as, idModulo, sedute) {
  const st = statoUnita(as, sedute);
  const concluso = (m) => (m.unita || []).every((u) => u.facoltativa || ['fatta', 'saltata'].includes(st.get(u.id)?.stato));
  const m = (as.moduli || []).find((x) => x.id === idModulo);
  if (!m) return as.moduli;
  const l = as.moduli.filter((x) => x.id !== idModulo);
  let k = l.findIndex((x) => !concluso(x));
  if (k < 0) k = l.length;
  l.splice(k, 0, m);
  return l;
}

/**
 * Aggiorna la copia di un'assegnazione con la versione nuova della biblioteca:
 * resta l'ordine scelto per quel gruppo, i contenuti diventano quelli nuovi,
 * i moduli e le unità nuove si aggiungono in fondo (al loro posto nel modulo).
 */
export function aggiornaDa(as, p) {
  const nuovi = new Map((p.moduli || []).map((m) => [m.id, m]));
  const moduli = [];
  const clonaMod = (m) => (p.catalogo || as.catalogo ? moduloLeggero(m) : copia(m));
  const clonaUn = (u) => (p.catalogo || as.catalogo ? moduloLeggero({ unita: [u] }).unita[0] : copia(u));
  for (const m of as.moduli || []) {
    const n = nuovi.get(m.id);
    if (!n) continue;
    const un = new Map((n.unita || []).map((u) => [u.id, u]));
    const unita = (m.unita || []).filter((u) => un.has(u.id)).map((u) => clonaUn(un.get(u.id)));
    for (const u of n.unita || []) if (!unita.some((x) => x.id === u.id)) unita.push(clonaUn(u));
    moduli.push({ ...clonaMod(n), unita });
    nuovi.delete(m.id);
  }
  for (const n of nuovi.values()) moduli.push(clonaMod(n));
  const aggiornata = {
    ...as,
    ...(p.catalogo ? { catalogo: p.catalogo } : {}),
    nome: p.nome,
    versione: p.modificato || null,
    moduli,
    libere: copia(p.libere || []),
  };
  if (Array.isArray(as.ordineUnita) && as.ordineUnita.length) {
    const validi = new Set(moduli.flatMap((m) => (m.unita || []).map((u) => u.id)));
    const ordineUnita = as.ordineUnita.filter((uid) => validi.has(uid));
    for (const uid of validi) if (!ordineUnita.includes(uid)) ordineUnita.push(uid);
    aggiornata.ordineUnita = ordineUnita;
  }
  return aggiornata;
}
export const daAggiornare = (as, p) => !!p && !!p.modificato && p.modificato !== as.versione;

/** Titolo sintetico (una sola riga) da mettere nell'argomento della seduta quando si clicca "Usa". */
export function titoloUnitaPiano(as, uid) {
  const t = trova(as, uid);
  if (!t) return '';
  const { unita } = t;
  if (!t.libera && unita.codice) return `${unita.codice} · ${unita.titolo || 'Attività'}`;
  return unita.titolo || 'Attività';
}

/**
 * Rimuove dall'argomento le righe che corrispondono ai titoli inseriti da "Usa"
 * (o vecchi titoli `### ...`), preservando eventuali note libere dell'operatore.
 */
export function rimuoviTestoUnita(argomento, candidati) {
  const base = String(argomento || '');
  if (!base.trim()) return '';
  const lista = (Array.isArray(candidati) ? candidati : [candidati])
    .map((x) => String(x || '').trim())
    .filter(Boolean);
  if (!lista.length) return base;
  const setEsatti = new Set(lista);
  const righeFiltrate = base
    .split(/\r?\n/)
    .filter((riga) => {
      const t = riga.trim();
      if (!t) return true;
      if (setEsatti.has(t)) return false;
      const senzaPrefisso = t.replace(/^###\s+/, '').trim();
      if (t.startsWith('### ') && setEsatti.has(senzaPrefisso)) return false;
      return true;
    });
  return righeFiltrate.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

/** Il testo da mettere nel piano della seduta per un'unità (o attività libera). */
export function pianoDi(as, uid, unitaA3 = null) {
  const t = trova(as, uid);
  if (!t) return '';
  const { modulo, unita } = t;
  const titolo = `### ${modulo?.nome ? modulo.nome + ' · ' : ''}${unita.titolo || 'Attività'}`;
  const parti = [titolo];
  if (unitaA3) {
    if (unitaA3.obiettiviOsservabili?.length) {
      parti.push('', '**Obiettivi osservabili:**', ...unitaA3.obiettiviOsservabili.map((o) => `- ${o}`));
    }
    if (unitaA3.lavagnaSST?.titolo) {
      parti.push('', `**Lavagna SST:** ${unitaA3.lavagnaSST.titolo}`);
      for (const p of (unitaA3.lavagnaSST.passiChiave || []).slice(0, 4)) parti.push(`- ${p}`);
    }
    parti.push(
      '',
      '**Scaletta 120 min:**',
      '- [ ] 00–25 min · Accoglienza & Check-in energetico',
      '- [ ] 25–55 min · Lavagna SST & Modellamento A/B',
      '- [ ] 55–65 min · Pausa strutturata / sensoriale',
      '- [ ] 65–110 min · Laboratorio esperienziale & Schede',
      '- [ ] 110–120 min · Debriefing & Missione su 3 livelli'
    );
    if (unitaA3.missioni) {
      parti.push(
        '',
        '**Missioni della settimana:**',
        `- L1 Osservare: ${unitaA3.missioni.osservare}`,
        `- L2 Con supporto: ${unitaA3.missioni.provareConSupporto}`,
        `- L3 In autonomia: ${unitaA3.missioni.sperimentareInSicurezza}`
      );
    }
    return parti.join('\n');
  }
  if (unita.obiettivi) parti.push('', '**Obiettivi:** ' + unita.obiettivi.trim());
  if (unita.attivita) parti.push('', unita.attivita.trim());
  return parti.join('\n');
}

// ---------------------------------------------------------------------------
/**
 * Un programma da un documento incollato:
 *   # Modulo            → un modulo
 *   ## Incontro         → un'unità del modulo (il testo sotto è l'attività)
 *   Obiettivi: …        → gli obiettivi dell'unità
 *   # Attività libere   → le ## sotto diventano il menù di attività libere
 * Senza "#" ma con "##": un solo modulo. Il testo prima del primo titolo è la descrizione.
 */
export function daTesto(testo, nome = '') {
  const p = nuovoProgramma({ nome: nome || 'Programma importato', moduli: [], libere: [] });
  let modulo = null, unita = null, libere = false;
  const descr = [];
  const chiudi = () => { if (unita) { unita.attivita = unita.attivita.replace(/^\n+|\n+$/g, ''); unita = null; } };
  for (const riga of String(testo || '').split(/\r?\n/)) {
    let m;
    if ((m = /^#\s+(.+)$/.exec(riga))) {
      chiudi();
      libere = /^attività\s+libere|^attivita\s+libere|^menù|^menu/i.test(m[1].trim());
      if (!libere) { modulo = nuovoModulo(m[1].trim()); p.moduli.push(modulo); }
    } else if ((m = /^##\s+(.+)$/.exec(riga))) {
      chiudi();
      if (libere) { unita = nuovaLibera(m[1].trim()); p.libere.push(unita); }
      else {
        if (!modulo) { modulo = nuovoModulo(''); p.moduli.push(modulo); }
        const fac = /\s*\(facoltativa\)\s*$/i;
        unita = nuovaUnita(m[1].replace(fac, '').trim()); unita.facoltativa = fac.test(m[1]); modulo.unita.push(unita);
      }
    } else if (unita && !libere && (m = /^\s*obiettiv[oi]\s*:\s*(.+)$/i.exec(riga)) && !unita.obiettivi) {
      unita.obiettivi = m[1].trim();
    } else if (unita && (m = /^\s*durata\s*:\s*(\d+)/i.exec(riga)) && !unita.durata) {
      unita.durata = Number(m[1]);
    } else if (unita) unita.attivita += riga + '\n';
    else if (!modulo && !libere) descr.push(riga);
  }
  chiudi();
  p.descrizione = descr.join('\n').trim();
  if (!p.moduli.length) p.moduli.push(nuovoModulo(''));
  return p;
}
/** Il programma come documento (il formato che daTesto rilegge). */
export function aTesto(p) {
  const out = [];
  if (p.descrizione) out.push(p.descrizione, '');
  for (const m of p.moduli || []) {
    out.push(`# ${m.nome || 'Modulo'}`, '');
    for (const u of m.unita || []) {
      out.push(`## ${u.titolo || 'Unità'}${u.facoltativa ? ' (facoltativa)' : ''}`);
      if (u.obiettivi) out.push(`Obiettivi: ${u.obiettivi}`);
      if (u.durata) out.push(`Durata: ${u.durata} minuti`);
      if (u.attivita) out.push('', u.attivita);
      out.push('');
    }
  }
  if (p.libere?.length) {
    out.push('# Attività libere', '');
    for (const l of p.libere) out.push(`## ${l.titolo || 'Attività'}`, ...(l.attivita ? ['', l.attivita] : []), '');
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}
