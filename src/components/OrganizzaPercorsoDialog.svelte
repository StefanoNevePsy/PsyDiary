<script>
  // Organizzatore a tutto schermo per il percorso assegnato a un gruppo, classe o paziente.
  // Permette di riordinare moduli o singole unità con Drag & Drop (e frecce da tastiera)
  // in modalità «Per moduli» oppure «Sequenza libera unità» (spezzando i moduli).
  import { breve } from '../lib/date.js';
  import {
    unitaInOrdine, statoUnita, avanzamento, anticipa, sposta,
    inizializzaOrdineUnita, spostaUnitaLibera, ripristinaOrdineModuli,
    spostaModuloAllaPosizione, spostaUnitaAllaPosizione, spostaUnitaNelModulo, alternaGiaFatta, alternaInCorso,
  } from '../lib/programmi.js';
  import { eCatalogoA3 } from '../lib/a3/meta.js';
  import Icona from './Icona.svelte';
  import Immagine from './Immagine.svelte';
  import MiniaturaModuloA3 from './a3/MiniaturaModuloA3.svelte';

  let {
    aperto = false,
    a = null,
    soggettoNome = '',
    soggettoId = '',
    sedute = [],
    gestisce = false,
    onCambia,
    onChiudi,
  } = $props();

  let dlg = $state(null);
  let dragModId = $state('');
  let overModId = $state('');
  let dragUnita = $state(null); // { id, modId? }
  let overUnitaId = $state('');

  $effect(() => {
    if (!dlg) return;
    if (aperto && a && !dlg.open) dlg.showModal();
    else if ((!aperto || !a) && dlg.open) dlg.close();
  });

  const isA3 = $derived(eCatalogoA3(a));
  const st = $derived(a ? statoUnita(a, sedute) : new Map());
  const av = $derived(a ? avanzamento(a, sedute) : { fatte: 0, totale: 0 });
  const modoLibero = $derived(Array.isArray(a?.ordineUnita) && a.ordineUnita.length > 0);
  const listaLibera = $derived(a ? unitaInOrdine(a) : []);

  const conteggi = $derived.by(() => {
    const c = { fatta: 0, 'in-corso': 0, prevista: 0, 'da-fare': 0, saltata: 0 };
    for (const v of st.values()) if (v.stato in c) c[v.stato] += 1;
    return c;
  });

  const STATO_INFO = {
    fatta: { segno: '✓', etichetta: 'Fatta' },
    'in-corso': { segno: '◐', etichetta: 'In corso' },
    prevista: { segno: '◷', etichetta: 'Prevista' },
    saltata: { segno: '–', etichetta: 'Saltata' },
    'da-fare': { segno: '○', etichetta: 'Da fare' },
  };

  function colMod(m) {
    return m?.coloreCategoria || 'var(--spot)';
  }

  function resetDrag() {
    dragModId = '';
    overModId = '';
    dragUnita = null;
    overUnitaId = '';
  }

  function onDropModulo(targetIdx) {
    if (!gestisce || !dragModId || !a) return resetDrag();
    onCambia?.((x) => spostaModuloAllaPosizione(x, dragModId, targetIdx));
    resetDrag();
  }

  function onDropUnitaNelModulo(modId, targetIdx) {
    if (!gestisce || !dragUnita || dragUnita.modId !== modId || !a) return resetDrag();
    onCambia?.((x) => spostaUnitaNelModulo(x, modId, dragUnita.id, targetIdx));
    resetDrag();
  }

  function onDropUnitaLibera(targetIdx) {
    if (!gestisce || !dragUnita || !a) return resetDrag();
    onCambia?.((x) => spostaUnitaAllaPosizione(x, dragUnita.id, targetIdx));
    resetDrag();
  }
</script>

<dialog
  bind:this={dlg}
  class="org-dlg no-stampa"
  aria-labelledby="org-titolo"
  oncancel={(e) => { e.preventDefault(); onChiudi?.(); }}
>
  {#if a}
    <header class="org-testa">
      <div class="org-testa-sx">
        <p class="eti">{soggettoNome} · Organizzazione percorso</p>
        <h2 id="org-titolo" class="display">{a.nome}</h2>
        <div class="org-stats">
          <span class="pill-stato s-fatta">✓ {conteggi.fatta} fatte</span>
          <span class="pill-stato s-incorso">◐ {conteggi['in-corso']} in corso</span>
          <span class="pill-stato s-prevista">◷ {conteggi.prevista} previste</span>
          <span class="pill-stato s-dafare">○ {conteggi['da-fare']} da fare</span>
          {#if conteggi.saltata}<span class="pill-stato s-saltata">– {conteggi.saltata} saltate</span>{/if}
          <span class="sotto piccolo">({av.fatte} di {av.totale} tappe completate)</span>
        </div>
        <div class="org-barra" role="progressbar" aria-valuemin="0" aria-valuemax={av.totale} aria-valuenow={av.fatte}>
          <span style:width={(av.totale ? (100 * av.fatte) / av.totale : 0) + '%'}></span>
        </div>
      </div>

      <div class="org-testa-dx">
        {#if gestisce}
          <div class="org-modi" role="group" aria-label="Modalità di ordinamento">
            <button type="button" class="btn piccolo" class:pieno={!modoLibero} aria-pressed={!modoLibero} onclick={() => onCambia?.(ripristinaOrdineModuli)}>
              Per moduli
            </button>
            <button type="button" class="btn piccolo" class:pieno={modoLibero} aria-pressed={modoLibero} onclick={() => onCambia?.(inizializzaOrdineUnita)}>
              Sequenza libera unità
            </button>
          </div>
        {/if}
        <button type="button" class="btn pieno piccolo" onclick={() => onChiudi?.()}>
          <Icona nome="chiudi" /> Chiudi
        </button>
      </div>
    </header>

    <div class="org-corpo">
      {#if gestisce}
        <p class="sotto piccolo org-aiuto">
          {#if modoLibero}
            Trascina qualsiasi unità (o usa le frecce) per spostarla dove vuoi, anche spezzando i moduli.
          {:else}
            Trascina i moduli per cambiarne l'ordine, oppure trascina le unità all'interno del loro modulo. Passa a <strong>Sequenza libera unità</strong> per mescolare unità di moduli diversi.
          {/if}
        </p>
      {/if}

      {#if modoLibero}
        <ol class="org-libera" aria-label="Sequenza libera delle unità">
          {#each listaLibera as { modulo: m, unita: u, n }, k (u.id)}
            {@const x = st.get(u.id) || { stato: 'da-fare', fatte: [], previste: [] }}
            {@const info = STATO_INFO[x.stato] || STATO_INFO['da-fare']}
            <li
              class={'org-tappa stato-' + x.stato}
              class:in-drag={dragUnita?.id === u.id}
              class:sopra={overUnitaId === u.id && dragUnita?.id !== u.id}
              style={`--mod-col: ${colMod(m)};`}
              draggable={gestisce ? 'true' : undefined}
              ondragstart={(e) => {
                dragUnita = { id: u.id };
                e.dataTransfer?.setData('text/plain', u.id);
                if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
              }}
              ondragover={(e) => {
                if (!dragUnita) return;
                e.preventDefault();
                overUnitaId = u.id;
              }}
              ondrop={(e) => {
                e.preventDefault();
                onDropUnitaLibera(k);
              }}
              ondragend={resetDrag}
            >
              <div class="org-tappa-sx">
                {#if gestisce}<span class="maniglia" title="Trascina per spostare" aria-hidden="true"><Icona nome="trascina" /></span>{/if}
                <span class="num-tappa display">{String(n).padStart(2, '0')}</span>
                {#if isA3}
                  <MiniaturaModuloA3 moduloId={m.id} colore={m.coloreCategoria} dimensione="sm" />
                {/if}
              </div>

              <div class="org-tappa-centro">
                <div class="org-tappa-meta">
                  <span class="badge-mod" style={`--mod-col: ${colMod(m)};`}>{m.codice || m.nome || 'Modulo'}</span>
                  <span class={'badge-stato stato-' + x.stato}>{info.segno} {info.etichetta}</span>
                  {#each [...(x.fatte || []), ...(x.inCorsoSedute || []), ...(x.previste || [])].slice(0, 2) as s (s.id)}
                    <a class="link-seduta piccolo" href={'#/seduta/' + encodeURIComponent(s.id)} onclick={() => onChiudi?.()}>{breve(s.data)}</a>
                  {/each}
                </div>
                <strong class="org-tappa-tit">{u.titolo}{u.facoltativa ? ' (facoltativa)' : ''}</strong>
                {#if u.obiettivi}<span class="sotto piccolo">{u.obiettivi}</span>{/if}
              </div>

              <div class="org-tappa-azioni">
                {#if isA3}
                  <a class="btn nudo piccolo" href={'#/programma/' + encodeURIComponent(a.programmaId) + '?unita=' + encodeURIComponent(u.id) + (soggettoId ? '&gruppo=' + encodeURIComponent(soggettoId) : '')} onclick={() => onChiudi?.()}>Apri</a>
                {/if}
                {#if gestisce}
                  <button type="button" class="btn nudo piccolo" onclick={() => onCambia?.((y) => spostaUnitaLibera(y, u.id, -1))} disabled={k === 0} aria-label="Sposta su"><Icona nome="su" /></button>
                  <button type="button" class="btn nudo piccolo" onclick={() => onCambia?.((y) => spostaUnitaLibera(y, u.id, 1))} disabled={k === listaLibera.length - 1} aria-label="Sposta giù"><Icona nome="giu" /></button>
                  {#if !x.fatte?.length}
                    {#if !x.inCorsoSedute?.length}
                      <button type="button" class="btn nudo piccolo btn-incorso" class:attivo={x.inCorsoManuale} aria-pressed={!!x.inCorsoManuale} onclick={() => onCambia?.((y) => alternaInCorso(y, u.id))} title={x.inCorsoManuale ? 'Togli lo stato In corso' : 'Segna come attualmente in corso (anche più unità insieme)'}>
                        {x.inCorsoManuale ? '◐ In corso' : 'In corso'}
                      </button>
                    {/if}
                    <button type="button" class="btn nudo piccolo" onclick={() => onCambia?.((y) => alternaGiaFatta(y, u.id))} title={x.giaFatta ? 'Segna come ancora da fare' : 'Segna come già svolta in precedenza'}>
                      {x.giaFatta ? 'Da fare' : 'Già fatta'}
                    </button>
                  {/if}
                  {#if x.stato === 'da-fare' || x.stato === 'in-corso'}
                    <button type="button" class="btn nudo piccolo" onclick={() => onCambia?.((y) => ({ ...y, saltate: [...(y.saltate || []), u.id] }))}>Salta</button>
                  {:else if x.stato === 'saltata'}
                    <button type="button" class="btn nudo piccolo" onclick={() => onCambia?.((y) => ({ ...y, saltate: (y.saltate || []).filter((kk) => kk !== u.id) }))}>Riprendi</button>
                  {/if}
                {/if}
              </div>
            </li>
          {/each}
        </ol>
      {:else}
        <ol class="org-moduli" aria-label="Moduli del percorso">
          {#each a.moduli || [] as m, i (m.id)}
            {@const fatteMod = (m.unita || []).filter((u) => st.get(u.id)?.stato === 'fatta').length}
            {@const totMod = (m.unita || []).length}
            <li
              class="org-mod"
              class:in-drag={dragModId === m.id}
              class:sopra={overModId === m.id && dragModId !== m.id}
              style={`--mod-col: ${colMod(m)};`}
              draggable={gestisce ? 'true' : undefined}
              ondragstart={(e) => {
                if (dragUnita) return;
                dragModId = m.id;
                e.dataTransfer?.setData('text/plain', m.id);
                if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
              }}
              ondragover={(e) => {
                if (!dragModId) return;
                e.preventDefault();
                overModId = m.id;
              }}
              ondrop={(e) => {
                if (!dragModId) return;
                e.preventDefault();
                onDropModulo(i);
              }}
              ondragend={resetDrag}
            >
              <div class="org-mod-testa">
                {#if gestisce}<span class="maniglia" title="Trascina il modulo" aria-hidden="true"><Icona nome="trascina" /></span>{/if}
                {#if isA3}
                  <MiniaturaModuloA3 moduloId={m.id} colore={m.coloreCategoria} dimensione="md" />
                {:else}
                  <span class="img-p"><Immagine id={m.immagine} forma="tondo" seme={m.id} iniziale={(m.nome || '?')[0]} piccola tinta={i % 2 ? 'spot' : 'inchiostro'} /></span>
                {/if}
                <div class="org-mod-info">
                  {#if m.codice}<span class="badge-mod" style={`--mod-col: ${colMod(m)};`}>{m.codice}</span>{/if}
                  <strong class="org-mod-nome">{m.nome || 'Modulo'}</strong>
                  <span class="sotto piccolo">{fatteMod}/{totMod} completate</span>
                </div>
                {#if gestisce}
                  <div class="org-mod-azioni">
                    <button type="button" class="btn piccolo" onclick={() => onCambia?.((x) => ({ ...x, moduli: anticipa(x, m.id, sedute) }))} title="Porta questo modulo per primo tra quelli ancora aperti">Anticipa</button>
                    <button type="button" class="btn nudo piccolo" onclick={() => onCambia?.((x) => ({ ...x, moduli: sposta(x.moduli, i, -1) }))} disabled={i === 0} aria-label="Sposta modulo su"><Icona nome="su" /></button>
                    <button type="button" class="btn nudo piccolo" onclick={() => onCambia?.((x) => ({ ...x, moduli: sposta(x.moduli, i, 1) }))} disabled={i === a.moduli.length - 1} aria-label="Sposta modulo giù"><Icona nome="giu" /></button>
                  </div>
                {/if}
              </div>

              <ul class="org-mod-unita">
                {#each m.unita || [] as u, j (u.id)}
                  {@const x = st.get(u.id) || { stato: 'da-fare', fatte: [], previste: [] }}
                  {@const info = STATO_INFO[x.stato] || STATO_INFO['da-fare']}
                  <li
                    class={'org-u stato-' + x.stato}
                    class:in-drag={dragUnita?.id === u.id}
                    class:sopra={overUnitaId === u.id && dragUnita?.modId === m.id && dragUnita?.id !== u.id}
                    draggable={gestisce ? 'true' : undefined}
                    ondragstart={(e) => {
                      e.stopPropagation();
                      dragUnita = { id: u.id, modId: m.id };
                      dragModId = '';
                      e.dataTransfer?.setData('text/plain', u.id);
                      if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
                    }}
                    ondragover={(e) => {
                      if (!dragUnita || dragUnita.modId !== m.id) return;
                      e.preventDefault();
                      e.stopPropagation();
                      overUnitaId = u.id;
                    }}
                    ondrop={(e) => {
                      if (!dragUnita || dragUnita.modId !== m.id) return;
                      e.preventDefault();
                      e.stopPropagation();
                      onDropUnitaNelModulo(m.id, j);
                    }}
                    ondragend={resetDrag}
                  >
                    {#if gestisce}<span class="maniglia" aria-hidden="true"><Icona nome="trascina" /></span>{/if}
                    <span class={'badge-stato stato-' + x.stato} title={info.etichetta}>{info.segno}</span>
                    <span class="org-u-testo">
                      <span class="org-u-tit">{u.titolo}{u.facoltativa ? ' (facoltativa)' : ''}</span>
                      {#if x.fatte?.length || x.inCorsoSedute?.length || x.previste?.length || x.stato === 'in-corso'}
                        <span class="sotto piccolo">
                          {info.etichetta}
                          {#each [...(x.fatte || []), ...(x.inCorsoSedute || []), ...(x.previste || [])].slice(0, 2) as s (s.id)}
                            {' '}<a class="link-seduta" href={'#/seduta/' + encodeURIComponent(s.id)} onclick={() => onChiudi?.()}>{breve(s.data)}</a>
                          {/each}
                        </span>
                      {/if}
                    </span>
                    <span class="org-u-azioni">
                      {#if isA3}
                        <a class="btn nudo piccolo" href={'#/programma/' + encodeURIComponent(a.programmaId) + '?unita=' + encodeURIComponent(u.id) + (soggettoId ? '&gruppo=' + encodeURIComponent(soggettoId) : '')} onclick={() => onChiudi?.()}>Apri</a>
                      {/if}
                      {#if gestisce}
                        <button type="button" class="btn nudo piccolo" onclick={() => onCambia?.((y) => ({ ...y, moduli: y.moduli.map((mm) => (mm.id === m.id ? { ...mm, unita: sposta(mm.unita, j, -1) } : mm)) }))} disabled={j === 0} aria-label="Sposta su"><Icona nome="su" /></button>
                        <button type="button" class="btn nudo piccolo" onclick={() => onCambia?.((y) => ({ ...y, moduli: y.moduli.map((mm) => (mm.id === m.id ? { ...mm, unita: sposta(mm.unita, j, 1) } : mm)) }))} disabled={j === m.unita.length - 1} aria-label="Sposta giù"><Icona nome="giu" /></button>
                        {#if !x.fatte?.length}
                          {#if !x.inCorsoSedute?.length}
                            <button type="button" class="btn nudo piccolo btn-incorso" class:attivo={x.inCorsoManuale} aria-pressed={!!x.inCorsoManuale} onclick={() => onCambia?.((y) => alternaInCorso(y, u.id))} title={x.inCorsoManuale ? 'Togli lo stato In corso' : 'Segna come attualmente in corso (anche più unità insieme)'}>
                              {x.inCorsoManuale ? '◐ In corso' : 'In corso'}
                            </button>
                          {/if}
                          <button type="button" class="btn nudo piccolo" onclick={() => onCambia?.((y) => alternaGiaFatta(y, u.id))} title={x.giaFatta ? 'Segna come ancora da fare' : 'Segna come già svolta in precedenza'}>
                            {x.giaFatta ? 'Da fare' : 'Già fatta'}
                          </button>
                        {/if}
                        {#if x.stato === 'da-fare' || x.stato === 'in-corso'}
                          <button type="button" class="btn nudo piccolo" onclick={() => onCambia?.((y) => ({ ...y, saltate: [...(y.saltate || []), u.id] }))}>Salta</button>
                        {:else if x.stato === 'saltata'}
                          <button type="button" class="btn nudo piccolo" onclick={() => onCambia?.((y) => ({ ...y, saltate: (y.saltate || []).filter((kk) => kk !== u.id) }))}>Riprendi</button>
                        {/if}
                      {/if}
                    </span>
                  </li>
                {/each}
              </ul>
            </li>
          {/each}
        </ol>
      {/if}
    </div>
  {/if}
</dialog>

<style>
  .org-dlg {
    width: min(98vw, 1340px);
    height: min(94dvh, 920px);
    max-width: none;
    max-height: none;
    padding: 0;
    border: 1.5px solid var(--matita-forte);
    border-radius: var(--r-grande);
    background: var(--carta);
    color: var(--inchiostro);
    overflow: hidden;
  }
  .org-dlg::backdrop { background: oklch(0.16 0.02 265 / 0.65); }
  .org-dlg[open] { display: grid; grid-template-rows: auto 1fr; }

  .org-testa {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--s-4);
    padding: var(--s-4) var(--s-5);
    background: var(--carta-2);
    border-bottom: 1px solid var(--matita);
  }
  .org-testa-sx { display: grid; gap: 6px; flex: 1; min-width: 260px; }
  .org-testa-sx h2 { font-size: var(--t-lg); line-height: 1.1; }
  .org-testa-dx { display: flex; flex-wrap: wrap; gap: var(--s-2); align-items: center; }
  .org-modi { display: flex; flex-wrap: wrap; gap: 6px; }
  .org-stats { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
  .pill-stato {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 2px 10px; border-radius: 999px; font-size: var(--t-xs); font-weight: 700;
    border: 1px solid var(--matita); background: var(--carta);
  }
  .pill-stato.s-fatta { border-color: var(--g-verde); color: var(--g-verde); background: color-mix(in oklch, var(--g-verde) 10%, var(--carta)); }
  .pill-stato.s-incorso { border-color: #b07a20; color: #b07a20; background: color-mix(in oklch, #b07a20 14%, var(--carta)); }
  .pill-stato.s-prevista { border-color: var(--g-arancio); color: var(--g-arancio); background: color-mix(in oklch, var(--g-arancio) 12%, var(--carta)); }
  .pill-stato.s-dafare { border-color: var(--matita-forte); color: var(--inchiostro-2); }
  .pill-stato.s-saltata { color: var(--inchiostro-3); text-decoration: line-through; }

  .org-barra { width: 100%; max-width: 440px; height: 7px; border-radius: 4px; background: var(--carta-3); overflow: hidden; }
  .org-barra span { display: block; height: 100%; background: var(--spot); border-radius: 4px; transition: width var(--d-media) var(--e-uscita); }

  .org-corpo { overflow: auto; padding: var(--s-4) var(--s-5) var(--s-6); display: grid; gap: var(--s-4); align-content: start; }
  .org-aiuto { margin: 0; }

  .org-moduli {
    list-style: none; margin: 0; padding: 0;
    display: grid; grid-template-columns: repeat(auto-fill, minmax(390px, 1fr)); gap: var(--s-4); align-items: start;
  }
  .org-mod {
    background: var(--carta-2);
    border: 1px solid var(--matita);
    border-left: 6px solid var(--mod-col, var(--spot));
    border-radius: var(--r-grande);
    padding: var(--s-3) var(--s-4);
    display: grid;
    gap: var(--s-3);
    transition: border-color var(--d-breve), transform var(--d-breve), box-shadow var(--d-breve);
  }
  .org-mod.in-drag, .org-tappa.in-drag, .org-u.in-drag { opacity: 0.45; }
  .org-mod.sopra, .org-tappa.sopra, .org-u.sopra {
    outline: 2px dashed var(--spot);
    outline-offset: 2px;
    background: var(--spot-tenue);
  }

  .org-mod-testa { display: flex; align-items: center; gap: var(--s-2); }
  .org-mod-info { display: grid; gap: 2px; min-width: 0; flex: 1; }
  .org-mod-nome { font-size: var(--t-ui); line-height: 1.25; }
  .org-mod-azioni { display: inline-flex; align-items: center; gap: 2px; flex: none; }
  .img-p { width: 44px; height: 44px; flex: none; }
  .maniglia { cursor: grab; color: var(--inchiostro-3); display: inline-flex; align-items: center; flex: none; }
  .maniglia :global(.ico) { width: 16px; height: 16px; }

  .badge-mod {
    display: inline-block; width: fit-content;
    padding: 1px 8px; border-radius: 999px; font-size: 11px; font-weight: 700;
    letter-spacing: 0.04em;
    color: var(--mod-col, var(--spot-testo));
    background: color-mix(in oklch, var(--mod-col, var(--spot)) 13%, var(--carta));
    border: 1px solid color-mix(in oklch, var(--mod-col, var(--spot)) 35%, transparent);
  }

  .org-mod-unita { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
  .org-u {
    display: flex; align-items: center; gap: 8px;
    padding: 6px 8px; border-radius: var(--r);
    background: var(--carta); border: 1px solid var(--matita);
    font-size: var(--t-sm);
  }
  .org-u-testo { display: grid; flex: 1; min-width: 0; line-height: 1.3; }
  .org-u-tit { font-weight: 600; }
  .org-u.stato-saltata .org-u-tit, .org-tappa.stato-saltata .org-tappa-tit { text-decoration: line-through; color: var(--inchiostro-3); }
  .org-u-azioni { display: inline-flex; align-items: center; gap: 2px; flex: none; }

  .badge-stato {
    display: inline-flex; align-items: center; gap: 3px;
    padding: 1px 7px; border-radius: 999px; font-size: 11px; font-weight: 700;
    background: var(--carta-2); color: var(--inchiostro-2);
  }
  .badge-stato.stato-fatta { color: var(--g-verde); background: color-mix(in oklch, var(--g-verde) 14%, var(--carta)); }
  .badge-stato.stato-in-corso { color: #b07a20; background: color-mix(in oklch, #b07a20 16%, var(--carta)); }
  .badge-stato.stato-prevista { color: var(--g-arancio); background: color-mix(in oklch, var(--g-arancio) 15%, var(--carta)); }
  .badge-stato.stato-saltata { color: var(--inchiostro-3); }
  .btn-incorso.attivo {
    color: #b07a20;
    background: color-mix(in oklch, #b07a20 14%, var(--carta));
    border: 1px solid color-mix(in oklch, #b07a20 45%, transparent);
    font-weight: 700;
  }

  .org-libera {
    list-style: none; margin: 0; padding: 0;
    display: grid; grid-template-columns: repeat(auto-fill, minmax(460px, 1fr)); gap: var(--s-3);
  }
  .org-tappa {
    display: flex; align-items: center; gap: var(--s-3);
    padding: var(--s-3);
    background: var(--carta-2);
    border: 1px solid var(--matita);
    border-left: 6px solid var(--mod-col, var(--spot));
    border-radius: var(--r-grande);
  }
  .org-tappa-sx { display: flex; align-items: center; gap: 8px; flex: none; }
  .num-tappa { font-size: 1.4rem; min-width: 28px; text-align: center; color: var(--inchiostro-2); font-variant-numeric: tabular-nums; }
  .org-tappa-centro { display: grid; gap: 3px; flex: 1; min-width: 0; }
  .org-tappa-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .org-tappa-tit { font-size: var(--t-ui); line-height: 1.25; }
  .org-tappa-azioni { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; flex: none; }
  .link-seduta { font-weight: 600; color: var(--spot-testo); text-decoration: underline; }

  @media (max-width: 720px) {
    .org-dlg { width: 100vw; height: 100dvh; border-radius: 0; }
    .org-testa { padding: var(--s-3); }
    .org-corpo { padding: var(--s-3); }
    .org-moduli, .org-libera { grid-template-columns: 1fr; }
    .org-tappa { flex-wrap: wrap; }
    .org-tappa-azioni { width: 100%; justify-content: flex-end; }
  }
</style>
