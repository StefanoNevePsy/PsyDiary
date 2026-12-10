<script>
  // La biblioteca dei programmi e dei protocolli: percorsi avviati nei gruppi/individuali,
  // catalogo standard da assegnare e archivio dei percorsi conclusi o completati.
  import {
    dati, programmiVisibili, puoGestire, salva, accessoProgramma,
    gruppiVisibili, nascosto, tipoGruppo, hrefGruppo, nomeCompleto,
  } from '../lib/dati.svelte.js';
  import { vai, rotta } from '../lib/rotta.svelte.js';
  import { T } from '../lib/parole.svelte.js';
  import {
    nuovoProgramma, daTesto, DESTINATARI,
    avanzamento, prossima, statoUnita, percorsoConcluso, unitaInOrdine,
  } from '../lib/programmi.js';
  import { breve } from '../lib/date.js';
  import { CATALOGO_A3_META, ID_A3, eCatalogoA3 } from '../lib/a3/meta.js';
  import { hrefUnitaA3 } from '../lib/a3/link.js';
  import { copiaPrompt } from '../lib/prompt-programma.js';
  import Immagine from '../components/Immagine.svelte';
  import Icona from '../components/Icona.svelte';
  import MiniaturaModuloA3 from '../components/a3/MiniaturaModuloA3.svelte';
  import OrganizzaPercorsoDialog from '../components/OrganizzaPercorsoDialog.svelte';

  const elenco = $derived(programmiVisibili());
  const riservato = (p) => { const a = accessoProgramma(p.id); return !a.tutti && !a.daPrima; };
  let importaA3Aperto = $state(false);

  // Tutti i percorsi assegnati ai gruppi, classi e pazienti visibili
  const assegnazioniTutte = $derived.by(() => {
    const out = [];
    for (const g of gruppiVisibili()) {
      const seduteSoggetto = dati.sedute.filter((s) => s.tipo === 'gruppo' && s.gruppoId === g.id);
      const tipoEtichetta = tipoGruppo(g) === 'classe' ? 'Classe' : 'Gruppo';
      for (const a of g.programmi || []) {
        const st = statoUnita(a, seduteSoggetto);
        const av = avanzamento(a, seduteSoggetto);
        const pr = prossima(a, seduteSoggetto);
        const concluso = percorsoConcluso(a, seduteSoggetto, !!g.archiviato);
        const motivo = g.archiviato ? (tipoGruppo(g) === 'classe' ? 'Classe archiviata' : 'Gruppo archiviato') : a.chiusa ? 'Concluso' : 'Completato';
        out.push({
          key: `gruppo:${g.id}:${a.id}`,
          tipoSoggetto: 'gruppo',
          tipoEtichetta,
          o: g,
          soggettoNome: g.nome || 'Gruppo',
          soggettoHref: hrefGruppo(g),
          soggettoArchiviato: !!g.archiviato,
          a,
          sedute: seduteSoggetto,
          st,
          av,
          pr,
          concluso,
          motivo,
        });
      }
    }
    for (const r of dati.ragazzi) {
      if (nascosto(r)) continue;
      const seduteSoggetto = dati.sedute.filter((s) => s.tipo === 'individuale' && s.ragazzoId === r.id);
      const arch = r.stato === 'concluso';
      for (const a of r.programmi || []) {
        const st = statoUnita(a, seduteSoggetto);
        const av = avanzamento(a, seduteSoggetto);
        const pr = prossima(a, seduteSoggetto);
        const concluso = percorsoConcluso(a, seduteSoggetto, arch);
        const motivo = arch ? 'Percorso chiuso' : a.chiusa ? 'Concluso' : 'Completato';
        out.push({
          key: `ragazzo:${r.id}:${a.id}`,
          tipoSoggetto: 'ragazzo',
          tipoEtichetta: 'Individuale',
          o: r,
          soggettoNome: nomeCompleto(r),
          soggettoHref: `#/ragazzo/${encodeURIComponent(r.id)}`,
          soggettoArchiviato: arch,
          a,
          sedute: seduteSoggetto,
          st,
          av,
          pr,
          concluso,
          motivo,
        });
      }
    }
    out.sort((x, y) => x.soggettoNome.localeCompare(y.soggettoNome, 'it') || String(x.a.nome).localeCompare(String(y.a.nome), 'it'));
    return out;
  });

  const avviati = $derived(assegnazioniTutte.filter((x) => !x.concluso));
  const archiviati = $derived(assegnazioniTutte.filter((x) => x.concluso));
  const inCorso = (pid) => avviati.filter((x) => x.a.programmaId === pid).length;

  const VISTE = new Set(['avviati', 'standard', 'archiviati']);
  let vistaScelta = $state(null);
  const vista = $derived.by(() => {
    if (vistaScelta && VISTE.has(vistaScelta)) return vistaScelta;
    if (VISTE.has(rotta.query?.vista)) return rotta.query.vista;
    return avviati.length > 0 ? 'avviati' : 'standard';
  });

  // Organizza / consulta un percorso assegnato in vista a tutto schermo
  let organizzaTarget = $state(null); // { tipoSoggetto, soggettoId, assegnazioneId }
  const itemOrganizza = $derived.by(() => {
    if (!organizzaTarget) return null;
    return assegnazioniTutte.find(
      (x) =>
        x.tipoSoggetto === organizzaTarget.tipoSoggetto &&
        x.o.id === organizzaTarget.soggettoId &&
        x.a.id === organizzaTarget.assegnazioneId
    ) || null;
  });

  async function aggiornaAssegnazione(item, fn) {
    const tab = item.tipoSoggetto === 'gruppo' ? 'gruppi' : 'ragazzi';
    const programmi = (item.o.programmi || []).map((x) => (x.id === item.a.id ? fn(x) : x));
    await salva(tab, { ...$state.snapshot(item.o), programmi });
  }

  async function concludiPercorso(item) {
    if (!confirm(`Concludere «${item.a.nome}» per ${item.soggettoNome}? Verrà spostato negli archiviati e resterà consultabile.`)) return;
    await aggiornaAssegnazione(item, (x) => ({ ...x, chiusa: true }));
  }

  async function riapriPercorso(item) {
    await aggiornaAssegnazione(item, (x) => ({ ...x, chiusa: false }));
  }

  async function nuovo() {
    const p = await salva('programmi', nuovoProgramma({ nome: 'Nuovo programma' }));
    vai('programma/' + p.id);
  }
  let dialogo = $state(), testo = $state(''), nome = $state('');
  let copiato = $state(false);
  async function copia() { copiato = await copiaPrompt(); setTimeout(() => (copiato = false), 2500); }
  const anteprima = $derived(testo.trim() ? daTesto(testo) : null);
  async function daDocumento() {
    const p = await salva('programmi', daTesto(testo, nome.trim() || 'Programma importato'));
    testo = ''; nome = ''; dialogo?.close();
    vai('programma/' + p.id);
  }
</script>

<section class="programmi">
  <header class="testa">
    <div>
      <p class="eti">{avviati.length} avviati · {elenco.length + 1} standard · {archiviati.length} archiviati</p>
      <h1 class="display">Percorsi e materiali</h1>
    </div>
    {#if puoGestire()}
      <div class="comandi">
        <button type="button" class="btn nudo piccolo" onclick={copia} title="Copia il prompt da dare a ChatGPT, Claude o un altro modello per preparare il documento nel formato giusto">{copiato ? '✓ Prompt copiato' : 'Copia il prompt per l\'IA'}</button>
        <button type="button" class="btn" onclick={() => (importaA3Aperto = true)}><Icona nome="programma" /> Importa A3 (.json)…</button>
        <button type="button" class="btn" onclick={() => dialogo?.showModal()}><Icona nome="documento" /> Da un documento…</button>
        <button type="button" class="btn pieno" onclick={nuovo}><Icona nome="piu" /> Nuovo programma</button>
      </div>
    {/if}
  </header>

  <p class="sotto intro">Programmi standard e percorsi attivi nei gruppi o con {T('i')}. Ogni gruppo ha la propria copia indipendente che può riordinare e personalizzare.</p>

  <div class="schede no-stampa" role="tablist" aria-label="Sezioni dei percorsi">
    <button type="button" role="tab" aria-selected={vista === 'avviati'} onclick={() => (vistaScelta = 'avviati')}>
      Avviati <small>{avviati.length}</small>
    </button>
    <button type="button" role="tab" aria-selected={vista === 'standard'} onclick={() => (vistaScelta = 'standard')}>
      Standard <small>{elenco.length + 1}</small>
    </button>
    <button type="button" role="tab" aria-selected={vista === 'archiviati'} onclick={() => (vistaScelta = 'archiviati')}>
      Archiviati <small>{archiviati.length}</small>
    </button>
  </div>

  {#if vista === 'avviati'}
    {#if avviati.length}
      <div class="carte">
        {#each avviati as item (item.key)}
          {@const a = item.a}
          {@const av = item.av}
          {@const pr = item.pr}
          {@const inCorsoUnita = unitaInOrdine(a).filter(({ unita }) => item.st.get(unita.id)?.stato === 'in-corso')}
          {@const isA3 = eCatalogoA3(a)}
          <article class="carta carta-avviato">
            <div class="carta-top">
              <span class="eti">
                {item.tipoEtichetta}
                {#if a.fasciaEta && a.fasciaEta !== 'tutte'} · {a.fasciaEta} anni{/if}
                {#if a.dal} · dal {breve(a.dal)}{/if}
              </span>
              <a class="soggetto-link display" href={item.soggettoHref}>{item.soggettoNome}</a>
              <a class="percorso-titolo" href={'#/programma/' + encodeURIComponent(a.programmaId)}>{a.nome}</a>
            </div>

            <div class="avanzamento-box">
              <div class="av-riga">
                <span class="sotto piccolo"><strong>{av.fatte}</strong> di {av.totale} unità completate{av.inCorso ? ` · ${av.inCorso} in corso` : ''}</span>
                <span class="sotto piccolo">{av.totale ? Math.round((100 * av.fatte) / av.totale) : 0}%</span>
              </div>
              <div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax={av.totale} aria-valuenow={av.fatte} aria-label={'Avanzamento ' + a.nome + ' per ' + item.soggettoNome}>
                <span style:width={(av.totale ? (100 * av.fatte) / av.totale : 0) + '%'}></span>
              </div>
            </div>

            {#if inCorsoUnita.length}
              <div class="incorso-box">
                <span class="eti">In corso ({inCorsoUnita.length})</span>
                <ul class="incorso-elenco">
                  {#each inCorsoUnita as { modulo: modIc, unita: uIc } (uIc.id)}
                    <li style={modIc?.coloreCategoria ? `--mod-col: ${modIc.coloreCategoria};` : ''}>
                      <span class="incorso-tit">{uIc.codice ? uIc.codice + ' · ' : ''}{uIc.titolo}</span>
                      {#if isA3}
                        <a class="link-apri-ic" href={hrefUnitaA3({ programmaId: a.programmaId, unitaId: uIc.id, gruppoId: item.tipoSoggetto === 'gruppo' ? item.o.id : '', fase: 'aula' })}>Apri</a>
                      {/if}
                    </li>
                  {/each}
                </ul>
              </div>
            {:else if pr}
              <div class="prossima-box" style={pr.modulo?.coloreCategoria ? `--mod-col: ${pr.modulo.coloreCategoria};` : ''}>
                {#if isA3 && pr.modulo}
                  <MiniaturaModuloA3 moduloId={pr.modulo.id} colore={pr.modulo.coloreCategoria} dimensione="sm" />
                {/if}
                <div class="prossima-testo">
                  <span class="eti">Prossima unità</span>
                  <strong>{pr.unita.codice ? pr.unita.codice + ' · ' : ''}{pr.unita.titolo}</strong>
                </div>
              </div>
            {/if}

            <div class="mod">
              {#each a.moduli || [] as m, i (m.id)}
                {@const fatte = (m.unita || []).filter((u) => item.st.get(u.id)?.stato === 'fatta').length}
                {@const haInCorso = (m.unita || []).some((u) => item.st.get(u.id)?.stato === 'in-corso')}
                {@const tot = (m.unita || []).length}
                <div class="m" class:concluso={tot && fatte === tot} class:corrente={haInCorso || (pr && pr.modulo?.id === m.id)} title={m.nome} style={m.coloreCategoria ? `--mod-col: ${m.coloreCategoria};` : ''}>
                  {#if isA3}
                    <MiniaturaModuloA3 moduloId={m.id} colore={m.coloreCategoria} dimensione="sm" />
                  {:else}
                    <span class="img"><Immagine id={m.immagine} forma="tondo" seme={m.id} iniziale={(m.nome || '?')[0]} piccola tinta={i % 2 ? 'spot' : 'inchiostro'} /></span>
                  {/if}
                  <div class="m-testo">
                    <span class="mn">{m.nome || 'Modulo'}</span>
                    <span class="m-conta">{fatte}/{tot}</span>
                  </div>
                </div>
              {/each}
            </div>

            <div class="azioni-carta">
              {#if isA3 && pr}
                <a class="btn piccolo spot" href={hrefUnitaA3({ programmaId: a.programmaId, unitaId: pr.unita.id, gruppoId: item.tipoSoggetto === 'gruppo' ? item.o.id : '', fase: 'aula' })}>
                  <Icona nome="laboratorio" /> Apri in aula
                </a>
              {/if}
              <button type="button" class="btn piccolo" onclick={() => (organizzaTarget = { tipoSoggetto: item.tipoSoggetto, soggettoId: item.o.id, assegnazioneId: a.id })}>
                <Icona nome="espandi" /> Organizza
              </button>
              {#if puoGestire()}
                <button type="button" class="btn nudo piccolo" onclick={() => concludiPercorso(item)}>
                  Concludi
                </button>
              {/if}
            </div>
          </article>
        {/each}
      </div>
    {:else}
      <div class="vuoto-sez">
        <p class="sotto">Nessun percorso avviato al momento. Assegna un programma standard dalla scheda <strong>Standard</strong> oppure dalla pagina di un gruppo.</p>
        <button type="button" class="btn" onclick={() => (vistaScelta = 'standard')}>Vai ai programmi standard</button>
      </div>
    {/if}

  {:else if vista === 'standard'}
    <div class="carte">
      {#if CATALOGO_A3_META}
        {@const nA3 = inCorso(ID_A3)}
        <a class="carta carta-a3" href={'#/programma/' + ID_A3}>
          <span class="eti">Catalogo standard · {(CATALOGO_A3_META.destinatari || []).map((d) => DESTINATARI[d]).join(' · ')}</span>
          <span class="nome display">{CATALOGO_A3_META.nome}</span>
          <span class="mod">
            {#each CATALOGO_A3_META.moduli as m (m.id)}
              <span class="m" title={m.nome} style={m.coloreCategoria ? `--mod-col: ${m.coloreCategoria};` : ''}>
                <MiniaturaModuloA3 moduloId={m.id} colore={m.coloreCategoria} dimensione="sm" />
                <span class="m-testo"><span class="mn">{m.nome}</span></span>
              </span>
            {/each}
          </span>
          <span class="piede sotto piccolo">8 moduli · 17 unità · laboratori M1–M8 · schede A4{nA3 ? ' · in corso con ' + nA3 : ''}</span>
        </a>
      {/if}
      {#each elenco as p (p.id)}
        {@const n = inCorso(p.id)}
        <a class="carta" href={'#/programma/' + p.id}>
          <span class="eti">
            {(p.destinatari || []).map((d) => DESTINATARI[d]).join(' · ') || 'per tutti'}
            {#if p.fasciaEta && p.fasciaEta !== 'tutte'} · {p.fasciaEta} anni{/if}
            {#if riservato(p)}<span class="ris" title="Riservato"><Icona nome="lucchetto" /></span>{/if}
          </span>
          <span class="nome display">{p.nome}</span>
          <span class="mod">
            {#each (p.moduli || []).filter((m) => m.nome || m.unita?.length) as m, i (m.id)}
              <span class="m" title={m.nome} style={m.coloreCategoria ? `--mod-col: ${m.coloreCategoria};` : ''}>
                {#if eCatalogoA3(p)}
                  <MiniaturaModuloA3 moduloId={m.id} colore={m.coloreCategoria} dimensione="sm" />
                {:else}
                  <span class="img"><Immagine id={m.immagine} forma="tondo" seme={m.id} iniziale={(m.nome || '?')[0]} piccola tinta={i % 2 ? 'spot' : 'inchiostro'} /></span>
                {/if}
                <span class="m-testo"><span class="mn">{m.nome || 'Modulo'}</span></span>
              </span>
            {/each}
          </span>
          <span class="piede sotto piccolo">{(p.moduli || []).reduce((k, m) => k + (m.unita || []).length, 0)} unità{p.libere?.length ? ' · ' + p.libere.length + ' libere' : ''}{n ? ' · in corso con ' + n : ''}</span>
        </a>
      {/each}
    </div>

  {:else}
    {#if archiviati.length}
      <div class="carte">
        {#each archiviati as item (item.key)}
          {@const a = item.a}
          {@const av = item.av}
          {@const isA3 = eCatalogoA3(a)}
          <article class="carta carta-archiviato">
            <div class="carta-top">
              <div class="arch-testa">
                <span class="eti">
                  {item.tipoEtichetta}
                  {#if a.fasciaEta && a.fasciaEta !== 'tutte'} · {a.fasciaEta} anni{/if}
                  {#if a.dal} · dal {breve(a.dal)}{/if}
                </span>
                <span class="badge-arch">{item.motivo}</span>
              </div>
              <a class="soggetto-link display" href={item.soggettoHref}>{item.soggettoNome}</a>
              <a class="percorso-titolo" href={'#/programma/' + encodeURIComponent(a.programmaId)}>{a.nome}</a>
            </div>

            <div class="avanzamento-box">
              <div class="av-riga">
                <span class="sotto piccolo"><strong>{av.fatte}</strong> di {av.totale} unità completate</span>
                <span class="sotto piccolo">{av.totale ? Math.round((100 * av.fatte) / av.totale) : 0}%</span>
              </div>
              <div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax={av.totale} aria-valuenow={av.fatte} aria-label={'Avanzamento ' + a.nome + ' per ' + item.soggettoNome}>
                <span style:width={(av.totale ? (100 * av.fatte) / av.totale : 0) + '%'}></span>
              </div>
            </div>

            <div class="mod">
              {#each a.moduli || [] as m, i (m.id)}
                {@const fatte = (m.unita || []).filter((u) => item.st.get(u.id)?.stato === 'fatta').length}
                {@const tot = (m.unita || []).length}
                <div class="m" class:concluso={tot && fatte === tot} title={m.nome} style={m.coloreCategoria ? `--mod-col: ${m.coloreCategoria};` : ''}>
                  {#if isA3}
                    <MiniaturaModuloA3 moduloId={m.id} colore={m.coloreCategoria} dimensione="sm" />
                  {:else}
                    <span class="img"><Immagine id={m.immagine} forma="tondo" seme={m.id} iniziale={(m.nome || '?')[0]} piccola tinta={i % 2 ? 'spot' : 'inchiostro'} /></span>
                  {/if}
                  <div class="m-testo">
                    <span class="mn">{m.nome || 'Modulo'}</span>
                    <span class="m-conta">{fatte}/{tot}</span>
                  </div>
                </div>
              {/each}
            </div>

            <div class="azioni-carta">
              <button type="button" class="btn piccolo" onclick={() => (organizzaTarget = { tipoSoggetto: item.tipoSoggetto, soggettoId: item.o.id, assegnazioneId: a.id })}>
                <Icona nome="programma" /> Vedi percorso
              </button>
              {#if a.chiusa && !item.soggettoArchiviato && puoGestire()}
                <button type="button" class="btn nudo piccolo" onclick={() => riapriPercorso(item)}>
                  Riapri
                </button>
              {/if}
            </div>
          </article>
        {/each}
      </div>
    {:else}
      <div class="vuoto-sez">
        <p class="sotto">Nessun percorso archiviato. I percorsi completati o conclusi compaiono qui per essere consultati in seguito.</p>
      </div>
    {/if}
  {/if}
</section>

<OrganizzaPercorsoDialog
  aperto={!!itemOrganizza}
  a={itemOrganizza?.a || null}
  soggettoNome={itemOrganizza?.soggettoNome || ''}
  soggettoId={itemOrganizza?.o.id || ''}
  sedute={itemOrganizza?.sedute || []}
  gestisce={puoGestire() && !itemOrganizza?.concluso}
  onCambia={(fn) => itemOrganizza && aggiornaAssegnazione(itemOrganizza, fn)}
  onChiudi={() => (organizzaTarget = null)}
/>

<dialog bind:this={dialogo} class="dlg-doc" aria-labelledby="pdoc-titolo">
  <h2 id="pdoc-titolo" class="display">Un programma da un documento</h2>
  <p class="sotto piccolo">Incolla il testo: «# Nome» diventa un modulo, «## Titolo» un'unità con il testo che segue come attività; «Obiettivi: …» e «Durata: 50» si riconoscono; «# Attività libere» va nel menù. Il testo prima del primo titolo è la descrizione. Per un manuale o un PDF: <button type="button" class="link" onclick={copia}>{copiato ? 'prompt copiato ✓' : 'copia il prompt'}</button> e dallo a un modello di IA insieme al documento.</p>
  <label class="campo"><span>Nome del programma</span><input class="input" bind:value={nome} placeholder="es. Life skills a scuola" /></label>
  <textarea class="input" rows="12" bind:value={testo} placeholder={'# Problem solving\n## Il problema in tre parole\nObiettivi: riconoscere un problema\n- [ ] cerchio iniziale\n\n# Emozioni\n## Il termometro'}></textarea>
  {#if anteprima}<p class="sotto piccolo">Trovati: {anteprima.moduli.filter((m) => m.nome || m.unita.length).length} moduli, {anteprima.moduli.reduce((k, m) => k + m.unita.length, 0)} unità, {anteprima.libere.length} attività libere.</p>{/if}
  <div class="bottoni">
    <button type="button" class="btn nudo" onclick={() => dialogo?.close()}>Annulla</button>
    <button type="button" class="btn pieno" onclick={daDocumento} disabled={!anteprima}>Crea il programma</button>
  </div>
</dialog>

{#if importaA3Aperto}
  {#await import('../components/a3/ImportaArchivioA3Dialog.svelte') then mod}
    <mod.default aperto={true} onChiudi={() => (importaA3Aperto = false)} />
  {/await}
{/if}

<style>
  .programmi { max-width: 1240px; margin: 0 auto; padding: var(--s-6) var(--s-6) var(--s-8); }
  .testa { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: var(--s-4); margin-bottom: var(--s-3); }
  h1 { font-size: var(--t-xl); line-height: 1; margin-top: 4px; }
  .comandi { display: flex; flex-wrap: wrap; gap: var(--s-3); }
  .intro { max-width: 72ch; margin: 0 0 var(--s-3); }

  .schede {
    display: flex; flex-wrap: wrap; gap: var(--s-5);
    margin: 0 0 var(--s-5); border-bottom: 1.5px solid var(--matita);
  }
  .schede button {
    position: relative; border: 0; background: none; padding: 10px 2px;
    font: inherit; font-weight: 600; color: var(--inchiostro-2); cursor: pointer;
    display: inline-flex; align-items: baseline; gap: 6px;
  }
  .schede button[aria-selected='true'] { color: var(--inchiostro); }
  .schede button[aria-selected='true']::after {
    content: ''; position: absolute; left: 0; right: 0; bottom: -1.5px; height: 3px; background: var(--spot);
  }
  .schede small { font-weight: 500; color: var(--inchiostro-3); font-variant-numeric: tabular-nums; }

  .carte { display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: var(--s-5); align-items: stretch; }
  .carta {
    display: flex; flex-direction: column; gap: var(--s-2);
    padding: var(--s-5); text-decoration: none; min-width: 0;
    background: var(--carta-2); border: 1px solid var(--matita); border-radius: var(--r-grande);
    transition: box-shadow var(--d-breve) var(--e-uscita);
  }
  .carta-a3 { border-color: var(--matita-forte); }
  .carta-archiviato { opacity: 0.9; }
  .carta:hover { box-shadow: var(--ombra); }
  .nome { font-size: var(--t-lg); line-height: 1.1; }
  .ris { display: inline-flex; vertical-align: -2px; margin-left: 6px; }
  .ris :global(.ico) { width: 13px; height: 13px; }

  .carta-top { display: grid; gap: 3px; }
  .arch-testa { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; }
  .badge-arch {
    font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px;
    background: var(--carta-3); border: 1px solid var(--matita); color: var(--inchiostro-2);
  }
  .soggetto-link { font-size: var(--t-lg); line-height: 1.1; text-decoration: none; color: var(--inchiostro); }
  .soggetto-link:hover { text-decoration: underline; text-decoration-color: var(--spot); }
  .percorso-titolo { font-size: var(--t-sm); font-weight: 600; color: var(--inchiostro-2); text-decoration: none; }
  .percorso-titolo:hover { text-decoration: underline; text-decoration-color: var(--spot); }

  .avanzamento-box { display: grid; gap: 5px; }
  .av-riga { display: flex; justify-content: space-between; gap: 8px; font-variant-numeric: tabular-nums; }
  .barra { width: 100%; height: 6px; border-radius: 3px; background: var(--carta-3); overflow: hidden; }
  .barra span { display: block; height: 100%; background: var(--spot); border-radius: 3px; }

  .prossima-box {
    display: flex; align-items: center; gap: 10px;
    padding: 8px 10px; border-radius: var(--r);
    background: var(--carta); border: 1px solid var(--matita); border-left: 4px solid var(--mod-col, var(--spot));
  }
  .prossima-testo { display: grid; gap: 1px; min-width: 0; font-size: var(--t-sm); line-height: 1.25; }
  .prossima-testo strong { overflow-wrap: anywhere; }

  .incorso-box {
    display: grid; gap: 6px;
    padding: 8px 10px; border-radius: var(--r);
    background: var(--carta); border: 1px solid color-mix(in oklch, #b07a20 45%, var(--matita));
    border-left: 4px solid #b07a20;
  }
  .incorso-box .eti { color: #b07a20; }
  .incorso-elenco { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
  .incorso-elenco li { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; font-size: var(--t-sm); line-height: 1.25; }
  .incorso-tit { font-weight: 600; min-width: 0; overflow-wrap: anywhere; }
  .link-apri-ic { flex: none; font-size: var(--t-xs); font-weight: 700; color: var(--spot-testo); text-decoration: underline; }

  /* Griglia moduli compatta e senza sovrapposizioni */
  .mod { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: var(--s-1) 0; }
  .m {
    display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 8px;
    padding: 6px 8px; min-width: 0;
    border-radius: var(--r); background: var(--carta);
    border: 1px solid var(--matita); border-left: 3px solid var(--mod-col, var(--matita-forte));
  }
  .m.corrente { border-color: color-mix(in oklch, var(--spot) 60%, var(--matita)); background: var(--carta); }
  .m.concluso { opacity: 0.62; }
  .m .img { width: 38px; height: 38px; flex: none; }
  .m-testo { display: grid; gap: 1px; min-width: 0; }
  .mn {
    font-size: 11.5px; font-weight: 600; text-align: left; line-height: 1.25; color: var(--inchiostro-2);
    overflow-wrap: anywhere; hyphens: auto;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  .m.corrente .mn { color: var(--spot-testo); }
  .m-conta { font-size: 10.5px; color: var(--inchiostro-3); font-variant-numeric: tabular-nums; }

  .piede { margin-top: auto; border-top: 1px dashed var(--matita); padding-top: var(--s-2); }
  .azioni-carta {
    margin-top: auto; padding-top: var(--s-2); border-top: 1px dashed var(--matita);
    display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
  }
  .vuoto-sez {
    display: grid; justify-items: start; gap: var(--s-3);
    padding: var(--s-5); border: 1px dashed var(--matita-forte); border-radius: var(--r-grande);
    background: var(--carta-2);
  }
  .vuoto-sez p { margin: 0; }

  .dlg-doc { width: min(94vw, 640px); padding: var(--s-5); border: 1px solid var(--matita-forte); border-radius: var(--r-grande); background: var(--carta); color: var(--inchiostro); }
  .dlg-doc::backdrop { background: oklch(0.2 0.02 265 / 0.5); }
  .dlg-doc[open] { display: grid; gap: var(--s-3); }
  .dlg-doc h2 { margin: 0; font-size: var(--t-lg); }
  .dlg-doc p { margin: 0; }
  .dlg-doc textarea { font-family: ui-monospace, monospace; font-size: 13px; }
  .bottoni { display: flex; justify-content: flex-end; gap: var(--s-2); }
  .link { border: 0; background: none; padding: 0; font: inherit; font-weight: 600; color: var(--spot-testo); text-decoration: underline; cursor: pointer; }
  @media (max-width: 720px) { .programmi { padding: var(--s-4) var(--s-4) var(--s-7); } .carte { grid-template-columns: 1fr; } }
  @media (max-width: 480px) { .mod { grid-template-columns: 1fr; } }
</style>
