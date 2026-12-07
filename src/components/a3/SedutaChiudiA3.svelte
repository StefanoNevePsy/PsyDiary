<script>
  let {
    unita,
    vpx = { v: 0, p: 0, x: 0, storico: [] },
    nota = '',
    inSeduta = false,
    sedutaId = '',
    unitaPrecedente = null,
    unitaSuccessiva = null,
    onRegistraVPX,
    onAnnullaUltimoVPX,
    onResetVPX,
    onChangeNota,
    onApriUnita,
  } = $props();

  const totale = $derived((vpx.v || 0) + (vpx.p || 0) + (vpx.x || 0));
  const percentuale = $derived(totale > 0 ? Math.round(((vpx.v || 0) / totale) * 100) : null);
</script>

<div style="display: grid; gap: var(--s-4);">
  <!-- 1. PRESA DATI V/P/X (tasti >= 74px) -->
  <section class="a3-scheda" aria-label="Osservazione SST">
    <div class="a3-testa-riga">
      <p class="eti">Osservazione SST · Presa dati (V / P / X)</p>
      {#if !inSeduta}
        <span class="sotto piccolo">Modalità consultazione: apri da una seduta per salvare nel diario cifrato.</span>
      {/if}
    </div>

    <div class="a3-vpx-griglia">
      <button type="button" class="a3-vpx-btn a3-vpx-btn--v" onclick={() => onRegistraVPX?.('V')}>
        <span class="a3-vpx-num">✓ · {vpx.v || 0}</span>
        <span class="eti">Spontanea (V)</span>
      </button>
      <button type="button" class="a3-vpx-btn a3-vpx-btn--p" onclick={() => onRegistraVPX?.('P')}>
        <span class="a3-vpx-num">P · {vpx.p || 0}</span>
        <span class="eti">Con supporto (P)</span>
      </button>
      <button type="button" class="a3-vpx-btn a3-vpx-btn--x" onclick={() => onRegistraVPX?.('X')}>
        <span class="a3-vpx-num">✗ · {vpx.x || 0}</span>
        <span class="eti">Da riprendere (X)</span>
      </button>
    </div>

    <div class="a3-testa-riga">
      <div class="a3-azioni">
        <span class="eti">Sequenza:</span>
        {#if vpx.storico?.length}
          <span class="piccolo" style="font-variant-numeric: tabular-nums; font-weight: 600;">{vpx.storico.join(' · ')}</span>
        {:else}
          <span class="mano">nessun dato registrato</span>
        {/if}
        {#if percentuale !== null}
          <span class="eti" style="color: var(--spot-testo);">Spontaneità {percentuale}%</span>
        {/if}
      </div>
      <div class="a3-azioni">
        <button type="button" class="btn piccolo" disabled={!vpx.storico?.length} onclick={onAnnullaUltimoVPX}>Annulla ultimo</button>
        <button type="button" class="btn piccolo nudo" disabled={totale === 0} onclick={onResetVPX}>Azzera</button>
      </div>
    </div>
  </section>

  <!-- 2. NOTE POST-SEDUTA -->
  <section class="a3-scheda" aria-label="Note del conduttore">
    <p class="eti">Note post-seduta (materiali A3)</p>
    <label class="campo">
      <span class="vis-nascosto">Note per {unita.codice}</span>
      <textarea
        class="input"
        rows="4"
        placeholder="Cosa ha funzionato oggi, livello di energia del gruppo e cosa riprendere la prossima volta…"
        value={nota}
        oninput={(e) => onChangeNota?.(e.currentTarget.value)}
      ></textarea>
    </label>
  </section>

  <!-- 3. RITORNO ALLA SEDUTA / NAVIGAZIONE UNITÀ -->
  <section class="a3-scheda a3-testa-riga no-stampa" aria-label="Fine incontro">
    <div>
      <h3 class="display" style="font-size: var(--t-md);">Fine dell’incontro · {unita.codice}</h3>
      <p class="sotto piccolo">
        {#if inSeduta}
          Le osservazioni V/P/X, le schede e le note si salvano automaticamente nella seduta cifrata.
        {:else}
          Collega questa unità a una seduta del gruppo per conservare risposte e presenze.
        {/if}
      </p>
    </div>
    <div class="a3-azioni">
      {#if inSeduta && sedutaId}
        <a class="btn pieno" href={'#/seduta/' + encodeURIComponent(sedutaId)}>Torna al foglio della seduta</a>
      {/if}
      {#if unitaPrecedente}
        <button type="button" class="btn" onclick={() => onApriUnita?.(unitaPrecedente.unita.id)}>← {unitaPrecedente.unita.codice}</button>
      {/if}
      {#if unitaSuccessiva}
        <button type="button" class="btn" onclick={() => onApriUnita?.(unitaSuccessiva.unita.id)}>{unitaSuccessiva.unita.codice} →</button>
      {/if}
    </div>
  </section>
</div>
