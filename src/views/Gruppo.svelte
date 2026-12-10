<script>
  import { oraTesto } from '../lib/orario.js';
  import CampoData from '../components/CampoData.svelte';
  import { T, M } from '../lib/parole.svelte.js';
  // Il gruppo: storico delle sedute, prossimi piani, membri e impostazioni.
  import {
    dati, gruppo, ragazzo, nomeBreve, nomeCompleto, membriAl, storicoGruppo, puoGestire, salva, elimina, sedutePeriodo, statoSeduta, ragazziAttivi, accessoDi,
  } from '../lib/dati.svelte.js';
  import { REALE } from '../lib/centro/config.js';
  import { condividiPaziente, gestisceCondivisioni } from '../lib/centro/sync.svelte.js';
  import { rotta, vai } from '../lib/rotta.svelte.js';
  import { oggi, piu, lunga, relativa, breveAnno, nomeGiorno } from '../lib/date.js';
  import { daFare, anteprima } from '../lib/testo.js';
  import { apriCrea, ui } from '../lib/ui.svelte.js';
  import DiarioElenco from '../components/DiarioElenco.svelte';
  import ElencoSospesi from '../components/ElencoSospesi.svelte';
  import Editor from '../components/Editor.svelte';
  import Md from '../components/Md.svelte';
  import Icona from '../components/Icona.svelte';
  import ElencoSerie from '../components/ElencoSerie.svelte';
  import { serieInCorso } from '../lib/dati.svelte.js';
  import { descrivi } from '../lib/serie.js';
  import Immagine from '../components/Immagine.svelte';
  import { scegliImmagine, togliImmagine } from '../lib/immagini.js';
  import Scelta from '../components/Scelta.svelte';
  import Condivisione from '../components/Condivisione.svelte';
  import Alunni from '../components/Alunni.svelte';
  import Assegnazioni from '../components/Assegnazioni.svelte';
  import { prossimeN } from '../lib/programmi.js';
  import { azioneUnitaA3PerSeduta } from '../lib/a3/link.js';
  import Allegati from '../components/Allegati.svelte';
  import { conteggio, genogrammaDiClasse } from '../lib/classe.js';
  import { conGenogramma } from '../lib/allega-geno.svelte.js';
  import { apriInGenoGram } from '../lib/ponte-geno.js';
  import { tipoGruppo, TIPI_GRUPPO, accessoGruppo } from '../lib/dati.svelte.js';

  let { id } = $props();
  const g = $derived(gruppo(id));
  const O = oggi();
  let impostazioni = $state(rotta.query.impostazioni === '1');
  let filtro = $state({ tipi: [], tag: [], da: '', a: '', testo: '' });
  const voci = $derived(g ? storicoGruppo(id).filter((v) => v.data <= O || v.tipo === 'nota') : []);
  const prossime = $derived(g ? sedutePeriodo(O, piu(O, 35)).filter((s) => s.gruppoId === id).slice(0, 3) : []);
  // le sedute future senza piano: l'unità che il programma proporrà, una per seduta
  const proposte = $derived.by(() => {
    const a = (g?.programmi || []).find((x) => !x.chiusa);
    if (!a) return {};
    const libere = prossime.filter((s) => !s.programma && !s.argomento);
    const unita = prossimeN(a, dati.sedute.filter((x) => x.tipo === 'gruppo' && x.gruppoId === id), libere.length);
    return Object.fromEntries(libere.map((s, i) => [s.id, unita[i]]).filter((x) => x[1]));
  });
  const membri = $derived(g ? membriAl(g, O) : []);
  const usciti = $derived(g ? (g.membri || []).filter((m) => m.al && m.al < O) : []);
  const GIORNI = [[1, 'lun'], [2, 'mar'], [3, 'mer'], [4, 'gio'], [5, 'ven'], [6, 'sab']];
  const gestisce = $derived(puoGestire());
  const classe = $derived(tipoGruppo(g) === 'classe');
  const TIPI_OPZ = Object.entries(TIPI_GRUPPO).map(([valore, t]) => ({ valore, etichetta: t.nome }));
  // il genogramma delle relazioni in classe: si parte dagli alunni, in GenoGram Creator
  const genoClasse = $derived((g?.allegati || []).find((a) => a.genogramma?.id === 'classe_' + id) || null);
  let erroreGeno = $state('');
  async function disegna() {
    erroreGeno = '';
    const geno = genogrammaDiClasse(g);
    try {
      campo('allegati', await conGenogramma(g.allegati, geno));
      const ok = await apriInGenoGram(geno);
      if (!ok) erroreGeno = 'GenoGram Creator non ha risposto: riprova da "Modifica in GenoGram Creator" sul genogramma.';
    } catch (e) { erroreGeno = e.message; }
  }

  let timer = null;
  function campo(k, v) {
    g[k] = v;
    clearTimeout(timer);
    timer = setTimeout(() => salva('gruppi', $state.snapshot(g)), 400);
  }
  // Da quando un ragazzo è nel gruppo: dall'inizio (nessuna data: conta per
  // tutte le sedute del gruppo), da oggi, o da un giorno preciso.
  const inizio = $derived.by(() => {
    if (!g) return null;
    const date = [...dati.serie.filter((x) => x.gruppoId === g.id).map((x) => x.dal), ...dati.sedute.filter((x) => x.gruppoId === g.id).map((x) => x.data)].filter(Boolean).sort();
    return date[0] || null;
  });
  const QUANDO = [{ valore: 'inizio', etichetta: "dall'inizio del gruppo" }, { valore: 'oggi', etichetta: 'da oggi' }, { valore: 'data', etichetta: 'dal giorno…' }];
  let daAggiungere = $state('');
  let quando = $state(null);
  let quandoData = $state(O);
  const quandoScelto = $derived(quando ?? (inizio && inizio < O ? 'inizio' : 'oggi'));
  const dalScelto = (q, d) => (q === 'inizio' ? null : q === 'data' ? d || O : O);
  async function entra() {
    if (!daAggiungere) return;
    const rid = daAggiungere;
    campo('membri', [...(g.membri || []), { ragazzoId: rid, dal: dalScelto(quandoScelto, quandoData) }]);
    daAggiungere = '';
    // un paziente riservato in un gruppo: gli altri del gruppo non ne vedrebbero il nome
    const a = accessoDi(rid);
    const ag = accessoGruppo(g.id);
    if (a && a.mio && !a.tutti && (ag.tutti || ag.daPrima) && (!REALE || gestisceCondivisioni())
      && confirm(`${nomeCompleto(ragazzo(rid))} è riservato: chi lavora nel gruppo non ne vede nemmeno il nome. Aprirlo a tutti gli operatori dell'aula?`)) {
      try {
        if (REALE) await condividiPaziente(rid, { condivisi: a.condivisi || [], tutti: true });
        else { const r = ragazzo(rid); await salva('ragazzi', { ...$state.snapshot(r), accesso: { ...r.accesso, tutti: true } }); }
      } catch (e) { alert(e.message || String(e)); }
    }
  }
  // cambiare la data di ingresso di chi è già nel gruppo
  let inModifica = $state(null);
  function modificaIngresso(m) { inModifica = { rid: m.ragazzoId, quando: m.dal ? 'data' : 'inizio', data: m.dal || inizio || O }; }
  function salvaIngresso() {
    const x = inModifica;
    campo('membri', (g.membri || []).map((m) => (m.ragazzoId === x.rid && !(m.al && m.al < O) ? { ...m, dal: dalScelto(x.quando, x.data) } : m)));
    inModifica = null;
  }
  const testoDal = (dal) => (!dal ? "dall'inizio" : dal > O ? 'entra il ' + breveAnno(dal) : 'dal ' + breveAnno(dal));
  function esce(rid) {
    const futuro = (g.membri || []).find((m) => m.ragazzoId === rid && !m.al && m.dal && m.dal > O);
    if (futuro) {
      // non è ancora entrato: si toglie e basta
      if (!confirm(`Togliere ${nomeCompleto(ragazzo(rid))}, che doveva entrare il ${breveAnno(futuro.dal)}?`)) return;
      campo('membri', (g.membri || []).filter((m) => m !== futuro));
      return;
    }
    if (!confirm(`${nomeCompleto(ragazzo(rid))} esce dal gruppo da oggi? Le sedute passate restano nel suo diario.`)) return;
    campo('membri', (g.membri || []).map((m) => (m.ragazzoId === rid && !m.al ? { ...m, al: piu(O, -1) } : m)));
  }

  async function copertina() {
    try { const n = await scegliImmagine(); if (!n) return; const v = g.copertina; campo('copertina', n); if (v) togliImmagine(v); } catch (e) { alert(e.message); }
  }
  function togliCopertina() { const v = g.copertina; campo('copertina', null); if (v) togliImmagine(v); }
  // chi è nel gruppo o ci entrerà (anche più avanti) non si aggiunge una seconda volta
  const candidati = $derived(ragazziAttivi().filter((r) => !(g?.membri || []).some((m) => m.ragazzoId === r.id && !(m.al && m.al < O))));
  async function archivia() {
    if (!confirm(g.archiviato ? (classe ? 'Riattivare la classe?' : 'Riattivare il gruppo?') : (classe ? 'Archiviare la classe? Lo storico resta; gli incontri futuri spariscono dal calendario.' : 'Archiviare il gruppo? Lo storico resta; le sedute future spariscono dal calendario.'))) return;
    campo('archiviato', !g.archiviato);
  }
  import Cartella from '../components/Cartella.svelte';
  import { notaVeloce, cartelleDi, annoScolastico } from '../lib/rapido.js';
</script>

{#if g}
  <div class="gruppo">
    <header class="testa">
      <a class="torna no-stampa" href={classe ? '#/classi' : '#/gruppi'}><Icona nome="sinistra" /> {classe ? 'Classi' : 'Gruppi'}</a>
      <p class="eti">{classe ? 'classe · ' : ''}{serieInCorso({ gruppoId: id }).map((x) => descrivi(x)).join(' · ') || 'senza giorno fisso'}{classe && annoScolastico(g) ? ' · a.s. ' + annoScolastico(g) : ''}{g.archiviato ? (classe ? ' · archiviata' : ' · archiviato') : ''}</p>
      {#if g.copertina || gestisce}
        <div class="copertina" class:vuota={!g.copertina}>
          {#if g.copertina}<Immagine id={g.copertina} forma="foglio" seme={g.id} alt={'Immagine ' + (classe ? 'della classe ' : 'del gruppo ') + g.nome} onclick={() => (ui.visore = g.copertina)} />{/if}
          {#if gestisce}
            <div class="cop-azioni no-stampa">
              <button class="btn piccolo" onclick={copertina}><Icona nome="matita" /> {g.copertina ? 'Cambia immagine' : (classe ? "Aggiungi un'immagine alla classe" : "Aggiungi un'immagine al gruppo")}</button>
              {#if g.copertina}<button class="btn piccolo" onclick={togliCopertina} aria-label="Togli l'immagine"><Icona nome="chiudi" /></button>{/if}
            </div>
          {/if}
        </div>
      {/if}
      <h1 class="display">{g.nome}</h1>
      <Condivisione {g} />
      {#if gestisce || g.cartella}<p class="in-cartella"><Cartella valore={g.cartella || ''} proposte={cartelleDi(dati.gruppi.filter((x) => tipoGruppo(x) === tipoGruppo(g)))} modificabile={gestisce} alCambio={(v) => campo('cartella', v)} /></p>{/if}
      {#if g.tema}<p class="tema mano">{g.tema}</p>{/if}
      <p class="membri">
        {#if classe && g.alunni?.length}<span class="sotto">{conteggio(g.alunni)}</span>{/if}
        {#each membri as rid (rid)}<a href={'#/ragazzo/' + rid}>{nomeBreve(ragazzo(rid))}</a>{/each}
      </p>
      <div class="schede no-stampa" role="tablist">
        <button role="tab" aria-selected={!impostazioni} onclick={() => (impostazioni = false)}>Storico <small>{voci.length}</small></button>
        <button role="tab" aria-selected={impostazioni} onclick={() => (impostazioni = true)}>{classe ? 'Alunni' : 'Membri'} e impostazioni</button>
      </div>
    </header>

    <div class="corpo">
      <div class="principale">
        {#if !impostazioni}
          <button type="button" class="invito no-stampa" onclick={() => notaVeloce({ gruppoId: id })}><Icona nome="matita" /> <span>Scrivi una nota {classe ? 'sulla classe' : 'sul gruppo'}…</span></button>
          {#if prossime.length}
            <section class="prossime no-stampa" aria-label="Prossime sedute">
              {#each prossime as s (s.id)}
                {@const a3 = azioneUnitaA3PerSeduta(s, { gruppo, ragazzo, sedute: dati.sedute })}
                <div class="prossima-wrap">
                  <a class="prossima" href={'#/seduta/' + encodeURIComponent(s.id)}>
                    <span class="eti">{relativa(s.data)} · {oraTesto(s.ora)}</span>
                    <span class="display quando">{lunga(s.data)}</span>
                    {#if s.argomento}
                      <span class="piano">{daFare(s.argomento).length ? daFare(s.argomento).slice(0, 3).join(' · ') : anteprima(s.argomento, 80)}</span>
                    {:else if proposte[s.id]}
                      <span class="piano proposta"><span class="eti">dal programma</span> {proposte[s.id].unita.titolo}</span>
                    {:else}
                      <span class="mano vuoto">cosa facciamo?</span>
                    {/if}
                  </a>
                  {#if a3}
                    <a class="prossima-a3" href={a3.href} title={'Apri in aula: ' + a3.titolo}>
                      <Icona nome="laboratorio" /> Apri in aula{a3.codice ? ' · ' + a3.codice : ''}
                    </a>
                  {/if}
                </div>
              {/each}
            </section>
          {/if}
          <DiarioElenco {voci} bind:filtro tipi={classe ? ['classe', 'nota'] : ['gruppo', 'nota']} titolo={'Storico · ' + g.nome} nomeFile={'Storico ' + g.nome} />
        {:else}
          <div class="impostazioni">
            {#if !gestisce}<p class="avviso sotto"><Icona nome="lucchetto" /> Membri e impostazioni li modificano gli operatori.</p>{/if}
            <fieldset disabled={!gestisce}>
              <legend class="eti">{classe ? 'La classe' : 'Il gruppo'}</legend>
              <div class="griglia">
                <label class="campo"><span>Tipo</span><Scelta value={tipoGruppo(g)} etichetta="Tipo" opzioni={TIPI_OPZ} disabled={!gestisce} onchange={(v) => campo('tipo', v)} /></label>
                <label class="campo"><span>Nome</span><input class="input" value={g.nome} oninput={(e) => campo('nome', e.currentTarget.value)} /></label>
                <label class="campo"><span>Tema</span><input class="input" value={g.tema || ''} oninput={(e) => campo('tema', e.currentTarget.value)} /></label>
              </div>
            </fieldset>
            {#if classe}<Alunni alunni={g.alunni || []} {gestisce} alCambio={(x) => campo('alunni', x)} />{/if}
            <section class="allegati-gruppo">
              <Allegati elenco={g.allegati || []} {gestisce} alCambio={(x) => campo('allegati', x)} />
              {#if classe && gestisce && !genoClasse}
                <div class="disegna">
                  <button type="button" class="btn piccolo" onclick={disegna} disabled={!g.alunni?.length}><Icona nome="apri" /> Disegna le relazioni in GenoGram Creator</button>
                  <span class="sotto piccolo">{g.alunni?.length ? 'Apre un genogramma con gli alunni già disposti: tracci le relazioni e poi «Invia a PsyDiary».' : 'Prima aggiungi gli alunni.'}</span>
                </div>
              {/if}
              {#if erroreGeno}<p class="avviso">{erroreGeno}</p>{/if}
            </section>
            <section class="appuntamenti">
              <h3 class="eti titolo-sez">Quando si incontra</h3>
              <ElencoSerie gruppoId={id} />
            </section>
            <fieldset disabled={!gestisce}>
              <legend class="eti">{classe ? M('tanti') + ' seguiti in questa classe' : 'Membri'}</legend>
              <ul class="elenco-membri">
                {#each (g.membri || []).filter((m) => !m.al || m.al >= O) as m (m.ragazzoId)}
                  <li><a class="display" href={'#/ragazzo/' + m.ragazzoId}>{nomeCompleto(ragazzo(m.ragazzoId))}</a>
                    {#if inModifica?.rid === m.ragazzoId}
                      <span class="modifica-dal">
                        <Scelta breve bind:value={inModifica.quando} etichetta="Da quando" opzioni={QUANDO.filter((q) => q.valore !== 'oggi')} />
                        {#if inModifica.quando === 'data'}<CampoData class="input data" bind:value={inModifica.data} etichetta="Data di ingresso" />{/if}
                        <button type="button" class="btn piccolo" onclick={salvaIngresso}>Salva</button>
                        <button type="button" class="btn nudo piccolo" onclick={() => (inModifica = null)}>Annulla</button>
                      </span>
                    {:else}
                      {#if gestisce}<button type="button" class="link sotto piccolo" title="Cambia da quando è nel gruppo" onclick={() => modificaIngresso(m)}>{testoDal(m.dal)}</button>
                      {:else}<span class="sotto piccolo">{testoDal(m.dal)}</span>{/if}
                      {#if gestisce}<button type="button" class="btn nudo piccolo" onclick={() => esce(m.ragazzoId)}>{m.dal && m.dal > O ? 'Togli' : 'Esce dal gruppo'}</button>{/if}
                    {/if}</li>
                {/each}
              </ul>
              {#if gestisce && candidati.length}
                <div class="entra">
                  <span class="chi"><Scelta bind:value={daAggiungere} vuota={'Aggiungi ' + T('un') + '…'} etichetta={M('uno') + ' da aggiungere'} opzioni={candidati.map((r) => ({ valore: r.id, etichetta: nomeCompleto(r) }))} /></span>
                  <Scelta breve value={quandoScelto} onchange={(v) => (quando = v)} etichetta="Da quando è nel gruppo" opzioni={QUANDO} />
                  {#if quandoScelto === 'data'}<CampoData class="input data" bind:value={quandoData} etichetta="Nel gruppo dal" />{/if}
                  <button type="button" class="btn piccolo" onclick={entra} disabled={!daAggiungere}>Aggiungi</button>
                </div>
              {/if}
              {#if usciti.length}<p class="sotto piccolo">Usciti: {usciti.map((m) => `${nomeBreve(ragazzo(m.ragazzoId))} (${breveAnno(m.al)})`).join(', ')}</p>{/if}
            </fieldset>
            {#if gestisce}<button type="button" class="btn nudo piccolo" onclick={archivia}>{g.archiviato ? (classe ? 'Riattiva la classe' : 'Riattiva il gruppo') : (classe ? 'Archivia la classe' : 'Archivia il gruppo')}</button>{/if}
          </div>
        {/if}
      </div>

      <aside class="lato no-stampa">
        <div class="azioni">
          <button class="btn pieno" onclick={() => notaVeloce({ gruppoId: id })}><Icona nome="matita" /> {classe ? 'Nota sulla classe' : 'Nota sul gruppo'}</button>
        </div>
        <Assegnazioni o={g} tipo={classe ? 'classe' : 'gruppo'} {gestisce} alCambio={(x) => campo('programmi', x)} />
        <div class="box retino">
          <h3 class="eti">Obiettivi</h3>
          <Editor testo={g.obiettivi || ''} compatto etichetta="Obiettivi del gruppo" soloLettura={!gestisce}
            segnaposto={classe ? 'Su cosa lavora la classe' : 'Su cosa lavora il gruppo'} alCambio={(t) => campo('obiettivi', t)} />
        </div>
        <div class="box"><ElencoSospesi tipo="gruppo" {id} /></div>
      </aside>
    </div>
  </div>
{:else}
  <p class="vuoto">Elemento non trovato. <a href="#/gruppi">Gruppi</a> · <a href="#/classi">Classi</a></p>
{/if}

<style>
  .gruppo { max-width: 1240px; margin: 0 auto; padding: var(--s-5) var(--s-6) var(--s-8); }
  .testa { display: grid; gap: var(--s-2); margin-bottom: var(--s-5); border-bottom: 1.5px solid var(--inchiostro); }
  .torna { display: inline-flex; align-items: center; gap: 4px; font-size: var(--t-sm); font-weight: 600; text-decoration: none; color: var(--inchiostro-2); }
  h1 { font-size: var(--t-xxl); line-height: 0.95; }
  .copertina { position: relative; height: 220px; margin-bottom: var(--s-2); }
  .copertina.vuota { height: auto; }
  .cop-azioni { position: absolute; right: 10px; bottom: 10px; display: flex; gap: 4px; z-index: 4; }
  .copertina:not(.vuota) .cop-azioni .btn { background: var(--carta); }
  .copertina.vuota .cop-azioni { position: static; }
  .tema { font-size: 28px; transform: rotate(-2deg); transform-origin: left; margin-top: -6px; }
  .membri { display: flex; flex-wrap: wrap; gap: 4px 16px; font-weight: 600; font-size: var(--t-sm); }
  .membri a { text-decoration-color: var(--spot); text-underline-offset: 3px; }
  .schede { display: flex; gap: var(--s-5); margin-top: var(--s-3); }
  .schede button { border: 0; background: none; padding: 8px 0; font-weight: 600; color: var(--inchiostro-2); cursor: pointer; position: relative; }
  .schede button[aria-selected='true'] { color: var(--inchiostro); }
  .schede button[aria-selected='true']::after { content: ''; position: absolute; left: 0; right: 0; bottom: -1.5px; height: 3px; background: var(--spot); }
  .schede small { font-weight: 500; color: var(--inchiostro-3); }
  .corpo { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: var(--s-7); align-items: start; }
  .principale { display: grid; gap: var(--s-5); min-width: 0; }
  .prossime { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--s-3); }
  .prossima-wrap { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
  .prossima { flex: 1; border-radius: var(--r-grande); display: grid; gap: 2px; align-content: start; padding: var(--s-3) var(--s-4); border: 1px dashed var(--matita-forte); text-decoration: none; }
  .prossima-wrap:first-child .prossima { border: 1px solid var(--inchiostro); background: var(--carta-2); }
  .prossima:hover { border-color: var(--spot); }
  .prossima-a3 {
    display: inline-flex; align-items: center; justify-content: center; gap: 5px;
    padding: 5px 10px; border-radius: var(--r);
    background: var(--spot-tenue); border: 1px solid color-mix(in oklch, var(--spot) 45%, transparent);
    color: var(--spot-testo); font-size: var(--t-xs); font-weight: 700; text-decoration: none;
  }
  .prossima-a3:hover { background: var(--spot); color: oklch(0.99 0.005 82); }
  .prossima-a3 :global(.ico) { width: 13px; height: 13px; }
  .quando { font-size: 18px; }
  .piano { font-size: var(--t-sm); color: var(--inchiostro-2); }
  .vuoto { font-size: 19px; }
  .lato { display: grid; gap: var(--s-5); position: sticky; top: calc(var(--barra) + var(--s-4)); }
  .azioni { display: grid; } .azioni .btn { justify-content: center; }
  .box { display: grid; gap: var(--s-2); }
  .box.retino { padding: var(--s-3) var(--s-4); border-radius: var(--r-grande); }
  .impostazioni { display: grid; gap: var(--s-6); }
  .proposta { color: var(--inchiostro-2); font-style: italic; }
  .proposta .eti { font-style: normal; font-size: 10px; display: block; }
  .disegna { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-2) var(--s-3); margin-top: var(--s-2); }
  .avviso { color: var(--spot-testo); font-size: var(--t-sm); }
  .appuntamenti { display: grid; gap: var(--s-3); }
  .titolo-sez { padding-bottom: 4px; border-bottom: 1px solid var(--matita); }
  fieldset { border: 0; padding: 0; margin: 0; display: grid; gap: var(--s-4); }
  legend { margin-bottom: var(--s-3); padding-bottom: 4px; border-bottom: 1px solid var(--matita); width: 100%; }
  .griglia { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--s-4) var(--s-5); }
  .griglia.tre { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .giorni { display: flex; flex-wrap: wrap; gap: 6px; }
  .scelta { min-height: 32px; padding: 2px 12px; border: 1px solid var(--matita-forte); border-radius: 999px; background: transparent; font-weight: 600; cursor: pointer; }
  .scelta[aria-pressed='true'] { background: var(--inchiostro); color: var(--su-inchiostro); border-color: var(--inchiostro); }
  .elenco-membri { list-style: none; margin: 0; padding: 0; }
  .elenco-membri li { display: flex; align-items: baseline; gap: var(--s-3); padding: 8px 0; border-bottom: 1px dashed var(--matita); }
  .elenco-membri a { font-size: 18px; text-decoration: none; flex: 1; }
  .entra { display: flex; flex-wrap: wrap; gap: var(--s-2) var(--s-3); align-items: center; margin-top: var(--s-2); }
  .entra .chi { flex: 1 1 200px; max-width: 300px; }
  .input.data { width: auto; }
  .modifica-dal { display: flex; flex-wrap: wrap; gap: var(--s-2); align-items: center; }
  .link { background: none; border: 0; padding: 0; cursor: pointer; text-decoration: underline dotted; text-underline-offset: 3px; font: inherit; }
  .avviso { display: flex; gap: var(--s-2); align-items: center; font-size: var(--t-sm); }
  p.vuoto { padding: var(--s-7); text-align: center; color: var(--inchiostro-2); }
  @media (max-width: 1000px) {
    .corpo { grid-template-columns: 1fr; }
    .lato { display: contents; }
    .lato > .azioni { order: -1; }
    .principale { order: 0; }
    .lato > :not(.azioni) { order: 1; }
  }
  @media (max-width: 720px) {
    .gruppo { padding: var(--s-3) var(--s-4) var(--s-7); }
    h1 { font-size: 40px; }
    .prossime { grid-template-columns: 1fr; }
    .prossima-wrap:not(:first-child) { display: none; }
    .griglia, .griglia.tre { grid-template-columns: 1fr; }
  }
  .invito { display: flex; align-items: center; gap: var(--s-3); width: 100%; min-height: 56px; margin: 0 0 var(--s-4); padding: var(--s-3) var(--s-4); border: 1.5px dashed var(--matita-forte); border-radius: var(--r-grande); background: var(--carta-2); color: var(--inchiostro-2); font: inherit; font-size: var(--t-nota); text-align: left; cursor: text; }
  .invito:hover { border-color: var(--spot); color: var(--inchiostro); }
  .invito :global(.ico) { color: var(--spot-testo); }
  .in-cartella { margin: 4px 0 0; }
</style>
