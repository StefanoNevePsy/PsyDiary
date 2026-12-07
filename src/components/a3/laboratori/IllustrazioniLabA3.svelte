<script>
  import { ILLUSTRAZIONI_LAB_DATA } from '../../../lib/a3/stampa.js';

  let { chiave = '' } = $props();
  const dato = $derived(chiave ? ILLUSTRAZIONI_LAB_DATA[chiave] : null);
</script>

{#if dato}
  <figure style="margin: 0; padding: var(--s-2); border: 1px solid var(--matita); border-radius: var(--r); background: var(--carta); color: var(--inchiostro); --lab-spot: var(--spot);">
    <svg viewBox="0 0 200 124" style="width: 100%; max-height: 150px; display: block;" role="img" aria-label={dato.etichetta}>
      {@html dato.svgInner}
    </svg>
  </figure>
{/if}
