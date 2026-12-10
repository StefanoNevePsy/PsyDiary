<script>
  import { oraTesto } from '../lib/orario.js';
  import CampoOra from './CampoOra.svelte';
  import CampoData from './CampoData.svelte';
  import { T, M } from '../lib/parole.svelte.js';
  // Il foglio di una seduta: piano, com'è andata, i ragazzi, la prossima volta.
  import {
    dati, gruppo, tipoGruppo, hrefGruppo, ragazzo, nomeBreve, nomeCompleto, partecipante, TIPI, etichettaSeduta, titoloSeduta, statoSeduta, partecipantiSeduta, presente,
    aggiornaSeduta, dallaVoltaScorsa, sospesiDi, usaSospeso, aggiungiVoce, successiva, puoModificare, puoGestire, salva, io,
  } from '../lib/dati.svelte.js';
  import { lunga, fineOra, oggi, relativa, breve } from '../lib/date.js';
  import { untrack } from 'svelte';
  import Editor from './Editor.svelte';
  import Md from './Md.svelte';
  import Icona from './Icona.svelte';
  import Immagine from './Immagine.svelte';
  import SerieDialogo from './SerieDialogo.svelte';
  import DalProgramma from './DalProgramma.svelte';
  import { serieDiSeduta, eccezioneSerie, spostaSeduta, spostaSerieDa } from '../lib/dati.svelte.js';
  import { descrivi } from '../lib/serie.js';
  import { rimuoviTestoUnita } from '../lib/programmi.js';

  let { s: iniziale, alCambioId = () => {}, pagina = false, chiudi = null, prec = null, succ = null, apriAltra = null } = $props();

  // copia locale: si scrive qui subito, si salva poco dopo
  let s = $state(untrack(() => ({ ...iniziale })));
  let stato = $state('');
  let evidenzaAperta = $state({});
  let coda = {};
  let timer = null;
  let catena = Promise.resolve();

  function modifica(campi) {
    Object.assign(s, campi);
    Object.assign(coda, campi);
    stato = 'salvataggio…';
    clearTimeout(timer);
    timer = setTimeout(scarica, 600);
  }
  function scarica() {
    const campi = coda; coda = {};
    if (!Object.keys(campi).length) return catena;
    catena = catena.then(async () => {
      const prima = s.id;
      const base = dati.sedute.find((x) => x.id === s.id) || s;
      const salvata = await aggiornaSeduta(base, campi);
      s.id = salvata.id; s.virtuale = false; s.autori = salvata.autori;
      if (prima !== salvata.id) alCambioId(salvata.id);
      stato = 'salvato';
    }).catch((e) => { stato = 'non salvato: ' + e.message; });
    return catena;
  }
  $effect(() => () => { clearTimeout(timer); scarica(); });

  // modifiche arrivate da un altro dispositivo mentre il foglio è aperto
  const salvata = $derived(dati.sedute.find((x) => x.id === s.id));
  $effect(() => {
    const x = salvata;
    if (!x) return;
    const campi = $state.snapshot(x);
    untrack(() => {
      if (Object.keys(coda).length) return;   // sto scrivendo io: prima si salva
      for (const k of ['argomento', 'resoconto', 'prossima', 'presenze', 'partecipanti', 'evidenza', 'chi', 'autori', 'ora', 'data', 'programma']) {
        if (JSON.stringify(campi[k]) !== JSON.stringify(s[k])) s[k] = campi[k];
      }
    });
  });

  const g = $derived(s.tipo === 'gruppo' ? gruppo(s.gruppoId) : null);
  const r = $derived(s.ragazzoId ? ragazzo(s.ragazzoId) : null);
  const statoS = $derived(statoSeduta(s));
  const membri = $derived(partecipantiSeduta(s));
  const persone = $derived(membri.map((id) => partecipante(s, id)));
  // Su ciascuno: con pochi presenti tutte le note aperte; con tanti (una classe)
  // i nomi in fila, e si apre la nota di chi si tocca. Si può scrivere anche su
  // chi del gruppo quel giorno non risultava (entrato dopo, uscito prima).
  const POCHI = 4;
  const conNota = (id) => !!String((s.partecipanti || {})[id] || '').trim();
  const haEvidenza = (id) => !!String((s.evidenza || {})[id] || '').trim() || !!evidenzaAperta[id];
  let aperti = $state([]);
  let tutte = $state(false);
  const presenti = $derived(persone.filter((p) => presente(s, p.id)));
  const altri = $derived.by(() => {
    const qui = new Set(membri);
    const ids = new Set([...Object.keys(s.partecipanti || {}).filter(conNota), ...(g?.membri || []).filter((m) => !m.al || m.al >= s.data).map((m) => m.ragazzoId)]);
    return [...ids].filter((id) => !qui.has(id)).map((id) => partecipante(s, id));
  });
  const raccolte = $derived(presenti.length > POCHI && !tutte);
  const aperta = (p) => !raccolte || conNota(p.id) || aperti.includes(p.id);
  const conEditor = $derived([...presenti.filter(aperta), ...altri.filter((p) => conNota(p.id) || aperti.includes(p.id))]);
  const daAprire = $derived(presenti.filter((p) => !aperta(p)));
  const altriDaAprire = $derived(altri.filter((p) => !conNota(p.id) && !aperti.includes(p.id)));
  function apriNota(id) {
    if (!aperti.includes(id)) aperti = [...aperti, id];
    // il fuoco nella nota appena aperta
    requestAnimationFrame(() => document.querySelector(`[data-nota-su="${CSS.escape(id)}"] [contenteditable]`)?.focus());
  }
  // presenze: con tanti nomi (una classe) si raccolgono, si aprono per segnare gli assenti
  let presenzeAperte = $state(false);
  const assentiN = $derived(persone.filter((p) => !presente(s, p.id)).length);
  const scorsa = $derived(dallaVoltaScorsa(s));
  const inSospeso = $derived(s.tipo === 'gruppo' ? sospesiDi('gruppo', s.gruppoId) : s.ragazzoId ? sospesiDi('ragazzo', s.ragazzoId) : []);
  const prossimaSeduta = $derived(successiva(s));
  const futura = $derived(s.data > oggi());
  const mia = (campo) => puoModificare(s.autori?.[campo], s[campo]);

  function alternaPresenza(rid) {
    const p = { ...(s.presenze || {}) };
    if (p[rid] === false) delete p[rid]; else p[rid] = false;
    modifica({ presenze: p });
  }
  function prendiDallaScorsa() {
    let a = s.argomento || '';
    if (scorsa.prossima) a = (a ? a.replace(/\s+$/, '') + '\n' : '') + scorsa.prossima;
    for (const x of scorsa.rimasti) if (!a.includes(x)) a = aggiungiVoce(a, x);
    modifica({ argomento: a });
    editorArgomento++;
  }
  async function usa(sosp) {
    await scarica();
    const vera = await usaSospeso(sosp, dati.sedute.find((x) => x.id === s.id) || s);
    if (s.id !== vera.id) alCambioId(vera.id);
    s = { ...vera };
    editorArgomento++;
  }
  // appuntamento ricorrente: sposta, salta, gestisci la serie
  const laSerie = $derived(serieDiSeduta(s));
  let spostando = $state(false);
  let nuovaData = $state('');
  let nuovaOra = $state('');
  let nuovaDurata = $state(60);
  let gestisci = $state(false);
  let quali = $state('questa');
  function iniziaSposta() { nuovaData = s.data; nuovaOra = s.ora; nuovaDurata = s.durata || 60; quali = 'questa'; spostando = true; }
  async function sposta(e) {
    e.preventDefault();
    await scarica();
    const base = dati.sedute.find((x) => x.id === s.id) || s;
    const vera = laSerie && quali === 'successive' ? await spostaSerieDa(base, nuovaData, nuovaOra, nuovaDurata) : await spostaSeduta(base, nuovaData, nuovaOra, nuovaDurata);
    Object.assign(s, { id: vera.id, data: vera.data, ora: vera.ora, durata: vera.durata, virtuale: !!vera.virtuale });
    spostando = false;
    alCambioId(vera.id);
  }
  async function annulla() {
    const vuota = !s.argomento && !s.resoconto && !s.prossima && !Object.values(s.partecipanti || {}).some(Boolean);
    if (s.virtuale && laSerie && vuota) {
      // una data della serie che non si fa: niente seduta da conservare
      if (!confirm('Saltare questo appuntamento? Gli altri della serie restano.')) return;
      clearTimeout(timer); coda = {};
      await eccezioneSerie(laSerie, s.data, 'saltata');
      alCambioId(null, true);
      return;
    }
    if (!confirm('Segnare la seduta come non svolta? Resta nello storico, ma sparisce dal calendario.')) return;
    await scarica();
    const base = dati.sedute.find((x) => x.id === s.id) || s;
    const vera = await aggiornaSeduta(base, { annullata: true });
    alCambioId(vera.id, true);
  }
  // per ricreare l'editor quando il piano cambia da un pulsante
  let editorArgomento = $state(0);
  // programmi: collegare un'unità porta solo il suo titolo sintetico nel piano
  function collegaUnita(prog, testo, precedenti = []) {
    let a = precedenti.length ? rimuoviTestoUnita(s.argomento || '', precedenti) : (s.argomento || '');
    if (testo && !a.includes(testo)) a = a.trim() ? a.replace(/\s+$/, '') + '\n\n' + testo : testo;
    modifica({ programma: prog, argomento: a });
    editorArgomento++;
  }
  function scollegaUnita(candidati = []) {
    const a = candidati.length ? rimuoviTestoUnita(s.argomento || '', candidati) : (s.argomento || '');
    modifica({ programma: null, argomento: a });
    editorArgomento++;
  }
  const esitoUnita = (e) => modifica({ programma: { ...s.programma, esito: e || undefined } });
  const dataTitolo = $derived(lunga(s.data));
</script>

<article class="foglio" class:pagina aria-labelledby="titolo-seduta">
  <header>
    <div class="barra-foglio no-stampa">
      <div class="barra-stato">
        {#if laSerie}
          <span class="serie-riga">
            <span class="mano">↻</span><span class="sotto piccolo">{descrivi(laSerie)}</span>
          </span>
        {/if}
        {#if stato}
          <span class="stato-salva" aria-live="polite">{stato}</span>
        {/if}
      </div>
      <div class="barra-azioni">
        {#if prec && apriAltra}
          <button type="button" class="btn nudo piccolo" onclick={() => apriAltra(prec)} aria-label="Seduta precedente della settimana" title="Seduta precedente"><Icona nome="sinistra" /></button>
        {/if}
        {#if succ && apriAltra}
          <button type="button" class="btn nudo piccolo" onclick={() => apriAltra(succ)} aria-label="Seduta successiva della settimana" title="Seduta successiva"><Icona nome="destra" /></button>
        {/if}
        {#if !pagina && chiudi}
          <a class="btn nudo piccolo" href={'#/seduta/' + encodeURIComponent(s.id)} title="Apri a pagina intera">Pagina intera</a>
        {/if}
        {#if puoGestire() && !s.annullata}
          <details class="menu-seduta">
            <summary aria-label="Altre azioni sulla seduta" title="Altre azioni">⋯</summary>
            <div class="menu-voci">
              <button type="button" onclick={(e) => { e.currentTarget.closest('details').open = false; iniziaSposta(); }}>Sposta data o orario</button>
              <button type="button" onclick={(e) => { e.currentTarget.closest('details').open = false; annulla(); }}>{laSerie ? 'Salta (non svolta)' : 'Segna come non svolta'}</button>
              {#if laSerie}<button type="button" onclick={(e) => { e.currentTarget.closest('details').open = false; gestisci = true; }}>Gestisci appuntamento fisso…</button>{/if}
            </div>
          </details>
        {/if}
        {#if chiudi}
          <button type="button" class="btn nudo piccolo chiudi-btn" onclick={chiudi} aria-label="Chiudi il foglio" title="Chiudi (Esc)"><Icona nome="chiudi" /></button>
        {/if}
      </div>
    </div>

    {#if spostando}
      <form class="sposta no-stampa" onsubmit={sposta}>
        {#if laSerie}
          <div class="quali" role="radiogroup" aria-label="Quali sedute spostare">
            <label><input type="radio" bind:group={quali} value="questa" /> Solo questa</label>
            <label><input type="radio" bind:group={quali} value="successive" /> Questa e le successive</label>
          </div>
        {/if}
        <CampoData bind:value={nuovaData} required etichetta="Data" />
        <CampoOra bind:value={nuovaOra} required etichetta="Ora di inizio" />
        <label class="durata"><input class="input" type="number" min="5" max="600" step="1" inputmode="numeric" bind:value={nuovaDurata} required aria-label="Durata in minuti" /><span class="sotto piccolo">min</span></label>
        <button class="btn pieno piccolo">Salva</button>
        <button type="button" class="btn nudo piccolo" onclick={() => (spostando = false)}>Annulla</button>
        {#if laSerie && quali === 'successive'}<p class="sotto piccolo aiuto-sposta">Da questa seduta in poi l'appuntamento fisso riparte dalla nuova data con lo stesso ritmo{laSerie.ripeti?.ogni > 1 ? ` (ogni ${laSerie.ripeti.ogni} settimane da lì)` : ''}. Le sedute di prima non cambiano.</p>{/if}
      </form>
    {/if}

    <p class="eti meta-riga">
      {dataTitolo} ·
      {#if puoGestire() || !laSerie}<button type="button" class="orario link" title="Cambia data, ora e durata" onclick={iniziaSposta}>{oraTesto(s.ora)}–{oraTesto(fineOra(s.ora, s.durata))}</button>{:else}{oraTesto(s.ora)}–{oraTesto(fineOra(s.ora, s.durata))}{/if}
      · {etichettaSeduta(s).breve}
      {#if statoS === 'da-scrivere'}<span class="badge-stato da-scrivere">Resoconto da scrivere</span>{/if}
      {#if statoS === 'oggi'}<span class="badge-stato">Oggi</span>{/if}
    </p>
    <h2 id="titolo-seduta" class="display">
      {#if g}<a href={hrefGruppo(g)}>{g.nome}</a>{:else if r}<a href={'#/ragazzo/' + r.id}>{titoloSeduta(s)}</a>{/if}
    </h2>
    {#if g && g.tema}<p class="tema sotto">{g.tema}</p>{/if}
    {#if s.tipo === 'genitori' || s.tipo === 'conoscenza'}
      <label class="chi"><span class="eti">Chi c'era</span>
        <input class="input" value={s.chi || ''} placeholder="es. madre e padre" oninput={(e) => modifica({ chi: e.currentTarget.value })} /></label>
    {/if}
    {#if s.tipo === 'gruppo' && persone.length}
      <div class="box-presenze">
        <div class="presenze-testa">
          <span class="eti">Presenze · {persone.length - assentiN} su {persone.length}</span>
          {#if persone.length <= 8 || presenzeAperte}
            <span class="sotto piccolo">Tocca un nome per segnare un'assenza</span>
          {/if}
        </div>
        {#if persone.length > 8 && !presenzeAperte}
          <button type="button" class="link presenze-sommario" onclick={() => (presenzeAperte = true)}>{persone.length - assentiN} presenti{assentiN ? ` · ${assentiN} assent${assentiN > 1 ? 'i' : 'e'}` : ''} · segna le assenze</button>
        {:else}
          <ul class="presenze" aria-label="Presenze: tocca per segnare un'assenza">
            {#each persone as p (p.id)}
              {@const ePresente = presente(s, p.id)}
              <li>
                <button type="button" class="pill-presenza" class:presente={ePresente} class:assente={!ePresente} aria-pressed={ePresente} onclick={() => alternaPresenza(p.id)} title={ePresente ? 'Presente: tocca per segnarlo assente' : 'Assente: tocca per segnarlo presente'}>
                  <span class="segno-p" aria-hidden="true">{ePresente ? '✓' : '✕'}</span>
                  <span class="av"><Immagine id={p.foto} forma="tondo" seme={p.id} iniziale={(p.breve || '?')[0]} piccola colori={false} /></span>
                  <span>{p.breve}</span>
                </button>
              </li>
            {/each}
            {#if persone.length > 8}<li><button type="button" class="link" onclick={() => (presenzeAperte = false)}>chiudi elenco</button></li>{/if}
          </ul>
        {/if}
      </div>
    {/if}
  </header>

  {#if scorsa && !futura || scorsa && !s.argomento}
    <aside class="scorsa">
      <p class="eti">Promemoria dalla volta scorsa · <a href={'#/seduta/' + scorsa.seduta.id}>{breve(scorsa.seduta.data)}</a></p>
      {#if scorsa.prossima}<Md testo={scorsa.prossima} />{/if}
      {#if scorsa.rimasti.length}
        <p class="sotto piccolo">Rimasto da fare: {scorsa.rimasti.join(' · ')}</p>
      {/if}
      <button class="btn piccolo" onclick={prendiDallaScorsa}><Icona nome="freccia" /> Portalo nella preparazione</button>
    </aside>
  {/if}

  {#if s.tipo === 'gruppo' || s.tipo === 'individuale'}
    <DalProgramma {s} collega={collegaUnita} scollega={scollegaUnita} esito={esitoUnita} />
  {/if}

  <section class="sez">
    <h3><span class="eti">{futura ? 'Preparazione (cosa faremo)' : 'Preparazione / Argomento'}</span></h3>
    <div class="retino piano">
      {#key editorArgomento}
        <Editor testo={s.argomento} compatto etichetta="Preparazione o argomento della seduta" soloLettura={!mia('argomento')}
          segnaposto={futura ? 'Scrivi l\'argomento o una lista di cose da fare (- [ ] …)' : 'Di cosa si è parlato'}
          alCambio={(t) => modifica({ argomento: t })} />
      {/key}
    </div>
    {#if s.autori?.argomento && s.autori.argomento !== io().nome}<p class="autore">di {s.autori.argomento}</p>{/if}
    {#if inSospeso.length}
      <div class="sospesi">
        <span class="eti">Promemoria</span>
        {#each inSospeso as q (q.id)}
          <button class="sosp" onclick={() => usa(q)} title="Aggiungi alla preparazione di questa seduta">+ {q.testo}</button>
        {/each}
      </div>
    {/if}
  </section>

  {#if !futura}
    <section class="sez">
      <h3><span class="eti">Resoconto della seduta</span></h3>
      <Editor testo={s.resoconto} etichetta="Resoconto della seduta" soloLettura={!mia('resoconto')}
        segnaposto="Clima, cosa è emerso, cosa ha funzionato. #tag e @nomi per ritrovarlo dopo"
        alCambio={(t) => modifica({ resoconto: t })} />
      {#if s.autori?.resoconto && s.autori.resoconto !== io().nome}<p class="autore">di {s.autori.resoconto}</p>{/if}
      {#if s.tipo !== 'gruppo' && s.ragazzoId}
        {#if haEvidenza(s.ragazzoId)}
          <label class="evid"><span class="eti">Fissato in cima alla scheda</span>
            <textarea class="input" rows="2" placeholder="Nota importante: resta in cima alla pagina di {T('questo')} finché non la togli"
              value={(s.evidenza || {})[s.ragazzoId] || ''} oninput={(e) => modifica({ evidenza: { ...(s.evidenza || {}), [s.ragazzoId]: e.currentTarget.value } })}></textarea></label>
        {:else}
          <button type="button" class="apri-evid no-stampa" onclick={() => (evidenzaAperta = { ...evidenzaAperta, [s.ragazzoId]: true })}>+ Fissa una nota in cima alla scheda</button>
        {/if}
      {/if}
    </section>

    {#if s.tipo === 'gruppo'}
      <section class="sez">
        <div class="sez-testa">
          <h3><span class="eti">Appunti sui singoli partecipanti</span></h3>
          <span class="sotto piccolo">Finiscono nel diario di ciascuno</span>
        </div>
        {#each conEditor as p (p.id)}
          <div class="part" data-nota-su={p.id}>
            <div class="part-testa">
              {#if p.paziente}<a class="chi display" href={'#/ragazzo/' + p.id}>{p.breve}</a>{:else}<span class="chi display">{p.breve}</span>{/if}
              {#if p.paziente && !haEvidenza(p.id)}
                <button type="button" class="apri-evid no-stampa" onclick={() => (evidenzaAperta = { ...evidenzaAperta, [p.id]: true })}>+ Fissa in cima alla scheda</button>
              {/if}
            </div>
            <Editor testo={(s.partecipanti || {})[p.id] || ''} compatto etichetta={'Nota su ' + p.completo}
              segnaposto="Scrivi una riga su {p.breve}…" alCambio={(t) => modifica({ partecipanti: { ...(s.partecipanti || {}), [p.id]: t } })} />
            {#if p.paziente && haEvidenza(p.id)}
              <label class="evid"><span class="eti">Fissato in cima alla scheda di {p.breve}</span>
                <textarea class="input" rows="1" placeholder="Nota importante: resta in cima alla scheda di {p.breve} finché non la togli"
                  value={(s.evidenza || {})[p.id] || ''} oninput={(e) => modifica({ evidenza: { ...(s.evidenza || {}), [p.id]: e.currentTarget.value } })}></textarea></label>
            {/if}
          </div>
        {/each}
        {#if daAprire.length}
          <div class="nomi" role="group" aria-label="Scrivi una nota su…">
            <span class="sotto piccolo">{conEditor.length ? 'Anche su:' : 'Tocca un nome per scrivere:'}</span>
            {#each daAprire as p (p.id)}<button type="button" class="chip" onclick={() => apriNota(p.id)}><Icona nome="piu" />{p.breve}</button>{/each}
            <button type="button" class="link" onclick={() => (tutte = true)}>apri tutte</button>
          </div>
        {/if}
        {#if altriDaAprire.length}
          <div class="nomi" role="group" aria-label="Altri del gruppo">
            <span class="sotto piccolo" title="Nel gruppo, ma non in questa data">Altri del gruppo:</span>
            {#each altriDaAprire as p (p.id)}<button type="button" class="chip tenue" onclick={() => apriNota(p.id)}><Icona nome="piu" />{p.breve}</button>{/each}
          </div>
        {/if}
        {#if !persone.length && !altri.length}
          <p class="sotto piccolo">Nessuno {g && tipoGruppo(g) === 'classe' ? 'nella classe' : 'nel gruppo'}: aggiungi i partecipanti dalla <a href={g ? hrefGruppo(g) : '#/gruppo/' + s.gruppoId}>{g && tipoGruppo(g) === 'classe' ? 'pagina della classe' : 'pagina del gruppo'}</a>.</p>
        {/if}
        {#if persone.some((p) => !presente(s, p.id))}
          <p class="sotto piccolo assenti">Assenti: {persone.filter((p) => !presente(s, p.id)).map((p) => p.breve).join(', ')}</p>
        {/if}
      </section>
    {/if}
  {:else}
    <p class="futura sotto">Il resoconto si scrive dopo la seduta. Intanto la preparazione resta qui, e il {relativa(s.data)} te la ritrovi pronta.</p>
  {/if}

  <section class="sez">
    <h3><span class="eti">Promemoria per la prossima seduta</span></h3>
    <Editor testo={s.prossima || ''} compatto etichetta="Promemoria per la prossima seduta"
      segnaposto="Ti ricomparirà automaticamente nella prossima seduta" alCambio={(t) => modifica({ prossima: t })} />
    {#if prossimaSeduta}<p class="sotto piccolo">Prossima: <a href={'#/seduta/' + encodeURIComponent(prossimaSeduta.id)}>{lunga(prossimaSeduta.data)}, {oraTesto(prossimaSeduta.ora)}</a></p>{/if}
  </section>
</article>
{#if gestisci && laSerie}<SerieDialogo se={laSerie} chiudi={() => (gestisci = false)} />{/if}

<style>
  .foglio {
    position: relative; background: var(--carta-2); box-shadow: var(--ombra); border-radius: var(--r-grande);
    border-left: 3px solid var(--spot);
    padding: var(--s-5) var(--s-6); display: grid; gap: var(--s-5); align-content: start;
  }
  header { display: grid; gap: var(--s-2); }
  .barra-foglio {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--s-2);
    padding-bottom: var(--s-2); border-bottom: 1px solid var(--matita);
  }
  .barra-stato { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; min-width: 0; }
  .barra-azioni { display: flex; align-items: center; gap: 2px; margin-left: auto; }
  .stato-salva { font-size: var(--t-xs); font-weight: 600; color: var(--inchiostro-2); }
  .serie-riga { display: inline-flex; align-items: baseline; gap: 5px; }
  .serie-riga .mano { font-size: 17px; }
  .link { border: 0; background: none; padding: 0; font: inherit; font-size: var(--t-sm); font-weight: 600; color: var(--spot-testo); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
  .sposta { display: flex; flex-wrap: wrap; gap: var(--s-2); align-items: center; padding: var(--s-2) var(--s-3); border: 1px dashed var(--matita-forte); border-radius: var(--r); }
  .sposta .input { width: auto; min-height: 34px; }
  .quali { display: flex; flex-wrap: wrap; gap: 4px 14px; width: 100%; font-size: var(--t-sm); font-weight: 600; }
  .quali label { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
  .aiuto-sposta { width: 100%; margin: 0; }
  .meta-riga { display: flex; flex-wrap: wrap; gap: 4px 8px; align-items: center; }
  .badge-stato {
    font-size: 11px; font-weight: 700; letter-spacing: 0.02em; text-transform: none;
    padding: 1px 8px; border-radius: 999px; background: var(--spot-tenue); color: var(--spot-testo);
  }
  .badge-stato.da-scrivere { background: var(--spot); color: oklch(0.99 0.005 82); }
  h2 { font-size: var(--t-xl); line-height: 1.05; }
  h2 a { text-decoration: none; }
  h2 a:hover { text-decoration: underline; text-decoration-color: var(--spot); text-decoration-thickness: 1.5px; text-underline-offset: 6px; }
  .tema { margin-top: -2px; font-size: var(--t-nota); }
  .chi { display: grid; max-width: 320px; }

  .box-presenze { display: grid; gap: var(--s-2); margin-top: var(--s-2); padding: var(--s-3); background: var(--carta); border: 1px solid var(--matita); border-radius: var(--r); }
  .presenze-testa { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px; }
  .presenze { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
  .presenze .av { width: 22px; height: 22px; flex: none; }
  .presenze .av :global(.iniziale) { font-size: 11px; }
  .pill-presenza {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 4px 10px 4px 8px; border-radius: 999px;
    border: 1px solid var(--matita-forte); background: var(--carta-2); color: var(--inchiostro);
    font-weight: 600; font-size: var(--t-sm); cursor: pointer;
    transition: border-color var(--d-breve), background var(--d-breve), opacity var(--d-breve);
  }
  .pill-presenza:hover { border-color: var(--spot); }
  .pill-presenza .segno-p { font-size: 11px; font-weight: 700; color: var(--spot-testo); }
  .pill-presenza.assente {
    border-style: dashed; background: transparent; color: var(--inchiostro-3);
    text-decoration: line-through; text-decoration-color: var(--spot); font-weight: 400; opacity: 0.72;
  }
  .pill-presenza.assente .av { opacity: 0.45; }

  .scorsa { border-radius: var(--r-grande); display: grid; gap: 6px; padding: var(--s-3) var(--s-4); border: 1px dashed var(--spot); background: var(--spot-tenue); justify-items: start; }
  .scorsa :global(.md) { font-size: var(--t-ui); }
  .sez { position: relative; display: grid; gap: var(--s-2); }
  .sez h3 { display: flex; align-items: baseline; }
  .sez-testa { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px; }
  .piano { padding: var(--s-2) var(--s-3); border-radius: var(--r); }
  .autore { font-size: var(--t-xs); color: var(--inchiostro-3); font-style: italic; }
  .sospesi { display: flex; flex-wrap: wrap; gap: 6px 8px; align-items: baseline; }
  .sospesi .eti { width: 100%; }
  .sosp { border: 1px dashed var(--matita-forte); background: transparent; border-radius: 999px; padding: 3px 12px; font-size: var(--t-sm); cursor: pointer; }
  .sosp:hover { border-style: solid; border-color: var(--spot); }
  .part { display: grid; gap: var(--s-1); padding: var(--s-2) 0; border-top: 1px dashed var(--matita); }
  .part-testa { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px; }
  .part .chi { font-size: 18px; text-decoration: none; line-height: 1.25; }
  .part .chi:hover { text-decoration: underline; text-decoration-color: var(--spot); }
  .apri-evid {
    justify-self: start; border: 0; background: none; padding: 2px 0; cursor: pointer;
    font-size: var(--t-xs); font-weight: 600; color: var(--inchiostro-3);
  }
  .apri-evid:hover { color: var(--spot-testo); }
  .assenti { margin-top: 4px; }
  .nomi { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; padding-top: 6px; border-top: 1px dashed var(--matita); }
  .nomi .chip { display: inline-flex; align-items: center; gap: 4px; border: 1px solid var(--matita-forte); background: transparent; color: var(--inchiostro); border-radius: 999px; padding: 3px 10px 3px 6px; font: inherit; font-size: var(--t-sm); font-weight: 600; cursor: pointer; }
  .nomi .chip:hover { border-color: var(--spot); color: var(--spot-testo); }
  .nomi .chip.tenue { border-style: dashed; font-weight: 400; color: var(--inchiostro-2); }
  .nomi :global(.ico) { width: 14px; height: 14px; }
  .presenze-sommario { justify-self: start; }
  .futura { font-style: italic; max-width: 52ch; }
  .orario { font: inherit; letter-spacing: inherit; text-transform: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; text-decoration: underline dotted; text-underline-offset: 3px; }
  .durata { display: inline-flex; align-items: center; gap: 4px; }
  .durata .input { width: 5.5em; }
  .evid { display: grid; gap: 4px; margin-top: var(--s-2); }
  .evid textarea { resize: vertical; min-height: 40px; border-left: 0; background: var(--spot-tenue); }
  .menu-seduta { position: relative; z-index: 5; }
  .menu-seduta summary { list-style: none; display: grid; place-items: center; width: 34px; height: 34px; border: 1px solid var(--matita-forte); border-radius: 999px; cursor: pointer; font-size: 18px; line-height: 1; }
  .menu-seduta summary:hover { background: var(--carta-3); }
  .menu-seduta summary::-webkit-details-marker { display: none; }
  .menu-voci { position: absolute; right: 0; top: 40px; min-width: 220px; display: grid; padding: 4px; background: var(--carta); border: 1px solid var(--matita-forte); border-radius: var(--r); box-shadow: var(--ombra); }
  .menu-voci button { border: 0; background: none; font: inherit; text-align: left; padding: 10px 12px; min-height: 40px; border-radius: var(--r-piccolo); cursor: pointer; }
  .menu-voci button:hover { background: var(--carta-3); }
  .chiudi-btn { padding-inline: 8px; }

  @media (max-width: 720px) {
    .foglio { padding: var(--s-4); box-shadow: none; }
    h2 { font-size: var(--t-lg); }
  }
</style>
