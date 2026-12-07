<script>
  import RiferimentiSchedeA3 from './RiferimentiSchedeA3.svelte';

  let { proposta, schede = [], unitaId = '', onApriScheda = null, onApriStrumento = null } = $props();

  const presenti = $derived(
    (proposta.schede || []).filter((c) => schede.some((x) => x.scheda.codice === c))
  );
  const labelStrumento = $derived(
    proposta.strumento === 'timer'
      ? 'il timer'
      : proposta.strumento === 'batteria'
        ? 'la batteria'
        : 'la scelta dei ruoli'
  );
</script>

<div class="a3-box">
  <p class="piccolo"><strong>Prepara:</strong> {proposta.materiali}</p>
  <blockquote class="a3-box a3-box-tratteggiato" style="margin: 0;">
    <span class="eti">Scena di partenza</span>
    <p class="piccolo">{proposta.stimolo}</p>
  </blockquote>
  <ol style="margin: 0; padding-left: 20px; display: grid; gap: 4px;">
    {#each proposta.passi as p, i (i)}
      <li class="piccolo"><RiferimentiSchedeA3 testo={p} {schede} {unitaId} {onApriScheda} /></li>
    {/each}
  </ol>
  <div class="a3-azioni">
    {#if presenti.length}
      <span class="sotto piccolo">Fogli da usare:</span>
      {#each presenti as c (c)}
        <RiferimentiSchedeA3 testo={c} {schede} {unitaId} {onApriScheda} />
      {/each}
    {/if}
    {#if proposta.strumento && onApriStrumento}
      <button type="button" class="btn piccolo" onclick={() => onApriStrumento(proposta.strumento)}>
        Apri {labelStrumento}
      </button>
    {/if}
  </div>
  <p class="sotto piccolo">Integrazione A3 · Si può scrivere, osservare o passare. Non serve raccontare esperienze personali.</p>
</div>
