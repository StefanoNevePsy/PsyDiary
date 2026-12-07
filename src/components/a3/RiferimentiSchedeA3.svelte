<script>
  // Evidenzia e rende cliccabili i codici delle schede operative (es. S01, R1, V1-1-1) nel testo.
  let { testo = '', schede = [], unitaId = '', onApriScheda = null } = $props();

  const segmenti = $derived.by(() => {
    const codici = [...new Set(schede.map((x) => x.scheda.codice))].sort((a, b) => b.length - a.length);
    if (!codici.length || !testo) return [{ testo }];
    const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`\\b(${codici.map(esc).join('|')})\\b`, 'g');
    const set = new Set(codici);
    return String(testo)
      .split(re)
      .filter(Boolean)
      .map((t) => (set.has(t) ? { testo: t, codice: t } : { testo: t }));
  });

  function trovaDest(codice) {
    return schede.find((x) => x.unitaId === unitaId && x.scheda.codice === codice) ||
      schede.find((x) => x.scheda.codice === codice) ||
      null;
  }
</script>

<span class="a3-testo-rif">
  {#each segmenti as seg, i (i)}
    {@const dest = seg.codice ? trovaDest(seg.codice) : null}
    {#if dest && onApriScheda}
      <button
        type="button"
        class="a3-riferimento"
        title={dest.scheda.titolo}
        aria-label={`Apri scheda ${dest.scheda.codice}: ${dest.scheda.titolo}`}
        onclick={() => onApriScheda(dest.moduloId, dest.unitaId, dest.scheda.codice)}
      >{seg.testo}</button>
    {:else}
      {seg.testo}
    {/if}
  {/each}
</span>
