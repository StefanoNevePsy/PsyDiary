<script>
  import IllustrazioniA3 from './IllustrazioniA3.svelte';

  let { aperto = false, modulo, unita, onChiudi } = $props();
  let dialogEl = $state(null);
  let vista = $state('lavagna'); // 'lavagna' | 'copione' | 'schema'

  $effect(() => {
    if (!dialogEl) return;
    if (aperto && !dialogEl.open) {
      vista = 'lavagna';
      dialogEl.showModal();
    } else if (!aperto && dialogEl.open) {
      dialogEl.close();
    }
  });
</script>

<dialog
  bind:this={dialogEl}
  class="a3-proiettore no-stampa"
  aria-labelledby="a3-proiettore-titolo"
  oncancel={(e) => { e.preventDefault(); onChiudi?.(); }}
>
  {#if aperto && unita}
    <div class="a3-proiettore-barra">
      <div>
        <p class="eti">{unita.codice} · Aula 3</p>
        <strong id="a3-proiettore-titolo" class="display">{unita.lavagnaSST.titolo}</strong>
      </div>
      <div class="a3-azioni">
        <div role="group" aria-label="Vista proiettore" class="a3-azioni">
          <button type="button" class="btn piccolo" class:pieno={vista === 'lavagna'} aria-pressed={vista === 'lavagna'} onclick={() => (vista = 'lavagna')}>Lavagna</button>
          <button type="button" class="btn piccolo" class:pieno={vista === 'copione'} aria-pressed={vista === 'copione'} onclick={() => (vista = 'copione')}>Copione A/B</button>
          <button type="button" class="btn piccolo" class:pieno={vista === 'schema'} aria-pressed={vista === 'schema'} onclick={() => (vista = 'schema')}>Schema</button>
        </div>
        <button type="button" class="btn piccolo" onclick={() => onChiudi?.()}>Chiudi (Esc)</button>
      </div>
    </div>

    <div class="a3-proiettore-corpo">
      {#if vista === 'lavagna'}
        <h1 class="a3-proiettore-titolo">{unita.lavagnaSST.titolo}</h1>
        {#if unita.lavagnaSST.voceDelGruppo?.length}
          <div class="a3-box a3-box-tratteggiato">
            {#each unita.lavagnaSST.voceDelGruppo as v, i (i)}
              <p class="mano" style="font-size: 1.35rem;">{v}</p>
            {/each}
          </div>
        {/if}
        <ol class="a3-passi-num a3-proiettore-passi">
          {#each unita.lavagnaSST.passiChiave || [] as p, i (i)}
            <li>
              <span class="a3-num-spot">{String(i + 1).padStart(2, '0')}</span>
              <span>{p}</span>
            </li>
          {/each}
        </ol>
      {:else if vista === 'copione'}
        <h2 class="a3-proiettore-titolo">Modellamento A/B · {unita.modellamentoAB.scenario}</h2>
        <div class="a3-griglia-2">
          <div class="a3-box">
            <span class="eti" style="color: var(--spot-testo);">{unita.modellamentoAB.disfunzionale.titolo}</span>
            <ul style="margin: 0; padding-left: 18px; display: grid; gap: 6px;">
              {#each unita.modellamentoAB.disfunzionale.battute || [] as b, i (i)}
                <li><strong>{b.ruolo}:</strong> {b.testo}</li>
              {/each}
            </ul>
            <p class="sotto piccolo"><strong>Analisi:</strong> {unita.modellamentoAB.disfunzionale.analisiGruppo}</p>
          </div>
          <div class="a3-box" style="border-color: var(--g-verde);">
            <span class="eti" style="color: var(--g-verde);">{unita.modellamentoAB.funzionale.titolo}</span>
            <ul style="margin: 0; padding-left: 18px; display: grid; gap: 6px;">
              {#each unita.modellamentoAB.funzionale.battute || [] as b, i (i)}
                <li><strong>{b.ruolo}:</strong> {b.testo}</li>
              {/each}
            </ul>
            <p class="sotto piccolo"><strong>Analisi:</strong> {unita.modellamentoAB.funzionale.analisiGruppo}</p>
          </div>
        </div>
      {:else}
        <IllustrazioniA3 moduloId={modulo.id} unitaId={unita.id} />
      {/if}
    </div>
  {/if}
</dialog>
