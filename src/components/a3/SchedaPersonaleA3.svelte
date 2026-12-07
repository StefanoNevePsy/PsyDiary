<script>
  import { M, T } from '../../lib/parole.svelte.js';
  import { GRUPPO_CONDIVISO, destinatariGruppo, leggiRisposteScheda } from '../../lib/a3/sessione.js';
  import { generaHtmlSchedeA4 } from '../../lib/a3/stampa.js';

  let {
    scheda,
    unita,
    gruppoNome = 'Aula 3',
    data = '',
    membri = [],
    programmaSeduta = {},
    puoCompilare = true,
    onRisposta,
  } = $props();

  const destinatari = $derived(destinatariGruppo(membri, gruppoNome, true));
  let uso = $state('individuale'); // 'individuale' | 'gruppo'
  let destinatarioId = $state('');

  $effect(() => {
    const soloIndividuali = destinatari.filter((d) => !d.condiviso);
    if (uso === 'individuale') {
      if (!soloIndividuali.some((d) => d.id === destinatarioId)) {
        destinatarioId = soloIndividuali[0]?.id || GRUPPO_CONDIVISO;
      }
    } else {
      destinatarioId = GRUPPO_CONDIVISO;
    }
  });

  const personaAttiva = $derived(
    destinatari.find((d) => d.id === destinatarioId) || destinatari[destinatari.length - 1]
  );
  const risposte = $derived(
    leggiRisposteScheda(programmaSeduta, scheda.codice, personaAttiva?.id || GRUPPO_CONDIVISO)
  );

  // Stampa A4
  let vuotaStampa = $state(true);
  let perTuttiStampa = $state(false);
  let htmlStampa = $state('');
  let framePronto = $state(false);
  let dialogStampa = $state(null);
  let frameEl = $state(null);

  $effect(() => {
    if (!dialogStampa) return;
    if (htmlStampa && !dialogStampa.open) {
      framePronto = false;
      dialogStampa.showModal();
    } else if (!htmlStampa && dialogStampa.open) {
      dialogStampa.close();
    }
  });

  function apriAnteprima() {
    const soloMembri = destinatari.filter((d) => !d.condiviso);
    const listaDest =
      uso === 'gruppo'
        ? [destinatari.find((d) => d.condiviso) || { id: GRUPPO_CONDIVISO, nome: `Lavoro condiviso · ${gruppoNome}` }]
        : perTuttiStampa && soloMembri.length
          ? soloMembri
          : personaAttiva
            ? [personaAttiva]
            : [{ id: '', nome: '' }];

    const risposteMap = {};
    for (const d of listaDest) {
      risposteMap[d.id] = leggiRisposteScheda(programmaSeduta, scheda.codice, d.id);
    }
    htmlStampa = generaHtmlSchedeA4({
      scheda,
      gruppoNome,
      data,
      destinatari: listaDest,
      rispostePerDestinatario: risposteMap,
      vuota: vuotaStampa,
    });
  }

  function alternaSceltaMultipla(campo, opzione) {
    const cur = String(risposte[campo.id] || '').split(' · ').filter(Boolean);
    if (campo.tipo === 'scala_1_5') {
      onRisposta?.(personaAttiva.id, campo.id, opzione);
      return;
    }
    const next = cur.includes(opzione) ? cur.filter((x) => x !== opzione) : [...cur, opzione];
    onRisposta?.(personaAttiva.id, campo.id, next.join(' · '));
  }
</script>

<div style="display: grid; gap: var(--s-4);">
  <!-- SELEZIONE DESTINATARIO REALE / @GRUPPO -->
  <section class="a3-scheda no-stampa" aria-label="Compilazione della scheda">
    <div class="a3-testa-riga">
      <div class="a3-azioni">
        <span class="eti">Modalità:</span>
        <button type="button" class="btn piccolo" class:pieno={uso === 'individuale'} aria-pressed={uso === 'individuale'} onclick={() => (uso = 'individuale')}>
          Una copia per {T('ogni')}
        </button>
        <button type="button" class="btn piccolo" class:pieno={uso === 'gruppo'} aria-pressed={uso === 'gruppo'} onclick={() => (uso = 'gruppo')}>
          Copia condivisa (@gruppo)
        </button>
      </div>
      {#if !puoCompilare}
        <span class="sotto piccolo">Apri da una seduta per salvare le risposte nella cartella cifrata.</span>
      {/if}
    </div>

    {#if uso === 'individuale'}
      {@const membriReali = destinatari.filter((d) => !d.condiviso)}
      {#if membriReali.length}
        <div>
          <p class="eti" style="margin-bottom: 6px;">Di chi è questo foglio? ({M('tanti')} del gruppo)</p>
          <div class="a3-lab-scelte" role="group" aria-label="Partecipanti del gruppo">
            {#each membriReali as m (m.id)}
              <button
                type="button"
                class="a3-scelta-btn"
                aria-pressed={personaAttiva?.id === m.id}
                onclick={() => (destinatarioId = m.id)}
              >
                {m.nome}
              </button>
            {/each}
          </div>
        </div>
      {:else}
        <p class="sotto piccolo">Nessun membro reale trovato per questo contesto: compili sulla copia condivisa del gruppo o stampa un foglio vuoto.</p>
      {/if}
    {:else}
      <p class="sotto piccolo">Le risposte di questo foglio sono salvate come copia condivisa del gruppo per questa seduta.</p>
    {/if}
  </section>

  <!-- FOGLIO OPERATIVO INTERATTIVO -->
  <article class="a3-foglio-scheda">
    <div class="a3-testa-riga" style="border-bottom: 1px solid var(--matita); padding-bottom: 8px;">
      <span class="eti">Il mio taccuino · Aula 3</span>
      <span class="eti">{scheda.codice}</span>
    </div>

    <div>
      <h3 class="display" style="font-size: var(--t-lg);">{scheda.titolo}</h3>
      <p class="sotto">{scheda.sottotitolo}</p>
    </div>

    <div class="a3-testa-riga piccolo" style="border-top: 1px solid var(--matita); border-bottom: 1px solid var(--matita); padding: 8px 0;">
      <span><strong>Destinatario:</strong> {personaAttiva?.nome || '—'}</span>
      <span><strong>Gruppo:</strong> {gruppoNome}</span>
      {#if data}<span><strong>Data:</strong> {data.split('-').reverse().join('/')}</span>{/if}
    </div>

    {#if scheda.supportoVisivo}
      <section class="a3-box a3-box-tratteggiato">
        <p class="eti">{scheda.supportoVisivo.titolo}</p>
        <p class="piccolo">{scheda.supportoVisivo.consegna}</p>
        <div class="a3-carte-visive">
          {#each scheda.supportoVisivo.carte || [] as c, i (i)}
            {@const scelta = !!c.campoId && risposte[c.campoId] === c.valore}
            {#if c.campoId && c.valore}
              <button
                type="button"
                class="a3-carta-visiva"
                aria-pressed={scelta}
                disabled={!puoCompilare}
                onclick={() => onRisposta?.(personaAttiva.id, c.campoId, c.valore)}
              >
                <strong>{c.titolo}</strong>
                {#if c.livello !== undefined}<span class="eti">Energia {c.livello}%</span>{/if}
                <span class="piccolo sotto">{c.testo}</span>
              </button>
            {:else}
              <div class="a3-carta-visiva" style="cursor: default;">
                <strong>{c.titolo}</strong>
                <span class="piccolo sotto">{c.testo}</span>
              </div>
            {/if}
          {/each}
        </div>
        {#if scheda.supportoVisivo.zone?.length}
          <div class="a3-carte-visive">
            {#each scheda.supportoVisivo.zone as z (z)}
              <div class="a3-box a3-box-tratteggiato">
                <strong class="piccolo">{z}</strong>
                <span class="sotto piccolo">Spazio per ordinare</span>
              </div>
            {/each}
          </div>
        {/if}
      </section>
    {/if}

    {#if scheda.tracciaCognitiva?.length}
      <div class="a3-azioni sotto piccolo">
        {#each scheda.tracciaCognitiva as p, i (i)}
          <span><strong class="a3-num-spot">{i + 1}.</strong> {p}</span>
        {/each}
      </div>
    {/if}

    {#each scheda.campi || [] as c, i (c.id)}
      {@const val = risposte[c.id] || ''}
      {@const opzioni = c.opzioni?.length ? c.opzioni : c.tipo === 'scala_1_5' ? ['1', '2', '3', '4', '5'] : []}
      {@const selezionate = val.split(' · ').filter(Boolean)}
      <section style="display: grid; gap: 8px;">
        <label class="campo" for={`a3-${scheda.codice}-${c.id}`}>
          <span><strong class="a3-num-spot">{i + 1}.</strong> {c.etichetta}</span>
        </label>
        {#if opzioni.length}
          <div class="a3-lab-scelte">
            {#each opzioni as o (o)}
              <button
                type="button"
                class="a3-scelta-btn"
                aria-pressed={selezionate.includes(o)}
                disabled={!puoCompilare}
                onclick={() => alternaSceltaMultipla(c, o)}
              >
                {o}
              </button>
            {/each}
          </div>
        {/if}
        <textarea
          id={`a3-${scheda.codice}-${c.id}`}
          class="input"
          rows={c.tipo === 'textarea' ? 3 : 2}
          disabled={!puoCompilare}
          placeholder={c.placeholder}
          value={val}
          oninput={(e) => onRisposta?.(personaAttiva.id, c.id, e.currentTarget.value)}
        ></textarea>
      </section>
    {/each}

    <footer class="sotto piccolo" style="border-top: 1px solid var(--matita); padding-top: 8px;">
      <strong>Centro TICE · Protocollo A3</strong> · {scheda.fonteDettaglio}
    </footer>
  </article>

  <!-- STAMPA A4 -->
  <section class="a3-scheda a3-testa-riga no-stampa" aria-label="Stampa A4 della scheda">
    <div class="a3-azioni">
      <button type="button" class="btn piccolo" class:pieno={vuotaStampa} aria-pressed={vuotaStampa} onclick={() => (vuotaStampa = true)}>Vuota da compilare</button>
      <button type="button" class="btn piccolo" class:pieno={!vuotaStampa} aria-pressed={!vuotaStampa} onclick={() => (vuotaStampa = false)}>Con le risposte salvate</button>
      {#if uso === 'individuale' && destinatari.filter((d) => !d.condiviso).length > 1}
        <label class="piccolo" style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer;">
          <input type="checkbox" bind:checked={perTuttiStampa} />
          Fascicolo per tutti ({destinatari.filter((d) => !d.condiviso).length})
        </label>
      {/if}
    </div>
    <button type="button" class="btn pieno" onclick={apriAnteprima}>Anteprima di stampa A4</button>
  </section>

  <dialog
    bind:this={dialogStampa}
    class="a3-dialog-stampa no-stampa"
    aria-label="Anteprima di stampa scheda A4"
    oncancel={(e) => { e.preventDefault(); htmlStampa = ''; }}
  >
    <div class="a3-testa-riga">
      <div>
        <strong>{scheda.codice} · {scheda.titolo}</strong>
        <p class="sotto piccolo">{vuotaStampa ? 'Copia vuota da compilare a mano' : 'Copia con risposte salvate'}</p>
      </div>
      <div class="a3-azioni">
        <button type="button" class="btn pieno piccolo" disabled={!framePronto} onclick={() => { frameEl?.contentWindow?.focus(); frameEl?.contentWindow?.print(); }}>Stampa / Salva PDF</button>
        <button type="button" class="btn piccolo" onclick={() => (htmlStampa = '')}>Chiudi</button>
      </div>
    </div>
    {#if htmlStampa}
      <iframe
        bind:this={frameEl}
        class="a3-cornice-stampa"
        title="Fogli A4 da stampare"
        srcdoc={htmlStampa}
        onload={() => (framePronto = true)}
      ></iframe>
    {/if}
  </dialog>
</div>
